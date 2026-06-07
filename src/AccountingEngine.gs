/**
 * Accounting calculations: ACB, capital gains, PnL.
 * Adapted from Harish's original logic with multichain support.
 */
class AccountingEngine {
  /**
   * Calculate Average Cost Basis across all transfers (with validation).
   * Safe wrapper that validates inputs before processing.
   * @param {Array<Array>} transferRows - Transfer history (from =GR_TRANSFERS)
   * @param {string} tokenSymbol - Token symbol to aggregate
   * @returns {number} Average cost basis (price per unit)
   */
  static calculateACBSafe(transferRows, tokenSymbol) {
    // Validate inputs
    if (!transferRows || !Array.isArray(transferRows)) {
      throw new Error("Invalid transfer rows: must be array");
    }
    if (transferRows.length < 2) {
      throw new Error("No transfer data for " + tokenSymbol);
    }
    if (!tokenSymbol || typeof tokenSymbol !== "string") {
      throw new Error("Invalid token symbol");
    }

    // Check required headers
    var headers = transferRows[0];
    if (headers.indexOf("delta") === -1 || headers.indexOf("delta_quote") === -1) {
      throw new Error("Invalid transfer data: missing required columns (delta, delta_quote)");
    }

    // Call the actual ACB calculation
    return this.calculateACB(transferRows, tokenSymbol);
  }

  /**
   * Calculate Average Cost Basis across all transfers.
   * @param {Array<Array>} transferRows - Transfer history (from =GR_TRANSFERS)
   * @param {string} tokenSymbol - Token symbol to aggregate
   * @returns {number} Average cost basis (price per unit)
   */
  static calculateACB(transferRows, tokenSymbol) {
    if (!transferRows || transferRows.length < 2) return 0; // No data

    var headers = transferRows[0];
    var deltaQuoteIdx = headers.indexOf("delta_quote");
    var deltaIdx = headers.indexOf("delta");
    var transferTypeIdx = headers.indexOf("transfer_type");

    if (deltaQuoteIdx === -1 || deltaIdx === -1) return 0;

    var totalCost = 0;
    var totalUnits = 0;
    var warnings = [];

    // Iterate through transfers in chronological order
    for (var i = 1; i < transferRows.length; i++) {
      var row = transferRows[i];
      var transferType = row[transferTypeIdx] || "IN";
      var delta = parseFloat(row[deltaIdx]) || 0;
      var deltaQuote = parseFloat(row[deltaQuoteIdx]) || 0;

      if (transferType === "IN") {
        // Purchase: add to cost basis
        totalCost += deltaQuote;
        totalUnits += delta;
      } else if (transferType === "OUT") {
        // Sale: deduct cost proportionally
        if (totalUnits <= 0) {
          // WARNING: Selling when we have no position. This can happen with:
          // - Bridged tokens (sold on chain A, appeared on chain B later)
          // - Staking/unstaking cycles
          // - Data sync issues
          // Treat as separate cost basis entry (don't deduct, assume cost is deltaQuote / delta if available)
          warnings.push("Row " + i + ": Sale detected with zero balance. Treating as cost entry.");
          totalCost += deltaQuote;
          totalUnits += delta; // Effectively a position reset
        } else if (delta > totalUnits) {
          // WARNING: Selling more than owned. Cap the sale at available units.
          warnings.push("Row " + i + ": Selling " + delta + " units but only " + totalUnits + " available. Capping sale.");
          var avgCost = totalCost / totalUnits;
          totalCost -= avgCost * totalUnits; // Sell all remaining
          totalUnits = 0;
        } else {
          // Normal sale: deduct cost proportionally
          var avgCost = totalCost / totalUnits;
          totalCost -= avgCost * delta;
          totalUnits -= delta;
        }
      }
    }

    // Log warnings (use Logger.log if available in this context)
    if (warnings.length > 0) {
      try {
        Logger.log("ACB Warnings for " + tokenSymbol + ": " + warnings.join("; "));
      } catch (e) {
        // Logger may not be available, silently continue
      }
    }

    return totalUnits > 0 ? totalCost / totalUnits : 0;
  }

