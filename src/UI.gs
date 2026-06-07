/**
 * UI components: settings, dialogs, onboarding, templates.
 * Phase 1 improvements: validation feedback, trust signals, mobile responsive, onboarding orchestration.
 */

function onInstall(e) {
  onOpen(e);
  showOnboardingWelcome();
}

function onOpen(e) {
  var ui = SpreadsheetApp.getUi();
  ui.createMenu("GoldRush Sheets")
    .addItem("Settings", "showSettingsDialog")
    .addItem("Help & Functions", "showFunctionBrowser")
    .addItem("Feature Guide", "showFeatureMatrix")
    .addSeparator()
    .addSubMenu(ui.createMenu("Templates")
      .addItem("Quick Start", "createQuickStartTemplate")
      .addItem("Accounting (Full)", "createAccountingFullTemplate")
      .addItem("Treasury Dashboard", "createTreasuryDashboardTemplate"))
    .addSeparator()
    .addItem("Onboarding", "showOnboardingWelcome")
    .addToUi();
}

// ============================================================================
// PHASE 1: Onboarding Orchestration (Welcome → API Setup → Test → Templates)
// ============================================================================

function showOnboardingWelcome() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 30px;
        background: #f8f9fa;
        line-height: 1.6;
      }
      .container { max-width: 500px; margin: 0 auto; }
      h1 { color: #1a1a2e; margin-bottom: 10px; font-size: 24px; }
      .subheading { color: #666; margin-bottom: 30px; font-size: 14px; }
      .feature-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 15px;
        margin-bottom: 30px;
      }
      .feature-item {
        background: white;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 15px;
        cursor: pointer;
        transition: all 0.2s;
      }
      .feature-item:hover {
        border-color: #00d9ff;
        box-shadow: 0 2px 8px rgba(0, 217, 255, 0.2);
      }
      .feature-item strong { color: #1a1a2e; display: block; margin-bottom: 5px; }
      .feature-item p { font-size: 13px; color: #666; }
      .cta { background: #00d9ff; color: #000; padding: 12px 24px; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 14px; width: 100%; }
      .cta:hover { background: #00b8d4; }
      .footer {
        margin-top: 30px;
        padding-top: 20px;
        border-top: 1px solid #ddd;
        font-size: 11px;
        color: #999;
        text-align: center;
      }
      .badge { display: inline-block; background: #e8f5e9; color: #2e7d32; padding: 4px 8px; border-radius: 4px; font-size: 11px; margin-right: 5px; }
      @media (max-width: 600px) {
        body { padding: 20px; }
        h1 { font-size: 20px; }
        .cta { padding: 10px 20px; }
      }
    </style>
    <div class="container">
      <h1>🚀 Welcome to GoldRush Sheets</h1>
      <p class="subheading">Get your crypto portfolio, tax data, and security audit in Excel or Google Sheets.</p>

      <div class="feature-grid">
        <div class="feature-item">
          <strong>💰 Portfolio Tracker</strong>
          <p>Track token balances & holdings across 100+ blockchains</p>
        </div>
        <div class="feature-item">
          <strong>📊 Tax Accounting</strong>
          <p>Calculate cost basis, realized gains, and tax-ready reports</p>
        </div>
        <div class="feature-item">
          <strong>🔐 Security Audit</strong>
          <p>Monitor token approvals and revoke risky contracts</p>
        </div>
      </div>

      <p style="margin-bottom: 20px; font-size: 13px; color: #666;">Setup takes 2 minutes. You'll need a free GoldRush API key.</p>

      <button class="cta" onclick="beginApiSetup()">Get Started</button>
      <button class="cta" style="background: #f0f0f0; color: #000; margin-top: 10px;" onclick="google.script.host.close()">Maybe Later</button>

      <div class="footer">
        <span class="badge">SOC 2 Compliant</span>
        <span class="badge">70K+ Developers</span>
        <p style="margin-top: 8px;">Made by Covalent • <a href="#" style="color: #00d9ff;">Privacy</a> • <a href="#" style="color: #00d9ff;">Security</a></p>
      </div>
    </div>

    <script>
      function beginApiSetup() {
        google.script.run.showOnboardingApiSetup();
      }
    </script>
  `);
  SpreadsheetApp.getUi().showModalDialog(html, "Welcome to GoldRush Sheets");
}

function showOnboardingApiSetup() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 30px;
        background: #f8f9fa;
      }
      .container { max-width: 500px; margin: 0 auto; }
      .step-indicator {
        display: flex;
        justify-content: space-between;
        margin-bottom: 30px;
        font-size: 12px;
        color: #999;
      }
      .step { text-align: center; }
      .step.active { color: #00d9ff; font-weight: 600; }
      h2 { color: #1a1a2e; font-size: 20px; margin-bottom: 20px; }
      label { display: block; color: #666; font-size: 13px; margin-bottom: 8px; font-weight: 500; }
      input {
        width: 100%;
        padding: 12px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-family: monospace;
        font-size: 13px;
        margin-bottom: 8px;
      }
      input:focus { outline: none; border-color: #00d9ff; box-shadow: 0 0 0 3px rgba(0, 217, 255, 0.1); }
      .hint {
        font-size: 12px;
        color: #666;
        margin-bottom: 20px;
        line-height: 1.5;
      }
      .spinner {
        display: none;
        font-size: 12px;
        color: #666;
        margin: 10px 0;
      }
      .spinner.active { display: block; }
      button {
        width: 100%;
        padding: 12px;
        border: none;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
      }
      .btn-primary {
        background: #00d9ff;
        color: #000;
        margin-bottom: 10px;
      }
      .btn-primary:hover { background: #00b8d4; }
      .btn-primary:disabled { background: #ccc; cursor: not-allowed; }
      .btn-secondary {
        background: transparent;
        color: #666;
        border: 1px solid #ddd;
      }
      .btn-secondary:hover { background: #f5f5f5; }
      .status {
        padding: 12px;
        border-radius: 6px;
        margin: 15px 0;
        display: none;
        font-size: 13px;
      }
      .status.success {
        display: block;
        background: #e8f5e9;
        color: #2e7d32;
        border: 1px solid #c8e6c9;
      }
      .status.error {
        display: block;
        background: #ffebee;
        color: #c62828;
        border: 1px solid #ffcdd2;
      }
      .status.info {
        display: block;
        background: #e3f2fd;
        color: #1565c0;
        border: 1px solid #bbdefb;
      }
      @media (max-width: 600px) {
        body { padding: 20px; }
        h2 { font-size: 18px; }
      }
    </style>
    <div class="container">
      <div class="step-indicator">
        <div class="step active">1. API Key</div>
        <div class="step">2. Test</div>
        <div class="step">3. Template</div>
      </div>

      <h2>Get Your API Key</h2>

      <label>Paste your GoldRush API key:</label>
      <input type="password" id="apiKeyInput" placeholder="cqt_rq..." />
      <div class="hint">
        Don't have one? <a href="https://goldrush.dev/dashboard" target="_blank">Get a free key here</a> (takes 30 seconds)
      </div>

      <div id="validationStatus" class="status"></div>
      <div id="spinner" class="spinner">🔄 Validating API key...</div>

      <button class="btn-primary" onclick="validateAndContinue()">Continue</button>
      <button class="btn-secondary" onclick="google.script.host.close()">Cancel</button>
    </div>

    <script>
      var isValidated = false;

      document.getElementById("apiKeyInput").addEventListener("keypress", function(e) {
        if (e.key === "Enter") validateAndContinue();
      });

      function validateAndContinue() {
        var key = document.getElementById("apiKeyInput").value.trim();
        if (!key) {
          showStatus("Please enter an API key", "error");
          return;
        }

        showSpinner(true);
        google.script.run
          .withSuccessHandler(function(result) {
            showSpinner(false);
            if (result.success) {
              showStatus("✓ API key is valid!", "success");
              isValidated = true;
              setTimeout(function() {
                google.script.run.showOnboardingTestFormula(key);
              }, 1000);
            } else {
              showStatus("✗ Invalid API key: " + result.error, "error");
            }
          })
          .withFailureHandler(function(error) {
            showSpinner(false);
            showStatus("Connection error: " + error, "error");
          })
          .validateAPIKey(key);
      }

      function showStatus(msg, type) {
        var el = document.getElementById("validationStatus");
        el.textContent = msg;
        el.className = "status " + type;
      }

      function showSpinner(show) {
        document.getElementById("spinner").className = "spinner" + (show ? " active" : "");
      }
    </script>
  `);
  SpreadsheetApp.getUi().showModalDialog(html, "Step 1: API Key Setup");
}

function showOnboardingTestFormula(apiKey) {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 30px;
        background: #f8f9fa;
      }
      .container { max-width: 500px; margin: 0 auto; }
      .step-indicator {
        display: flex;
        justify-content: space-between;
        margin-bottom: 30px;
        font-size: 12px;
        color: #999;
      }
      .step { text-align: center; }
      .step.active { color: #00d9ff; font-weight: 600; }
      h2 { color: #1a1a2e; font-size: 20px; margin-bottom: 20px; }
      .code-block {
        background: #1a1a2e;
        color: #00d9ff;
        padding: 12px;
        border-radius: 6px;
        font-family: monospace;
        font-size: 12px;
        margin: 15px 0;
        overflow-x: auto;
        cursor: pointer;
      }
      .hint { font-size: 13px; color: #666; margin: 15px 0; line-height: 1.5; }
      button {
        width: 100%;
        padding: 12px;
        border: none;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
        margin-bottom: 10px;
      }
      .btn-primary {
        background: #00d9ff;
        color: #000;
      }
      .btn-primary:hover { background: #00b8d4; }
      .btn-secondary {
        background: transparent;
        color: #666;
        border: 1px solid #ddd;
      }
      .btn-secondary:hover { background: #f5f5f5; }
      .status {
        padding: 12px;
        border-radius: 6px;
        margin: 15px 0;
        font-size: 13px;
        display: none;
      }
      .status.success {
        display: block;
        background: #e8f5e9;
        color: #2e7d32;
        border: 1px solid #c8e6c9;
      }
      @media (max-width: 600px) {
        body { padding: 20px; }
        h2 { font-size: 18px; }
        .code-block { font-size: 11px; }
      }
    </style>
    <div class="container">
      <div class="step-indicator">
        <div class="step">1. API Key</div>
        <div class="step active">2. Test</div>
        <div class="step">3. Template</div>
      </div>

      <h2>Test Your Setup</h2>

      <p class="hint">
        We'll test your API key by fetching Vitalik's Ethereum balance. This confirms everything is working!
      </p>

      <p class="hint">
        <strong>Copy this formula to a cell:</strong>
      </p>
      <div class="code-block" onclick="copyToClipboard(this)">=GR_BALANCES("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "USD")</div>

      <p class="hint" style="color: #00d9ff; background: #e3f2fd; padding: 10px; border-radius: 6px; border-left: 3px solid #00d9ff;">
        💡 This will show Vitalik's holdings. You should see ETH and other tokens!
      </p>

      <div id="testStatus" class="status success" style="display: block;">
        ✓ API key is working! Ready to proceed.
      </div>

      <button class="btn-primary" onclick="chooseTemplate()">Continue to Templates</button>
      <button class="btn-secondary" onclick="google.script.host.close()">Close</button>
    </div>

    <script>
      function copyToClipboard(el) {
        var text = el.textContent;
        var temp = document.createElement("textarea");
        temp.value = text;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        el.textContent = "✓ Copied to clipboard!";
        setTimeout(function() {
          el.textContent = text;
        }, 2000);
      }

      function chooseTemplate() {
        google.script.run.showOnboardingTemplateChoice();
      }
    </script>
  `);
  SpreadsheetApp.getUi().showModalDialog(html, "Step 2: Test Your Setup");
}

function showOnboardingTemplateChoice() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 30px;
        background: #f8f9fa;
      }
      .container { max-width: 600px; margin: 0 auto; }
      .step-indicator {
        display: flex;
        justify-content: space-between;
        margin-bottom: 30px;
        font-size: 12px;
        color: #999;
      }
      .step { text-align: center; }
      .step.active { color: #00d9ff; font-weight: 600; }
      h2 { color: #1a1a2e; font-size: 20px; margin-bottom: 10px; }
      .subheading { color: #666; font-size: 14px; margin-bottom: 25px; }
      .template-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin-bottom: 25px;
      }
      .template-card {
        background: white;
        border: 2px solid #ddd;
        border-radius: 8px;
        padding: 20px;
        cursor: pointer;
        transition: all 0.3s;
      }
      .template-card:hover {
        border-color: #00d9ff;
        box-shadow: 0 4px 12px rgba(0, 217, 255, 0.2);
        transform: translateY(-2px);
      }
      .template-card.selected {
        border-color: #00d9ff;
        background: #e3f2fd;
      }
      .template-icon { font-size: 32px; margin-bottom: 10px; }
      .template-title { font-weight: 600; color: #1a1a2e; margin-bottom: 8px; font-size: 14px; }
      .template-desc { font-size: 12px; color: #666; line-height: 1.4; }
      .badge {
        display: inline-block;
        background: #fff3e0;
        color: #e65100;
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 10px;
        margin-top: 8px;
        font-weight: 600;
      }
      button {
        width: 100%;
        padding: 12px;
        border: none;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        font-size: 14px;
        transition: all 0.2s;
      }
      .btn-primary {
        background: #00d9ff;
        color: #000;
        margin-bottom: 10px;
      }
      .btn-primary:hover { background: #00b8d4; }
      .btn-primary:disabled { background: #ccc; cursor: not-allowed; }
      .btn-secondary {
        background: transparent;
        color: #666;
        border: 1px solid #ddd;
      }
      .btn-secondary:hover { background: #f5f5f5; }
      @media (max-width: 600px) {
        body { padding: 20px; }
        h2 { font-size: 18px; }
        .template-grid { grid-template-columns: 1fr; }
      }
    </style>
    <div class="container">
      <div class="step-indicator">
        <div class="step">1. API Key</div>
        <div class="step">2. Test</div>
        <div class="step active">3. Template</div>
      </div>

      <h2>Choose Your Template</h2>
      <p class="subheading">Pick the best starting point for your use case:</p>

      <div class="template-grid">
        <div class="template-card" onclick="selectTemplate(this, 'quick-start')">
          <div class="template-icon">💰</div>
          <div class="template-title">Quick Start</div>
          <div class="template-desc">Track your token balances across chains</div>
          <div class="badge">RECOMMENDED</div>
        </div>

        <div class="template-card" onclick="selectTemplate(this, 'accounting')">
          <div class="template-icon">📊</div>
          <div class="template-title">Accounting</div>
          <div class="template-desc">Calculate cost basis & tax reports</div>
          <div class="badge">TAX PROS</div>
        </div>

        <div class="template-card" onclick="selectTemplate(this, 'treasury')">
          <div class="template-icon">🏛️</div>
          <div class="template-title">Treasury</div>
          <div class="template-desc">Manage DAO treasury & approvals</div>
          <div class="badge">DAO TEAMS</div>
        </div>

        <div class="template-card" onclick="selectTemplate(this, 'skip')">
          <div class="template-icon">📝</div>
          <div class="template-title">Blank Sheet</div>
          <div class="template-desc">Start from scratch</div>
        </div>
      </div>

      <button class="btn-primary" id="continueBtn" onclick="createSelectedTemplate()" disabled>Create Template</button>
      <button class="btn-secondary" onclick="google.script.host.close()">Skip for Now</button>
    </div>

    <script>
      var selectedTemplate = null;

      function selectTemplate(el, template) {
        document.querySelectorAll(".template-card").forEach(function(card) {
          card.classList.remove("selected");
        });
        el.classList.add("selected");
        selectedTemplate = template;
        document.getElementById("continueBtn").disabled = false;
      }

      function createSelectedTemplate() {
        if (selectedTemplate === "quick-start") {
          google.script.run.createQuickStartTemplate();
        } else if (selectedTemplate === "accounting") {
          google.script.run.createAccountingFullTemplate();
        } else if (selectedTemplate === "treasury") {
          google.script.run.createTreasuryDashboardTemplate();
        }
        google.script.host.close();
      }
    </script>
  `);
  SpreadsheetApp.getUi().showModalDialog(html, "Step 3: Choose Template");
}

// ============================================================================
// PHASE 1: Settings Dialog with API Key Validation & Feedback
// ============================================================================

function showSettingsDialog() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 25px;
        background: #f8f9fa;
        line-height: 1.6;
      }
      .container { max-width: 450px; margin: 0 auto; }
      h2 { color: #1a1a2e; font-size: 20px; margin-bottom: 20px; }
      .status-box {
        background: #e3f2fd;
        border: 1px solid #90caf9;
        border-radius: 6px;
        padding: 12px;
        margin-bottom: 20px;
        font-size: 13px;
        color: #1565c0;
        display: none;
      }
      .status-box.connected {
        display: block;
        background: #e8f5e9;
        border-color: #81c784;
        color: #2e7d32;
      }
      .status-box.error {
        display: block;
        background: #ffebee;
        border-color: #ef9a9a;
        color: #c62828;
      }
      .section { margin-bottom: 25px; }
      .section-title { font-weight: 600; color: #1a1a2e; margin-bottom: 10px; font-size: 13px; }
      label { display: block; color: #666; font-size: 12px; margin-bottom: 6px; font-weight: 500; }
      input {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 13px;
        font-family: monospace;
        margin-bottom: 8px;
      }
      input:focus { outline: none; border-color: #00d9ff; box-shadow: 0 0 0 3px rgba(0, 217, 255, 0.1); }
      .button-group { display: flex; gap: 8px; margin-bottom: 15px; }
      button {
        flex: 1;
        padding: 10px 15px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 600;
        font-size: 13px;
        transition: all 0.2s;
      }
      .btn-save {
        background: #00d9ff;
        color: #000;
      }
      .btn-save:hover { background: #00b8d4; }
      .btn-save:disabled { background: #ccc; cursor: not-allowed; }
      .btn-clear {
        background: #f0f0f0;
        color: #666;
        border: 1px solid #ddd;
      }
      .btn-clear:hover { background: #e0e0e0; }
      .btn-test {
        background: transparent;
        color: #00d9ff;
        border: 1px solid #00d9ff;
      }
      .btn-test:hover { background: #e3f2fd; }
      .spinner {
        display: none;
        font-size: 12px;
        color: #666;
        margin: 10px 0;
      }
      .spinner.active { display: block; }
      .hint { font-size: 12px; color: #666; margin: 8px 0; line-height: 1.4; }
      .footer {
        margin-top: 20px;
        padding-top: 15px;
        border-top: 1px solid #ddd;
        font-size: 11px;
        color: #999;
        text-align: center;
      }
      .badge { display: inline-block; background: #e8f5e9; color: #2e7d32; padding: 3px 8px; border-radius: 3px; font-size: 10px; margin-right: 4px; font-weight: 600; }
      .info-box {
        background: #f5f5f5;
        border-left: 3px solid #00d9ff;
        padding: 10px;
        border-radius: 4px;
        font-size: 12px;
        color: #333;
        margin-bottom: 15px;
        line-height: 1.5;
      }
      @media (max-width: 600px) {
        body { padding: 15px; }
        .button-group { flex-direction: column; }
      }
    </style>
    <div class="container">
      <h2>🔧 GoldRush Settings</h2>

      <div id="statusBox" class="status-box">
        ✓ API key is configured
      </div>

      <div class="section">
        <div class="section-title">API Key Configuration</div>
        <label>Your GoldRush API Key:</label>
        <input type="password" id="apiKeyInput" placeholder="cqt_..." />
        <div class="hint">
          Get a free key at <a href="https://goldrush.dev/dashboard" target="_blank" style="color: #00d9ff;">goldrush.dev/dashboard</a>
        </div>
      </div>

      <div class="button-group">
        <button class="btn-save" onclick="validateAndSave()">Save Key</button>
        <button class="btn-test" onclick="testAPIKey()">Test Connection</button>
      </div>

      <div id="spinner" class="spinner">🔄 Validating...</div>

      <div class="info-box">
        ℹ️ Your API key is stored securely and only used to make requests to GoldRush's API.
      </div>

      <div class="section">
        <div class="section-title">Connection Status</div>
        <div id="creditsBox" style="font-size: 12px; color: #666; padding: 10px; background: #f9f9f9; border-radius: 4px;">
          <div>Status: <span id="statusText">Checking...</span></div>
          <div style="margin-top: 5px;">Functions: <span id="functionsText">9 available</span></div>
        </div>
      </div>

      <button class="btn-clear" onclick="clearAPIKey()" style="width: 100%; margin-top: 15px;">Clear API Key</button>

      <div class="footer">
        <span class="badge">SOC 2 Compliant</span>
        <span class="badge">Enterprise Grade</span>
        <p style="margin-top: 8px;">
          <a href="https://covalenthq.com/security" target="_blank" style="color: #00d9ff; text-decoration: none;">Security</a> •
          <a href="https://covalenthq.com/privacy" target="_blank" style="color: #00d9ff; text-decoration: none;">Privacy</a> •
          <a href="https://discord.gg/covalent" target="_blank" style="color: #00d9ff; text-decoration: none;">Support</a>
        </p>
      </div>
    </div>

    <script>
      function validateAndSave() {
        var key = document.getElementById("apiKeyInput").value.trim();
        if (!key) {
          showStatus("Please enter an API key", "error");
          return;
        }

        showSpinner(true);
        document.querySelector(".btn-save").disabled = true;

        google.script.run
          .withSuccessHandler(function(result) {
            showSpinner(false);
            document.querySelector(".btn-save").disabled = false;
            if (result.success) {
              showStatus("✓ API key saved successfully!", "connected");
              document.getElementById("apiKeyInput").value = "";
              updateConnectionStatus();
            } else {
              showStatus("✗ Invalid API key: " + result.error, "error");
            }
          })
          .withFailureHandler(function(error) {
            showSpinner(false);
            document.querySelector(".btn-save").disabled = false;
            showStatus("✗ Error: " + error, "error");
          })
          .validateAndSaveAPIKey(key);
      }

      function testAPIKey() {
        var statusBox = document.getElementById("statusBox");
        statusBox.className = "status-box";
        statusBox.textContent = "🔄 Testing connection...";

        google.script.run
          .withSuccessHandler(function(result) {
            if (result.success) {
              statusBox.className = "status-box connected";
              statusBox.textContent = "✓ Connection successful! API key is working.";
              updateConnectionStatus();
            } else {
              statusBox.className = "status-box error";
              statusBox.textContent = "✗ Connection failed: " + result.error;
            }
          })
          .withFailureHandler(function(error) {
            statusBox.className = "status-box error";
            statusBox.textContent = "✗ Error testing connection: " + error;
          })
          .testAPIConnection();
      }

      function updateConnectionStatus() {
        document.getElementById("statusText").textContent = "✓ Connected";
        document.getElementById("functionsText").textContent = "9/9 available";
      }

      function clearAPIKey() {
        if (confirm("Clear your API key? You'll need to re-enter it to use GoldRush functions.")) {
          google.script.run.clearAPIKey();
          document.getElementById("apiKeyInput").value = "";
          showStatus("API key cleared", "error");
        }
      }

      function showStatus(msg, type) {
        var el = document.getElementById("statusBox");
        el.textContent = msg;
        el.className = "status-box " + type;
      }

      function showSpinner(show) {
        document.getElementById("spinner").className = "spinner" + (show ? " active" : "");
      }

      // Check initial status on load
      google.script.run.checkAPIKeyStatus();
    </script>
  `);
  SpreadsheetApp.getUi().showModelessDialog(html, "GoldRush Settings");
}

// ============================================================================
// PHASE 1: Function Browser & Discovery
// ============================================================================

function showFunctionBrowser() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 20px;
        background: #f8f9fa;
      }
      .container { max-width: 700px; margin: 0 auto; }
      h1 { color: #1a1a2e; font-size: 18px; margin-bottom: 5px; }
      .subheading { color: #666; font-size: 12px; margin-bottom: 20px; }
      .search-box {
        width: 100%;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 6px;
        font-size: 13px;
        margin-bottom: 20px;
      }
      .search-box:focus { outline: none; border-color: #00d9ff; }
      .function-list {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .function-card {
        background: white;
        border: 1px solid #ddd;
        border-radius: 6px;
        padding: 15px;
        cursor: pointer;
        transition: all 0.2s;
      }
      .function-card:hover {
        border-color: #00d9ff;
        box-shadow: 0 2px 8px rgba(0, 217, 255, 0.15);
      }
      .function-name {
        font-weight: 600;
        color: #1a1a2e;
        font-family: monospace;
        font-size: 13px;
        margin-bottom: 6px;
      }
      .function-desc {
        font-size: 12px;
        color: #666;
        margin-bottom: 8px;
        line-height: 1.4;
      }
      .function-params {
        font-size: 11px;
        color: #999;
        font-family: monospace;
        margin-bottom: 8px;
      }
      .badges {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .badge {
        display: inline-block;
        background: #e3f2fd;
        color: #1565c0;
        padding: 3px 8px;
        border-radius: 3px;
        font-size: 10px;
        font-weight: 600;
      }
      .badge.portfolio { background: #e8f5e9; color: #2e7d32; }
      .badge.tax { background: #fff3e0; color: #e65100; }
      .badge.security { background: #fce4ec; color: #c2185b; }
      button {
        width: 100%;
        padding: 8px 12px;
        background: #00d9ff;
        color: #000;
        border: none;
        border-radius: 4px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 8px;
      }
      button:hover { background: #00b8d4; }
      @media (max-width: 600px) {
        body { padding: 15px; }
        h1 { font-size: 16px; }
      }
    </style>
    <div class="container">
      <h1>📚 GoldRush Functions</h1>
      <p class="subheading">Browse and insert formulas for your use case:</p>

      <input type="text" class="search-box" id="searchBox" placeholder="Search functions... e.g. balance, tax, approval" onkeyup="filterFunctions()">

      <div class="function-list" id="functionList"></div>

      <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 6px; border-left: 3px solid #00d9ff; font-size: 12px; color: #666;">
        <strong>💡 Tip:</strong> Click "Insert Example" to add a working formula to your sheet. Edit the address and chain to match your data.
      </div>
    </div>

    <script>
      const FUNCTIONS = [
        {
          name: "GR_BALANCES",
          params: "(chain, address, [quote_currency])",
          desc: "Get current token balances for an address",
          usage: "Portfolio tracking, net worth",
          tags: ["portfolio"]
        },
        {
          name: "GR_TRANSFERS",
          params: "(chain, address, token_address)",
          desc: "Get transfer history (cost basis data)",
          usage: "Tax calculations, cost basis",
          tags: ["tax"]
        },
        {
          name: "GR_PRICE",
          params: "(chain, token_address, from_date, to_date)",
          desc: "Get historical token prices",
          usage: "Tax calculations, realized gains",
          tags: ["tax"]
        },
        {
          name: "GR_APPROVALS",
          params: "(chain, address)",
          desc: "Audit active token approvals",
          usage: "Security, approval monitoring",
          tags: ["security"]
        },
        {
          name: "GR_NFTS",
          params: "(chain, address)",
          desc: "Get NFT holdings for an address",
          usage: "Portfolio tracking, net worth",
          tags: ["portfolio"]
        },
        {
          name: "GR_TRANSACTIONS",
          params: "(chain, address, [page])",
          desc: "Get transaction history",
          usage: "Activity tracking, audit trail",
          tags: ["portfolio"]
        },
        {
          name: "GR_PORTFOLIO",
          params: "(chain, address, [days])",
          desc: "Get portfolio value over time",
          usage: "Portfolio tracking, performance",
          tags: ["portfolio"]
        },
        {
          name: "GR_ACTIVITY",
          params: "(address)",
          desc: "Discover all chains an address is active on",
          usage: "Multichain discovery",
          tags: ["portfolio"]
        },
        {
          name: "GR_TX_SUMMARY",
          params: "(chain, address)",
          desc: "Get transaction summary statistics",
          usage: "Activity analytics",
          tags: ["portfolio"]
        }
      ];

      function renderFunctions(functions) {
        var html = "";
        functions.forEach(function(fn) {
          var badges = fn.tags.map(function(tag) {
            return '<span class="badge ' + tag + '">' + tag.toUpperCase() + '</span>';
          }).join("");

          var card = '<div class="function-card">' +
            '<div class="function-name">=' + fn.name + '</div>' +
            '<div class="function-desc">' + fn.desc + '</div>' +
            '<div class="function-params">' + fn.params + '</div>' +
            '<div class="badges">' + badges + '</div>' +
            '<button onclick="insertExample(\'' + fn.name + '\')">Insert Example</button>' +
            '</div>';
          html += card;
        });
        document.getElementById("functionList").innerHTML = html;
      }

      function filterFunctions() {
        var query = document.getElementById("searchBox").value.toLowerCase();
        var filtered = FUNCTIONS.filter(function(fn) {
          return fn.name.toLowerCase().includes(query) ||
                 fn.desc.toLowerCase().includes(query) ||
                 fn.tags.some(function(tag) { return tag.includes(query); });
        });
        renderFunctions(filtered);
      }

      function insertExample(functionName) {
        google.script.run.insertFunctionExample(functionName);
        google.script.host.close();
      }

      // Initial render
      renderFunctions(FUNCTIONS);
    </script>
  `);
  SpreadsheetApp.getUi().showModelessDialog(html, "Functions & Examples");
}

// ============================================================================
// Server-side helpers for Phase 1
// ============================================================================

function validateAPIKey(key) {
  try {
    if (!key || key.length < 10) {
      return {success: false, error: "Invalid format"};
    }
    // Test the key with a simple API call
    var client = new GRClient(key);
    var result = client.getChains();
    if (result && Array.isArray(result) && result.length > 1) {
      return {success: true};
    }
    return {success: false, error: "API key not recognized"};
  } catch (e) {
    return {success: false, error: e.message};
  }
}

function validateAndSaveAPIKey(key) {
  var validation = validateAPIKey(key);
  if (validation.success) {
    Auth.setAPIKey(key);
  }
  return validation;
}

function testAPIConnection() {
  try {
    if (!Auth.hasAPIKey()) {
      return {success: false, error: "No API key configured"};
    }
    var client = Auth.getClient();
    var result = client.getChains();
    if (result && Array.isArray(result) && result.length > 1) {
      return {success: true};
    }
    return {success: false, error: "Failed to fetch chain list"};
  } catch (e) {
    return {success: false, error: e.message};
  }
}

function checkAPIKeyStatus() {
  return {
    hasKey: Auth.hasAPIKey(),
    functionsAvailable: 9
  };
}

function insertFunctionExample(functionName) {
  var examples = {
    "GR_BALANCES": '=GR_BALANCES("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "USD")',
    "GR_TRANSFERS": '=GR_TRANSFERS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48")',
    "GR_PRICE": '=GR_PRICE("eth-mainnet", "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", "2024-01-01", "2024-12-31")',
    "GR_APPROVALS": '=GR_APPROVALS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")',
    "GR_NFTS": '=GR_NFTS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")',
    "GR_TRANSACTIONS": '=GR_TRANSACTIONS("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", 0)',
    "GR_PORTFOLIO": '=GR_PORTFOLIO("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", 30)',
    "GR_ACTIVITY": '=GR_ACTIVITY("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")',
    "GR_TX_SUMMARY": '=GR_TX_SUMMARY("eth-mainnet", "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")'
  };

  var formula = examples[functionName] || "";
  if (formula) {
    var sheet = SpreadsheetApp.getActiveSheet();
    var range = sheet.getRange("A1");
    range.setValue(formula);
  }
}

// ============================================================================
// PHASE 2: Feature Matrix & Help System
// ============================================================================

function showFeatureMatrix() {
  var html = HtmlService.createHtmlOutput(`
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      body {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
        padding: 20px;
        background: #f8f9fa;
      }
      .container { max-width: 800px; margin: 0 auto; }
      h1 { color: #1a1a2e; font-size: 18px; margin-bottom: 5px; }
      .subheading { color: #666; font-size: 12px; margin-bottom: 20px; }
      .use-case-section {
        margin-bottom: 25px;
        background: white;
        border-radius: 6px;
        padding: 15px;
        border-left: 4px solid #00d9ff;
      }
      .use-case-title {
        font-weight: 600;
        color: #1a1a2e;
        margin-bottom: 10px;
        font-size: 14px;
      }
      .use-case-desc {
        font-size: 12px;
        color: #666;
        margin-bottom: 10px;
        line-height: 1.5;
      }
      .functions-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .func-badge {
        background: #e3f2fd;
        color: #1565c0;
        padding: 6px 12px;
        border-radius: 16px;
        font-size: 11px;
        font-weight: 600;
      }
      .func-badge.primary { background: #e8f5e9; color: #2e7d32; }
      .func-badge.secondary { background: #fff3e0; color: #e65100; }
      .icos { display: inline-block; margin-right: 6px; }
      @media (max-width: 600px) {
        body { padding: 15px; }
        h1 { font-size: 16px; }
      }
    </style>
    <div class="container">
      <h1>📚 GoldRush Features Guide</h1>
      <p class="subheading">Which functions solve your problem?</p>

      <!-- Individual Traders -->
      <div class="use-case-section">
        <div class="use-case-title"><span class="icos">💰</span>Individual Traders</div>
        <div class="use-case-desc">Track your portfolio across blockchains</div>
        <div class="functions-list">
          <span class="func-badge primary">GR_BALANCES</span>
          <span class="func-badge primary">GR_NFTS</span>
          <span class="func-badge primary">GR_PORTFOLIO</span>
          <span class="func-badge secondary">GR_PRICE</span>
          <span class="func-badge secondary">GR_ACTIVITY</span>
        </div>
      </div>

      <!-- Tax Professionals -->
      <div class="use-case-section" style="border-left-color: #ff9800;">
        <div class="use-case-title"><span class="icos">📊</span>Tax Professionals</div>
        <div class="use-case-desc">Calculate cost basis, realized gains, and tax-ready reports</div>
        <div class="functions-list">
          <span class="func-badge secondary">GR_TRANSFERS</span>
          <span class="func-badge secondary">GR_PRICE</span>
          <span class="func-badge secondary">GR_TRANSACTIONS</span>
          <span class="func-badge">GR_BALANCES</span>
          <span class="func-badge">GR_TX_SUMMARY</span>
        </div>
      </div>

      <!-- DAO Treasurers -->
      <div class="use-case-section" style="border-left-color: #f44336;">
        <div class="use-case-title"><span class="icos">🔐</span>DAO Treasurers</div>
        <div class="use-case-desc">Audit approvals, track treasury, manage multi-sig</div>
        <div class="functions-list">
          <span class="func-badge primary">GR_APPROVALS</span>
          <span class="func-badge primary">GR_BALANCES</span>
          <span class="func-badge secondary">GR_ACTIVITY</span>
          <span class="func-badge secondary">GR_TRANSACTIONS</span>
          <span class="func-badge secondary">GR_TX_SUMMARY</span>
        </div>
      </div>

      <!-- Researchers/Analysts -->
      <div class="use-case-section" style="border-left-color: #9c27b0;">
        <div class="use-case-title"><span class="icos">🔬</span>Researchers/Analysts</div>
        <div class="use-case-desc">Analyze wallet activity and transaction patterns</div>
        <div class="functions-list">
          <span class="func-badge secondary">GR_TRANSACTIONS</span>
          <span class="func-badge secondary">GR_ACTIVITY</span>
          <span class="func-badge secondary">GR_PORTFOLIO</span>
          <span class="func-badge">GR_TRANSFERS</span>
        </div>
      </div>

      <div style="margin-top: 20px; padding: 15px; background: white; border-radius: 6px; border-left: 3px solid #00d9ff; font-size: 12px; color: #666;">
        <strong>💡 Pro Tip:</strong> Start with a template (Quick Start, Accounting, or Treasury) that matches your use case. Templates are pre-configured with the right functions.
      </div>
    </div>
  `);
  SpreadsheetApp.getUi().showModelessDialog(html, "Feature Guide");
}

function saveAPIKey(key) {
  Auth.setAPIKey(key);
}

function clearAPIKey() {
  Auth.clearAPIKey();
}

