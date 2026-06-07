/**
 * Manages dynamic chain discovery and validation.
 * Fetches all supported chains from GoldRush API with caching.
 */
class ChainManager {
  /**
   * Fetch all chains (with caching).
   * @returns {Array<Array>} 2D array with chain data
   */
  static getChains() {
    var cache = new Cache();
    var cacheKey = "chains:all";
    var cached = cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      if (!Auth.hasAPIKey()) {
        throw new Error(Validators.formatAPIKeyError());
      }

      var client = Auth.getClient();
      var data = client.getChains();

      // Validate response
      if (!data || !Array.isArray(data)) {
        throw new Error("Invalid response from chains API");
      }

      if (data.length < 2) {
        throw new Error("No chains data received from API");
      }

      cache.set(cacheKey, data, "chains");
      return data;
    } catch (e) {
      Logger.log("Failed to fetch chains: " + e.message);
      return [["Error"], [e.message]];
    }
  }

  /**
   * Get array of all chain names.
   * @returns {Array<string>} Chain names like ["eth-mainnet", "matic-mainnet", ...]
   */
  static getChainNames() {
    var rows = this.getChains();

    // Check for error array
    if (Validators.isErrorArray(rows)) {
      Logger.log("ChainManager: Error fetching chains: " + (rows[1] && rows[1][0] ? rows[1][0] : "Unknown error"));
      return [];
    }

    if (!Array.isArray(rows) || rows.length < 2) {
      Logger.log("ChainManager: Invalid chains response");
      return [];
    }

    var headers = rows[0];
    var nameIdx = headers.indexOf("name");
    if (nameIdx === -1) {
      Logger.log("ChainManager: 'name' column not found in chains data");
      return [];
    }

    var names = [];
    for (var i = 1; i < rows.length; i++) {
      var name = rows[i] && rows[i][nameIdx];
      if (name && typeof name === "string" && name.trim().length > 0) {
        names.push(name.trim());
      }
    }
    return names;
  }

  /**
   * Validate that a chain is supported.
   * @param {string} chain - Chain name to validate
   * @returns {boolean} True if chain is supported
   */
  static isValidChain(chain) {
    if (!chain || typeof chain !== "string") {
      return false;
    }
    var names = this.getChainNames();
    if (names.length === 0) {
      // Fallback to hardcoded list if API fails
      var fallbackChains = [
        "eth-mainnet", "matic-mainnet", "arbitrum-mainnet", "bsc-mainnet",
        "avalanche-mainnet", "base-mainnet", "optimism-mainnet", "solana-mainnet",
        "linea-mainnet", "zksync-mainnet", "mantle-mainnet", "scroll-mainnet",
        "blast-mainnet", "manta-mainnet", "fantom-mainnet", "polygon-zkevm-mainnet"
      ];
      return fallbackChains.indexOf(chain) !== -1;
    }
    return names.indexOf(chain) !== -1;
  }

  /**
   * Get chain count.
   * @returns {number} Number of supported chains
   */
  static getChainCount() {
    var rows = this.getChains();
    return Math.max(0, rows.length - 1); // subtract header row
  }
}
