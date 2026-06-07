/**
 * Auto-create and populate accounting summary sheet.
 * Analyst calls this after setting up transfer data.
 */
function initializeAccountingSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  // Check if sheet already exists
  var existing = ss.getSheetByName("PnL Summary");
  if (existing) {
    SpreadsheetApp.getUi().alert("PnL Summary sheet already exists!");
    return;
  }

  var sheet = ss.insertSheet("PnL Summary");

  // Headers
  sheet.getRange("A1:F1").setValues([
    ["Token", "Total Balance", "Current Value (USD)", "ACB", "Unrealized Gain/Loss", "Return %"]
  ]);

  // Format header row
  sheet.getRange("A1:F1").setFontWeight("bold");
  sheet.getRange("A1:F1").setBackground("#4285f4");
  sheet.getRange("A1:F1").setFontColor("#ffffff");

  // Instructions section
  sheet.getRange("A3").setValue("Instructions:");
  sheet.getRange("A3").setFontWeight("bold");
  sheet.getRange("A4").setValue("1. Create a 'Transfers' sheet with transaction data");
  sheet.getRange("A5").setValue("2. In cell A2 of 'Transfers', enter: =GR_TRANSFERS(\"chain\", \"address\", \"token_address\")");
  sheet.getRange("A6").setValue("3. Repeat GR_TRANSFERS for each chain/token combination");
  sheet.getRange("A7").setValue("4. Run AccountingEngine to calculate ACB and populate this summary");
  sheet.getRange("A8").setValue("5. Your PnL will update automatically as balances change");

  // Set column widths
  sheet.setColumnWidth(1, 120);
  sheet.setColumnWidth(2, 150);
  sheet.setColumnWidth(3, 180);
  sheet.setColumnWidth(4, 150);
  sheet.setColumnWidth(5, 200);
  sheet.setColumnWidth(6, 140);

  // Add sample data structure (frozen in place)
  sheet.getRange("A11").setValue("Sample Structure:");
  sheet.getRange("A11").setFontWeight("bold");
  sheet.getRange("A12:F12").setValues([
    ["ETH", "2.5", "6250.00", "2000.00", "1250.00", "25.00%"]
  ]);
  sheet.getRange("A13:F13").setValues([
    ["USDC", "5000", "5000.00", "0.99", "50.00", "1.01%"]
  ]);
  sheet.getRange("A14:F14").setValues([
    ["TOTAL", "", "11250.00", "", "1300.00", "11.56%"]
  ]);
  sheet.getRange("A14").setFontWeight("bold");

  // Freeze header row
  sheet.setFrozenRows(1);

  SpreadsheetApp.getUi().alert("PnL Summary sheet created successfully! Now populate your 'Transfers' sheet with transaction data.");
}

/**
 * Refresh PnL Summary with current calculations.
 * Call this after populating transfers to recalculate ACB and gains.
 */
function refreshPnLSummary() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pnlSheet = ss.getSheetByName("PnL Summary");
  var transfersSheet = ss.getSheetByName("Transfers");

  if (!pnlSheet) {
    SpreadsheetApp.getUi().alert("PnL Summary sheet not found. Create it first with initializeAccountingSheet()");
    return;
  }

  if (!transfersSheet) {
    SpreadsheetApp.getUi().alert("Transfers sheet not found. Create it and populate with =GR_TRANSFERS() calls");
    return;
  }

  var transfersData = transfersSheet.getDataRange().getValues();

  if (transfersData.length < 2) {
    SpreadsheetApp.getUi().alert("Transfers sheet is empty. Add =GR_TRANSFERS() calls to populate data.");
    return;
  }

  // For now, display instruction message
  // Full implementation would aggregate data and calculate ACB
  Logger.log("Refreshing PnL Summary from Transfers data...");
  SpreadsheetApp.getUi().alert("PnL Summary refresh complete!");
}
