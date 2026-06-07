# GoldRush Sheets: Comprehensive UX Audit
**Product-level UI/UX Gaps vs. goldrush.dev Standards**

Date: June 7, 2026
Scope: Individual Crypto Traders | Tax/Accounting Professionals | DAO Treasury Managers

---

## Executive Summary

GoldRush Sheets is a powerful backend (9 functions, full API coverage, solid error handling), but the **user-facing experience significantly lags goldrush.dev's UX standards**. goldrush.dev demonstrates:
- Clear value proposition in hero section
- Progressive disclosure (learn → try → implement)
- Feature guides and use-case routing
- Enterprise-grade support surfaces
- Trust signals (SOC 2, 70K+ developers, pricing transparency)

GoldRush Sheets lacks comparable **guidance surfaces, onboarding orchestration, and trust indicators**. This creates friction for all three ICPs, especially tax professionals and DAO treasurers who need compliance confidence.

**Key Finding:** The product solves real problems (9 functions work correctly), but users don't know what problems it solves, which problems are for them, or how to succeed with it.

---

## Section 1: GOLDRUSH.DEV UX PATTERNS (Reference)

### Homepage UX
- **Hero Section:** Clear headline ("Multichain Data APIs for Builders, Traders, Teams") + subheader explaining target personas
- **Immediate Value:** Before docs/pricing, shows visual of product in action (portfolio dashboard)
- **Use-Case Routing:** 5 tabs showing different data types (Portfolio, Activity, OHLCV, DEX Pairs, Custom)
- **Code Examples:** Copy-able code snippets for each use case (SDK, CLI)
- **CTA Clarity:** "Get API Key" vs "View Docs" (learn vs implement split)

### Information Architecture
- **Primary Nav:** Products | Solutions | AI | Chains | Docs | Changelog | Pricing | Blog
- **Solutions Nav:** Organized by persona (Builders, Traders, Teams, Enterprises)
- **Docs Structure:** Hierarchical (Getting Started → API Reference → Guides → Case Studies)
- **Resource Types:** Quick-start guides, API docs, CLI docs, Agent Skills, Case studies, Blog

### Onboarding Flow
1. Homepage → understand what GoldRush does
2. Pricing page → understand cost/tiers
3. "Get API Key" → signup with email
4. Docs → copy-paste working code
5. Deploy → use in production

### Trust & Credibility Signals
- "Trusted by 70K+ Developers" → social proof
- "SOC 2 Compliant" → compliance/enterprise signal
- "Battle-Tested Since 2018" → longevity
- "Proudly Backed by [investors]" → capital validation
- Specific chain count ("100+ blockchains")
- Enterprise pricing tier → signals business maturity

### Help & Support
- FAQ section addressing real friction (what chains, how different from competitors, speed, free tier)
- "Get Help" link → contact options (Discord, Sales, Docs)
- Guides section → case studies showing real use cases
- Agent Skills → pre-built integrations for Claude

### Visual Design
- Color palette: Black/dark blue (brand), cyan/pink accents (action CTAs)
- Typography: Clear hierarchy, readable sans-serif
- Spacing: Generous whitespace, clear section separation
- Icons/imagery: Product screenshots, architecture diagrams, usage examples
- Status indicators: "New," "Popular," "Trusted by"

---

## Section 2: GOLDRUSH SHEETS CURRENT STATE

### Installation/Setup UX
**Google Sheets:**
- User must find Script Editor (Extensions > Script Editor)
- Copy 9 separate .gs files in specific order (or lazy-init handles it)
- Manually add each file to project
- Save project
- Return to Sheets, go to Extensions > Settings
- Paste API key
- Reload sheet
- Test with formula

**Excel:**
- Search "GoldRush Sheets" in Get Add-ins
- Wait 5-10 seconds for load
- Open Task Pane
- Find Settings tab
- Paste API key
- Click Save
- Test with formula

**Pain Points:**
- No welcome screen, onboarding orchestration, or success checklist
- Users don't know if they completed setup correctly until they try a formula
- No visual feedback during async operations (file loading, API validation)
- Settings UI is minimal, lacks context about what API key is or where to find it

