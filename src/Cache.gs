/**
 * Client-side cache with TTL (time-to-live) support.
 * Uses Properties Service to persist across sheet reloads.
 */
class Cache {
  constructor() {
    this.props = PropertiesService.getUserProperties();
    this.ttls = {
      balances: CACHE_TTL_BALANCES,
      transactions: CACHE_TTL_HISTORICAL,
      portfolio: CACHE_TTL_HISTORICAL,
      transfers: CACHE_TTL_HISTORICAL,
      chains: CACHE_TTL_CHAINS
    };
  }

  /**
   * Get cached value if fresh, otherwise null.
   * Handles corrupted cache entries gracefully.
   * @param {string} key - Cache key (e.g., "balances:eth-mainnet:0xabc")
   * @returns {Array<Array>|null} Cached data or null if expired/missing
   */
  get(key) {
    var stored = this.props.getProperty(key);
    if (!stored) return null;

    try {
      var parsed = JSON.parse(stored);
      var age = (new Date().getTime() - parsed.timestamp) / 1000; // seconds

      if (age > parsed.ttl) {
        this.props.deleteProperty(key);
        return null;
      }

      return parsed.data;
    } catch (e) {
      // Corrupted cache entry - delete and return null
      try {
        this.props.deleteProperty(key);
        Logger.log("Cache: Removed corrupted entry for key '" + key + "'. Error: " + e.message);
      } catch (deleteErr) {
        Logger.log("Cache: Failed to delete corrupted entry for key '" + key + "': " + deleteErr.message);
      }
      return null;
    }
  }

  /**
   * Set cached value with TTL.
   * @param {string} key - Cache key
   * @param {Array<Array>} data - Data to cache
   * @param {string} dataType - Type (balances, transactions, etc.) to use appropriate TTL
   */
  set(key, data, dataType = "balances") {
    var ttl = this.ttls[dataType] || CACHE_TTL_HISTORICAL;
    var value = {
      data: data,
      timestamp: new Date().getTime(),
      ttl: ttl
    };
    try {
      this.props.setProperty(key, JSON.stringify(value));
    } catch (e) {
      Logger.log("Cache write failed (quota?): " + e.message);
    }
  }

  /**
   * Generate cache key.
   * @returns {string} Key like "balances:eth-mainnet:0xaddress"
   */
  static makeKey(dataType, chain, address, extra = "") {
    return `${dataType}:${chain}:${address.toLowerCase()}:${extra}`.replace(/\s+/g, "");
  }

  /**
   * Clear all cache (for testing/debugging).
   */
  clearAll() {
    this.props.deleteAllProperties();
  }
}
