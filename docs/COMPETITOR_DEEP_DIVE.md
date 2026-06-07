# Competitor Deep Dive: Token Terminal vs Artemis vs GoldRush
**How each product works, their strengths, and GoldRush's competitive advantages**

---

## Product Architecture Overview

### Token Terminal Sheets (`=TT()`)
**Primary Focus:** Financial statements and protocol metrics

**Core Functions:**
1. `=TT("ETH", "revenue")` → Single metric
2. `=TT_FINANCIAL_STATEMENT("ETH", "quarter", "2y")` → Full income statement
3. `=TT_TIMESERIES("eth", {"revenue", "fees", "users_dau"}, "2022-01-01")` → Historical data

**Data they expose:**
- Revenue, Fees, Expenses, Token Incentives, Earnings
- Daily Users, Daily Transactions
- Market Cap, Token Supply, Trading Volume
- Time series with any date range (backtesting ready)
- Complete P&L statements (quarterly/annual)

**Strengths:**
✅ Financial statement ready (P&L in spreadsheet format)
✅ Rich historical time series data
✅ Freemium model (5k free requests/month)
✅ Institutional trust (used by Bitwise, major funds)
✅ Complete financial metrics ecosystem

**Weaknesses:**
❌ No personal wallet tracking (protocol metrics only)
❌ No cost basis / tax accounting
❌ No approval/security monitoring
❌ No NFT support
❌ No multichain personal portfolio aggregation

---

### Artemis AI Sheets (`=ART()`)
**Primary Focus:** Investment research and comp tables

**Core Functions:**
1. `=ART(symbol, metrics, startDate, endDate, order, showDates, hideWeekends)` → Ultra-flexible metric pulling
2. Custom integrations with Dune, Token Terminal, other data sources
3. 1000+ fundamental metrics at chain and dapp level

**Data they expose:**
- Price to Revenue, Price to Fees, Price to Earnings (valuation ratios)
- Marketcap, Annualized Fees, Annualized Revenue
- DEX metrics, Lending protocol metrics, LST metrics, DePIN metrics
- Custom sector analysis

**Strengths:**
✅ Massive metric breadth (1000+ metrics)
✅ CapIQ-style formula (familiar to institutional analysts)
✅ Custom data integration (Dune, Token Terminal, etc in one place)
✅ Perfect for comp tables and relative valuation
✅ Sector-specific metrics (DEX, Lending, LST, DePIN)

**Weaknesses:**
❌ Enterprise-only pricing (no free tier)
❌ No personal wallet data (protocol metrics only)
❌ No cost basis / tax accounting
❌ No approval/security monitoring
❌ No NFT support
❌ Setup complexity (multiple API keys needed for integrations)

---

## GoldRush Sheets Architecture

**Primary Focus:** Personal portfolio + tax accounting + security

**Core Functions:**
```
=GR_BALANCES()         → Token holdings
=GR_NFTS()             → NFT holdings
=GR_TRANSFERS()        → Transfer history (cost basis)
=GR_PRICE()            → Historical prices (tax)
=GR_APPROVALS()        → Security audit
=GR_ACTIVITY()         → Multichain discovery
=GR_TRANSACTIONS()     → Activity
=GR_PORTFOLIO()        → Historical value
=GR_TX_SUMMARY()       → Activity stats
```

**Data they expose:**
- Personal token balances, NFT holdings, portfolio history
- Complete transfer history with delta_quote (cost basis ready)
- Historical token prices (FIFO/LIFO tax calculation)
- Active token approvals with value at risk
- Multichain address activity
- Transaction statistics

**Strengths:**
✅ **ONLY product with tax accounting** (cost basis + realized gains)
✅ **ONLY product with approval monitoring** (security audit)
✅ Personal wallet data (not just protocol metrics)
✅ NFT support (complete net worth)
✅ Multichain discovery (find forgotten positions)
✅ Freemium ready (lower friction than Artemis)
✅ Accounting engine built-in (no manual formulas)

**Weaknesses:**
❌ Limited metric breadth (vs Artemis 1000+)
❌ No financial statements (vs Token Terminal)
❌ No protocol-level metrics (vs both competitors)
❌ Early stage (vs established competitors)

---

## Use Case Matrix: Which Product for What?

