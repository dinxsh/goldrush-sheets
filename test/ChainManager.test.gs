/**
 * Tests for ChainManager (chain discovery and validation).
 * Run with: Tools - Script Editor - Run - runChainManagerTests
 */

function testGetChainNames() {
  var chains = ChainManager.getChainNames();

  assertEquals(Array.isArray(chains), true, "getChainNames should return an array");
  assertEquals(chains.length > 0, true, "Should have at least one chain");

  // Verify common chains are present (if available)
  var commonChains = ["eth-mainnet", "matic-mainnet", "arbitrum-mainnet"];
  for (var i = 0; i < commonChains.length; i++) {
    // Don't assert chain exists - API may differ, just verify structure
    if (chains.indexOf(commonChains[i]) !== -1) {
      Logger.log("✓ Found chain: " + commonChains[i]);
    }
  }

  Logger.log("✓ testGetChainNames passed");
}

function testIsValidChain() {
  // Test with a known chain (assuming eth-mainnet exists)
  // Since we can't guarantee specific chains, just test the validation method works
  var result = ChainManager.isValidChain("eth-mainnet");
  assertEquals(typeof result === "boolean", true, "isValidChain should return boolean");

  // Test invalid chain
  var invalidResult = ChainManager.isValidChain("invalid-chain-12345");
  assertEquals(invalidResult, false, "Invalid chain should return false");

  Logger.log("✓ testIsValidChain passed");
}

function testGetChainCount() {
  var count = ChainManager.getChainCount();
  assertEquals(count >= 0, true, "Chain count should be non-negative");
  assertEquals(typeof count === "number", true, "Chain count should be a number");

  Logger.log("✓ testGetChainCount passed (count: " + count + ")");
}

function testChainCaching() {
  var cache = new Cache();
  var key = "chains:all";

  // Clear any existing cache
  cache.props.deleteProperty(key);

  // First call should fetch
  var chains1 = ChainManager.getChains();
  assertEquals(chains1.length > 0, true, "Should fetch chains from API");

  // Second call should use cache
  var chains2 = ChainManager.getChains();
  assertEquals(JSON.stringify(chains1), JSON.stringify(chains2), "Cached chains should match");

  Logger.log("✓ testChainCaching passed");
}

function testGetChainsStructure() {
  var rows = ChainManager.getChains();

  // Check header row exists
  assertEquals(rows.length >= 1, true, "Should have at least header row");

  var headers = rows[0];
  // Verify expected columns (based on GoldRush API)
  var hasName = headers.indexOf("name") !== -1;
  var hasLabel = headers.indexOf("label") !== -1 || headers.indexOf("chain_name") !== -1;

  assertEquals(hasName || hasLabel, true, "Should have chain name/label information");

  Logger.log("✓ testGetChainsStructure passed");
}

function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`Assertion failed: ${message}. Got ${actual}, expected ${expected}`);
  }
}

function runChainManagerTests() {
  Logger.log("Running ChainManager tests...");

  if (!Auth.hasAPIKey()) {
    Logger.log("⚠ Skipping ChainManager tests: No API key configured.");
    return;
  }

  try {
    testGetChainNames();
    testIsValidChain();
    testGetChainCount();
    testChainCaching();
    testGetChainsStructure();
    Logger.log("✓ All ChainManager tests passed!");
  } catch (e) {
    Logger.log("✗ Test failed: " + e.message);
    throw e;
  }
}
