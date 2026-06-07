# GoldRush Sheets: Function Reference Card
**All 9 Functions - Quick Lookup**

---

## Core Portfolio Functions

### 1. GR_BALANCES(chain, address, [quote_currency])
**What it does:** Get current token balances for a wallet

```
=GR_BALANCES("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
=GR_BALANCES("eth-mainnet", "vitalik.eth", "USD")  // ENS support
```

**Returns:** 
| contract_name | contract_ticker_symbol | contract_address | balance | quote_rate | quote |
|---|---|---|---|---|---|
| Wrapped Ether | WETH | 0xc02aaa... | 100.5 | 2500 | 251250 |
| USD Coin | USDC | 0xa0b869... | 50000 | 1 | 50000 |

**Cost:** 1 credit per call
**Cache:** 1 hour
**Use for:** Portfolio tracking, net worth calculation, token distribution

---

### 2. GR_NFTS(chain, address)
**What it does:** Get NFT holdings with floor prices

```
=GR_NFTS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Returns:**
| contract_name | contract_address | balance | floor_price_quote | nft_data |
|---|---|---|---|---|
| Pudgy Penguins | 0x0bd... | 5 | 8500 | [metadata, images] |
| BLUR | 0x5f1... | 2 | 2000 | [metadata, images] |

**Cost:** 1 credit per call
**Cache:** 24 hours (prices change daily)
**Use for:** Complete net worth (tokens + NFTs), NFT portfolio tracking, collection analysis

---

### 3. GR_TRANSACTIONS(chain, address, [page])
**What it does:** Get decoded transaction history

```
=GR_TRANSACTIONS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
=GR_TRANSACTIONS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20", 1)  // Page 2
```

**Returns:**
| tx_hash | block_signed_at | from_address | to_address | value | gas_used | successful |
|---|---|---|---|---|---|---|
| 0x1234... | 2024-06-15 | 0x742d... | 0xa0b8... | 1000.5 | 21000 | true |
| 0x5678... | 2024-06-14 | 0x742d... | 0xdac1... | 50 | 50000 | true |

**Cost:** 0.1 credits per 100 transactions
**Cache:** 24 hours
**Use for:** Transaction analysis, activity history, audit trail, AML/compliance

---

### 4. GR_TRANSFERS(chain, address, token_address)
**What it does:** Get transfer history for a specific token (KEY FOR TAX ACCOUNTING)

```
=GR_TRANSFERS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48")
// Gets all USDC transfers for this address
```

**Returns:**
| tx_hash | block_signed_at | from_address | to_address | transfer_type | delta | delta_quote |
|---|---|---|---|---|---|---|
| 0xabc... | 2024-06-15 | 0x742d... | 0x1234... | IN | 1000 | 1000 |
| 0xdef... | 2024-06-10 | 0x742d... | 0x5678... | OUT | -500 | -500 |

**Cost:** 0.05 credits per 50 transfers
**Cache:** 24 hours
**Use for:** **Tax cost basis calculation (FIFO/LIFO)**, realized gains, transfer audit

---

### 5. GR_PORTFOLIO(chain, address, [days])
**What it does:** Get historical portfolio value over time

```
=GR_PORTFOLIO("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
=GR_PORTFOLIO("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20", 90)  // Last 90 days
```

**Returns:**
| date | holdings_quote |
|---|---|
| 2024-06-15 | 500000 |
| 2024-06-14 | 498500 |
| 2024-06-13 | 502000 |

**Cost:** 2 credits per call
**Cache:** 1 hour
**Use for:** Portfolio performance tracking, net worth over time, PnL visualization, unrealized gains

---

## Tax & Cost Basis Functions

### 6. GR_PRICE(chain, token_address, from_date, to_date)
**What it does:** Get historical token prices (CRITICAL FOR TAX COST BASIS)

```
=GR_PRICE("eth-mainnet", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "2024-01-01", "2024-06-30")
// Gets USDC prices for Jan-Jun 2024 (useful for cost basis)
```

**Returns:**
| date | price | pretty_price |
|---|---|---|
| 2024-06-30 | 0.9998 | $0.9998 |
| 2024-06-29 | 1.0001 | $1.0001 |
| 2024-06-28 | 0.9999 | $0.9999 |

**Cost:** 1 credit per call
**Cache:** 30 days
**Use for:** **Tax FIFO/LIFO cost basis**, average purchase price, capital gains calculation, backtesting

---

## Security & Risk Functions

### 7. GR_APPROVALS(chain, address)
**What it does:** List all active token approvals (WHO CAN SPEND YOUR TOKENS?)

```
=GR_APPROVALS("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Returns:**
| token_address | ticker_symbol | balance | balance_quote | spender_address | allowance | allowance_quote | value_at_risk | risk_factor |
|---|---|---|---|---|---|---|---|---|
| 0xa0b8... | USDC | 50000 | 50000 | 0x1111... | UNLIMITED | 50000 | 50000 | HIGH |
| 0xdac1... | DAI | 10000 | 10000 | 0x2222... | 10000 | 10000 | 10000 | MEDIUM |
| 0xc02a... | WETH | 100.5 | 251250 | 0x3333... | UNLIMITED | 251250 | 251250 | CRITICAL |

**Cost:** 2 credits per call
**Cache:** 1 hour
**Use for:** **Security audit** (identify risky approvals), risk management, approval revocation, treasury monitoring

---

## Discovery & Analytics Functions

### 8. GR_ACTIVITY(address)
**What it does:** Find all chains a wallet has been active on (MULTICHAIN DISCOVERY)

```
=GR_ACTIVITY("0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Returns:**
| chain_name | chain_id | first_seen_at | last_seen_at | is_testnet |
|---|---|---|---|---|
| eth-mainnet | 1 | 2020-01-15 | 2024-06-15 | false |
| matic-mainnet | 137 | 2021-03-10 | 2024-06-10 | false |
| arbitrum-mainnet | 42161 | 2022-06-20 | 2024-05-30 | false |
| base-mainnet | 8453 | 2023-02-15 | 2024-06-01 | false |

**Cost:** 0.5 credits per call
**Cache:** 12 hours
**Use for:** **Multichain portfolio discovery** (find all your positions), compliance (find all on-chain activity), user onboarding

---

### 9. GR_TX_SUMMARY(chain, address)
**What it does:** Get transaction statistics and activity summary

```
=GR_TX_SUMMARY("eth-mainnet", "0x742d35Cc6634C0532925a3b844Bc9e7595f42D20")
```

**Returns:**
| metric | value |
|---|---|
| total_transactions | 245 |
| first_transaction_date | 2020-01-15 |
| last_transaction_date | 2024-06-15 |
| active_days_last_30d | 8 |
| avg_transactions_per_day | 2.1 |

**Cost:** 1 credit per call
**Cache:** 1 hour
**Use for:** Activity analysis, wallet health check, dormant portfolio detection, compliance reporting

---

## Function Matrix: Choose the Right One

| Need | Function(s) | Example |
|------|-----------|---------|
| Current holdings | GR_BALANCES | "How much ETH and USDC do I have?" |
| Total net worth (tokens + NFTs) | GR_BALANCES + GR_NFTS | "What's my complete portfolio value?" |
| Complete portfolio history | GR_PORTFOLIO | "How much was I worth each day?" |
| Tax cost basis | GR_TRANSFERS + GR_PRICE | "What did I pay for this token?" |
| Capital gains | GR_TRANSFERS + GR_PRICE + accounting | "How much profit did I make?" |
| Security audit | GR_APPROVALS | "Which contracts can spend my tokens?" |
| Find all positions | GR_ACTIVITY | "Which chains am I on?" |
| Activity analysis | GR_TX_SUMMARY | "Am I active on this chain?" |
| Transaction details | GR_TRANSACTIONS | "What are my recent transactions?" |

---

## Real-World Examples

### Example 1: Build a Tax Report
```
Step 1: Get all transfers for your token
  =GR_TRANSFERS("eth-mainnet", "0xaddress", "0xUSDC")
  
Step 2: Get historical prices for those dates
  =GR_PRICE("eth-mainnet", "0xUSDC", "2024-01-01", "2024-12-31")
  
Step 3: Use AccountingEngine to calculate ACB
  =ACB_CALCULATE(transfers, prices)
  
Step 4: Calculate realized gains from sales
  =REALIZED_GAINS(transfers, acb)
  
Output: Form 8949 ready for tax filing
```

### Example 2: Complete Portfolio Dashboard
```
Tab 1: Overview
  - Total balance: =SUM(GR_BALANCES(...))
  - Total NFTs: =SUM(GR_NFTS(...))
  - Total value: =SUM above rows
  - Chains active on: =GR_ACTIVITY(...)
  
Tab 2: Holdings by Chain
  - Ethereum: =GR_BALANCES("eth-mainnet", ...)
  - Polygon: =GR_BALANCES("matic-mainnet", ...)
  - Arbitrum: =GR_BALANCES("arbitrum-mainnet", ...)
  - Sum across tabs
  
Tab 3: Portfolio History
  - =GR_PORTFOLIO(..., 365)  // Last year
  - Create chart showing trend
  
Tab 4: Security
  - =GR_APPROVALS(...)
  - Filter for HIGH risk
  - Alert if value_at_risk > threshold
```

### Example 3: Multichain Treasury Tracking (DAOs)
```
For each chain in GR_ACTIVITY output:
  - Get balances: =GR_BALANCES(chain, treasury_address)
  - Get approvals: =GR_APPROVALS(chain, treasury_address)
  - Calculate total: =SUM all chains
  - Check approvals: Alert if unexpected spender
  
Output: DAO treasury dashboard with security monitoring
```

---

## API Credit Costs Summary

| Function | Cost | When | Total for 100 calls |
|----------|------|------|-------------------|
| GR_BALANCES | 1 | Always | 100 |
| GR_NFTS | 1 | Always | 100 |
| GR_TRANSACTIONS | 0.1 | Per 100 txs | ~5-10 |
| GR_TRANSFERS | 0.05 | Per 50 transfers | ~2-5 |
| GR_PORTFOLIO | 2 | Always | 200 |
| GR_PRICE | 1 | Always | 100 |
| GR_APPROVALS | 2 | Always | 200 |
| GR_ACTIVITY | 0.5 | Always | 50 |
| GR_TX_SUMMARY | 1 | Always | 100 |

**Free tier: 300,000 credits/month** = ~3,000 portfolios tracked daily

---

## Error Codes

| Error | Cause | Solution |
|-------|-------|----------|
| "No API key found" | API key not set | Go to Settings and add key |
| "Invalid address" | Address format wrong | Use format: 0x... or ENS name |
| "Invalid chain" | Chain name misspelled | Check Config.gs for valid chains |
| "Address may not exist on this chain" | No activity on chain | Use GR_ACTIVITY to find active chains |
| "No data returned from API" | Empty result set | Normal - address may have no balances |
| "Rate limit exceeded (429)" | Too many API calls | Wait 1-2 hours or upgrade plan |
| "Server error (500)" | GoldRush API down | Retry in 5 minutes |

---

## Tips & Tricks

1. **Use ENS/Lens Names:** Instead of `0x742d...`, use `vitalik.eth` or lens handle - auto-resolves
2. **Cache Everything:** Formulas cache by default (1 hour) - second call is instant
3. **Combine Functions:** Build complex dashboards by combining multiple functions
4. **Accounting is Built-in:** GR_TRANSFERS + GR_PRICE + AccountingEngine = tax report
5. **Multichain Made Easy:** GR_ACTIVITY finds chains, then use in FILTER/MAP for all balances
6. **Security Monitoring:** GR_APPROVALS + conditional formatting = instant risk alerts

---

## Next Steps

- Read DEVELOPMENT.md for advanced setup
- Check TESTING_GUIDE.md to test all functions
- Use templates (QuickStart, Treasury, Accounting) as starting points
- Join community for help: [Discord/Telegram/etc]

