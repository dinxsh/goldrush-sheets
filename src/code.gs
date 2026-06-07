/**
 * Main entry point. Custom function definitions for Google Sheets.
 * All functions return spilled 2D arrays.
 */

var cache; // Lazy-initialized
var chainManager; // Lazy-initialized

/**
 * Initialize cache on first use
 * @private
 */
function getCache() {
  if (!cache) {
    cache = new Cache();
  }
  return cache;
}

/**
 * Initialize chain manager on first use
 * @private
 */
function getChainManager() {
  if (!chainManager) {
    chainManager = new ChainManager();
  }
  return chainManager;
}

/**
 * Fetch current token balances.
 * @param {string} chain - Chain name (e.g., "eth-mainnet")
 * @param {string} address - Wallet address
 * @param {string} quote_currency - Quote currency (default "USD")
 * @return {Array<Array>} Token balances with headers
 * @customfunction
 */
function GR_BALANCES(chain, address, quote_currency) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    quote_currency = quote_currency || "USD";
    if (!Validators.isValidCurrency(quote_currency)) {
      return [["Error"], [Validators.formatCurrencyError(quote_currency)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("balances", chain, address, quote_currency);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getBalances(chain, address, quote_currency);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No data returned from API. Address may not exist on this chain."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "balances");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch transaction history.
 * @param {string} chain - Chain name
 * @param {string} address - Wallet address
 * @param {number} page - Page number (0-indexed, default 0)
 * @return {Array<Array>} Transactions with headers
 * @customfunction
 */
function GR_TRANSACTIONS(chain, address, page) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    page = page || 0;
    if (!Validators.isValidPageNumber(page)) {
      return [["Error"], [Validators.formatPageError()]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("transactions", chain, address, "page" + page);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getTransactions(chain, address, page);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No transactions found for this address on this chain."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "transactions");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch portfolio value history.
 * @param {string} chain - Chain name
 * @param {string} address - Wallet address
 * @param {number} days - Days back (default 30)
 * @return {Array<Array>} Portfolio history with headers
 * @customfunction
 */
function GR_PORTFOLIO(chain, address, days) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    days = days || 30;
    if (!Validators.isValidDays(days)) {
      return [["Error"], [Validators.formatDaysError()]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("portfolio", chain, address, "days" + days);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getPortfolio(chain, address, days);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No portfolio history found for this address."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "portfolio");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch transfer history for a token.
 * @param {string} chain - Chain name
 * @param {string} address - Wallet address
 * @param {string} token_address - Token contract address
 * @return {Array<Array>} Transfers with headers
 * @customfunction
 */
function GR_TRANSFERS(chain, address, token_address) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    if (!Validators.isValidTokenAddress(token_address)) {
      return [["Error"], [Validators.formatAddressError(token_address)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("transfers", chain, address, token_address);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getTransfers(chain, address, token_address);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No transfers found for this token address."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "transfers");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch NFT holdings for an address.
 * @param {string} chain - Chain name (e.g., "eth-mainnet")
 * @param {string} address - Wallet address
 * @return {Array<Array>} NFT holdings with headers
 * @customfunction
 */
function GR_NFTS(chain, address) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("nfts", chain, address);
    var cached = cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getNFTs(chain, address);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No NFTs found for this address on this chain."]];
    }

    // Step 6: Cache and return
    cache.set(cacheKey, data, "balances");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch historical token prices over a date range.
 * @param {string} chain - Chain name (e.g., "eth-mainnet")
 * @param {string} token_address - Token contract address
 * @param {string} from_date - Start date (YYYY-MM-DD format)
 * @param {string} to_date - End date (YYYY-MM-DD format)
 * @return {Array<Array>} Price history with headers
 * @customfunction
 */
function GR_PRICE(chain, token_address, from_date, to_date) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    if (!Validators.isValidTokenAddress(token_address)) {
      return [["Error"], [Validators.formatAddressError(token_address)]];
    }

    if (!Validators.isValidDate(from_date)) {
      return [["Error"], [Validators.formatDateError(from_date)]];
    }

    if (!Validators.isValidDate(to_date)) {
      return [["Error"], [Validators.formatDateError(to_date)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("price", chain, token_address, from_date + "-" + to_date);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getHistoricalPrice(chain, token_address, from_date, to_date);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No price history found for this token in the given date range."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "historical");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Fetch active token and NFT approvals for an address.
 * @param {string} chain - Chain name (e.g., "eth-mainnet")
 * @param {string} address - Wallet address
 * @return {Array<Array>} Approvals with headers
 * @customfunction
 */
function GR_APPROVALS(chain, address) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("approvals", chain, address);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getApprovals(chain, address);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No approvals found for this address."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "balances");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Get all supported chains from GoldRush API.
 * @return {Array<Array>} Chain data with headers (name, chain_id, is_testnet, label, etc.)
 * @customfunction
 */
function GR_CHAINS() {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Fetch chains
    var data = getChainManager().getChains();

    // Step 3: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["Failed to fetch chain list from API."]];
    }

    // Step 4: Return
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Discover all chains an address has been active on.
 * @param {string} address - Wallet address
 * @return {Array<Array>} Chains with activity data
 * @customfunction
 */
function GR_ACTIVITY(address) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("activity", address);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getActivity(address);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No chain activity found for this address."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "activity");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

/**
 * Get transaction summary stats for an address.
 * @param {string} chain - Chain name
 * @param {string} address - Wallet address
 * @return {Array<Array>} Transaction summary with headers
 * @customfunction
 */
function GR_TX_SUMMARY(chain, address) {
  try {
    // Step 1: Validate API key first
    if (!Auth.hasAPIKey()) {
      return [["Error"], [Validators.formatAPIKeyError()]];
    }

    // Step 2: Validate inputs
    if (!Validators.isValidAddress(address)) {
      return [["Error"], [Validators.formatAddressError(address)]];
    }

    if (!Validators.isValidChain(chain)) {
      return [["Error"], [Validators.formatChainError(chain)]];
    }

    // Step 3: Check cache
    var cacheKey = getCache().constructor.makeKey("tx_summary", chain, address);
    var cached = getCache().get(cacheKey);
    if (cached) {
      return cached;
    }

    // Step 4: Fetch data
    var client = Auth.getClient();
    var data = client.getTransactionSummary(chain, address);

    // Step 5: Validate response
    if (!data || !Array.isArray(data) || data.length === 0) {
      return [["Error"], ["No transaction summary found for this address."]];
    }

    // Step 6: Cache and return
    getCache().set(cacheKey, data, "transactions");
    return data;

  } catch (e) {
    return [["Error"], [e.message]];
  }
}

// ============================================================================
// Template Creation Functions
// ============================================================================

/**
 * Create Quick Start template - basic portfolio tracking
 */
function createQuickStartTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var templateSheet = null;

  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getName() === "Quick Start") {
      templateSheet = sheets[i];
      break;
    }
  }

  if (!templateSheet) {
    templateSheet = ss.insertSheet("Quick Start", 0);
  } else {
    templateSheet.clear();
  }

  var headers = ["Chain", "Address", "Token", "Balance", "Price (USD)", "Value (USD)"];
  templateSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  templateSheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#1a1a2e").setFontColor("#ffffff");

  templateSheet.getRange("A2").setValue("eth-mainnet");
  templateSheet.getRange("B2").setValue("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045");
  templateSheet.getRange("A3").setValue("Instructions: Replace the address above with your wallet address");
  templateSheet.getRange("A4").setValue("The data will populate automatically once you press Enter");

  for (var i = 1; i <= 6; i++) {
    templateSheet.setColumnWidth(i, 150);
  }
}

/**
 * Create Accounting template - tax/cost basis tracking
 */
function createAccountingFullTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var templateSheet = null;

  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getName() === "Accounting") {
      templateSheet = sheets[i];
      break;
    }
  }

  if (!templateSheet) {
    templateSheet = ss.insertSheet("Accounting", 0);
  } else {
    templateSheet.clear();
  }

  var headers = ["Date", "Chain", "Token", "Quantity", "Price", "Total Cost", "Realized Gain", "Tax"];
  templateSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  templateSheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#1a1a2e").setFontColor("#ffffff");

  templateSheet.getRange("A2").setValue("Use GR_TRANSFERS to get transaction history");
  templateSheet.getRange("A3").setValue("Use GR_PRICE to get historical prices");
  templateSheet.getRange("A4").setValue("Cost basis (FIFO) will be calculated automatically");

  for (var i = 1; i <= headers.length; i++) {
    templateSheet.setColumnWidth(i, 130);
  }
}

/**
 * Create Treasury template - DAO/multi-sig tracking
 */
function createTreasuryDashboardTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var templateSheet = null;

  for (var i = 0; i < sheets.length; i++) {
    if (sheets[i].getName() === "Treasury") {
      templateSheet = sheets[i];
      break;
    }
  }

  if (!templateSheet) {
    templateSheet = ss.insertSheet("Treasury", 0);
  } else {
    templateSheet.clear();
  }

  templateSheet.getRange("A1").setValue("TREASURY DASHBOARD").setFontWeight("bold").setFontSize(14);

  templateSheet.getRange("A3").setValue("Treasury Balances");
  var headers = ["Chain", "Address", "Token", "Balance", "Value (USD)"];
  templateSheet.getRange(4, 1, 1, headers.length).setValues([headers]);
  templateSheet.getRange(4, 1, 1, headers.length).setFontWeight("bold").setBackground("#1a1a2e").setFontColor("#ffffff");

  templateSheet.getRange("A10").setValue("Active Approvals (Security Audit)");
  var secHeaders = ["Chain", "Address", "Token", "Spender", "Allowance", "Risk"];
  templateSheet.getRange(11, 1, 1, secHeaders.length).setValues([secHeaders]);
  templateSheet.getRange(11, 1, 1, secHeaders.length).setFontWeight("bold").setBackground("#1a1a2e").setFontColor("#ffffff");

  for (var i = 1; i <= 5; i++) {
    templateSheet.setColumnWidth(i, 150);
  }
}
