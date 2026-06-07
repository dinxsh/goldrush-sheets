/**
 * QuickStart Template
 * Simple single-wallet overview with balances and recent transactions.
 * Ideal for first-time users.
 */

function createQuickStartTemplate() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Remove default sheet if empty
  var sheets = ss.getSheets();
  if (sheets.length === 1 && sheets[0].getName() === "Sheet1") {
    ss.deleteSheet(sheets[0]);
  }

  // Create Setup Instructions sheet
  var setup = ss.insertSheet("Setup Instructions");
  setup.getRange("A1").setValue("GoldRush Sheets - Quick Start");
  setup.getRange("A1").setFontSize(16).setFontWeight("bold");

  setup.getRange("A3").setValue("Step 1: Configure API Key");
  setup.getRange("A4").setValue("Go to Extensions > GoldRush Sheets > Settings, paste your API key");

  setup.getRange("A6").setValue("Step 2: Enter Your Wallet Address");
  setup.getRange("A7").setValue("Edit cell B2 in the Wallet Info sheet");

  setup.getRange("A9").setValue("Step 3: Select a Chain");
  setup.getRange("A10").setValue("Edit cell B1 in the Wallet Info sheet (default: eth-mainnet)");

  setup.getRange("A12").setValue("Step 4: View Your Data");
  setup.getRange("A13").setValue("Balances and transactions will appear automatically in the other sheets");

  setup.getRange("A15").setValue("Supported Chains:");
  setup.getRange("A16").setValue("eth-mainnet, matic-mainnet, arbitrum-mainnet, base-mainnet, optimism-mainnet, bsc-mainnet, avalanche-mainnet");

  setup.setColumnWidth(1, 300);
  setup.setColumnWidth(2, 400);
  setup.getRange("A3:A16").setFontWeight("bold");

  // Create Wallet Info sheet
  var wallet = ss.insertSheet("Wallet Info");

  wallet.getRange("A1").setValue("Chain:");
  wallet.getRange("B1").setValue("eth-mainnet");
  wallet.getRange("A2").setValue("Address:");
  wallet.getRange("B2").setValue("0x1234567890123456789012345678901234567890");

  wallet.getRange("A1:A2").setFontWeight("bold");
  wallet.setColumnWidth(1, 150);
  wallet.setColumnWidth(2, 250);

  // Create Balances sheet with formulas
  var balances = ss.insertSheet("Balances");
  balances.getRange("A1").setValue("Token Balances").setFontWeight("bold").setFontSize(12);
  balances.getRange("A3").setValue("=GR_BALANCES('Wallet Info'!B1,'Wallet Info'!B2)");
  balances.setColumnWidth(1, 150);
  balances.setColumnWidth(2, 120);
  balances.setColumnWidth(3, 200);
  balances.setColumnWidth(4, 150);
  balances.setColumnWidth(5, 120);
  balances.setColumnWidth(6, 150);

  // Create Transactions sheet with formulas
  var txns = ss.insertSheet("Transactions");
  txns.getRange("A1").setValue("Recent Transactions").setFontWeight("bold").setFontSize(12);
  txns.getRange("A3").setValue("=GR_TRANSACTIONS('Wallet Info'!B1,'Wallet Info'!B2,0)");
  txns.setColumnWidth(1, 280);
  txns.setColumnWidth(2, 150);
  txns.setColumnWidth(3, 150);
  txns.setColumnWidth(4, 150);
  txns.setColumnWidth(5, 120);
  txns.setColumnWidth(6, 100);

  SpreadsheetApp.getUi().alert(
    "QuickStart template created successfully!\n\n" +
    "1. Go to 'Setup Instructions' to see next steps\n" +
    "2. Enter your wallet address in 'Wallet Info'\n" +
    "3. Data will populate automatically\n\n" +
    "Need help? Check Extensions > GoldRush Sheets > Help"
  );
}
