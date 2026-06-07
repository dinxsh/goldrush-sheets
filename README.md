# GoldRush Sheets

[![Google Sheets Add-on](https://img.shields.io/badge/Google%20Sheets-Add--on-4285F4.svg)](https://workspace.google.com/marketplace)
[![Excel Add-in](https://img.shields.io/badge/Microsoft%20Excel-Add--in-217346.svg)](https://appsource.microsoft.com)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Crypto portfolio tracking, tax accounting, and security auditing directly in Google Sheets and Excel.**

---

## 🚀 Quick Start

### 1. Get API Key (30 seconds)
Visit [goldrush.dev/dashboard](https://goldrush.dev/dashboard) → Copy free API key

### 2. Install Add-on (1 minute)
- **Google Sheets**: Extensions → Add-ons → Search "GoldRush Sheets" → Install
- **Excel**: Home → Get Add-ins → Search "GoldRush Sheets" → Add

### 3. Paste First Formula (10 seconds)
```
=GR_BALANCES("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "USD")
```
**See Vitalik's holdings instantly!**

---

## 9 Powerful Formulas

| Formula | What It Does | Use Case |
|---------|------------|----------|
| `GR_BALANCES` | Current token holdings | Portfolio tracking |
| `GR_TRANSFERS` | Transfer history | Tax cost basis |
| `GR_PRICE` | Historical prices | Realized gains |
| `GR_APPROVALS` | Active approvals | Security audits |
| `GR_NFTS` | NFT holdings | Complete net worth |
| `GR_TRANSACTIONS` | Transaction history | Activity audit |
| `GR_PORTFOLIO` | Value over time | Performance tracking |
| `GR_ACTIVITY` | All active chains | Multi-chain discovery |
| `GR_TX_SUMMARY` | Transaction stats | Activity analysis |

---

## One-Line Examples

```
=GR_BALANCES("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "USD")
=GR_TRANSFERS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")
=GR_PRICE("eth-mainnet", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "2024-01-01", "2024-12-31")
=GR_APPROVALS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
=GR_NFTS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
=GR_TRANSACTIONS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", 0)
=GR_PORTFOLIO("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", 30)
=GR_ACTIVITY("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
=GR_TX_SUMMARY("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
```

---

## Use Cases

### 💰 Individual Traders
Track holdings across 100+ blockchains in one place
```
=GR_BALANCES("eth-mainnet", "YOUR_ADDRESS", "USD")
=GR_PORTFOLIO("eth-mainnet", "YOUR_ADDRESS", 30)
```

### 📊 Tax Professionals
Calculate cost basis and realized gains for tax filing
```
=GR_TRANSFERS("eth-mainnet", "YOUR_ADDRESS", "TOKEN_ADDRESS")
=GR_PRICE("eth-mainnet", "TOKEN_ADDRESS", "2024-01-01", "2024-12-31")
```

### 🔐 DAO Treasurers
Audit all approvals and track treasury holdings
```
=GR_APPROVALS("eth-mainnet", "TREASURY_ADDRESS")
=GR_BALANCES("eth-mainnet", "TREASURY_ADDRESS", "USD")
```

### 🔬 Researchers
Analyze multi-chain activity and patterns
```
=GR_ACTIVITY("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")
=GR_TRANSACTIONS("eth-mainnet", "ADDRESS", 0)
```

---

## Installation Guide

### Google Sheets

**Recommended (Marketplace)**
1. Open Google Sheets
2. Extensions → Add-ons → Get add-ons
3. Search "GoldRush Sheets"
4. Install → Grant permissions
5. Go to Extensions → GoldRush Sheets → Onboarding

**Manual Setup** → [See docs/SETUP_GOOGLE_SHEETS.md](docs/SETUP_GOOGLE_SHEETS.md)

### Microsoft Excel

**Recommended (AppSource)**
1. Open Excel
2. Home → Get Add-ins → Search "GoldRush Sheets"
3. Add → Grant permissions
4. Home → GoldRush Sheets → Settings (paste API key)

**Manual Setup** → [See docs/SETUP_EXCEL.md](docs/SETUP_EXCEL.md)

---

## API Pricing

| Plan | Calls/Month | Cost | Best For |
|------|-------------|------|----------|
| **Free** | 10,000 | $0 | Testing, light use |
| **Pro** | 1,000,000 | $99 | Active traders, CPAs |
| **Enterprise** | Unlimited | Custom | Institutions |

[View full pricing](https://goldrush.dev/pricing)

---

## Features

✅ **Tax-Ready Data** - Cost basis, realized gains, FIFO/LIFO ready  
✅ **Security Auditing** - Find risky token approvals instantly  
✅ **100+ Blockchains** - Ethereum, Polygon, Arbitrum, Solana, and more  
✅ **Smart Caching** - 1-hour TTL to minimize API calls  
✅ **Error Help** - In-app guidance for setup issues  
✅ **Mobile Responsive** - Works on tablets and phones  
✅ **Enterprise Grade** - SOC 2 compliant, secure storage  
✅ **No Coding** - Just paste formulas into cells  

---

## Documentation

| Doc | Purpose |
|-----|---------|
| [Setup Google Sheets](docs/SETUP_GOOGLE_SHEETS.md) | Installation & configuration |
| [Setup Excel](docs/SETUP_EXCEL.md) | Excel-specific instructions |
| [Functions Reference](docs/FUNCTIONS_REFERENCE.md) | Complete formula documentation |
| [Testing Guide](docs/QUICK_START_TESTING.md) | Test commands with examples |
| [Phase 1 - Core UX](docs/PHASE_1_IMPLEMENTATION.md) | Onboarding & validation |
| [Phase 2 - Discovery](docs/PHASE_2_IMPLEMENTATION.md) | Feature guides & help |
| [Phase 3 - Advanced](docs/PHASE_3_IMPLEMENTATION.md) | Batch ops & exports |
| [Competitive Analysis](docs/COMPETITIVE_ANALYSIS.md) | How we compare |
| [UX Audit Report](docs/UX_AUDIT_REPORT.md) | Full UX analysis |

---

## Troubleshooting

**"API key not configured"**
→ Extensions > GoldRush Sheets > Settings > Paste API key

**"Invalid chain error"**
→ Run `=GR_CHAINS()` to see valid chain names

**"No data found"**
→ Try `=GR_ACTIVITY(address)` to find active chains first

**"Rate limited"**
→ You've hit your plan limit. Wait 60 seconds or upgrade.

📖 **Full troubleshooting** → [docs/QUICK_START_TESTING.md](docs/QUICK_START_TESTING.md)

---

## Architecture

```
Formula in Sheet
    ↓
Custom Function
    ↓
Input Validation
    ↓
Cache Lookup (1-hour TTL)
    ↓
GoldRush API Call
    ↓
Data Formatting (2D Array)
    ↓
Return to Sheet
```

**Tech**: Google Apps Script + JavaScript + GoldRush API

---

## Support

- 📧 **Email**: support@covalenthq.com
- 💬 **Discord**: [Join Community](https://discord.gg/covalent)
- 🐛 **Issues**: [GitHub Issues](https://github.com/dinxsh/goldrush-sheets/issues)
- 📖 **API Docs**: [goldrush.dev/docs](https://goldrush.dev/docs)

---

## License

MIT License - See [LICENSE](LICENSE) for details

---

Built by [Covalent](https://www.covalenthq.com/) • Powered by [GoldRush API](https://goldrush.dev/)
