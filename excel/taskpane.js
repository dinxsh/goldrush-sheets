/**
 * GoldRush Sheets for Excel - Taskpane Event Handlers
 */

async function saveSettings() {
  const apiKey = document.getElementById('apiKey').value;

  if (!apiKey) {
    showStatus('Please enter an API key.', 'error');
    return;
  }

  try {
    localStorage.setItem('gr_api_key', JSON.stringify(apiKey));
    showStatus('API key saved! You can now use GoldRush functions in your worksheet.', 'success');
    document.getElementById('apiKey').value = '';
  } catch (e) {
    showStatus('Failed to save: ' + e.message, 'error');
  }
}

function clearSettings() {
  if (!confirm('Clear your API key?')) {
    return;
  }

  try {
    localStorage.removeItem('gr_api_key');
    showStatus('API key cleared.', 'success');
  } catch (e) {
    showStatus('Failed to clear: ' + e.message, 'error');
  }
}

function showStatus(message, type) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = 'status ' + type;
}

// Check if API key exists on load
document.addEventListener('DOMContentLoaded', () => {
  try {
    const apiKey = localStorage.getItem('gr_api_key');
    if (apiKey) {
      showStatus('API key configured. Functions ready to use.', 'success');
    }
  } catch (e) {
    // Silently fail if localStorage unavailable
  }
});