| User Need | Token Terminal | Artemis | GoldRush |
|-----------|----------------|---------|----------|
| **Individual trader tracking portfolio** | ❌ No | ❌ No | ✅✅✅ Best |
| **Filing crypto taxes** | ❌ No | ❌ No | ✅✅✅ Best |
| **Auditing approval risks** | ❌ No | ❌ No | ✅✅✅ Only one |
| **Building valuation models** | ✅✅ Good | ✅✅✅ Best | ❌ Limited |
| **Comparing protocols (comp tables)** | ✅✅ Good | ✅✅✅ Best | ❌ No |
| **Fund manager portfolio tracking** | ✅✅ Good | ✅✅✅ Best | ✅ Limited |
| **Analyzing protocol financials** | ✅✅✅ Best | ✅✅ Good | ❌ No |
| **Finding multichain positions** | ❌ No | ❌ No | ✅✅✅ Only one |
| **Getting NFT valuations** | ❌ No | ❌ No | ✅ Only one |
| **Historical backtesting** | ✅✅✅ Best | ✅✅ Good | ✅ Limited |

---

## Data Architecture Comparison

### Token Terminal
```
Protocol Metrics → Time Series → Financial Statements
├── Revenue/Fees (P&L ready)
├── Market Data (cap, supply, volume)
├── User Activity (daily users, txs)
└── Historical tracking (quarterly/daily)
```
**Supply chain:** GoldRush API → Token Terminal → Sheets formula

### Artemis
```
1000+ Fundamental Metrics → Flexible Querying → Comp Tables
├── Valuation ratios (P/E, P/S, P/F)
├── Chain metrics (all chains)
├── DApp metrics (granular)
├── Custom integrations (Dune, TT, etc)
└── Relative analysis
```
**Supply chain:** Multiple sources → Artemis platform → Sheets formula

### GoldRush
```
Personal Data + Protocol Data → Accounting Engine → Ready-to-file Reports
├── Wallet balances (all chains)
├── Transfer history (cost basis)
├── Historical prices (FIFO/LIFO)
├── Portfolio tracking (P&L)
├── Security data (approvals)
└── Accounting formulas (auto-calculated)
```
**Supply chain:** GoldRush API → Accounting engine → Tax-ready output

---

## Feature Comparison Matrix

| Feature | Token Terminal | Artemis | GoldRush |
|---------|---|---|---|
| **Personal Wallet Data** | ❌ | ❌ | ✅ |
| **NFT Tracking** | ❌ | ❌ | ✅ |
| **Cost Basis Calculation** | ❌ | ❌ | ✅ |
| **Tax Accounting** | ❌ | ❌ | ✅ |
| **Approval Monitoring** | ❌ | ❌ | ✅ |
| **Protocol Financials** | ✅✅ | ✅ | ❌ |
| **Metric Breadth** | Good | ✅✅✅ | Limited |
| **Time Series** | ✅✅ | ✅ | ✅ |
| **Historical Data** | ✅✅ | ✅ | ✅ |
| **Free Tier** | ✅ 5k calls | ❌ | ✅ Coming |
| **Multichain Discovery** | ❌ | ❌ | ✅ |
| **Security Audit** | ❌ | ❌ | ✅ |
| **Complete P&L** | ✅ | ❌ | ✅ |
| **Institutional Ready** | ✅✅ | ✅ | Coming |

---

## Market Segmentation

### Token Terminal's Market
- **Crypto funds** analyzing protocol metrics
- **Researchers** building valuation models
- **Protocol teams** tracking their own metrics
- **Institutional users** needing financial statements
- **Backtesting** traders

### Artemis's Market
- **Investment banks** building comp tables
- **Institutional analysts** doing relative valuation
- **Crypto VCs** evaluating protocols
- **Strategy teams** analyzing sector metrics
- **Teams with budget** (enterprise pricing)

### GoldRush's Market (Currently Untapped)
- **Individual crypto traders** tracking portfolios
- **Tax filers** needing cost basis (BIGGEST GAP)
- **DAO treasuries** auditing approvals
- **DeFi users** managing risk
- **Retail users** who can't afford Artemis

---

## Why GoldRush Wins in Tax/Accounting

**Problem Token Terminal doesn't solve:**
```
User wants: Cost basis for 100 token purchases over 2 years
Token Terminal gives: Protocol revenue metrics
Result: User must manually track cost basis (error-prone, tedious)
```

**Problem Artemis doesn't solve:**
```
User wants: Calculate realized gains from sales
Artemis gives: Valuation multiples for protocols
Result: User must build their own accounting logic
```

