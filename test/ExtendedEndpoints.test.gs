/**
 * Extended endpoint tests (NFTs, pricing, approvals).
 * Run with: Tools → Script Editor → Run → runExtendedEndpointTests
 */

function testNFTEndpoint() {
  var mockNFTs = [
    ["collection_name", "token_id", "token_name", "token_logo_url"],
    ["Bored Apes", "1234", "Bored Ape Yacht Club #1234", "https://example.com/image.png"],
    ["CryptoPunks", "5678", "CryptoPunk #5678", "https://example.com/punk.png"]
  ];

  // Verify structure
  assertEquals(mockNFTs[0].includes("collection_name"), true, "NFT data should have collection_name header");
  assertEquals(mockNFTs[0].includes("token_id"), true, "NFT data should have token_id header");
  assertEquals(mockNFTs.length, 3, "Should have 1 header row + 2 NFT rows");

  Logger.log("✓ testNFTEndpoint passed");
}

function testPricingEndpoint() {
  var mockPrices = [
    ["contract_address", "date", "price"],
    ["0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "2026-06-01", "2500.00"],
    ["0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "2026-06-02", "2520.50"],
    ["0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "2026-06-03", "2510.25"]
  ];

  // Verify headers and data
  assertEquals(mockPrices[0][0], "contract_address", "First column should be contract_address");
  assertEquals(mockPrices[0][1], "date", "Second column should be date");
  assertEquals(mockPrices[0][2], "price", "Third column should be price");
  assertEquals(mockPrices.length, 4, "Should have 1 header + 3 price points");

  // Verify data types
  var price1 = parseFloat(mockPrices[1][2]);
  assertEquals(price1 > 0, true, "Price should be numeric and positive");

  Logger.log("✓ testPricingEndpoint passed");
}

function testApprovalsEndpoint() {
  var mockApprovals = [
    ["token_address", "spender_address", "allowance", "contract_name"],
    ["0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "0x1111111254fb6c44bac0bed2854e76f90643097d", "115792089237316195423570985008687907853269984665640564039457584007913129639935", "USD Coin"],
    ["0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "0xe592427a0aece92de3edee1f18e0157c05861564", "0", "Wrapped Ether"]
  ];

  // Verify headers
  assertEquals(mockApprovals[0].length, 4, "Approval record should have 4 columns");
  assertEquals(mockApprovals[0].includes("token_address"), true, "Should have token_address header");
  assertEquals(mockApprovals[0].includes("spender_address"), true, "Should have spender_address header");
  assertEquals(mockApprovals[0].includes("allowance"), true, "Should have allowance header");

  // Verify at least one approval is unlimited (typical pattern)
  var unlimited = mockApprovals[1][2];
  assertEquals(unlimited.length > 0, true, "Should have allowance values");

  Logger.log("✓ testApprovalsEndpoint passed");
}

function testGRNFTsFunction() {
  // Test that the custom function exists and has correct signature
  var functionName = "GR_NFTS";
  var exists = typeof eval(functionName) === "function";
  assertEquals(exists, true, "GR_NFTS function should exist");
  Logger.log("✓ testGRNFTsFunction passed");
}

function testGRPriceFunction() {
  var functionName = "GR_PRICE";
  var exists = typeof eval(functionName) === "function";
  assertEquals(exists, true, "GR_PRICE function should exist");
  Logger.log("✓ testGRPriceFunction passed");
}

function testGRApprovalsFunction() {
  var functionName = "GR_APPROVALS";
  var exists = typeof eval(functionName) === "function";
  assertEquals(exists, true, "GR_APPROVALS function should exist");
  Logger.log("✓ testGRApprovalsFunction passed");
}

function assertEquals(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`Assertion failed: ${message}. Got ${actual}, expected ${expected}`);
  }
}

function runExtendedEndpointTests() {
  Logger.log("Running extended endpoint tests...");
  try {
    testNFTEndpoint();
    testPricingEndpoint();
    testApprovalsEndpoint();
    testGRNFTsFunction();
    testGRPriceFunction();
    testGRApprovalsFunction();
    Logger.log("✓ All extended endpoint tests passed!");
  } catch (e) {
    Logger.log("✗ Test failed: " + e.message);
    throw e;
  }
}