  /**
   * Calculate realized capital gains from a sale.
   * @param {number} salePrice - Price received (delta_quote)
   * @param {number} saleQuantity - Units sold (delta)
   * @param {number} acb - Average cost basis
   * @returns {number} Realized gain/loss
   */
  static calculateRealizedGain(salePrice, saleQuantity, acb) {
    var costBasis = saleQuantity * acb;
    return salePrice - costBasis;
  }

  /**
   * Aggregate portfolio metrics across multiple chains (with validation).
   * Safe wrapper that validates inputs before processing.
   * @param {Object} balancesByChain - { "eth-mainnet": [[headers], [row1], ...], "matic-mainnet": [...] }
   * @param {Object} acbByTokenSymbol - { "ETH": 2500.00, "USDC": 1.00, ... }
   * @returns {Object} { totalValue, tokens: { "ETH": { balance, acb, unrealizedGain }, ... } }
   */
  static aggregateMultichainPortfolioSafe(balancesByChain, acbByTokenSymbol) {
    if (!balancesByChain || typeof balancesByChain !== "object") {
      throw new Error("Invalid balances: must be object");
    }
    if (!acbByTokenSymbol || typeof acbByTokenSymbol !== "object") {
      throw new Error("Invalid ACB data: must be object");
    }

    return this.aggregateMultichainPortfolio(balancesByChain, acbByTokenSymbol);
  }

  /**
   * Aggregate portfolio metrics across multiple chains.
   * @param {Object} balancesByChain - { "eth-mainnet": [[headers], [row1], ...], "matic-mainnet": [...] }
   * @param {Object} acbByTokenSymbol - { "ETH": 2500.00, "USDC": 1.00, ... }
   * @returns {Object} { totalValue, tokens: { "ETH": { balance, acb, unrealizedGain }, ... } }
   */
  static aggregateMultichainPortfolio(balancesByChain, acbByTokenSymbol) {
    var aggregated = {};
    var totalValue = 0;

    for (var chain in balancesByChain) {
      var rows = balancesByChain[chain];
      if (!rows || rows.length < 2) continue;

      var headers = rows[0];
      var symbolIdx = headers.indexOf("contract_ticker_symbol");
      var balanceIdx = headers.indexOf("balance");
      var quoteIdx = headers.indexOf("quote");

      for (var i = 1; i < rows.length; i++) {
        var row = rows[i];
        var symbol = row[symbolIdx] || "UNKNOWN";
        var balance = parseFloat(row[balanceIdx]) || 0;
        var quote = parseFloat(row[quoteIdx]) || 0;

        if (!aggregated[symbol]) {
          aggregated[symbol] = {
            balance: 0,
            totalQuote: 0,
            acb: acbByTokenSymbol[symbol] || 0,
            chainBreakdown: {}
          };
        }

        aggregated[symbol].balance += balance;
        aggregated[symbol].totalQuote += quote;
        aggregated[symbol].chainBreakdown[chain] = {
          balance: balance,
          quote: quote
        };
      }
    }

    // Calculate unrealized gains
    for (var token in aggregated) {
      var data = aggregated[token];
      var costBasis = data.balance * data.acb;
      data.unrealizedGain = data.totalQuote - costBasis;
      totalValue += data.totalQuote;
    }

    return {
      totalValue: totalValue,
      tokens: aggregated
    };
  }

  /**
   * Generate a PnL summary table suitable for a spreadsheet.
   * @param {Object} portfolio - Result from aggregateMultichainPortfolio
   * @returns {Array<Array>} 2D array for spilling into a sheet
   */
  static generatePnLSummary(portfolio) {
    var rows = [
      ["Token", "Total Balance", "Current Value (USD)", "ACB", "Unrealized Gain/Loss", "Return %"]
    ];

    for (var token in portfolio.tokens) {
      var data = portfolio.tokens[token];
      var returnPct = data.acb > 0 ? (data.unrealizedGain / (data.balance * data.acb)) * 100 : 0;

      rows.push([
        token,
        data.balance.toFixed(8),
        data.totalQuote.toFixed(2),
        data.acb.toFixed(2),
        data.unrealizedGain.toFixed(2),
        returnPct.toFixed(2) + "%"
      ]);
    }

    rows.push([
      "TOTAL",
      "",
      portfolio.totalValue.toFixed(2),
      "",
      "",
      ""
    ]);

    return rows;
  }

