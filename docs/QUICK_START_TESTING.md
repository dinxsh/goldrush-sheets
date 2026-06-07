# GoldRush Sheets: Quick Start Testing (15 Minutes)
**Get both Google Sheets and Excel working in under 15 minutes**

---

## ⚡ 5-Minute Google Sheets Test

### Step 1: Create Sheet (1 min)
1. Go to https://sheets.google.com
2. Create new spreadsheet: "GoldRush Test"
3. Open **Tools > Script Editor**

### Step 2: Copy Code (2 min)
In Script Editor, paste ALL code files in this order:
```
1. src/Config.gs
2. src/Cache.gs
3. src/Validators.gs
4. src/Auth.gs
5. src/GRClient.gs
6. src/ChainManager.gs
7. src/AccountingEngine.gs
8. src/UI.gs
9. src/code.gs (LAST - contains @customfunction)
```

### Step 3: Add API Key (1 min)
1. Back to Sheets
2. Click **Extensions > GoldRush Sheets > Settings**
3. Paste API key from https://goldrush.dev/dashboard
4. Click **Save**
5. Reload sheet

### Step 4: Test Functions (1 min)
In cell A1, paste each formula and press Enter:

```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```
✅ Should return token balances in 2-4 seconds

**More tests:**
```
A2: =GR_ACTIVITY("0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A3: =GR_APPROVALS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A4: =GR_NFTS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A5: =GR_PRICE("eth-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "2024-01-01", "2024-06-30")
A6: =GR_TX_SUMMARY("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Result:** All cells should have data (no red errors) ✅

---

## ⚡ 5-Minute Excel Test

### Prerequisites
- Excel installed (Desktop or Online)
- Same GoldRush API key

### Step 1: Create Workbook (1 min)
**Desktop:**
- Open Excel
- Create blank workbook
- Save as "GoldRush Test"

**Online:**
- Go to https://office.com
- New > Blank workbook
- Name it "GoldRush Test"

### Step 2: Set Up Custom Functions (2 min)
**Desktop Only:**
1. Click **Insert > Get Add-ins**
2. Search for "GoldRush Sheets"
3. Click Add/Install
4. Task Pane opens on right

**Online:**
- Same process (uses web version)

### Step 3: Configure API Key (1 min)
1. In Task Pane, click **Settings**
2. Paste API key
3. Click **Save**
4. Formulas now work

### Step 4: Test Function (1 min)
In cell A1, type:
```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

Press Enter → Should return data in 3-5 seconds

**Test others:**
```
A2: =GR_ACTIVITY("0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A3: =GR_APPROVALS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
A4: =GR_NFTS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Result:** All working ✅

---

## 📋 Full Test Checklist (9 Functions)

Copy the formula, paste in cell, press Enter. Each should return data in <5 seconds.

### Portfolio Functions ✓
- [ ] `=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = contract_name, ticker, balance, quote
  
- [ ] `=GR_NFTS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = contract_name, balance, floor_price_quote
  
- [ ] `=GR_TRANSACTIONS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = tx_hash, block_signed_at, from, to, value
  
- [ ] `=GR_TRANSFERS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48")`
  - Expected: Columns = tx_hash, block_signed_at, delta, delta_quote
  
