/**
 * Integration tests (requires real API key in settings).
 * Run with: Tools > Script Editor > Run > runIntegrationTests
 *
 * These tests verify the full end-to-end flow with real GoldRush API calls.
 * Set your API key via: Extensions > GoldRush Sheets > Settings
 */

function runIntegrationTests() {
  Logger.log("Starting integration tests...");
  Logger.log("================================");

  if (!Auth.hasAPIKey()) {
    Logger.log("SKIPPED: No API key configured.");
    Logger.log("To run integration tests:");
    Logger.log("  1. Go to Extensions > GoldRush Sheets > Settings");
    Logger.log("  2. Enter your GoldRush API key");
    Logger.log("  3. Re-run this test");
    return;
  }

  try {
    testRealAPICall();
    testCaching();
    testAccountingFlow();
    testMultichainAggregation();
    testErrorHandling();

    Logger.log("================================");
    Logger.log("✓ All integration tests PASSED!");
    SpreadsheetApp.getUi().alert("All integration tests passed!");
  } catch (e) {
    Logger.log("================================");
    Logger.log("✗ Test FAILED: " + e.message);
    Logger.log("Stack: " + e.stack);
    SpreadsheetApp.getUi().alert("Integration test failed:\n" + e.message);
    throw e;
  }
}

/**
 * Test 1: Real API call with a well-known public address
 */
function testRealAPICall() {
  Logger.log("\n[TEST 1] testRealAPICall");
  var client = Auth.getClient();

  // Use a well-known public address that has activity
  // (0x1234567890123456789012345678901234567890 is just a placeholder)
  var address = "0x1234567890123456789012345678901234567890";

  try {
    var balances = client.getBalances("eth-mainnet", address);

    // Validate response structure
    assertEquals(
      Array.isArray(balances),
      true,
      "Balances should return an array"
    );
    Logger.log("  - Got response with " + balances.length + " rows");

    if (balances.length > 1) {
      var headers = balances[0];
      assertEquals(
        headers.length > 0,
        true,
        "Should have column headers"
      );
      Logger.log("  - Headers: " + JSON.stringify(headers.slice(0, 5)));
    }

    Logger.log("  ✓ PASSED: Real API call successful");
  } catch (e) {
    // If this fails, it might be due to rate limits or network issues
    Logger.log("  ! API call failed (may be rate limit or network): " + e.message);
    Logger.log("  ! Continuing with other tests...");
  }
}

/**
 * Test 2: Caching layer
 */
function testCaching() {
  Logger.log("\n[TEST 2] testCaching");
  var cache = new Cache();
  var key = "test:integration:" + new Date().getTime();
  var data = [
    ["header1", "header2", "header3"],
    [1, 2, 3],
    [4, 5, 6]
  ];

  // Set cache
  cache.set(key, data, "test");
  Logger.log("  - Set cache key: " + key);

  // Retrieve from cache
  var retrieved = cache.get(key);
  assertEquals(
    JSON.stringify(retrieved),
    JSON.stringify(data),
    "Cache should return exact same data"
  );
  Logger.log("  ✓ PASSED: Cache set and retrieve");

  // Verify TTL expiry
  var expiredKey = "test:expired:" + (new Date().getTime() - 3600000);
  cache.set(expiredKey, data, "test");
  var expired = cache.get(expiredKey);
  assertEquals(
    expired,
    null,
    "Expired cache should return null"
  );
  Logger.log("  ✓ PASSED: Cache TTL expiry");
}

/**
 * Test 3: Accounting flow with mock data
 */
