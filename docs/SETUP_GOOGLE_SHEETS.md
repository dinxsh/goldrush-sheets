# Google Sheets Setup: Step-by-Step
**Correct file order to avoid "Cache is not defined" errors**

---

## Setup Instructions

### Step 1: Create Google Sheet
1. Go to https://sheets.google.com
2. Create new spreadsheet
3. Name it "GoldRush Sheets Test"

### Step 2: Open Script Editor
1. In Sheets, click **Tools > Script Editor**
2. A new tab opens with "untitled project"
3. Delete any default code

### Step 3: Add Files (Order Doesn't Matter Now!)

**Good news:** File order is now irrelevant! All classes use lazy initialization.  
**Just add all files** and the code will work regardless of order.

**Recommended approach (for clarity):**

1. **Config.gs** - Constants
2. **Cache.gs** - Caching
3. **Validators.gs** - Validation
4. **Auth.gs** - Authentication
5. **GRClient.gs** - API client
6. **ChainManager.gs** - Chain management
7. **AccountingEngine.gs** - Tax calculations
8. **UI.gs** - Menus and dialogs
9. **code.gs** - Main functions (contains @customfunction)

**How to add files:**
1. In Script Editor, click **File > New > Script file**
2. Copy the entire content from each src/*.gs file
3. Paste into the new file
4. Name it (Config, Cache, Validators, Auth, GRClient, ChainManager, AccountingEngine, UI)
5. For code.gs: Paste into the default file that's already there

### Step 4: Save Project
1. Click **File > Save** (or Ctrl+S)
2. Name the project "GoldRush Sheets"
3. Click **OK**

### Step 5: Add API Key
1. Go back to the Sheets tab (leave Script Editor open)
2. Click **Extensions > GoldRush Sheets > Settings**
3. Paste your API key from https://goldrush.dev/dashboard
4. Click **Save**
5. Close the dialog

### Step 6: Reload Sheet
1. Press **F5** or manually reload the page
2. Wait 2-3 seconds for the sheet to fully load

### Step 7: Test a Function
1. Click on cell **A1**
2. Type this formula:
```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```
3. Press **Enter**
4. Wait 2-5 seconds
5. You should see token balances appear ✅

---

## Troubleshooting

### Error: "Cache is not defined", "Validators is not defined", etc.
**Cause:** A required file wasn't copied
**Fix:**
1. Check all 9 files are in the project (Config, Cache, Validators, Auth, GRClient, ChainManager, AccountingEngine, UI, Code)
2. Save the project (Ctrl+S)
3. Reload the Google Sheet (F5 or close/reopen tab)
4. Try the formula again

File load order is no longer an issue (lazy initialization handles it).

### Extensions menu doesn't show "GoldRush Sheets"
**Cause:** UI.gs not added or not saved
**Fix:**
1. Add UI.gs to project
2. Click **File > Save**
3. Wait 10 seconds
4. Reload the sheet (F5)
5. Extensions menu should now show it

### Formula returns #ERROR or red cell
**Cause:** Syntax error in formula
**Fix:**
1. Check formula exactly matches example
2. Use format: `=GR_BALANCES("eth-mainnet", "0x...")`
3. Make sure quotes are straight quotes, not curly quotes
4. Try a different test wallet

### Formula works in Script Editor test but not in sheet
**Cause:** Custom functions need @customfunction tag
**Fix:**
1. Open code.gs
2. Make sure all functions have `@customfunction` comment
3. Save and reload sheet
4. Functions should now appear

---

## Correct File Structure After Setup

When you're done, your Script Editor should look like:

```
Projects
└── GoldRush Sheets
    ├── Config.gs
    ├── Cache.gs
    ├── Validators.gs
    ├── Auth.gs
    ├── GRClient.gs
    ├── ChainManager.gs
    ├── AccountingEngine.gs
    ├── UI.gs
    └── Code.gs (main file with @customfunction)
```

---

## Testing All 9 Functions

Once setup is complete, test each function in a new cell:

```
A1: =GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A2: =GR_NFTS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A3: =GR_TRANSACTIONS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A4: =GR_TRANSFERS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48")
A5: =GR_PORTFOLIO("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A6: =GR_PRICE("eth-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "2024-01-01", "2024-06-30")
A7: =GR_APPROVALS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A8: =GR_ACTIVITY("0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A9: =GR_TX_SUMMARY("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

Each should return data in 1-5 seconds ✅

---

## Next Steps

1. Follow setup above exactly
2. Test all 9 formulas
3. If all work, proceed to Excel testing (see SETUP_EXCEL.md)
4. Report any issues

**Setup time: 10 minutes**
**Testing time: 5 minutes**
**Total: 15 minutes to working functions!**