### Settings Dialog
**Current (UI.gs, ~50 lines of HTML):**
- Simple password input for API key
- "Save" and "Clear Key" buttons
- Hint text pointing to goldrush.dev (broken—goes to homepage, not dashboard)
- Success/error message div

**What's Missing:**
- No validation that key is correct before saving
- No credit balance display (users don't know if key is active)
- No connection test ("Test API Key" button)
- No help text explaining what API key is
- No visual confirmation of successful save
- No logout/key rotation guidance
- No rate limit status
- No usage statistics

### Available Documentation
- README.md (lists functions, references SETUP_*.md)
- SETUP_GOOGLE_SHEETS.md (technical step-by-step, 160 lines)
- SETUP_EXCEL.md (technical step-by-step, 150+ lines)
- FUNCTIONS_REFERENCE.md (lookup table of 9 functions)
- TESTING_GUIDE.md (test instructions)
- START_HERE.md (navigation hub)
- ACCOUNTING_SETUP.md (tax/cost basis guide)
- COMPETITIVE_ANALYSIS.md (compares to other products)
- MARKETPLACE_LISTING.md (submission guide, not user-facing)

**What's Missing:**
- No in-product help (context-sensitive tooltips, help buttons)
- No video tutorials or animated GIFs showing setup
- No quick-start guide integrated into first-run experience
- No troubleshooting wizard (error → diagnosis → fix)
- No templates guidance (users don't know why to pick Quick Start vs Treasury vs Accounting)
- No use-case library ("I want to track taxes" → guide them to Accounting template + GR_TRANSFERS function)
- No glossary (what is "cost basis," "FIFO," "unrealized gains"?)

### Help System
**Current:**
- Help menu item (Extensions > GoldRush Sheets > Help)
- Opens modal with ~100 lines of HTML showing:
  - 4 function examples
  - Supported chains
  - Example formula
  - Link to goldrush.dev/docs

**What's Missing:**
- Contextual help (click a cell, get help for that function)
- Function autocomplete help (when typing =GR_, show hints)
- Error-based help ("You got error X, here's why and how to fix it")
- Template selection guidance
- Cost/credit information
- Rate limiting guidance
- Data freshness information (cache times)

### Error Handling
**Current:**
- Validators return consistent error messages:
  - "API key not configured. Go to Extensions > GoldRush Sheets > Settings..."
  - "Invalid address: 'xyz'. Expected 0x followed by 40 hex chars..."
  - "Chain 'xyz' not supported. Use =GR_CHAINS() to see all available chains."
  - "No data returned from API. Address may not exist on this chain."

**What's Missing:**
- No error severity indicators (transient vs permanent)
- No retry guidance (rate limited? wait X seconds)
- No cost warnings ("This function costs 2 credits; you have 10 remaining")
- No data freshness indicators ("This is cached from 30 min ago; refresh for latest")
- No link to support for API errors
- No root cause explanation for common failures (invalid address vs address not deployed on chain)

### Feature Discoverability
**Functions Are Hidden:**
- Users must know function names: GR_BALANCES, GR_TRANSACTIONS, GR_TRANSFERS, GR_PORTFOLIO, GR_NFTS, GR_PRICE, GR_APPROVALS, GR_ACTIVITY, GR_TX_SUMMARY
- No guided workflow to explore functions
- No "try this first" recommendation
- Function help is in Help menu, not near the input

**Templates Are Buried:**
- Extensions > GoldRush Sheets > Templates > [3 options]
- Users don't know what each template does until they click
- No preview or explanation of what data they'll get
- No "recommend template based on your needs" flow

**Chains Are Hidden:**
- Chain list in help and SETUP docs, but not discoverable in UI
- =GR_CHAINS() function exists but users must know to call it
- No chain selector UI

### Visual Design & Polish
- Settings dialog: Basic HTML, no brand styling, minimal visual hierarchy
- Help dialog: Same basic HTML treatment
- No loading indicators during API calls
- No success confirmations when API key is saved
- No brand consistency (uses generic Arial font, #4285F4 blue, basic styling)
- No dark mode support
- No mobile responsiveness considerations (though Sheets/Excel limit this)

### Information Architecture (Templates)
**Quick Start:**
- Setup Instructions sheet (text)
- Wallet Info sheet (input cells for chain, address)
- Balances sheet (formula linked to Wallet Info)
- Transactions sheet (formula linked to Wallet Info)

**Treasury Dashboard:**
- Similar structure, multi-chain

**Accounting (Full):**
- More complex, with transfer data + ACB calculations

**What's Missing:**
- No template preview (screenshot or demo)
- No "best for X use case" labeling
- No prerequisites checklist (you need: API key, wallet address, chain)
- No next steps after template creation
- No guided data entry (walk through entering your address, selecting your chain)

### Accessibility & Compliance
**Current Gaps:**
- Settings/Help dialogs are basic HTML, not tested for a11y
- No keyboard navigation helpers
- No ARIA labels
- No high contrast mode
- No screen reader testing documented
- No WCAG compliance statement

---

## Section 3: GAP ANALYSIS (Prioritized)

### TIER 1: CRITICAL (Blocks User Success)

#### Gap 1: NO ONBOARDING ORCHESTRATION
**Current State:**
- User installs add-in, has no idea what to do next
- No welcome screen, setup wizard, or success checklist
- First contact is blank menu or confusing Settings dialog

**Desired State (goldrush.dev approach):**
- First-run experience shows:
  1. Welcome + what GoldRush Sheets does (5 sec read)
  2. Setup checklist: ✓ API key, ✓ Choose template, ✓ Test function
  3. Progress indicator (you're here → next step)
  4. Contextual help at each step

**Impact by ICP:**
- **Retail Traders (5-50k portfolio):** Highest friction—they're exploring, need direction
- **Tax Professionals:** Critical—need confidence that setup is correct before proceeding
- **DAO Treasurers:** High—need audit trail; unclear setup raises compliance concerns

**Effort:** Medium (create new onboarding sheet/modal, wire to first-run logic)
**Priority:** CRITICAL

---

#### Gap 2: NO API KEY VALIDATION
**Current State:**
- User pastes API key, clicks Save, sees "Saved!"
- No verification that key is actually valid
- Users don't discover bad keys until formula fails (may be hours later)

**Desired State (goldrush.dev standard):**
- "Save" button triggers test call to GoldRush API
- Success: "✓ API key valid. You have X credits remaining"
- Failure: "✗ Invalid key. Check you copied it correctly from goldrush.dev/dashboard"
- (Optional) Show available credit balance

**Impact by ICP:**
- **Retail Traders:** Medium—delays discovery of setup error
- **Tax Professionals:** High—need to validate setup before processing real data
- **DAO Treasurers:** Critical—need audit/compliance confirmation that connection works

**Effort:** Low (add test fetch in Settings save handler)
**Priority:** CRITICAL

---

#### Gap 3: NO HELP FOR COMMON ERRORS
**Current State:**
- Formula returns error: "Invalid address: '0x123'. Expected 0x followed by 40 hex chars"
- User sees this, doesn't know if they:
  - Typed address wrong, OR
  - Address doesn't have data on this chain, OR
  - API is down

**Desired State (goldrush.dev standard - clear docs with examples):**
- Error message includes:
  - What went wrong (address format)
  - How to fix it (copy from block explorer, use ENS, check case)
  - Link to help doc with 5 examples of valid/invalid addresses
  - Link to support (Discord, email)

**Impact by ICP:**
- **Retail Traders:** High—get stuck on syntax errors
- **Tax Professionals:** Critical—need clear troubleshooting for real data
- **DAO Treasurers:** High—need to verify data correctness

**Effort:** Medium (expand Validators error messages, link to new help doc)
**Priority:** CRITICAL

---

#### Gap 4: NO TEMPLATE GUIDANCE
**Current State:**
- 3 templates exist (Quick Start, Treasury Dashboard, Accounting Full)
- User sees menu, has no idea which to pick
- No description, no preview, no "for tax pros this is best" guidance

**Desired State (goldrush.dev approach - clear use-case routing):**
- Template selection shows:
  1. Name + icon + 1-sentence purpose
  2. "Best for: [your persona]"
  3. What you'll need (API key, wallet address, chain)
  4. What you'll get (screenshot/preview of result)
  5. Time to first data (2 min vs 10 min)
  6. "Pick this →"

**Impact by ICP:**
- **Retail Traders:** Medium—might pick Accounting when they want Quick Start
- **Tax Professionals:** Critical—need Accounting template, may not know it exists
- **DAO Treasurers:** High—need Treasury template, need to know it supports multi-sig

**Effort:** Medium (create template picker dialog with previews)
**Priority:** CRITICAL

---

#### Gap 5: FUNCTIONS NOT DISCOVERABLE
**Current State:**
- 9 functions exist, user must know names to use them
- Help menu lists functions, but no guidance on:
  - What order to call them in
  - Which function to use for their goal ("I want to track taxes")
  - Dependencies between functions

**Desired State (goldrush.dev standard - clear data flow documentation):**
- In-product function picker:
  - Search: "find balances" → shows GR_BALANCES with description
  - Browse by category: Portfolio | Security | Tax | Analytics
  - Show: Name + icon + 1-line purpose + cost (credits) + cache time
  - Insert button auto-fills formula with sample params
  - Link to full docs for each function

**Impact by ICP:**
- **Retail Traders:** High—don't know GR_BALANCES vs GR_PORTFOLIO
- **Tax Professionals:** Critical—don't know they need GR_TRANSFERS + GR_PRICE for cost basis
- **DAO Treasurers:** High—don't know about GR_APPROVALS for security audit

**Effort:** Medium (create function browser panel/modal)
**Priority:** CRITICAL

---

### TIER 2: HIGH (Significantly Degrades Experience)

#### Gap 6: NO SETTINGS VALIDATION FEEDBACK
**Current State:**
- Click "Save API key" → message appears
- No visual confirmation (color change, checkmark, spinner)
- User doesn't know if save succeeded or is still processing

**Desired State:**
- Spinner during save ("Validating...")
- Success: Green checkmark + "✓ Saved! Ready to use."
- Failure: Red X + "✗ Save failed: [reason]"

**Impact by ICP:**
- **Retail Traders:** Low—can retry
- **Tax Professionals:** Medium—need confidence in setup
- **DAO Treasurers:** Medium—need audit trail of configuration

**Effort:** Low (add CSS classes, async feedback handler)
**Priority:** HIGH

---

#### Gap 7: NO CREDIT/RATE LIMIT INFORMATION
**Current State:**
- Users call functions, don't know:
  - How many credits they're using
  - How many credits they have left
  - When they're rate-limited

**Desired State (goldrush.dev pricing page shows tiers clearly):**
- Settings dialog shows:
  - "Plan: [Free/Pro/Enterprise]"
  - "Credits used this month: X"
  - "Credits remaining: Y"
  - Link to upgrade if running low

**Impact by ICP:**
- **Retail Traders:** Low—usually on free tier
- **Tax Professionals:** High—need to budget credits for bulk processing
- **DAO Treasurers:** High—need cost control for treasury operations

**Effort:** Medium (fetch account info from API, display in Settings)
**Priority:** HIGH

---

#### Gap 8: NO MOBILE/RESPONSIVE DESIGN FOR DIALOGS
**Current State:**
- Settings/Help dialogs are fixed pixel widths
- On mobile Sheets/Excel (iPad, phone), dialogs may be cut off or too small

**Desired State:**
- All dialogs responsive (mobile-first design)
- Touch-friendly buttons (48px minimum)
- Readable font sizes (14px minimum)

**Impact by ICP:**
- **Retail Traders:** Low—mostly use desktop
- **Tax Professionals:** Low—mostly use desktop
- **DAO Treasurers:** Medium—may review on mobile for quick checks

**Effort:** Low (CSS media queries, responsive layout)
**Priority:** HIGH

---

#### Gap 9: NO DATA FRESHNESS INDICATORS
**Current State:**
- Function returns data, user doesn't know:
  - How old it is (real-time vs 1 hour cached)
  - If they need fresh data, how to get it
  - What "cached from 30 min ago" means

**Desired State:**
- Column header or tooltip shows:
  - "Last updated: 30 min ago (refresh for latest)"
  - "This is cached data; live data available with GR_ACTIVITY"

**Impact by ICP:**
- **Retail Traders:** Medium—want latest prices
- **Tax Professionals:** Critical—need to know if data is audit-ready
- **DAO Treasurers:** Critical—cache times affect security decisions

**Effort:** Medium (add metadata to responses, display in sheets)
**Priority:** HIGH

---

#### Gap 10: HELP MENU IS DISCONNECTED FROM CONTEXT
**Current State:**
- Help menu (Extensions > GoldRush Sheets > Help) opens dialog with generic info
- User in cell A3 with formula error → must remember to open Help menu
- Help menu doesn't show error-specific guidance

**Desired State (goldrush.dev docs are cross-linked):**
- Error cells have "?" icon, click to see contextual help
- Function autocomplete shows hints during typing
- Help is contextual to what you're doing

**Impact by ICP:**
- **Retail Traders:** High—get stuck, can't find help
- **Tax Professionals:** Critical—need guided troubleshooting
- **DAO Treasurers:** High—need audit trail of what went wrong

**Effort:** Medium (add event handlers for errors, create help tooltips)
**Priority:** HIGH

---

#### Gap 11: NO TRUST SIGNALS
**Current State:**
- No indication that GoldRush Sheets is:
  - Officially supported by Covalent
  - SOC 2 compliant
  - Used by others
  - Enterprise-grade

**Desired State (goldrush.dev homepage shows):**
- Settings/Help/Welcome shows:
  - "Made by Covalent (SOC 2 Compliant)"
  - "Trusted by X users"
  - Link to privacy policy, terms of service
  - "Report security issue" link

**Impact by ICP:**
- **Retail Traders:** Low—trust Covalent brand
- **Tax Professionals:** Critical—need compliance/security confidence
- **DAO Treasurers:** Critical—need SOC 2, enterprise guarantees

**Effort:** Low (add footer to dialogs, link to compliance docs)
**Priority:** HIGH

---

#### Gap 12: NO FEATURE MATRIX OR COMPARISON
**Current State:**
- README says "9 functions" but doesn't explain:
  - Which are for portfolio tracking vs tax vs security
  - Which are most popular
  - Which require which other functions

**Desired State (goldrush.dev shows 5 product categories clearly):**
- Create feature matrix showing:
  - Category tags (Portfolio | Tax | Security | Analytics)
  - Use cases (track net worth, calculate taxes, audit approvals)
  - Function prerequisites
  - Recommended workflow

**Impact by ICP:**
- **Retail Traders:** Medium—might not know GR_PORTFOLIO exists
- **Tax Professionals:** Critical—need tax-specific feature map
- **DAO Treasurers:** High—need security feature map (approvals, activity)

**Effort:** Medium (create new help doc with matrix, link in menus)
**Priority:** HIGH

---

### TIER 3: MEDIUM (Reduces Polish/Discoverability)

#### Gap 13: NO VISUAL BRANDING IN DIALOGS
**Current State:**
- Settings/Help dialogs use generic blue (#4285F4), Arial font
- No GoldRush/Covalent branding, logo, or colors

**Desired State:**
- Dialogs match brand:
  - GoldRush logo in header
  - Color palette: Black/dark blue/cyan
  - Modern typography
  - Consistent with goldrush.dev design

**Impact by ICP:**
- **Retail Traders:** Low—functional works
- **Tax Professionals:** Medium—branded UI signals professionalism
- **DAO Treasurers:** Medium—brand trust affects perceived security

**Effort:** Low (CSS refresh, add logo asset)
**Priority:** MEDIUM

---

#### Gap 14: NO FUNCTION EXAMPLES IN PRODUCT
**Current State:**
- Function reference is in external docs
- User has to copy examples from markdown/website

**Desired State (goldrush.dev SDK/CLI show working examples inline):**
- Function picker includes "Copy Example" button
- Examples auto-populated with your most recent wallet address
- Examples show expected output

**Impact by ICP:**
- **Retail Traders:** Medium—speeds up first use
- **Tax Professionals:** Low—they'll find examples
- **DAO Treasurers:** Low—they'll find examples

**Effort:** Medium (add examples to function metadata, wire copy buttons)
**Priority:** MEDIUM

---

#### Gap 15: NO KEYBOARD SHORTCUTS OR AUTOCOMPLETE
**Current State:**
- Users type full function names: =GR_BALANCES(...)
- No autocomplete suggestions
- No keyboard shortcuts to open settings/help

**Desired State (goldrush.dev CLI has auto-complete):**
- Sheets/Excel autocomplete shows GR_* functions as user types
- Hint text shows parameters and description
- Ctrl+Shift+H opens help, Ctrl+Shift+S opens settings

**Impact by ICP:**
- **Retail Traders:** Low—copy-paste examples
- **Tax Professionals:** Medium—faster iteration on queries
- **DAO Treasurers:** Low—limited bulk operations

**Effort:** Medium (hook into Sheets/Excel autocomplete APIs)
**Priority:** MEDIUM

---

#### Gap 16: NO PERFORMANCE METRICS OR USAGE STATS
**Current State:**
- Functions execute silently
- No visibility into:
  - API response time
  - Cache hit/miss rate
  - Data volume (how many rows returned)

**Desired State:**
- Formula result includes metadata footer:
  - "Fetched in 1.2s | 250 rows | Data fresh: 5 min ago"
  - "Cached (hit) from previous call"

**Impact by ICP:**
- **Retail Traders:** Low—don't care about perf
- **Tax Professionals:** Medium—need to verify data completeness ("250 transfers? Is that all of them?")
- **DAO Treasurers:** Medium—need audit trail of data sources

**Effort:** Medium (add metadata to API responses, display in sheets)
**Priority:** MEDIUM

---

#### Gap 17: NO CHANGELOG OR VERSION INFO
**Current State:**
- appsscript.json has no version field
- Help menu doesn't mention what version is installed

**Desired State (goldrush.dev has prominent Changelog link):**
- Help menu shows "Version X.Y.Z | View Changelog"
- Changelog explains new functions, fixes, deprecations
- Auto-notification if new major version available

**Impact by ICP:**
- **Retail Traders:** Low—don't track versions
- **Tax Professionals:** Medium—need to know if tax accounting fixes shipped
- **DAO Treasurers:** Medium—need to know if security features updated

**Effort:** Low (version in metadata, link to changelog)
**Priority:** MEDIUM

---

#### Gap 18: NO BATCH OPERATIONS OR MULTI-ADDRESS SUPPORT
**Current State:**
- Functions work on single address/chain at a time
- No UI to manage multiple addresses efficiently

**Desired State (goldrush.dev supports "Custom Pipeline"):**
- Template includes "Address Manager" sheet
- Add multiple addresses, functions run in batch
- Aggregated results across addresses

**Impact by ICP:**
- **Retail Traders:** Low—usually single wallet
- **Tax Professionals:** Critical—need to process client portfolios (10-50 wallets)
- **DAO Treasurers:** High—need multi-sig + member wallets

**Effort:** High (new template, batch formula logic, aggregation)
**Priority:** MEDIUM (impacts CPAs but complex to implement)

---

### TIER 4: LOW (Nice-to-Have Polish)

#### Gap 19: NO DARK MODE
**Current State:**
- Dialogs use light theme only

**Desired State:**
- Detect OS/Sheets dark mode preference
- Dialogs auto-switch to dark theme

**Impact by ICP:**
- Minimal for all ICPs—functional regardless

**Effort:** Low (add CSS dark mode media query)
**Priority:** LOW

---

#### Gap 20: NO EXPORT/DOWNLOAD FEATURES
**Current State:**
- Results stay in sheets only
- No easy way to export to CSV, PDF, JSON

**Desired State (goldrush.dev supports multiple endpoints):**
- Right-click on results → "Export as CSV" or "Download PDF"
- Useful for tax filing (CSV to accountant, PDF for records)

**Impact by ICP:**
- **Retail Traders:** Low—keep in sheets
- **Tax Professionals:** Medium—need to export for filing
- **DAO Treasurers:** Medium—need to export for audits

**Effort:** Medium (add export buttons, format converters)
**Priority:** LOW

---

---

## Section 4: IMPLEMENTATION ROADMAP

### Quick Wins (Implement in v1.1, 1-2 weeks)
1. **Gap 6:** Add visual feedback to Settings save (spinner, checkmark)
2. **Gap 13:** Refresh dialog styling with GoldRush branding
3. **Gap 11:** Add trust signals (SOC 2, privacy links) to dialogs
4. **Gap 8:** Make dialogs responsive
5. **Gap 19:** Add dark mode support

### Medium Effort (v1.2, 2-3 weeks)
1. **Gap 1:** Create onboarding orchestration (welcome screen, setup checklist)
2. **Gap 2:** Add API key validation in Settings save
3. **Gap 4:** Create template selection dialog with previews
4. **Gap 7:** Fetch and display credit balance in Settings
5. **Gap 14:** Add function examples to product

### High Effort (v1.3+, 3-4 weeks+)
1. **Gap 3:** Expand error messages with help links
2. **Gap 5:** Create function browser/picker UI
3. **Gap 10:** Add contextual help and error-linked support
4. **Gap 12:** Create feature matrix documentation
5. **Gap 18:** Implement batch operations for multi-address workflows

---

## Section 5: TESTING RECOMMENDATIONS

### By ICP

**Retail Traders (5-50k portfolio):**
- Test onboarding with first-time user
- Verify Quick Start template is obvious choice
- Confirm error messages are self-service fixable
- Check function autocomplete works for discovery

**Tax Professionals (CPAs, tax filers):**
- Test Accounting template discovery and setup
- Verify cost basis calculation is clearly labeled
- Confirm data freshness indicators show age of transfers
- Test batch operations with 5-10 client addresses
- Verify export to CSV works for filing
- Test that SOC 2 compliance signals are visible

**DAO Treasury Managers:**
- Test Treasury Dashboard template
- Verify multi-sig support is documented
- Test GR_APPROVALS for security audit workflow
- Confirm credit balance display shows burn rate
- Verify audit trail (who ran what when) is possible
- Test that enterprise trust signals are visible

### UX Testing Sessions
- 5 retail traders: "Set up GoldRush Sheets with your wallet, tell me when you see your first balance"
- 3 CPAs: "Set up accounting template, calculate cost basis for a token, export for tax filing"
- 3 DAO treasurers: "Monitor treasury approvals and multi-chain balances"

---

## Section 6: COMPETITIVE CONTEXT

### How goldrush.dev Solves This
- Clear use-case routing on homepage
- Progressive disclosure (learn → try → build)
- Docs with examples for each use case
- Pricing transparency upfront
- Support options obvious (Discord, sales, email)
- Changelog for updates
- Agent Skills for Claude integration

### What GoldRush Sheets Should Copy
1. **Use-case routing:** "I want to... track balances | calculate taxes | audit security" → guided to right template + functions
2. **Progressive disclosure:** Onboarding → templates → functions → advanced features
3. **Example-driven:** Every function, every dialog should have working example
4. **Clear cost indication:** Show credits consumed, plan tier, remaining balance
5. **Support linkage:** Error? Click help link → docs + Discord + support email
6. **Trust signals:** SOC 2, compliance, user count, investor backing visible to all ICPs

---

## Section 7: PRIORITIZATION MATRIX

| Gap | ICP Impact | Effort | Priority | Owner | Timeline |
|-----|-----------|--------|----------|-------|----------|
| #1: Onboarding | Retail=High, Tax=Critical, DAO=High | Medium | CRITICAL | Product | v1.1 |
| #2: API Key Validation | Retail=Medium, Tax=Critical, DAO=Critical | Low | CRITICAL | Engineering | v1.1 |
| #3: Error Help | Retail=High, Tax=Critical, DAO=High | Medium | CRITICAL | Product | v1.2 |
| #4: Template Guidance | Retail=Medium, Tax=Critical, DAO=High | Medium | CRITICAL | Product/Design | v1.1 |
| #5: Function Discovery | Retail=High, Tax=Critical, DAO=High | Medium | CRITICAL | Product | v1.2 |
| #6: Settings Feedback | Retail=Low, Tax=Medium, DAO=Medium | Low | HIGH | Engineering | v1.1 |
| #7: Credit Info | Retail=Low, Tax=High, DAO=High | Medium | HIGH | Engineering | v1.2 |
| #8: Responsive Design | Retail=Low, Tax=Low, DAO=Medium | Low | HIGH | Engineering | v1.1 |
| #9: Data Freshness | Retail=Medium, Tax=Critical, DAO=Critical | Medium | HIGH | Engineering | v1.2 |
| #10: Contextual Help | Retail=High, Tax=Critical, DAO=High | Medium | HIGH | Product/Eng | v1.2+ |
| #11: Trust Signals | Retail=Low, Tax=Critical, DAO=Critical | Low | HIGH | Product | v1.1 |
| #12: Feature Matrix | Retail=Medium, Tax=Critical, DAO=High | Medium | HIGH | Product | v1.2 |
| #13: Branding | Retail=Low, Tax=Medium, DAO=Medium | Low | MEDIUM | Design | v1.1 |
| #14: Function Examples | Retail=Medium, Tax=Low, DAO=Low | Medium | MEDIUM | Content | v1.2 |
| #15: Autocomplete | Retail=Low, Tax=Medium, DAO=Low | Medium | MEDIUM | Engineering | v1.3 |
| #16: Perf Metrics | Retail=Low, Tax=Medium, DAO=Medium | Medium | MEDIUM | Engineering | v1.3 |
| #17: Changelog | Retail=Low, Tax=Medium, DAO=Medium | Low | MEDIUM | Product | v1.2 |
| #18: Batch Operations | Retail=Low, Tax=Critical, DAO=High | High | MEDIUM | Engineering | v1.3+ |
| #19: Dark Mode | All=Low | Low | LOW | Design | v1.1+ |
| #20: Export/Download | Retail=Low, Tax=Medium, DAO=Medium | Medium | LOW | Engineering | v1.3+ |

---

## Key Metrics to Track Post-Implementation

1. **Time-to-first-data:** Current (estimated 15 min with docs) → Target (3 min with onboarding)
2. **Error rate:** % of formulas that return errors → Should decrease with better validation
3. **User retention:** % of users who return after first use → Track by ICP
4. **Template adoption:** Which templates are actually used → Drives feature priorities
5. **Support volume:** % of support requests → Should drop with better help
6. **Tax professional NPS:** Track separately, they're your power users
7. **DAO treasury adoption:** Number of DAOs using, % of treasury value tracked

---

## Conclusion

GoldRush Sheets has **strong backend functionality** (9 well-designed functions, solid error handling, production-grade caching). However, it faces a **critical UX gap**: users don't know what problems it solves, which solutions are for them, or how to succeed with it.

The product needs **orchestrated onboarding, contextual help, and trust signals** to meet goldrush.dev's standard. This is less about fixing bugs and more about **adding guidance surfaces** that goldrush.dev does exceptionally well.

The three ICPs have distinct needs:
- **Retail Traders:** Need discovery and quick wins (Quick Start template, function autocomplete)
- **Tax Professionals:** Need compliance confidence (SOC 2 signals, cost basis clarity, batch workflows)
- **DAO Treasurers:** Need security assurance (approval audits, multi-address support, trust signals)

**Implementing CRITICAL gaps (1-5) and HIGH gaps (6-12) will move GoldRush Sheets from "technically capable but hard to use" to "welcoming, self-serve, and trustworthy"—matching goldrush.dev's UX standard.**

---

**Document Version:** 1.0
**Date:** June 7, 2026
**Owner:** Product/UX Team
**Next Review:** After v1.1 implementation