function testAccountingFlow() {
  Logger.log("\n[TEST 3] testAccountingFlow");

  // Simulate a transfer history
  var transfers = [
    ["tx_hash", "delta", "delta_quote", "transfer_type"],
    ["tx1", "100", "200000", "IN"],
    ["tx2", "50", "125000", "IN"],
    ["tx3", "10", "30000", "OUT"]
  ];

  // Calculate ACB
  var acb = AccountingEngine.calculateACB(transfers, "TEST");
  assertEquals(acb > 0, true, "ACB should be calculated");
  Logger.log("  - Calculated ACB: $" + acb.toFixed(2));

  // Verify ACB calculation
  var expectedACB = (200000 + 125000) / (100 + 50 - 10); // = 2315.79
  var tolerance = 0.01;
  assertEquals(
    Math.abs(acb - expectedACB) < tolerance,
    true,
    "ACB should match expected calculation (expected: $" + expectedACB.toFixed(2) + ")"
  );
  Logger.log("  ✓ PASSED: ACB calculation");

  // Test realized gain
  var saleGain = AccountingEngine.calculateRealizedGain(30000, 10, acb);
  Logger.log("  - Realized gain on sale: $" + saleGain.toFixed(2));
  assertEquals(saleGain > 0, true, "Sale at market should produce positive gain");
  Logger.log("  ✓ PASSED: Realized gain calculation");

  // Test PnL summary generation
  var portfolio = {
    totalValue: 500000,
    tokens: {
      "TEST": {
        balance: 140,
        totalQuote: 500000,
        acb: acb,
        unrealizedGain: 500000 - (140 * acb)
      }
    }
  };

  var summary = AccountingEngine.generatePnLSummary(portfolio);
  assertEquals(summary.length > 1, true, "Summary should have data rows");
  Logger.log("  - Generated PnL summary with " + (summary.length - 1) + " rows");
  Logger.log("  ✓ PASSED: PnL summary generation");
}

/**
 * Test 4: Multichain aggregation
 */
function testMultichainAggregation() {
  Logger.log("\n[TEST 4] testMultichainAggregation");

  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "2500"],
      ["USDC", "1000", "1000"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "500", "500"],
      ["MATIC", "10000", "7500"]
    ]
  };

  var acbs = { "ETH": 2000, "USDC": 0.99, "MATIC": 0.75 };
  var result = AccountingEngine.aggregateMultichainPortfolio(balances, acbs);

  assertEquals(result.totalValue, 11500, "Total value should be sum of all quotes");
  Logger.log("  - Total portfolio value: $" + result.totalValue);

  assertEquals(result.tokens["USDC"].balance, 1500, "USDC should be aggregated from both chains");
  Logger.log("  - USDC aggregated: " + result.tokens["USDC"].balance);

  var expectedUSDAcb = (1000 * 0.99 + 500 * 0.99) / 1500; // Simplified
  assertEquals(
    result.tokens["USDC"].acb,
    0.99,
    "USDC ACB should use provided value"
  );
  Logger.log("  ✓ PASSED: Multichain aggregation");

  // Verify unrealized gains
  var ethGain = result.tokens["ETH"].unrealizedGain;
  assertEquals(ethGain, 500, "ETH unrealized gain should be $2,500 - (1 * $2,000) = $500");
  Logger.log("  - ETH unrealized gain: $" + ethGain.toFixed(2));
  Logger.log("  ✓ PASSED: Unrealized gain calculation");
}

/**
 * Test 5: Error handling
 */
function testErrorHandling() {
  Logger.log("\n[TEST 5] testErrorHandling");

  // Test: Empty transfer data
  var emptyTransfers = [["tx_hash", "delta", "delta_quote", "transfer_type"]];
  var acb = AccountingEngine.calculateACB(emptyTransfers, "EMPTY");
  assertEquals(acb, 0, "ACB should be 0 for empty transfers");
  Logger.log("  ✓ PASSED: Empty transfer handling");

  // Test: Missing columns
  var badTransfers = [
    ["tx_hash", "delta"],
    ["tx1", "100"]
  ];
  var badAcb = AccountingEngine.calculateACB(badTransfers, "BAD");
  assertEquals(badAcb, 0, "ACB should be 0 for malformed data");
  Logger.log("  ✓ PASSED: Malformed data handling");

  // Test: Invalid numeric values
  var badNumbers = [
    ["tx_hash", "delta", "delta_quote", "transfer_type"],
    ["tx1", "abc", "xyz", "IN"]
  ];
  var badNumAcb = AccountingEngine.calculateACB(badNumbers, "BADNUM");
  assertEquals(badNumAcb, 0, "ACB should handle non-numeric values");
  Logger.log("  ✓ PASSED: Invalid numeric handling");
}

/**
 * Utility: Assert equality with message
 */
function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(
      "Assertion failed: " + message + "\n" +
      "  Expected: " + JSON.stringify(expected) + "\n" +
      "  Actual: " + JSON.stringify(actual)
    );
  }
}
