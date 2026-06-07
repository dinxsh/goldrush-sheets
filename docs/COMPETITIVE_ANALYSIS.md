# GoldRush Sheets: Competitive Analysis
**Analysis Date:** June 2026
**Competitors Analyzed:** Artemis AI Sheets, Token Terminal Sheets

---

## Executive Summary

| Feature | GoldRush Sheets | Artemis AI Sheets | Token Terminal Sheets |
|---------|-----------------|-------------------|----------------------|
| **Primary Use Case** | Blockchain wallet analytics + accounting | Crypto investment research + comp tables | Token metrics & financial statements |
| **Data Focus** | Balances, transactions, transfers | Fundamental metrics across chains | Financial statements & time series |
| **Platforms Supported** | Google Sheets + Excel | Google Sheets + Excel | Google Sheets + Excel |
| **Installation** | Local dev or marketplace | Marketplace | Marketplace |
| **Free Tier** | No API key needed (dev) | Requires API/license | 5,000 requests/month |
| **Pricing Model** | TBD (development stage) | Custom enterprise | Pro tier (500k requests/month) |
| **Differentiation** | Built-in accounting engine (ACB, PnL) | CapIQ-style formulas + custom integrations | Rich financial statement models |

---

## Product Comparison

### 1. Core Functions & Data Access

#### **GoldRush Sheets**
- **Function Syntax:** `=GR_BALANCES()`, `=GR_TRANSACTIONS()`, `=GR_TRANSFERS()`, `=GR_PORTFOLIO()`
- **Data Types:**
  - Token balances across chains
  - Decoded transaction history
  - Historical portfolio value (30+ days back)
  - Transfer history with cost basis tracking
- **Unique Feature:** Accounting-ready data (delta, delta_quote, transfer_type fields)
- **Chain Support:** Multi-chain (Ethereum, Polygon, Arbitrum, Base, Optimism, BSC, Avalanche, etc.)

**Example Use:**
```
=GR_BALANCES("eth-mainnet", "0xabc...")
→ Returns: contract_name, ticker, address, balance, quote_rate, quote
```

#### **Artemis AI Sheets**
- **Function Syntax:** `=ART(symbol, metric)`
- **Data Types:**
  - 1000+ fundamental metrics (chain-level & dapp-level)
  - Supports DEXs, Lending, LSTs, DePins, custom sectors
  - Continuously expanding metric coverage
- **Custom Integration:** Can add custom data via Dune, Token Terminal, or other paid sources
- **Chain Support:** All major chains (comprehensive breadth)

**Example Use:**
```
=ART("ETH", "TVL")
→ Returns current TVL for Ethereum
```

#### **Token Terminal Sheets**
- **Function Syntax:** `=TT()`, `=TT_FINANCIAL_STATEMENT()`, `=TT_TIMESERIES()`
- **Data Types:**
  - Income statements (revenue, fees, token incentives)
  - Market data (price, market cap, supply)
  - Time series with historical depth
  - Financial statement templates (quarterly/annual)
- **Financial Focus:** P&L, balance sheet ready data
- **Chain Support:** Multi-chain with 0+ chains/apps/tokenized assets

**Example Use:**
```
=TT("ETH", "revenue")
→ Returns $2.4B quarterly revenue

=TT_FINANCIAL_STATEMENT("ETH", "quarter", "2y")
→ Complete 2-year quarterly financials
```

---

### 2. Installation & Setup

| Product | Process | Complexity | Auth |
|---------|---------|-----------|------|
| **GoldRush** | Manual dev OR marketplace (future) | Medium (Apps Script + API key) | GoldRush API key via Settings |
| **Artemis AI** | Marketplace (Excel/Sheets) | Low (one-click install) | License key required |
| **Token Terminal** | Marketplace (Excel/Sheets) | Low (one-click install) | Free tier (limited requests) or Pro subscription |

**GoldRush Advantage:** Can be deployed locally without marketplace approval, useful for early testing.

**Artemis/TT Advantage:** Streamlined marketplace experience = easier user acquisition.

---

### 3. Accounting & Analysis Capabilities

#### **GoldRush Sheets** ✓ STRONGEST
- **Built-in Accounting Engine**
  - Average Cost Basis (ACB) calculation
  - Realized capital gains tracking
  - Unrealized P&L computation
  - Cross-chain aggregation
  - Tax reporting summary
- **Pre-built Templates:**
  - Quick Start (single wallet overview)
  - Treasury Dashboard (multi-chain holdings)
  - Accounting Full (complete tax setup)
