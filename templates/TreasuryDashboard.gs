/**
 * Treasury Dashboard Template
 * Multichain portfolio view with aggregated balances across all supported chains.
 * Perfect for organizations tracking multi-chain holdings.
 */

function createTreasuryDashboardTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Remove default sheet if empty
  var sheets = ss.getSheets();
  if (sheets.length === 1 && sheets[0].getName() === "Sheet1") {
    ss.deleteSheet(sheets[0]);
  }

  // Create Dashboard cover sheet
  var cover = ss.insertSheet("Dashboard");
  cover.getRange("A1").setValue("Treasury Dashboard").setFontSize(20).setFontWeight("bold");
  cover.getRange("A2").setValue("Multichain Portfolio Overview").setFontSize(12).setFontColor("#666666");

  cover.getRange("A4").setValue("Wallet Address:").setFontWeight("bold");
  cover.getRange("B4").setValue("0x1234567890123456789012345678901234567890");

  cover.getRange("A6").setValue("Total Portfolio Value (USD):").setFontWeight("bold");
  cover.getRange("B6").setValue("=SUM('Consolidated Assets'!C:C)").setFontWeight("bold").setFontSize(14);

  cover.getRange("A8").setValue("Quick Links:").setFontWeight("bold");
  cover.getRange("A9").setValue("- Go to 'By Chain' for chain-specific breakdowns");
  cover.getRange("A10").setValue("- See 'Consolidated Assets' for all holdings");
  cover.getRange("A11").setValue("- Check 'NFTs' for NFT portfolio");

  cover.setColumnWidth(1, 300);
  cover.setColumnWidth(2, 400);

  // Create By Chain sheet
  var byChain = ss.insertSheet("By Chain");
  byChain.getRange("A1").setValue("Holdings by Chain").setFontWeight("bold").setFontSize(14);
  byChain.getRange("A3").appendValues([
    ["Chain", "Balances"]
  ]);
  byChain.getRange("A3:B3").setFontWeight("bold").setBackground("#e8f0fe");
  byChain.getRange("A4").setValue("Ethereum");
  byChain.getRange("B4").setValue("=GR_BALANCES(\"eth-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A5").setValue("Polygon");
  byChain.getRange("B5").setValue("=GR_BALANCES(\"matic-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A6").setValue("Arbitrum");
  byChain.getRange("B6").setValue("=GR_BALANCES(\"arbitrum-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A7").setValue("Base");
  byChain.getRange("B7").setValue("=GR_BALANCES(\"base-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A8").setValue("Optimism");
  byChain.getRange("B8").setValue("=GR_BALANCES(\"optimism-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A9").setValue("BSC");
  byChain.getRange("B9").setValue("=GR_BALANCES(\"bsc-mainnet\",'Dashboard'!B4)");
  byChain.getRange("A10").setValue("Avalanche");
  byChain.getRange("B10").setValue("=GR_BALANCES(\"avalanche-mainnet\",'Dashboard'!B4)");

  byChain.setColumnWidth(1, 150);
  byChain.setColumnWidth(2, 800);
  byChain.setFrozenRows(3);

  // Create Consolidated Assets sheet
  var assets = ss.insertSheet("Consolidated Assets");
  assets.getRange("A1").setValue("All Assets (Aggregated)").setFontWeight("bold").setFontSize(14);
  assets.getRange("A2").setValue("Holdings across all connected chains").setFontColor("#666666");

  assets.getRange("A4").appendValues([
    ["Token", "Symbol", "Total Balance", "USD Value", "Chain Sources"]
  ]);
  assets.getRange("A4:E4").setFontWeight("bold").setBackground("#e8f0fe");

  // Sample rows (users will populate)
  assets.getRange("A5").setValue("Wrapped Ether");
  assets.getRange("B5").setValue("WETH");
  assets.getRange("C5").setValue("=SUMIF('By Chain'!A:A,\"Ethereum\",1)");
  assets.getRange("D5").setValue("0");
  assets.getRange("E5").setValue("Ethereum");

  assets.setColumnWidth(1, 180);
  assets.setColumnWidth(2, 100);
  assets.setColumnWidth(3, 150);
  assets.setColumnWidth(4, 150);
  assets.setColumnWidth(5, 200);
  assets.setFrozenRows(4);

  // Create NFTs sheet
  var nfts = ss.insertSheet("NFTs");
  nfts.getRange("A1").setValue("NFT Holdings").setFontWeight("bold").setFontSize(14);
  nfts.getRange("A3").appendValues([
    ["Collection", "Count", "Value (Estimate)"]
  ]);
  nfts.getRange("A3:C3").setFontWeight("bold").setBackground("#e8f0fe");
  nfts.getRange("A4").setValue("(Populate using GR_NFTS)");
  nfts.getRange("A4").setFontColor("#999999");

  nfts.setColumnWidth(1, 250);
  nfts.setColumnWidth(2, 150);
  nfts.setColumnWidth(3, 180);
  nfts.setFrozenRows(3);

  SpreadsheetApp.getUi().alert(
    "Treasury Dashboard created successfully!\n\n" +
    "1. Edit wallet address in the Dashboard sheet\n" +
    "2. Holdings will auto-populate from all chains\n" +
    "3. See 'By Chain' for chain-specific breakdowns\n" +
    "4. Check 'Consolidated Assets' to merge tokens across chains\n\n" +
    "Estimated API calls: 7 per refresh"
  );
}
