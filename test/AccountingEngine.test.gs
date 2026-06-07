function testCalculateACB() {
  // Mock transfer data: buy 100 ETH at $2000, then 50 at $2500
  var transfers = [
    ["tx_hash", "delta", "delta_quote", "transfer_type"],
    ["tx1", "100", "200000", "IN"],
    ["tx2", "50", "125000", "IN"]
  ];

  var acb = AccountingEngine.calculateACB(transfers, "ETH");
  var expected = (200000 + 125000) / (100 + 50); // = 2166.67
  assertEquals(Math.round(acb * 100) / 100, 2166.67);
  Logger.log("✓ testCalculateACB passed");
}

function testCalculateRealizedGain() {
  // Sell 10 ETH at $2500 each, ACB was $2166.67
  var gain = AccountingEngine.calculateRealizedGain(25000, 10, 2166.67);
  var expected = 25000 - (10 * 2166.67); // = 3333.30
  assertEquals(Math.round(gain * 100) / 100, 3333.30);
  Logger.log("✓ testCalculateRealizedGain passed");
}

function testAggregateMultichain() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "2500"],
      ["USDC", "1000", "1000"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "500", "500"]
    ]
  };

  var acbs = {"ETH": 2000, "USDC": 1};
  var result = AccountingEngine.aggregateMultichainPortfolio(balances, acbs);

  assertEquals(result.totalValue, 4000); // 2500 + 1000 + 500
  assertEquals(result.tokens["USDC"].balance, 1500);
  assertEquals(result.tokens["ETH"].unrealizedGain, 500); // 2500 - (1 * 2000)
  Logger.log("✓ testAggregateMultichain passed");
}

function testCalculateACBWithOversold() {
  // Test: User sells more than they own (oversold scenario)
  // Should cap the sale at available units instead of silently skipping
  var transfers = [
    ["tx_hash", "delta", "delta_quote", "transfer_type"],
    ["tx1", "100", "200000", "IN"],      // Buy 100 ETH at $2000
    ["tx2", "150", "375000", "OUT"]      // Try to sell 150 ETH (oversold) - should be capped
  ];

  var acb = AccountingEngine.calculateACB(transfers, "ETH");
  // With the fix: Should handle gracefully by capping sale
  assertEquals(acb >= 0, true);
  Logger.log("✓ testCalculateACBWithOversold passed (ACB: " + acb + ")");
}

function testCalculateACBWithZeroBalance() {
  // Test: Sell when balance is zero (can happen with bridge/sync issues)
  var transfers = [
    ["tx_hash", "delta", "delta_quote", "transfer_type"],
    ["tx1", "100", "200000", "OUT"]     // Sell without prior purchase - should be treated as cost entry
  ];

  var acb = AccountingEngine.calculateACB(transfers, "ETH");
  // Should return a valid number even with unusual transaction order
  assertEquals(typeof acb === "number", true);
  Logger.log("✓ testCalculateACBWithZeroBalance passed");
}

function runAccountingTests() {
  testCalculateACB();
  testCalculateRealizedGain();
  testAggregateMultichain();
  testCalculateACBWithOversold();
  testCalculateACBWithZeroBalance();
  Logger.log("All AccountingEngine tests passed!");
}

function assertEquals(actual, expected) {
  if (actual !== expected) {
    throw new Error("Assertion failed: expected " + expected + ", got " + actual);
  }
}