  /**
   * Deduplicate and aggregate tokens by symbol across multiple chains.
   * Handles cases where the same token (e.g., USDC) exists on multiple chains.
   *
   * @param {Object} balancesByChain - { "eth-mainnet": [[headers], [row1], ...], "matic-mainnet": [...], ... }
   * @param {Object} transfersByTokenSymbol - { "USDC": [[headers], [row1], ...], "ETH": [...], ... }
   * @returns {Object} Aggregated portfolio: { "USDC": { balance, totalQuote, acb, chains: {...}, unrealizedGain }, ... }
   */
  static deduplicateTokensAcrossChains(balancesByChain, transfersByTokenSymbol) {
    var aggregated = {};

    // Step 1: Aggregate balances by token symbol across all chains
    for (var chain in balancesByChain) {
      var rows = balancesByChain[chain];
      if (!rows || rows.length < 2) {
        continue; // Skip empty or header-only data
      }

      var headers = rows[0];
      var symbolIdx = headers.indexOf("contract_ticker_symbol");
      var balanceIdx = headers.indexOf("balance");
      var quoteIdx = headers.indexOf("quote");

      if (symbolIdx === -1 || balanceIdx === -1) {
        continue; // Skip if required columns missing
      }

      for (var i = 1; i < rows.length; i++) {
        var row = rows[i];
        var symbol = (row[symbolIdx] || "UNKNOWN").toUpperCase();
        var balance = parseFloat(row[balanceIdx]) || 0;
        var quote = quoteIdx !== -1 ? parseFloat(row[quoteIdx]) || 0 : 0;

        if (!aggregated[symbol]) {
          aggregated[symbol] = {
            symbol: symbol,
            totalBalance: 0,
            totalQuote: 0,
            chains: {},
            acb: 0,
            unrealizedGain: 0
          };
        }

        aggregated[symbol].totalBalance += balance;
        aggregated[symbol].totalQuote += quote;
        aggregated[symbol].chains[chain] = {
          balance: balance,
          quote: quote
        };
      }
    }

    // Step 2: Calculate multichain ACB for each token
    for (var symbol in transfersByTokenSymbol) {
      var transfers = transfersByTokenSymbol[symbol];
      if (transfers && transfers.length > 1) {
        var acb = this.calculateACB(transfers, symbol);
        if (aggregated[symbol]) {
          aggregated[symbol].acb = acb;
        }
      }
    }

    // Step 3: Calculate unrealized gains and normalize
    for (var token in aggregated) {
      var data = aggregated[token];
      var costBasis = data.totalBalance * data.acb;
      data.unrealizedGain = data.totalQuote - costBasis;
      data.unrealizedGainPct = data.acb > 0 ? (data.unrealizedGain / costBasis) * 100 : 0;
    }

    return aggregated;
  }

  /**
   * Generate a multichain portfolio summary for a specific token.
   * Shows balance and value breakdown by chain.
   *
   * @param {string} tokenSymbol - Token symbol (e.g., "USDC")
   * @param {Object} deduplicatedData - Result from deduplicateTokensAcrossChains()
   * @returns {Array<Array>} 2D array with chain-by-chain breakdown
   */
  static generateMultichainBreakdown(tokenSymbol, deduplicatedData) {
    if (!deduplicatedData[tokenSymbol]) {
      return [["Error"], ["Token not found in portfolio"]];
    }

    var data = deduplicatedData[tokenSymbol];
    var rows = [
      ["Chain", "Balance", "Value (USD)", "% of Total"]
    ];

    for (var chain in data.chains) {
      var chainData = data.chains[chain];
      var pctOfTotal = data.totalQuote > 0 ? (chainData.quote / data.totalQuote) * 100 : 0;
      rows.push([
        chain,
        chainData.balance.toFixed(8),
        chainData.quote.toFixed(2),
        pctOfTotal.toFixed(2) + "%"
      ]);
    }

    rows.push([
      "TOTAL",
      data.totalBalance.toFixed(8),
      data.totalQuote.toFixed(2),
      "100%"
    ]);

    return rows;
  }
}