- **Validation:** Hardened CSV parsing, null checks, numeric validation

**Why This Matters:** Users get tax-ready data without custom formulas. Huge value for DeFi treasuries and fund accounting.

#### **Artemis AI Sheets**
- **Investment-focused:**
  - Comp tables (chain/dapp comparisons)
  - Valuation models
  - Portfolio trackers
- **No native accounting:** Users must build their own P&L formulas
- **Breadth:** 1000+ metrics means any comparison is possible

**Use Case:** "How does Ethereum's TVL compare to Polygon?" → Natural fit.

#### **Token Terminal Sheets**
- **Financial statement ready:**
  - All line items for income statement
  - Market data for valuation
  - Time series for trend analysis
- **No cost basis or realized gains:** Accounting happens outside Sheets
- **Rich historical context:** 8 quarters of data shown by default

**Use Case:** "What are Ethereum's fees trending?" → Strong foundation, but users finish the analysis elsewhere.

---

### 4. Data Accuracy & Freshness

#### **GoldRush Sheets**
- **Data Source:** GoldRush API (Covalent)
- **Refresh Rate:** Real-time on function call
- **Caching:** TTL-based (configurable: 1-24 hours per metric type)
- **Validation:** CSV parsing validated, empty transfer handling
- **Risk:** Depends on GoldRush API uptime/accuracy

#### **Artemis AI Sheets**
- **Data Source:** Artemis terminal + custom integrations (Dune, Token Terminal, etc.)
- **Coverage:** Mentions "constantly adding more metrics"
- **Accuracy:** Inspired by CapIQ (financial data standard)
- **Setup:** Multiple data sources require individual API licenses (non-trivial)

#### **Token Terminal Sheets**
- **Data Source:** Token Terminal's proprietary on-chain analytics
- **Refresh Rate:** Pre-calculated (quarterly/daily snapshots)
- **Scale:** 0+ chains, 0+ apps, 0+ tokenized assets mentioned
- **Strength:** Battle-tested financial metrics (used by institutional crypto funds)

---

### 5. Platform Support (Google Sheets vs Excel)

| Product | Google Sheets | Excel | Notes |
|---------|---------------|-------|-------|
| **GoldRush** | ✓ Native (Apps Script) | ✓ Gateway-based (Office.js) | Excel requires gateway server |
| **Artemis AI** | ✓ Native | ✓ Native | Both first-class support |
| **Token Terminal** | ✓ Native | ✓ Native | Both first-class support |

**GoldRush Excel Gap:** Current architecture requires a gateway server for Excel support, not yet production-ready.

**Artemis/TT:** Both have parity; can reach both Windows Excel and Mac users seamlessly.

---

### 6. Pricing & Monetization Strategy

#### **GoldRush Sheets**
- **Current:** Development stage (no published pricing)
- **Likely Model:** 
  - Free tier (limited API calls/month)
  - Pro tier (higher rate limits + priority support)
  - Enterprise (custom data integrations)
- **Competitive Advantage:** Built-in accounting reduces need for paid add-ons

#### **Artemis AI Sheets**
- **Model:** License-based (enterprise focus)
- **Cost Drivers:** Number of users + metric access + custom integrations
- **Positioning:** "Premium" — positioned as CapIQ alternative
- **Contact Sales:** No public pricing visible (indicates high barrier to entry)

#### **Token Terminal Sheets**
- **Free Tier:** 5,000 requests/month (trial)
- **Pro Tier:** 500,000 requests/month ($$$)
- **Clear Pricing:** Transparent tier system, easy user onboarding
- **Advantage:** Low friction to try; natural upsell funnel

**Winner for User Acquisition:** Token Terminal (freemium model) beats Artemis (enterprise-only) and GoldRush (not yet public).

---

### 7. Competitive Positioning Map

```
                   HIGH COMPLEXITY / DEPTH
                           ↑
                           |
                  Token Terminal (Financial Depth)
                    ·  Time series
                    ·  Full P&L statements
                    ·  Institutional use
                           |
Artemis (Breadth)  ←————————+————————→  GoldRush (Accounting)
  · 1000+ metrics    |
  · Comp tables      |
  · Custom integr.   |  Built-in tax reporting
                     |  ACB + realized gains
                           |
                      LOW DEPTH / SPECIALIZED
```

**GoldRush's Unique Position:** Only product with accounting baked in. Filling a gap no other competitor addresses directly.

---

### 8. Strengths by Product

