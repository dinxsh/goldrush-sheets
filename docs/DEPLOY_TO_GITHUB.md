# Deploy to GitHub (dinxsh namespace)

## 🚀 Quick Deploy Instructions

### Step 1: Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. **Repository name**: `goldrush-sheets`
3. **Description**: `Crypto portfolio tracking, tax accounting, and security auditing in Google Sheets and Excel`
4. **Visibility**: Public
5. **Initialize repository**: NO (we already have commits)
6. Click "Create repository"

---

### Step 2: Push to GitHub

Run these commands in your terminal:

```bash
cd C:\Users\hp\Desktop\code\startups\covalenthq\goldrush-sheets

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/dinxsh/goldrush-sheets.git

# Verify remote
git remote -v

# Push to GitHub
git branch -M main
git push -u origin main
```

**That's it!** Your repo is now live.

---

### Step 3: Configure GitHub Settings

1. Go to [github.com/dinxsh/goldrush-sheets/settings](https://github.com/dinxsh/goldrush-sheets/settings)

2. **About Section**:
   - Add description: "Crypto portfolio tracking, tax accounting, and security auditing"
   - Add website: `https://goldrush.dev`
   - Topics: `crypto`, `google-sheets`, `excel`, `blockchain`, `portfolio-tracking`, `tax-accounting`

3. **Features**:
   - Enable "Discussions" (for community support)
   - Disable "Wikis" (we have /docs)
   - Enable "Issues" (for bug reports)

4. **Social Preview**:
   - Upload an image (optional)

---

## 📁 Repo Structure

```
goldrush-sheets/
├── README.md                  # Main landing page
├── LICENSE                    # MIT License
├── CONTRIBUTING.md            # How to contribute
├── DEPLOY_TO_GITHUB.md       # (This file)
├── .gitignore                # Git ignore rules
│
├── docs/                      # Documentation
│   ├── SETUP_GOOGLE_SHEETS.md
│   ├── SETUP_EXCEL.md
│   ├── FUNCTIONS_REFERENCE.md
│   ├── QUICK_START_TESTING.md
│   ├── PHASE_1_IMPLEMENTATION.md
│   ├── PHASE_2_IMPLEMENTATION.md
│   ├── PHASE_3_IMPLEMENTATION.md
│   ├── COMPETITIVE_ANALYSIS.md
│   └── UX_AUDIT_REPORT.md
│
├── src/                       # Source code (Google Apps Script)
│   ├── code.gs               # 9 custom functions
│   ├── UI.gs                 # All dialogs & menus
│   ├── Auth.gs               # API key management
│   ├── GRClient.gs           # GoldRush API client
│   ├── Validators.gs         # Input validation
│   ├── ChainManager.gs       # Chain validation
│   ├── Cache.gs              # Caching layer
│   ├── Config.gs             # Configuration
│   ├── AccountingEngine.gs   # Tax calculations
│   └── ExcelAdapter.js       # Excel wrapper
│
├── excel/                     # Excel-specific files
│   ├── functions.json
│   ├── taskpane.html
│   └── taskpane.js
│
├── templates/                 # Template sheets
│   ├── QuickStart.gs
│   ├── AccountingTemplate.gs
│   └── TreasuryDashboard.gs
│
└── test/                      # Tests
    ├── GRClient.test.gs
    ├── Validators.test.gs
    └── ...
```

---

## 🌐 GitHub Features to Enable

### GitHub Pages (Optional - for documentation site)

1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: `main` / `docs` folder
4. Save

This creates a documentation site at `https://dinxsh.github.io/goldrush-sheets`

---

## 📊 Suggested GitHub Actions

Create `.github/workflows/validate.yml` to auto-test on push:

```yaml
name: Validate Code

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Validate syntax
        run: echo "Add syntax validation here"
      - name: Check documentation
        run: echo "Verify docs are up-to-date"
```

---

## 🔗 Useful Links

After deploying:

- **Repository**: https://github.com/dinxsh/goldrush-sheets
- **Issues**: https://github.com/dinxsh/goldrush-sheets/issues
- **Discussions**: https://github.com/dinxsh/goldrush-sheets/discussions
- **Releases**: https://github.com/dinxsh/goldrush-sheets/releases

---

## 📝 Next Steps

1. ✅ Push to GitHub (see Step 2 above)
2. ✅ Configure settings (see Step 3 above)
3. Add CI/CD workflows (GitHub Actions)
4. Create release tags for marketplace submissions
5. Set up discussions for community support
6. Add code owners (CODEOWNERS file)

---

## 🤝 Maintain the Repo

### For Updates

```bash
# Pull latest
git pull origin main

# Make changes
# Edit files...

# Commit
git add .
git commit -m "feat: description of change"

# Push
git push origin main
```

### For Releases

```bash
# Tag a release
git tag -a v1.0.0 -m "v1.0 - Initial release"
git push origin v1.0.0

# Create release on GitHub
# Go to Releases > Create new release > Select tag > Publish
```

---

## ❓ FAQ

**Q: Should I make it private?**
A: No - open source attracts contributors and builds trust

**Q: Can I add collaborators?**
A: Yes - Settings > Collaborators > Add people

**Q: How do I accept contributions?**
A: Pull requests → Review → Merge. See CONTRIBUTING.md for guidelines

---

**Ready?** Run the push commands in Step 2 above! 🚀
