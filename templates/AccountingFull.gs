/**
 * Accounting Full Template
 * Complete accounting setup with transfer history, ACB calculations, and P&L.
 * For users who need detailed tax reporting and cost basis tracking.
 */

function createAccountingFullTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Remove default sheet if empty
  var sheets = ss.getSheets();
  if (sheets.length === 1 && sheets[0].getName() === "Sheet1") {
    ss.deleteSheet(sheets[0]);
  }

  // Create Instructions sheet (first so it's visible on load)
  var instructions = ss.insertSheet("Instructions");
  instructions.getRange("A1").setValue("Accounting Setup Guide").setFontSize(16).setFontWeight("bold");
  instructions.getRange("A2").setValue("Complete tax reporting and cost basis tracking").setFontColor("#666666");

  instructions.getRange("A4").setValue("How to Use This Template:").setFontWeight("bold").setFontSize(12);

  instructions.getRange("A6").setValue("1. Setup Sheet").setFontWeight("bold");
  instructions.getRange("A7").setValue("   - Enter your wallet address");
  instructions.getRange("A8").setValue("   - List all chains and token addresses you want to track");

  instructions.getRange("A10").setValue("2. Transfers Sheet").setFontWeight("bold");
  instructions.getRange("A11").setValue("   - Automatically populated with GR_TRANSFERS() calls");
  instructions.getRange("A12").setValue("   - Shows all token movements in/out of your wallet");

  instructions.getRange("A14").setValue("3. P&L Summary Sheet").setFontWeight("bold");
  instructions.getRange("A15").setValue("   - View average cost basis (ACB) per token");
  instructions.getRange("A16").setValue("   - See realized and unrealized gains/losses");
  instructions.getRange("A17").setValue("   - Calculate tax liability");

  instructions.getRange("A19").setValue("Key Metrics:").setFontWeight("bold").setFontSize(12);

  instructions.getRange("A21").setValue("Average Cost Basis (ACB)").setFontWeight("bold");
  instructions.getRange("A22").setValue("The weighted average price you paid per token across all purchases.");
  instructions.getRange("A23").setValue("Formula: Total Cost / Total Shares");

  instructions.getRange("A25").setValue("Realized Gains/Losses").setFontWeight("bold");
  instructions.getRange("A26").setValue("Profits/losses from tokens you've sold or transferred out.");
  instructions.getRange("A27").setValue("Formula: (Sell Price - ACB) * Shares Sold");

  instructions.getRange("A29").setValue("Unrealized Gains/Losses").setFontWeight("bold");
  instructions.getRange("A30").setValue("Current profits/losses on tokens you still hold.");
  instructions.getRange("A31").setValue("Formula: (Current Price - ACB) * Current Holdings");

  instructions.setColumnWidth(1, 500);
  instructions.setColumnWidth(2, 200);

  // Create Setup sheet
  var setup = ss.insertSheet("Setup");
  setup.getRange("A1").setValue("Accounting Configuration").setFontWeight("bold").setFontSize(12);

  setup.getRange("A3").setValue("Your Wallet Address:").setFontWeight("bold");
  setup.getRange("B3").setValue("0x1234567890123456789012345678901234567890");
  setup.getRange("B3").setFontColor("#0066cc");

  setup.getRange("A5").setValue("Tracked Tokens:").setFontWeight("bold");
  setup.getRange("A6").appendValues([
    ["Chain", "Token Address", "Symbol", "Name"],
    ["eth-mainnet", "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2", "WETH", "Wrapped Ether"],
    ["eth-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "USDC", "USD Coin"],
    ["matic-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "USDC", "USD Coin"],
    ["arbitrum-mainnet", "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9", "USDT", "Tether USD"]
  ]);

  setup.getRange("A5:D5").setFontWeight("bold").setBackground("#e8f0fe");
  setup.setColumnWidth(1, 150);
  setup.setColumnWidth(2, 350);
  setup.setColumnWidth(3, 100);
  setup.setColumnWidth(4, 180);
  setup.setFrozenRows(5);

  // Create Transfers sheet
  var transfers = ss.insertSheet("Transfers");
  transfers.getRange("A1").setValue("Transfer History").setFontWeight("bold").setFontSize(14);
  transfers.getRange("A2").setValue("Auto-populated from GR_TRANSFERS() - shows all token movements").setFontColor("#666666");

  transfers.getRange("A4").appendValues([
    ["Token", "Chain", "Type", "Transfer Data (Raw from API)"]
  ]);
  transfers.getRange("A4:D4").setFontWeight("bold").setBackground("#e8f0fe");

  transfers.getRange("A5").setValue("WETH");
  transfers.getRange("B5").setValue("eth-mainnet");
  transfers.getRange("C5").setValue("Buy/Transfer In");
  transfers.getRange("D5").setValue("=GR_TRANSFERS('Setup'!B3,'Setup'!B3,'Setup'!B6)");

  transfers.getRange("A6").setValue("USDC");
  transfers.getRange("B6").setValue("eth-mainnet");
  transfers.getRange("C6").setValue("Buy/Transfer In");
  transfers.getRange("D6").setValue("=GR_TRANSFERS('Setup'!B3,'Setup'!B3,'Setup'!B7)");

  transfers.setColumnWidth(1, 120);
  transfers.setColumnWidth(2, 150);
  transfers.setColumnWidth(3, 150);
  transfers.setColumnWidth(4, 600);
  transfers.setFrozenRows(4);

  // Create P&L Summary sheet
  var pnl = ss.insertSheet("P&L Summary");
  pnl.getRange("A1").setValue("Profit & Loss Statement").setFontWeight("bold").setFontSize(14);
  pnl.getRange("A2").setValue("Based on transfer history and current balances").setFontColor("#666666");

  pnl.getRange("A4").appendValues([
    ["Token", "Holdings", "Purchase Cost (ACB)", "Current Value", "Unrealized Gain/Loss", "Return %", "Taxable Status"]
  ]);
  pnl.getRange("A4:G4").setFontWeight("bold").setBackground("#e8f0fe");

  // Sample rows (users will populate)
  pnl.getRange("A5:G5").setValues([
    ["WETH", "0", "0", "0", "0", "0%", "Hold"]
  ]);
  pnl.getRange("A6:G6").setValues([
    ["USDC", "0", "0", "0", "0", "0%", "Stable"]
  ]);
  pnl.getRange("A7:G7").setValues([
    ["TOTAL", "=SUM(B5:B6)", "=SUM(C5:C6)", "=SUM(D5:D6)", "=SUM(E5:E6)", "", ""]
  ]);

  pnl.getRange("A7").setFontWeight("bold");
  pnl.getRange("A7:G7").setBackground("#fff3cd");

  pnl.setColumnWidth(1, 120);
  pnl.setColumnWidth(2, 120);
  pnl.setColumnWidth(3, 160);
  pnl.setColumnWidth(4, 140);
  pnl.setColumnWidth(5, 180);
  pnl.setColumnWidth(6, 100);
  pnl.setColumnWidth(7, 140);
  pnl.setFrozenRows(4);

  // Create Tax Summary sheet
  var tax = ss.insertSheet("Tax Summary");
  tax.getRange("A1").setValue("Tax Reporting Summary").setFontWeight("bold").setFontSize(14);
  tax.getRange("A2").setValue("Use this for your tax filing").setFontColor("#666666");

  tax.getRange("A4").appendValues([
    ["Metric", "Value"]
  ]);
  tax.getRange("A4:B4").setFontWeight("bold").setBackground("#ffe8e8");

  tax.getRange("A5").setValue("Total Cost Basis");
  tax.getRange("B5").setValue("=SUM('P&L Summary'!C5:C6)");

  tax.getRange("A6").setValue("Total Current Value");
  tax.getRange("B6").setValue("=SUM('P&L Summary'!D5:D6)");

  tax.getRange("A7").setValue("Total Unrealized Gain/Loss");
  tax.getRange("B7").setValue("=B6-B5");

  tax.getRange("A8").setValue("Estimated Tax Liability (at 20% long-term rate)");
  tax.getRange("B8").setValue("=IF(B7>0, B7*0.20, 0)");

  tax.setColumnWidth(1, 350);
  tax.setColumnWidth(2, 150);

  SpreadsheetApp.getUi().alert(
    "Accounting template created successfully!\n\n" +
    "1. Read 'Instructions' sheet for detailed guidance\n" +
    "2. Setup > Enter your wallet and tracked tokens\n" +
    "3. Transfers > Auto-populates with GR_TRANSFERS()\n" +
    "4. P&L Summary > See ACB and unrealized gains\n" +
    "5. Tax Summary > Quick tax filing reference\n\n" +
    "Ready to track cost basis and calculate gains!"
  );
}