- [ ] `=GR_PORTFOLIO("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = date, holdings_quote (one row per day)

### Tax Functions ✓
- [ ] `=GR_PRICE("eth-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "2024-01-01", "2024-06-30")`
  - Expected: Columns = date, price (one row per day)

### Security Functions ✓
- [ ] `=GR_APPROVALS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = token_address, spender, allowance, value_at_risk

### New Functions ✓
- [ ] `=GR_ACTIVITY("0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = chain_name, first_seen_at, last_seen_at
  
- [ ] `=GR_TX_SUMMARY("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")`
  - Expected: Columns = metric, value (transaction stats)

**All 9 working? You're done!** ✅

---

## Troubleshooting (If Something Fails)

### Error: "No API key found"
**Fix:**
1. Settings > Paste API key again
2. Make sure it's from https://goldrush.dev/dashboard (not old key)
3. Reload sheet/workbook

### Error: "Invalid address"
**Fix:**
- Use format: `0x742d35...` (starts with 0x)
- OR use ENS: `vitalik.eth`

### Error: "Address may not exist on this chain"
**Fix:**
- Address is valid but has NO activity on that chain
- Use `=GR_ACTIVITY(address)` to find active chains
- Try a different chain

### Formula takes >10 seconds
**Fix:**
- First call can be slow (2-5s normal)
- Second call is fast (<100ms cached)
- If consistently slow, check internet connection

### Nothing happens when I click Settings
**Fix (Google Sheets):**
- Make sure you clicked Extensions > GoldRush Sheets
- If not showing, check Script Editor is saved (Ctrl+S)
- Reload the sheet

**Fix (Excel):**
- Task Pane should appear automatically
- If not, click Insert > Get Add-ins > GoldRush Sheets

### Formula returns empty cells or #ERROR
**Fix:**
1. Check formula syntax exactly matches examples
2. Check address format (0x... or ENS name)
3. Check chain name (eth-mainnet, not ethereum)
4. Check API key is valid (not expired)
5. Try again in 30 seconds (might be API delay)

---

## Visual Verification

After all 9 tests pass, you should see:

**Google Sheets:**
- Sheet with 9 rows of formulas
- Each row has data (headers + data rows)
- No red error cells
- Formulas took 1-5 seconds to complete

**Excel:**
- Cells show data
- No #NAME? errors
- Formulas took 2-10 seconds
- Same data appears as Google Sheets

---

## Next: Build Something Real

Once all 9 functions work, try these templates:

### 1. Quick Portfolio (5 min)
```
Cell A1: =GR_BALANCES("eth-mainnet", "0x742d...")
Cell A2: =GR_NFTS("eth-mainnet", "0x742d...")

Then: 
B1 = SUM(C1:C500) [sum all balances]
B2 = SUM(C2:C500) [sum all NFT values]
B3 = B1 + B2 [total portfolio]

Result: Your total net worth in B3
```

### 2. Security Audit (2 min)
```
Cell A1: =GR_APPROVALS("eth-mainnet", "0x742d...")

Then:
- Look for HIGH risk_factor
- Alert if value_at_risk > 10000
- Check if spender is legitimate protocol

Result: Know which contracts can spend your tokens
```

### 3. Tax Report (5 min)
```
Cell A1: =GR_TRANSFERS("eth-mainnet", "0x742d...", "0xUSDC")
Cell B1: =GR_PRICE("eth-mainnet", "0xUSDC", "2024-01-01", "2024-12-31")

Then: Use AccountingEngine to calculate cost basis
Result: Form 8949 ready for taxes
```

---

## Success Confirmation

You've successfully implemented all 9 functions when:

✅ All 9 formulas return data (no errors)
✅ Google Sheets version works
✅ Excel version works
✅ Response times are acceptable (<5s first call)
✅ Can see real data from a real wallet
✅ Error messages are helpful

---

## What You Now Have

🎯 **Portfolio Tracking:**
- GR_BALANCES - Token holdings
- GR_NFTS - NFT holdings
- GR_PORTFOLIO - History

🎯 **Tax Accounting:**
- GR_TRANSFERS - All transfers (cost basis)
- GR_PRICE - Historical prices

🎯 **Security:**
- GR_APPROVALS - Active approvals

🎯 **Discovery:**
- GR_ACTIVITY - All chains
- GR_TX_SUMMARY - Activity stats

🎯 **Transactions:**
- GR_TRANSACTIONS - Decoded history

---

## Ready for Production?

After testing, you're ready to:
1. ✅ Submit to Google Workspace Marketplace
2. ✅ Submit to Microsoft AppSource  
3. ✅ Launch to beta users
4. ✅ Build feature templates
5. ✅ Start marketing

---

**Total time: 15 minutes for both platforms working!**

Report back with results 👇

