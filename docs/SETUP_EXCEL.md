# Excel Setup: Step-by-Step
**For both Excel Desktop and Excel Online**

---

## Prerequisites

- Excel installed (Desktop) OR
- Excel Online at https://office.com
- GoldRush API key from https://goldrush.dev/dashboard

---

## Option A: Excel Online (Easiest)

### Step 1: Create Workbook
1. Go to https://office.com
2. Click **Create > Blank workbook**
3. Name it "GoldRush Test"

### Step 2: Install GoldRush Add-in
1. Click **Insert > Get Add-ins**
2. Search for "GoldRush Sheets"
3. Click **Add** (or **Install**)
4. Wait 5-10 seconds for add-in to load

### Step 3: Configure API Key
1. A Task Pane should appear on the right
2. Click **Settings** tab
3. Paste your GoldRush API key
4. Click **Save**
5. Wait 2-3 seconds for confirmation

### Step 4: Test a Function
1. Click on cell **A1**
2. Type:
```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```
3. Press **Enter**
4. Wait 3-5 seconds
5. You should see token balances ✅

### Step 5: Test All 9 Functions

In cells A1-A9, add these formulas:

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

Each should return data in 3-10 seconds ✅

---

## Option B: Excel Desktop (Windows)

### Step 1: Create Workbook
1. Open Excel
2. Click **File > New > Blank workbook**
3. Save as "GoldRush Test"

### Step 2: Install Add-in
1. Click **Insert** tab
2. Click **Get Add-ins** (might say "Get Add-ins" or have an icon)
3. Search for "GoldRush Sheets"
4. Click **Add** to install
5. Wait 5-10 seconds

### Step 3: Task Pane Opens
1. Task Pane should appear on right side automatically
2. If not, click **Home > Show Taskpane**

### Step 4: Configure API Key
1. In Task Pane, find **Settings** tab/button
2. Paste your API key from https://goldrush.dev/dashboard
3. Click **Save**

### Step 5: Test Functions
Same as Excel Online (Step 4 above)

---

## Option C: Excel Desktop (Mac)

### Step 1-2: Same as Windows
- Create workbook
- Click **Insert > Get Add-ins**
- Search "GoldRush Sheets"
- Click **Add**

### Step 3-4: Same as Windows
- Task Pane appears automatically
- Paste API key in Settings
- Click Save

### Step 5: Test Functions
Same formula tests as above

---

## Troubleshooting

### Add-in doesn't appear in "Get Add-ins" search
**Cause:** Add-in may not be published yet
**Fix:**
1. Try searching exact name: "GoldRush Sheets"
2. Check you're searching in Office Add-ins store (not Office Marketplace)
3. Try again in 1 hour (cache may be stale)

### Task Pane doesn't open automatically
**Cause:** Add-in installation incomplete
**Fix:**
1. Click **Insert > Get Add-ins** again
2. Search "GoldRush Sheets"
3. Look for "GoldRush Sheets" in "My Add-ins"
4. Click it to launch Task Pane

### "No API key found" error in formula
**Cause:** API key not saved in Task Pane
**Fix:**
1. Open Task Pane (Insert > Get Add-ins > My Add-ins > GoldRush)
2. Go to Settings tab
3. Paste API key again
4. Click Save
5. Wait 5 seconds
6. Try formula again

### Formula returns #NAME? error
**Cause:** Custom function not recognized
**Fix:**
1. Make sure Add-in is installed and enabled
2. Try closing and reopening Excel
3. Verify formula name matches exactly (case-sensitive): `=GR_BALANCES(...)`
4. Try a different formula

### Formula works but returns #VALUE! error
**Cause:** Invalid parameters or API issue
**Fix:**
1. Check parameters:
   - Chain: "eth-mainnet" (not "ethereum")
   - Address: "0x..." (starts with 0x) or ENS name
   - Token: "0x..." format
2. Check API key is valid (not expired)
3. Try with test address: `0x742d35Cc6634C0532925a3b844Bc9e7595f42D20`

### Function takes >15 seconds or times out
**Cause:** Network latency or API overload
**Fix:**
1. Check internet connection
2. Wait 5 seconds and try again
3. Try a smaller result set (fewer transfers, shorter date range)
4. If consistent, gateway server may be slow

### Task Pane shows "Authentication failed"
**Cause:** API key is invalid or expired
**Fix:**
1. Get new API key from https://goldrush.dev/dashboard
2. Copy the full key (no spaces)
3. Clear old key from Task Pane
4. Paste new key
5. Click Save

---

## Expected Results

### Successful Setup ✅
- Task Pane opens without errors
- API key saves without error message
- Formulas return data in 3-10 seconds
- No #NAME?, #VALUE!, or other errors
- Each formula returns a data grid

### Example Output

When you enter:
```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

You should see:
```
contract_name  | ticker | balance   | quote
USDC          | USDC   | 50000     | 50000
Wrapped Ether | WETH   | 100.5     | 251250
```

---

## Performance Notes

- **Cold call (first time):** 3-10 seconds
- **Warm call (cached):** <100ms
- **Caching duration:** 1 hour by default
- **API credits:** ~1-2 per function call

---

## Next Steps After Setup

1. ✅ Test all 9 functions work
2. ✅ Verify both Excel Online and Desktop work
3. ✅ Try building a portfolio dashboard:
   ```
   A1: =GR_BALANCES(...)
   A2: =GR_NFTS(...)
   B1: =SUM(balances)
   B2: =SUM(nft values)
   B3: =B1+B2 (total portfolio)
   ```
4. ✅ Share results and move to production

---

## Comparison: Sheets vs Excel

| Feature | Google Sheets | Excel Online | Excel Desktop |
|---------|---------------|--------------|---------------|
| Setup time | 10 min | 5 min | 5 min |
| Performance | Very fast | Fast | Fast |
| Collaboration | Excellent | Good | No |
| Mobile access | Yes | Yes | No |
| Data limit | 10M cells | 1M cells | Unlimited |
| Add-in sync | Automatic | Automatic | Manual |

---

## Still Having Issues?

1. Check **TESTING_GUIDE.md** for detailed troubleshooting
2. Verify API key is valid (https://goldrush.dev/dashboard)
3. Try test address: `0x742d35Cc6634C0532925a3b844Bc9e7595f42D20`
4. Clear browser cache (Excel Online)
5. Restart Excel (Desktop)
6. Check internet connection

---

**Total setup time: 5-10 minutes**
**Testing time: 5 minutes**
**Ready to use: 15 minutes!**

