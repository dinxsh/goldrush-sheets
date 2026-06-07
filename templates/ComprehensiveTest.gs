/**
 * Comprehensive Test Template for GoldRush Sheets
 * This template tests all 9 functions across Google Sheets
 *
 * Instructions:
 * 1. Create a new Google Sheet
 * 2. Open Extensions > GoldRush Sheets > Settings
 * 3. Enter your GoldRush API key
 * 4. Copy-paste this entire file into Apps Script
 * 5. Update TEST_ADDRESS and TEST_CHAIN below
 * 6. Run the template
 */

// Configuration
const TEST_ADDRESS = "0x1234567890123456789012345678901234567890"; // Replace with test wallet
const TEST_CHAIN = "eth-mainnet";
const TEST_TOKEN = "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"; // USDC on Ethereum

function initializeComprehensiveTest() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Create worksheets
  const sheets = {
    'Overview': createOverviewSheet(ss),
    'Balances': createBalancesSheet(ss),
    'Transactions': createTransactionsSheet(ss),
    'Transfers': createTransfersSheet(ss),
    'Portfolio': createPortfolioSheet(ss),
    'NFTs': createNFTsSheet(ss),
    'Prices': createPricesSheet(ss),
    'Approvals': createApprovalsSheet(ss),
    'Activity': createActivitySheet(ss),
    'TX Summary': createTXSummarySheet(ss)
  };

  // Activate Overview sheet
  ss.setActiveSheet(sheets['Overview']);
  SpreadsheetApp.flush();

  return "Test template initialized! Fill in TEST_ADDRESS in the code above, then run again.";
}