**What GoldRush solves:**
```
User wants: Complete tax report ready for filing
GoldRush gives: 
  1. Transfer history (GR_TRANSFERS)
  2. Historical prices (GR_PRICE)
  3. ACB calculation (built-in)
  4. Realized gains (auto-calculated)
  5. Tax summary (export-ready)
Result: User clicks "Export to Form 8949" and files
```

---

## Why GoldRush Wins in Security

**No competitor exposes approvals in Sheets:**
```
Token Terminal: "API doesn't support approvals"
Artemis: "Not a protocol metric"
GoldRush: =GR_APPROVALS() shows every approval with risk level
```

**Real use case:**
```
User realizes: Curve Finance contract was hacked
GoldRush dashboard shows: "USDC approval to hacked contract: $50k risk"
User action: Revoke immediately
Token Terminal/Artemis: "Can't help, not protocol metrics"
```

---

## Positioning: The Venn Diagram

```
                    Token Terminal
                    /          \
        Protocol    /            \    Financial
        Metrics    /              \   Statements
                  /____            \
                 /      \           \
            Artemis      \  BLANK   GoldRush
          1000+ Metrics   \          / Personal
                           \        /  Data
                            \______/
                            
        NOBODY ELSE covers:
        - Tax accounting
        - Approval security
        - NFT valuation
        - Multichain discovery
        - Personal portfolio tracking
```

---

## Go-to-Market Strategy Based on Competitor Analysis

### Immediate (Next 30 days)
1. **Market to tax filers** (biggest unmet need)
   - "The only Sheets product that calculates your crypto taxes"
   - Position vs Token Terminal: "They show protocol revenue, we show YOUR cost basis"
   - Position vs Artemis: "They show comp tables, we show YOUR realized gains"

2. **Market to DeFi users** (security gap)
   - "See which contracts can spend your tokens"
   - Position vs both: "Neither competitor has approval monitoring"

3. **Market to DAO treasuries** (security + accounting)
   - "Audit approvals + track treasury accounting in one place"
   - Both competitors can't do either

### Medium term (Months 2-3)
1. **Build templates** that solve competitor gaps
   - "Tax template" (vs Token Terminal's protocol focus)
   - "Security dashboard" (vs Artemis's investment focus)
   - "Treasury tracker" (vs both)

2. **Partnership strategy**
   - Token Terminal users: "Add tax accounting to complement their metrics"
   - Artemis users: "Add personal portfolio to complement their comp tables"
   - DeFi protocols: "Treasury audit dashboard"

### Long term (Months 4-6)
1. **Expand to fill Token Terminal's weakness** (personal portfolio)
   - Add protocol metrics (but stay focused on personal data)
   - Compete on "complete portfolio" (personal + protocol)

2. **Don't try to out-Artemis Artemis**
   - They have 1000+ metrics, we have 50
   - Instead, offer what they don't: tax accounting + security
   - Be the "personal portfolio + taxes + security" layer

---

## The Untapped Market

**Total addressable market:**
- Token Terminal: Protocol analysts (smaller market, but institutional $$)
- Artemis: Investment teams (medium market, high price)
- **GoldRush: Retail crypto users + tax filers + DeFi users (LARGEST market, lower price)**

**Why GoldRush wins:**
1. Only product for tax filing (huge pain point, zero competition)
2. Only product for approval auditing (security gap)
3. Personal data focus (competitors ignore retail)
4. Freemium ready (lower friction than Artemis)
5. Accounting built-in (competitors require manual formulas)

**Revenue multiplier:**
- Token Terminal: $1B+ monthly volume of protocols, but maybe 10k paying users
- Artemis: $100M+ fund AUM, but high-touch sales
- **GoldRush: 5M+ crypto holders × $20/year = $100M TAM with product-led growth**

---

## Conclusion

| Competitor | Dominates | Ignores | Vulnerable To |
|---|---|---|---|
| **Token Terminal** | Protocol metrics | Personal data, taxes, security | GoldRush's tax + personal focus |
| **Artemis** | Relative valuation | Personal data, taxes, security | GoldRush's tax + security focus |
| **GoldRush** | Tax + security + personal | Protocol metrics breadth | Neither (different segments) |

**The key insight:** You're not competing on breadth (Artemis wins). You're competing on depth in a market nobody else addresses: **personal portfolio + taxes + security**.

That's your 6-month moat before they catch up.

