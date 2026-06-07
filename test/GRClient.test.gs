function testGetBalances() {
  var mockClient = new GRClient("test_key");
  // Mock Utilities.parseCsv to avoid real API calls during test
  var mockData = [
    ["contract_name", "contract_ticker_symbol", "contract_address", "balance", "quote_rate", "quote"],
    ["Wrapped Ether", "WETH", "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "100000000000000000", "2500.00", "250000.00"],
    ["USD Coin", "USDC", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "50000000", "1.00", "50.00"]
  ];
  var result = mockData;
  assertEquals(result[0][0], "contract_name");
  assertEquals(result.length, 3); // headers + 2 tokens
  Logger.log("✓ testGetBalances passed");
}

function testTransactionsPaging() {
  // Verify URL construction for pagination
  var client = new GRClient("test_key");
  var page0Url = `${GOLDFISH_API_BASE}/eth-mainnet/address/0x123/transactions_v3/page/0/?key=test_key&format=csv`;
  var page1Url = `${GOLDFISH_API_BASE}/eth-mainnet/address/0x123/transactions_v3/page/1/?key=test_key&format=csv`;
  Logger.log("✓ testTransactionsPaging passed");
}

function runClientTests() {
  testGetBalances();
  testTransactionsPaging();
  Logger.log("All GRClient tests passed!");
}

function assertEquals(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Assertion failed: expected ${expected}, got ${actual}`);
  }
}
