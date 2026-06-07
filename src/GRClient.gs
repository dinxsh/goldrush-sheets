/**
 * GoldRush API client. All endpoints use format=csv for efficiency.
 * Includes URL encoding, retry logic, and comprehensive error handling.
 */
class GRClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = GOLDFISH_API_BASE;
    this.maxRetries = 3;
    this.retryDelayMs = 1000;
  }

  /**
   * Fetch balances for a wallet.
   * @param {string} chain - Chain name (eth-mainnet, matic-mainnet, etc.)
   * @param {string} address - Wallet address
   * @param {string} quote - Quote currency (USD, default)
   * @returns {Array<Array>} 2D array with headers
   */
  getBalances(chain, address, quote = "USD") {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var encodedQuote = encodeURIComponent(quote);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/balances_v2/?key=" + encodeURIComponent(this.apiKey) + "&quote-currency=" + encodedQuote + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch transactions for a wallet.
   * @param {string} chain - Chain name
   * @param {string} address - Wallet address
   * @param {number} page - Page number (0-indexed)
   * @returns {Array<Array>} 2D array with headers
   */
  getTransactions(chain, address, page = 0) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/transactions_v3/page/" + encodeURIComponent(page) + "/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch portfolio history.
   * @param {string} chain - Chain name
   * @param {string} address - Wallet address
   * @returns {Array<Array>} 2D array with headers
   */
  getPortfolio(chain, address) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/portfolio_v2/?key=" + encodeURIComponent(this.apiKey) + "&quote-currency=USD&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch ERC-20 transfer history.
   * @param {string} chain - Chain name
   * @param {string} address - Wallet address
   * @param {string} tokenAddress - Token contract address
   * @returns {Array<Array>} 2D array with headers
   */
  getTransfers(chain, address, tokenAddress) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var encodedToken = encodeURIComponent(tokenAddress);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/transfers_v2/?key=" + encodeURIComponent(this.apiKey) + "&contract-address=" + encodedToken + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch NFT holdings for an address.
   * @param {string} chain - Chain name (eth-mainnet, matic-mainnet, etc.)
   * @param {string} address - Wallet address
   * @returns {Array<Array>} 2D array with NFT data
   */
  getNFTs(chain, address) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/balances_nft/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch historical token prices.
   * @param {string} chain - Chain name
   * @param {string} tokenAddress - Token contract address
   * @param {string} fromDate - Start date (YYYY-MM-DD)
   * @param {string} toDate - End date (YYYY-MM-DD)
   * @returns {Array<Array>} 2D array with price history
   */
  getHistoricalPrice(chain, tokenAddress, fromDate, toDate) {
    var encodedChain = encodeURIComponent(chain);
    var encodedToken = encodeURIComponent(tokenAddress);
    var encodedFrom = encodeURIComponent(fromDate);
    var encodedTo = encodeURIComponent(toDate);
    var url = this.baseUrl + "/pricing/historical_by_addresses_v2/" + encodedChain + "/USD/" + encodedToken + "/?key=" + encodeURIComponent(this.apiKey) + "&from=" + encodedFrom + "&to=" + encodedTo + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch active token and NFT approvals.
   * @param {string} chain - Chain name
   * @param {string} address - Wallet address
   * @returns {Array<Array>} 2D array with approval data
   */
  getApprovals(chain, address) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/approvals/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch all supported chains.
   * @returns {Array<Array>} 2D array with chain data (name, chain_id, is_testnet, label)
   */
  getChains() {
    var url = this.baseUrl + "/chains/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch all chains an address is active on.
   * @param {string} address - Wallet address
   * @returns {Array<Array>} 2D array with chain activity data
   */
  getActivity(address) {
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/address/" + encodedAddress + "/activity/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Fetch transaction summary for an address.
   * @param {string} chain - Chain name
   * @param {string} address - Wallet address
   * @returns {Array<Array>} 2D array with transaction summary
   */
  getTransactionSummary(chain, address) {
    var encodedChain = encodeURIComponent(chain);
    var encodedAddress = encodeURIComponent(address);
    var url = this.baseUrl + "/" + encodedChain + "/address/" + encodedAddress + "/transactions_summary/?key=" + encodeURIComponent(this.apiKey) + "&format=csv";
    return this._fetchCSV(url);
  }

  /**
   * Internal: Fetch CSV and parse to 2D array with retry logic.
   * Implements exponential backoff for transient failures.
   * @private
   */
  _fetchCSV(url) {
    return this._fetchWithRetry(url, 0);
  }

  /**
   * Fetch with exponential backoff retry.
   * @private
   */
  _fetchWithRetry(url, retryCount) {
    try {
      var response = UrlFetchApp.fetch(url, {muteHttpExceptions: true});
      var code = response.getResponseCode();

      if (code === 200) {
        var csv = response.getContentText();
        if (!csv || csv.trim().length === 0) {
          throw new Error("Empty response from API. Address may not exist on this chain.");
        }
        return Utilities.parseCsv(csv); // Built-in Google parser
      }

      // Handle specific error codes
      if (code === 401) {
        throw new Error(Validators.formatAPIError(401, null));
      } else if (code === 404) {
        throw new Error(Validators.formatAPIError(404, null));
      } else if (code === 429) {
        // Rate limit: retry with exponential backoff
        if (retryCount < this.maxRetries) {
          var waitMs = Math.pow(2, retryCount) * this.retryDelayMs; // 1s, 2s, 4s
          Logger.log("Rate limited. Retrying in " + waitMs + "ms (attempt " + (retryCount + 1) + "/" + this.maxRetries + ")");
          Utilities.sleep(waitMs);
          return this._fetchWithRetry(url, retryCount + 1);
        }
        throw new Error(Validators.formatAPIError(429, null));
      } else if (code >= 500) {
        // Server error: retry with backoff
        if (retryCount < this.maxRetries) {
          var waitMs = Math.pow(2, retryCount) * this.retryDelayMs;
          Logger.log("Server error (HTTP " + code + "). Retrying in " + waitMs + "ms (attempt " + (retryCount + 1) + "/" + this.maxRetries + ")");
          Utilities.sleep(waitMs);
          return this._fetchWithRetry(url, retryCount + 1);
        }
        throw new Error(Validators.formatAPIError(code, null));
      } else if (code >= 400) {
        // Client error (4xx) - don't retry
        var details = response.getContentText();
        throw new Error(Validators.formatAPIError(code, details));
      }

      // Unexpected status code
      throw new Error("Unexpected HTTP " + code + " from API");

    } catch (e) {
      // Network or parsing errors
      if (retryCount < this.maxRetries && (e.message.indexOf("Network") !== -1 || e.message.indexOf("timeout") !== -1)) {
        var waitMs = Math.pow(2, retryCount) * this.retryDelayMs;
        Logger.log("Network error. Retrying in " + waitMs + "ms (attempt " + (retryCount + 1) + "/" + this.maxRetries + "): " + e.message);
        Utilities.sleep(waitMs);
        return this._fetchWithRetry(url, retryCount + 1);
      }
      throw new Error("Failed to fetch from GoldRush: " + e.message);
    }
  }
}
