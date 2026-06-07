/**
 * GoldRush Sheets for Excel
 * Office.js custom functions
 *
 * NOTE: This adapter is designed to be hosted on a Gateway server that handles
 * API calls. Each function marshals parameters to the gateway and returns results.
 */

// Storage for API key
const ExcelStorage = {
  getAPIKey: () => {
    try {
      return JSON.parse(localStorage.getItem('gr_api_key')) || null;
    } catch (e) {
      return null;
    }
  },
  setAPIKey: (key) => {
    localStorage.setItem('gr_api_key', JSON.stringify(key));
  },
  clearAPIKey: () => {
    localStorage.removeItem('gr_api_key');
  }
};

// Gateway client
class GoldRushGateway {
  constructor(apiKey, gatewayUrl = 'https://goldrush-sheets-gateway.example.com') {
    this.apiKey = apiKey;
    this.gatewayUrl = gatewayUrl;
    this.cache = {};
  }

  async call(endpoint, params) {
    const cacheKey = `${endpoint}:${JSON.stringify(params)}`;
    if (this.cache[cacheKey]) {
      return this.cache[cacheKey];
    }

    try {
      const response = await fetch(`${this.gatewayUrl}/api/${endpoint}`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(params)
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      this.cache[cacheKey] = data;
      return data;
    } catch (error) {
      return [['Error'], [error.message]];
    }
  }
}

// Initialize gateway
let gateway = null;

// Helper to get gateway instance
function getGateway() {
  const apiKey = ExcelStorage.getAPIKey();
  if (!apiKey) {
    return null;
  }
  if (!gateway) {
    gateway = new GoldRushGateway(apiKey);
  }
  return gateway;
}

// Helper to return error
function returnError(message) {
  return [['Error'], [message]];
}

// Custom Functions

CustomFunctions.register('GR_BALANCES', async (chain, address, quoteCurrency) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('balances', {
    chain,
    address,
    quoteCurrency: quoteCurrency || 'USD'
  });
});

CustomFunctions.register('GR_TRANSACTIONS', async (chain, address, page) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('transactions', {
    chain,
    address,
    page: page || 0
  });
});

CustomFunctions.register('GR_PORTFOLIO', async (chain, address, days) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('portfolio', {
    chain,
    address,
    days: days || 30
  });
});

CustomFunctions.register('GR_TRANSFERS', async (chain, address, tokenAddress) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('transfers', {
    chain,
    address,
    tokenAddress
  });
});

CustomFunctions.register('GR_NFTS', async (chain, address) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('nfts', {
    chain,
    address
  });
});

CustomFunctions.register('GR_PRICE', async (chain, tokenAddress, fromDate, toDate) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('price', {
    chain,
    tokenAddress,
    fromDate,
    toDate
  });
});

CustomFunctions.register('GR_APPROVALS', async (chain, address) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('approvals', {
    chain,
    address
  });
});

CustomFunctions.register('GR_ACTIVITY', async (address) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('activity', {
    address
  });
});

CustomFunctions.register('GR_TX_SUMMARY', async (chain, address) => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('txsummary', {
    chain,
    address
  });
});

CustomFunctions.register('GR_CHAINS', async () => {
  const gw = getGateway();
  if (!gw) {
    return returnError('No API key. Open Settings to configure.');
  }
  return gw.call('chains', {});
});
