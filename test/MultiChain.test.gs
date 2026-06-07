/**
 * Multichain aggregation and deduplication tests.
 * Run with: Tools → Script Editor → Run → runMultichainTests
 */

function testDeduplicateUSDAcrossChains() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "1000", "1000"],
      ["ETH", "10", "25000"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "500", "500"],
      ["MATIC", "100000", "50000"]
    ],
    "arbitrum-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "750", "750"]
    ]
  };

  var transfers = {
    "USDC": [
      ["delta", "delta_quote", "transfer_type"],
      ["1000", "1000", "IN"],     // Buy 1000 USDC at $1.00
      ["500", "500", "IN"],       // Buy 500 USDC at $1.00
      ["750", "750", "IN"]        // Buy 750 USDC at $1.00
    ],
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["10", "20000", "IN"]       // Buy 10 ETH at $2000
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  // Verify USDC aggregation
  assertEquals(result["USDC"].totalBalance, 2250, "USDC total balance should be sum across chains");
  assertEquals(result["USDC"].totalQuote, 2250, "USDC total quote should be 2250");
  assertEquals(result["USDC"].acb, 1, "USDC ACB should be $1.00");

  // Verify USDC unrealized gain
  var expectedCostBasis = 2250 * 1; // balance * acb
  var expectedGain = 2250 - expectedCostBasis;
  assertEquals(result["USDC"].unrealizedGain, expectedGain, "USDC unrealized gain should be 0");

  // Verify chain breakdown
  assertEquals(result["USDC"].chains["eth-mainnet"].balance, 1000, "Eth USDC balance");
  assertEquals(result["USDC"].chains["matic-mainnet"].balance, 500, "Matic USDC balance");
  assertEquals(result["USDC"].chains["arbitrum-mainnet"].balance, 750, "Arbitrum USDC balance");

  // Verify ETH is also aggregated
  assertEquals(result["ETH"].totalBalance, 10, "ETH total balance");
  assertEquals(result["ETH"].acb, 2000, "ETH ACB should be $2000");

  Logger.log("✓ testDeduplicateUSDAcrossChains passed");
}

function testMultichainPnLWithDifferentCosts() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "2500"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "0.5", "1200"]
    ],
    "arbitrum-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "0.25", "625"]
    ]
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"],      // Buy 1 ETH at $2000
      ["0.5", "1500", "IN"],    // Buy 0.5 ETH at $3000
      ["0.25", "500", "IN"]     // Buy 0.25 ETH at $2000
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  assertEquals(result["ETH"].totalBalance, 1.75, "Total ETH balance");
  assertEquals(result["ETH"].totalQuote, 4325, "Total ETH value");

  // ACB = (2000 + 1500 + 500) / (1 + 0.5 + 0.25) = 4000 / 1.75 = 2285.71
  var expectedACB = 4000 / 1.75;
  var actualACB = result["ETH"].acb;
  assertEquals(Math.round(actualACB * 100) / 100, Math.round(expectedACB * 100) / 100, "ETH ACB calculation");

  // Unrealized gain = 4325 - (1.75 * 2285.71) = 4325 - 4000 = 325
  var expectedGain = 4325 - (1.75 * expectedACB);
  var actualGain = result["ETH"].unrealizedGain;
  assertEquals(Math.round(actualGain * 100) / 100, Math.round(expectedGain * 100) / 100, "ETH unrealized gain");

  Logger.log("✓ testMultichainPnLWithDifferentCosts passed");
}

function testMultichainBreakdown() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "1000", "1000"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "2000", "2000"]
    ]
  };

  var transfers = {
    "USDC": [
      ["delta", "delta_quote", "transfer_type"],
      ["3000", "3000", "IN"]
    ]
  };

  var dedup = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);
  var breakdown = AccountingEngine.generateMultichainBreakdown("USDC", dedup);

  // Verify structure
  assertEquals(breakdown[0][0], "Chain", "First column should be Chain");
  assertEquals(breakdown[0][1], "Balance", "Second column should be Balance");
  assertEquals(breakdown.length, 4, "Should have header + 2 chains + TOTAL");

  // Verify eth row (should be row 1 or 2, depends on iteration order, so check both)
  var foundEth = false;
  var foundMatic = false;
  for (var i = 1; i < breakdown.length - 1; i++) {
    if (breakdown[i][0] === "eth-mainnet") foundEth = true;
    if (breakdown[i][0] === "matic-mainnet") foundMatic = true;
  }
  assertEquals(foundEth && foundMatic, true, "Both chains should be in breakdown");

  // Verify TOTAL row
  var totalRow = breakdown[breakdown.length - 1];
  assertEquals(totalRow[0], "TOTAL", "Last row should be TOTAL");
  assertEquals(totalRow[4], "100%", "Total should be 100%");

  Logger.log("✓ testMultichainBreakdown passed");
}

function testEmptyChainData() {
  var balances = {
    "eth-mainnet": []  // Empty
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"]
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  // Should handle gracefully
  assertEquals(typeof result === "object", true, "Should return object even with empty data");

  Logger.log("✓ testEmptyChainData passed");
}

function testSingleChainBehavior() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "2500"]
    ]
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"]
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  assertEquals(result["ETH"].totalBalance, 1, "Single chain balance");
  assertEquals(result["ETH"].totalQuote, 2500, "Single chain quote");
  assertEquals(result["ETH"].acb, 2000, "Single chain ACB");
  assertEquals(result["ETH"].unrealizedGain, 500, "Single chain unrealized gain");

  Logger.log("✓ testSingleChainBehavior passed");
}