### **GoldRush Sheets Strengths**
1. ✓ **Accounting Engine** — ACB, realized gains, tax summary (no one else does this)
2. ✓ **Transparent Open Source** — Code visible, easy to audit & modify
3. ✓ **Transfer Tracking** — Optimized for cost basis (not just balances)
4. ✓ **Template-Driven** — Pre-built accounting workflows reduce setup time
5. ✓ **Multi-chain Aggregation** — Cross-chain holdings in one view
6. ✓ **Validation Hardened** — Production-ready error handling

### **Artemis AI Sheets Strengths**
1. ✓ **Metric Breadth** — 1000+ fundamental metrics (dapp-level granularity)
2. ✓ **CapIQ-Style Formula** — Familiar to institutional analysts
3. ✓ **Custom Integrations** — Pull Dune, Token Terminal, other sources in one place
4. ✓ **Comp Table Focus** — Built for "how does ETH compare to SOL?" questions
5. ✓ **Enterprise Positioning** — Sales team ready for large deals
6. ✓ **Continuous Expansion** — Roadmap mentions "constantly adding metrics"

### **Token Terminal Sheets Strengths**
1. ✓ **Financial Statement Ready** — Income statement format straight into Sheets
2. ✓ **Freemium Model** — 5k requests/month free = easy conversion funnel
3. ✓ **Institutional Trust** — Used by Bitwise, other major crypto funds
4. ✓ **Time Series Depth** — 8+ quarters of historical data by default
5. ✓ **Public Pricing** — Transparent costs = lower buying friction
6. ✓ **Rich Dashboard Alternative** — Sheets is secondary to their full platform

---

### 9. Weaknesses by Product

### **GoldRush Sheets Weaknesses**
1. ✗ **Marketplace Not Ready** — Still in development for public release
2. ✗ **Excel Support Incomplete** — Gateway server architecture not production-ready
3. ✗ **Metric Coverage** — Not as broad as Artemis (focused on balances/transfers, not ratios)
4. ✗ **No Time Series** — Historical data limited to portfolio_v2 (no arbitrary lookback)
5. ✗ **No Financial Statements** — Sheets lacks P&L format (unlike Token Terminal)
6. ✗ **Early Stage Pricing** — No clear monetization roadmap yet

### **Artemis AI Sheets Weaknesses**
1. ✗ **No Free Tier** — Enterprise-only sales (high friction for retail users)
2. ✗ **No Accounting** — Users must build ACB formulas themselves
3. ✗ **Integration Complexity** — Combining Dune + Token Terminal requires separate API keys
4. ✗ **No Financial Statements** — Metrics are raw (not formatted like P&L)
5. ✗ **Steep Setup** — Requires understanding multiple data provider licenses
6. ✗ **Hidden Pricing** — "Contact Sales" keeps users guessing on cost

### **Token Terminal Sheets Weaknesses**
1. ✗ **Limited Request Quota (Free)** — 5k/month runs out fast for active traders
2. ✗ **No Accounting Features** — No ACB, realized gains, or tax summary
3. ✗ **Metric Narrowness** — Focus on financial statements ≠ balance sheet depth
4. ✗ **No Custom Metrics** — Can't add custom data sources (unlike Artemis)
5. ✗ **No Wallet Tracking** — Designed for protocol metrics, not personal portfolio
6. ✗ **Secondary Product** — Sheets is viewed as add-on to their main terminal

---

### 10. Use Case Fit Matrix

| Scenario | GoldRush | Artemis | Token Terminal |
|----------|----------|---------|-----------------|
| **"I need to file crypto taxes"** | ✓✓✓ Best | ✓ Possible | ✓ Possible |
| **"I'm a fund manager tracking holdings"** | ✓✓ Good | ✓✓✓ Best | ✓ Good |
| **"I want to compare chain metrics"** | ✓ Limited | ✓✓✓ Best | ✓ Limited |
| **"I need financial statements for Ethereum"** | ✗ No | ✓ Via formulas | ✓✓✓ Best |
| **"I want historical price/volume data"** | ✓ Portfolio | ✓ Via custom | ✓✓ Time series |
| **"I'm building a valuation model"** | ✓ Possible | ✓✓✓ Best | ✓✓ Good |
| **"I need to track realized gains"** | ✓✓✓ Best | ✗ No | ✗ No |
| **"I want to start for free"** | ✓ Dev mode | ✗ No | ✓✓ Free tier |

---

## Strategic Recommendations

### For GoldRush Sheets:

