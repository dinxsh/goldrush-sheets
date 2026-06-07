// Configuration for GoldRush Sheets add-in
var GOLDFISH_API_BASE = "https://api.covalenthq.com/v1";
var CACHE_TTL_BALANCES = 30;    // seconds
var CACHE_TTL_HISTORICAL = 300; // seconds
var CACHE_TTL_CHAINS = 86400;   // 24 hours

// SUPPORTED_CHAINS removed - now fetched dynamically via ChainManager.getChains()

var CREDITS_PER_CALL = {
  "balances": 1,
  "transactions": 0.1,
  "portfolio": 2,
  "transfers": 0.05,
  "nfts": 1,
  "price": 0.5,
  "approvals": 1,
  "chains": 0.1
};