function testTokenSymbolNormalization() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["usdc", "100", "100"],    // lowercase
      ["ETH", "1", "2500"]       // uppercase
    ]
  };

  var transfers = {
    "USDC": [
      ["delta", "delta_quote", "transfer_type"],
      ["100", "100", "IN"]
    ],
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"]
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  // Should normalize to uppercase and match
  assertEquals(result["USDC"] !== undefined, true, "Should find USDC (normalized)");
  assertEquals(result["ETH"] !== undefined, true, "Should find ETH");

  Logger.log("✓ testTokenSymbolNormalization passed");
}

function testMultichainWithSales() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "0.5", "1500"]     // 0.5 ETH worth $1500
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "0.3", "900"]      // 0.3 ETH worth $900
    ]
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"],       // Buy 1 ETH at $2000
      ["0.2", "700", "OUT"]      // Sell 0.2 ETH for $700
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  // After buy 1 ETH at $2000, sell 0.2 ETH for $700
  // Remaining: 0.8 ETH
  // ACB after sale = (2000 - 2000*0.2/1) / 0.8 = 1600 / 0.8 = 2000
  var expectedACB = (2000 - (2000 * 0.2)) / 0.8;

  assertEquals(result["ETH"].totalBalance, 0.8, "ETH balance after sale");
  assertEquals(result["ETH"].totalQuote, 2400, "ETH total value");
  assertEquals(Math.round(result["ETH"].acb * 100) / 100, Math.round(expectedACB * 100) / 100, "ETH ACB after sale");

  Logger.log("✓ testMultichainWithSales passed");
}

function testMultipleTokensMultipleChains() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "2500"],
      ["USDC", "500", "500"],
      ["DAI", "100", "100"]
    ],
    "matic-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["USDC", "500", "500"],
      ["DAI", "200", "200"]
    ],
    "arbitrum-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "0.5", "1200"],
      ["USDC", "1000", "1000"]
    ]
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"],
      ["0.5", "1000", "IN"]
    ],
    "USDC": [
      ["delta", "delta_quote", "transfer_type"],
      ["2000", "2000", "IN"]
    ],
    "DAI": [
      ["delta", "delta_quote", "transfer_type"],
      ["300", "300", "IN"]
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  // Verify ETH
  assertEquals(result["ETH"].totalBalance, 1.5, "ETH total balance across chains");
  assertEquals(result["ETH"].totalQuote, 3700, "ETH total value");

  // Verify USDC
  assertEquals(result["USDC"].totalBalance, 2000, "USDC total balance");
  assertEquals(result["USDC"].totalQuote, 2000, "USDC total value");

  // Verify DAI
  assertEquals(result["DAI"].totalBalance, 300, "DAI total balance");
  assertEquals(result["DAI"].totalQuote, 300, "DAI total value");

  // Verify chains are tracked
  assertEquals(Object.keys(result["ETH"].chains).length, 2, "ETH should have 2 chains");
  assertEquals(Object.keys(result["USDC"].chains).length, 3, "USDC should have 3 chains");

  Logger.log("✓ testMultipleTokensMultipleChains passed");
}

function testGenerateMultichainBreakdownWithMissingToken() {
  var dedup = {
    "ETH": {
      symbol: "ETH",
      totalBalance: 1,
      totalQuote: 2500,
      chains: {}
    }
  };

  var breakdown = AccountingEngine.generateMultichainBreakdown("USDC", dedup);

  // Should return error message
  assertEquals(breakdown[0][0], "Error", "Should return error row");
  assertEquals(breakdown[1][0], "Token not found in portfolio", "Should have error message");

  Logger.log("✓ testGenerateMultichainBreakdownWithMissingToken passed");
}

function testUnrealizedGainPercentage() {
  var balances = {
    "eth-mainnet": [
      ["contract_ticker_symbol", "balance", "quote"],
      ["ETH", "1", "4000"]       // 1 ETH worth $4000 (doubled)
    ]
  };

  var transfers = {
    "ETH": [
      ["delta", "delta_quote", "transfer_type"],
      ["1", "2000", "IN"]        // Bought 1 ETH at $2000
    ]
  };

  var result = AccountingEngine.deduplicateTokensAcrossChains(balances, transfers);

  assertEquals(result["ETH"].unrealizedGainPct, 100, "Should show 100% gain");
  assertEquals(result["ETH"].unrealizedGain, 2000, "Should show $2000 gain");

  Logger.log("✓ testUnrealizedGainPercentage passed");
}

function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error("Assertion failed: " + message + ". Got " + actual + ", expected " + expected);
  }
}

function runMultichainTests() {
  Logger.log("Running multichain aggregation tests...");

  try {
    testDeduplicateUSDAcrossChains();
    testMultichainPnLWithDifferentCosts();
    testMultichainBreakdown();
    testEmptyChainData();
    testSingleChainBehavior();
    testTokenSymbolNormalization();
    testMultichainWithSales();
    testMultipleTokensMultipleChains();
    testGenerateMultichainBreakdownWithMissingToken();
    testUnrealizedGainPercentage();
    Logger.log("✓ All multichain tests passed!");
  } catch (e) {
    Logger.log("✗ Test failed: " + e.message);
    throw e;
  }
}