**Immediate Priorities (Next 3 Months):**
1. **Complete Excel Production Readiness**
   - Deploy managed gateway service (AWS/Cloudflare)
   - Simplify Office.js custom functions authentication
   - Test with 100+ beta users on both platforms
   - **Impact:** Opens 50% of Excel market (enterprise data analysts)

2. **Launch Public Pricing & Marketplace**
   - Define free tier: 10k API calls/month
   - Pro tier: 100k/month @ $29/mo
   - Enterprise: Custom pricing
   - **Impact:** Enables user acquisition + revenue

3. **Expand Data Coverage**
   - Add `=GR_PRICES()` for historical price data
   - Add `=GR_NFTS()` for NFT holdings
   - Add `=GR_GAS_HISTORY()` for gas cost tracking
   - **Impact:** Broader use cases beyond accounting

**Medium-Term (3-6 Months):**
4. **Partner with Accounting Tools**
   - Integrate with CPA software (TurboTax API, etc.)
   - Reduce manual tax filing friction
   - **Impact:** Differentiate from competitors (no one else does this)

5. **Create "Tax Ready" Export**
   - One-click CSV export for tax filers
   - Form 8949 (capital gains) auto-populated
   - **Impact:** Make GoldRush the default for crypto taxes

**Long-Term (6-12 Months):**
6. **API-First Approach**
   - Offer REST API for GoldRush Sheets function calls
   - Enable third-party Sheets add-ons to embed GoldRush data
   - **Impact:** Become data layer (not just UI)

---

### Competitive Moats to Build:

1. **Accounting = Default Choice**
   - No other Sheets product has built-in ACB calculations
   - Promote as "Tax filing made simple"
   - Partner with crypto tax software (ZenLedger, TokenTax)

2. **Multi-Platform Parity**
   - Achieve full feature parity between Google Sheets + Excel
   - Position as "Pick your spreadsheet, same experience"
   - Artemis/Token Terminal claim parity but Excel = afterthought

3. **Template Library**
   - Pre-built portfolios for specific roles (treasurer, trader, researcher)
   - Marketplace for community templates
   - Makes GoldRush stickier (switching costs rise)

4. **Transfer-Ready Data**
   - Optimize for cost basis (delta_quote fields)
   - No other API makes this easy
   - Leverage in marketing: "Tax accounting in one formula"

---

## Market Positioning Statement

**Current (Development):**
> "GoldRush Sheets: Blockchain accounting for Google Sheets and Excel. Built-in tax reporting, cost basis tracking, and multi-chain portfolio aggregation. Coming soon to Workspace Marketplace and AppSource."

**Recommended (Launch):**
> "GoldRush Sheets: The only spreadsheet add-on that calculates your crypto taxes for you. Pull blockchain data, track cost basis, and file taxes with confidence. Free for developers, Pro for professionals."

**Longer-term (Market Leadership):**
> "GoldRush Sheets: Enterprise-grade blockchain accounting built into your spreadsheet. Used by DAO treasuries, crypto hedge funds, and individual traders to manage $XXB in assets with full tax compliance."

---

## Summary: GoldRush's Competitive Advantage

| Dimension | Winner | Why |
|-----------|--------|-----|
| **Accounting** | GoldRush | Only product with ACB + realized gains |
| **Metric Breadth** | Artemis | 1000+ metrics vs. 4-5 function types |
| **Financial Depth** | Token Terminal | Income statements out-of-box |
| **Free Tier** | Token Terminal | 5k requests/month beats nothing |
| **Institutional Readiness** | Artemis/Token Terminal | More mature sales/marketing |
| **Developer Experience** | GoldRush | Open-source, transparent, hackable |
| **Tax Compliance** | GoldRush | Only has cost basis calculations |
| **Ease of Setup** | Token Terminal | Marketplace is frictionless |
| **Market Fit (DAO Treasuries)** | **GoldRush** | Accounting is core need for treasuries |
| **Market Fit (Retail Traders)** | Token Terminal | Free tier + freemium model wins |

---

## Conclusion

**GoldRush Sheets occupies a unique position:** The only product that combines blockchain data access with tax accounting. While Artemis leads in breadth and Token Terminal in financial depth, neither addresses crypto tax filing—a $XXB annual problem.

**Path to Market Leadership:**
1. Launch marketplace (Excel + Sheets parity)
2. Establish freemium pricing (draw users from Token Terminal)
3. Market "Tax Ready" as core differentiator (no competitor owns this)
4. Partner with tax/accounting firms (CPA network effect)

**Timeline:** 6-month lead before competitors add accounting features. Use it to establish market leadership in the "tax-compliant DeFi" segment.