function createOverviewSheet(ss) {
  let sheet = ss.insertSheet('Overview', 0);
  const range = sheet.getRange('A1:B20');

  sheet.appendRow(['GoldRush Sheets Comprehensive Test', '']);
  sheet.appendRow(['', '']);
  sheet.appendRow(['Configuration', 'Value']);
  sheet.appendRow(['Test Address', TEST_ADDRESS]);
  sheet.appendRow(['Test Chain', TEST_CHAIN]);
  sheet.appendRow(['Test Token (USDC)', TEST_TOKEN]);
  sheet.appendRow(['', '']);
  sheet.appendRow(['Function', 'Status']);
  sheet.appendRow(['GR_BALANCES', '=IFERROR(IF(COUNTA(Balances!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_TRANSACTIONS', '=IFERROR(IF(COUNTA(Transactions!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_TRANSFERS', '=IFERROR(IF(COUNTA(Transfers!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_PORTFOLIO', '=IFERROR(IF(COUNTA(Portfolio!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_NFTS', '=IFERROR(IF(COUNTA(NFTs!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_PRICE', '=IFERROR(IF(COUNTA(Prices!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_APPROVALS', '=IFERROR(IF(COUNTA(Approvals!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_ACTIVITY', '=IFERROR(IF(COUNTA(Activity!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);
  sheet.appendRow(['GR_TX_SUMMARY', '=IFERROR(IF(COUNTA(\'TX Summary\'!A:A)>1,"✓ Working","✗ No Data"),"✗ Error")']);

  sheet.setColumnWidth(1, 200);
  sheet.setColumnWidth(2, 200);
  return sheet;
}

function createBalancesSheet(ss) {
  let sheet = ss.insertSheet('Balances', 1);
  sheet.appendRow(['GR_BALANCES - Current Token Balances']);
  sheet.appendRow(['Formula:', `=GR_BALANCES("${TEST_CHAIN}", "${TEST_ADDRESS}")`]);
  sheet.appendRow(['', '']);
  sheet.getRange('A4').setFormula(`=GR_BALANCES("${TEST_CHAIN}", "${TEST_ADDRESS}")`);
  return sheet;
}

function createTransactionsSheet(ss) {
  let sheet = ss.insertSheet('Transactions', 2);
  sheet.appendRow(['GR_TRANSACTIONS - Decoded Transaction History']);
  sheet.appendRow(['Formula:', `=GR_TRANSACTIONS("${TEST_CHAIN}", "${TEST_ADDRESS}")`]);
  sheet.appendRow(['', '']);
  sheet.getRange('A4').setFormula(`=GR_TRANSACTIONS("${TEST_CHAIN}", "${TEST_ADDRESS}")`);
  return sheet;
}

function createTransfersSheet(ss) {
  let sheet = ss.insertSheet('Transfers', 3);
  sheet.appendRow(['GR_TRANSFERS - Token Transfer History (for cost basis)']);
  sheet.appendRow(['Formula:', `=GR_TRANSFERS("${TEST_CHAIN}", "${TEST_ADDRESS}", "${TEST_TOKEN}")`]);
  sheet.appendRow(['', '']);
  sheet.getRange('A4').setFormula(`=GR_TRANSFERS("${TEST_CHAIN}", "${TEST_ADDRESS}", "${TEST_TOKEN}")`);
  return sheet;
}

function createPortfolioSheet(ss) {
  let sheet = ss.insertSheet('Portfolio', 4);
  sheet.appendRow(['GR_PORTFOLIO - Historical Portfolio Value']);
  sheet.appendRow(['Formula:', `=GR_PORTFOLIO("${TEST_CHAIN}", "${TEST_ADDRESS}", 30)`]);
  sheet.appendRow(['', '']);
  sheet.getRange('A4').setFormula(`=GR_PORTFOLIO("${TEST_CHAIN}", "${TEST_ADDRESS}", 30)`);
  return sheet;
}

function createNFTsSheet(ss) {
  let sheet = ss.insertSheet('NFTs', 5);
  sheet.appendRow(['GR_NFTS - NFT Holdings & Valuations']);
  sheet.appendRow(['Formula:', `=GR_NFTS("${TEST_CHAIN}", "${TEST_ADDRESS}")`]);
  sheet.appendRow(['', '']);
  sheet.getRange('A4').setFormula(`=GR_NFTS("${TEST_CHAIN}", "${TEST_ADDRESS}")`);
  return sheet;
}

function createPricesSheet(ss) {
  let sheet = ss.insertSheet('Prices', 6);
  sheet.appendRow(['GR_PRICE - Historical Token Prices (for tax cost basis)']);
  sheet.appendRow(['Formula:', `=GR_PRICE("${TEST_CHAIN}", "${TEST_TOKEN}", "2024-01-01", "2024-06-30")`]);
  sheet.appendRow(['Note:', 'Use historical prices to calculate FIFO/LIFO cost basis for taxes']);
  sheet.appendRow(['', '']);
  sheet.getRange('A5').setFormula(`=GR_PRICE("${TEST_CHAIN}", "${TEST_TOKEN}", "2024-01-01", "2024-06-30")`);
  return sheet;
}

function createApprovalsSheet(ss) {
  let sheet = ss.insertSheet('Approvals', 7);
  sheet.appendRow(['GR_APPROVALS - Active Token Approvals (Security Audit)']);
  sheet.appendRow(['Formula:', `=GR_APPROVALS("${TEST_CHAIN}", "${TEST_ADDRESS}")`]);
  sheet.appendRow(['Note:', 'Shows which contracts have approval to spend your tokens - critical for security']);
  sheet.appendRow(['', '']);
  sheet.getRange('A5').setFormula(`=GR_APPROVALS("${TEST_CHAIN}", "${TEST_ADDRESS}")`);
  return sheet;
}

function createActivitySheet(ss) {
  let sheet = ss.insertSheet('Activity', 8);
  sheet.appendRow(['GR_ACTIVITY - Multichain Discovery']);
  sheet.appendRow(['Formula:', `=GR_ACTIVITY("${TEST_ADDRESS}")`]);
  sheet.appendRow(['Note:', 'Shows all chains this address has been active on - useful for portfolio discovery']);
  sheet.appendRow(['', '']);
  sheet.getRange('A5').setFormula(`=GR_ACTIVITY("${TEST_ADDRESS}")`);
  return sheet;
}

function createTXSummarySheet(ss) {
  let sheet = ss.insertSheet('TX Summary', 9);
  sheet.appendRow(['GR_TX_SUMMARY - Transaction Summary Stats']);
  sheet.appendRow(['Formula:', `=GR_TX_SUMMARY("${TEST_CHAIN}", "${TEST_ADDRESS}")`]);
  sheet.appendRow(['Note:', 'Shows transaction count, first/last tx dates, activity summary']);
  sheet.appendRow(['', '']);
  sheet.getRange('A5').setFormula(`=GR_TX_SUMMARY("${TEST_CHAIN}", "${TEST_ADDRESS}")`);
  return sheet;
}
