import { householdData } from './data.js';

class AuraApp {
  constructor() {
    this.state = this.loadState();
    this.currentRoute = 'overview';
    this.init();
  }

  loadState() {
    const saved = localStorage.getItem('aurabudget_state');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return JSON.parse(JSON.stringify(householdData));
  }

  saveState() {
    localStorage.setItem('aurabudget_state', JSON.stringify(this.state));
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRouting());
    this.bindEvents();
    this.handleRouting();
  }

  bindEvents() {
    document.getElementById('export-json-btn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(this.state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'aurabudget-sterling-vance.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('add-tx-modal-btn')?.addEventListener('click', () => {
      const desc = prompt("Transaction Description:", "Whole Foods Produce");
      if (!desc) return;
      const amtStr = prompt("Amount (Negative for expense, positive for income):", "-64.50");
      if (!amtStr) return;
      const amount = parseFloat(amtStr);
      if (isNaN(amount)) return;

      const newTx = {
        id: 'tx-' + Date.now(),
        date: new Date().toISOString().split('T')[0],
        desc: desc,
        envelope: amount < 0 ? "Groceries & Farmers Market" : "Income",
        member: "Alex",
        amount: amount,
        type: amount < 0 ? "expense" : "income"
      };

      this.state.transactions.unshift(newTx);
      this.saveState();
      this.handleRouting();
    });
  }

  handleRouting() {
    const hash = window.location.hash.replace('#/', '') || 'overview';
    this.currentRoute = hash;

    // Update nav links
    document.querySelectorAll('.nav-item').forEach(el => {
      if (el.getAttribute('data-route') === hash) el.classList.add('active');
      else el.classList.remove('active');
    });

    const content = document.getElementById('content-area');
    const title = document.getElementById('page-title');
    const desc = document.getElementById('page-desc');

    switch (hash) {
      case 'overview':
        title.textContent = 'Household Financial Command Center';
        desc.textContent = 'Consolidated live view of family balance sheet, cash flows and net worth trajectory';
        content.innerHTML = this.renderOverview();
        break;
      case 'transactions':
        title.textContent = 'Cash Flow & Family Ledger';
        desc.textContent = 'Detailed transaction stream categorized by household member and envelope';
        content.innerHTML = this.renderTransactions();
        break;
      case 'envelopes':
        title.textContent = 'Monthly Envelope Allocations';
        desc.textContent = 'Zero-based envelope budgeting keeping household recurring & variable costs locked';
        content.innerHTML = this.renderEnvelopes();
        break;
      case 'goals':
        title.textContent = 'Savings Vaults & Debt Elimination';
        desc.textContent = 'Track milestone targets: emergency liquidity, mortgage acceleration, and family goals';
        content.innerHTML = this.renderGoals();
        break;
      case 'simulator':
        title.textContent = 'Financial Scenario Simulator';
        desc.textContent = 'Model inflation adjustments, emergency drawdown, and early mortgage amortizations';
        content.innerHTML = this.renderSimulator();
        this.bindSimulatorEvents();
        break;
      default:
        window.location.hash = '#/overview';
    }
  }

  calculateMetrics() {
    const assets = this.state.accounts.filter(a => a.balance > 0).reduce((sum, a) => sum + a.balance, 0);
    const debts = this.state.accounts.filter(a => a.balance < 0).reduce((sum, a) => sum + Math.abs(a.balance), 0);
    const netWorth = assets - debts;

    const totalIncome = this.state.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = this.state.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : 0;

    return { assets, debts, netWorth, totalIncome, totalExpenses, savingsRate };
  }

  renderOverview() {
    const m = this.calculateMetrics();
    const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const accountRows = this.state.accounts.map(acc => {
      const isNegative = acc.balance < 0;
      return 
        <tr>
          <td><strong></strong></td>
          <td><span class="badge "></span></td>
          <td style="text-align: right; font-weight: 600;" class="">
            
          </td>
        </tr>
      ;
    }).join('');

    const recentTxRows = this.state.transactions.slice(0, 5).map(tx => 
      <tr>
        <td></td>
        <td><strong></strong> <span style="font-size:0.75rem; color:var(--text-dim);">()</span></td>
        <td><span class="badge badge-fixed"></span></td>
        <td style="text-align: right; font-weight: 600;" class="">
          
        </td>
      </tr>
    ).join('');

    return 
      <div class="kpi-grid">
        <div class="kpi-card kpi-networth">
          <div class="kpi-label">Consolidated Net Worth</div>
          <div class="kpi-value text-positive"></div>
          <div class="kpi-sub">Assets:  | Debts: </div>
        </div>
        <div class="kpi-card kpi-income">
          <div class="kpi-label">Monthly Gross Inflows</div>
          <div class="kpi-value"></div>
          <div class="kpi-sub">Tech Lead Salary + Design Consultancy</div>
        </div>
        <div class="kpi-card kpi-expense">
          <div class="kpi-label">Month-to-Date Outflows</div>
          <div class="kpi-value text-negative"></div>
          <div class="kpi-sub">Fixed + Variable Household Envelopes</div>
        </div>
        <div class="kpi-card kpi-savings">
          <div class="kpi-label">Household Savings Ratio</div>
          <div class="kpi-value text-positive">%</div>
          <div class="kpi-sub">Target: 30.0% Minimum Retention</div>
        </div>
      </div>

      <div class="dashboard-grid">
        <div class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Active Household Accounts & Balance Sheet</h3>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Real-time Synced</span>
          </div>
          <table class="data-table">
            <thead>
              <tr><th>Account Name</th><th>Category</th><th style="text-align: right;">Current Balance</th></tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3 class="panel-title">Recent Verified Activity</h3>
            <a href="#/transactions" style="font-size:0.8rem; color:var(--primary); text-decoration:none;">View All</a>
          </div>
          <table class="data-table">
            <thead>
              <tr><th>Date</th><th>Item</th><th>Tag</th><th style="text-align: right;">Amt</th></tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
    ;
  }

  renderTransactions() {
    const fmt = n => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const rows = this.state.transactions.map(tx => 
      <tr>
        <td></td>
        <td><strong></strong></td>
        <td><span class="badge badge-fixed"></span></td>
        <td><span class="pill"></span></td>
        <td style="text-align: right; font-weight: 600;" class="">
          
        </td>
      </tr>
    ).join('');

    return 
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">Complete Transaction Ledger ( Verified Entries)</h3>
          <span style="font-size:0.82rem; color:var(--text-muted);">Filter: All Household Members</span>
        </div>
        <table class="data-table">
          <thead>
            <tr><th>Date</th><th>Description</th><th>Budget Category</th><th>Spender</th><th style="text-align:right;">Amount</th></tr>
          </thead>
          <tbody></tbody>
        </table>
      </div>
    ;
  }

  renderEnvelopes() {
    const fmt = n => '$' + n.toLocaleString('en-US');
    const envelopesHtml = this.state.envelopes.map(env => {
      const pct = Math.min(100, Math.round((env.spent / env.budgeted) * 100));
      const remaining = env.budgeted - env.spent;
      return 
        <div class="progress-container" style="background:var(--bg-surface); padding:1rem; border-radius:var(--radius-md); border:1px solid var(--border);">
          <div class="progress-info">
            <span style="font-weight:600;"></span>
            <span> /  <span style="color:;">()</span></span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: %; background-color: ;"></div>
          </div>
        </div>
      ;
    }).join('');

    return 
      <div class="panel">
        <div class="panel-header">
          <h3 class="panel-title">Zero-Based Envelope Spending Control</h3>
          <span style="font-size:0.82rem; color:var(--text-muted);">Allocated Monthly: ,700.00</span>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.25rem;">
          
        </div>
      </div>
    ;
  }

  renderGoals() {
    const fmt = n => '$' + n.toLocaleString('en-US');
    const goalsHtml = this.state.goals.map(g => {
      const pct = Math.min(100, Math.round((g.current / g.target) * 100));
      return 
        <div class="panel">
          <div class="panel-header">
            <h4 style="font-size:1.05rem; font-weight:700;"></h4>
            <span class="badge badge-income">% Complete</span>
          </div>
          <div class="progress-container">
            <div class="progress-info">
              <span>Saved: <strong></strong></span>
              <span>Target: <strong></strong></span>
            </div>
            <div class="progress-track" style="height:10px;">
              <div class="progress-fill" style="width:%; background-color:;"></div>
            </div>
          </div>
          <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.5rem; display:flex; justify-content:space-between;">
            <span>Target Completion: </span>
            <span>Remaining: </span>
          </div>
        </div>
      ;
    }).join('');

    return 
      <div style="display:grid; grid-template-columns: 1fr 1fr; gap:1.5rem;">
        
      </div>
    ;
  }

  renderSimulator() {
    return 
      <div class="dashboard-grid">
        <div class="panel">
          <h3 class="panel-title" style="margin-bottom:1rem;">Scenario Modeling Parameters</h3>
          <div style="display:flex; flex-direction:column; gap:1rem;">
            <div>
              <label style="font-size:0.85rem; color:var(--text-muted); display:block; margin-bottom:0.25rem;">Extra Monthly Mortgage Principal Pre-Payment ($)</label>
              <input type="range" id="sim-mortgage-extra" min="0" max="2500" step="50" value="500" style="width:100%;">
              <div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span id="sim-extra-val">/mo</span><span>Max: ,500</span></div>
            </div>
            <div>
              <label style="font-size:0.85rem; color:var(--text-muted); display:block; margin-bottom:0.25rem;">Cost-of-Living / Inflation Spike (%)</label>
              <input type="range" id="sim-inflation" min="0" max="20" step="1" value="4" style="width:100%;">
              <div style="display:flex; justify-content:space-between; font-size:0.8rem;"><span id="sim-inflation-val">+4%</span><span>Max: +20%</span></div>
            </div>
          </div>
        </div>

        <div class="panel">
          <h3 class="panel-title" style="margin-bottom:1rem;">Projected 5-Year Impact</h3>
          <div id="sim-result-box" style="display:flex; flex-direction:column; gap:0.75rem; font-size:0.9rem;">
            <div style="background:var(--bg-card); padding:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border);">
              <div style="font-size:0.75rem; color:var(--text-muted);">Mortgage Payoff Acceleration</div>
              <div style="font-size:1.25rem; font-weight:700; color:var(--accent-green);" id="sim-years-saved">5.8 Years Earlier</div>
              <div style="font-size:0.75rem; color:var(--text-dim);" id="sim-interest-saved">Estimated ,650 Interest Saved</div>
            </div>
            <div style="background:var(--bg-card); padding:0.75rem; border-radius:var(--radius-sm); border:1px solid var(--border);">
              <div style="font-size:0.75rem; color:var(--text-muted);">Projected Net Worth at Year 5</div>
              <div style="font-size:1.25rem; font-weight:700; color:var(--primary);" id="sim-net-worth">,500 USD</div>
              <div style="font-size:0.75rem; color:var(--text-dim);">Compound Annual Growth: 8.4%</div>
            </div>
          </div>
        </div>
      </div>
    ;
  }

  bindSimulatorEvents() {
    const slider = document.getElementById('sim-mortgage-extra');
    const valText = document.getElementById('sim-extra-val');
    slider?.addEventListener('input', (e) => {
      const v = parseInt(e.target.value);
      valText.textContent = '$' + v + '/mo';
      const years = (v / 500 * 5.8).toFixed(1);
      const interest = Math.round(v * 85.3);
      document.getElementById('sim-years-saved').textContent = years + ' Years Earlier';
      document.getElementById('sim-interest-saved').textContent = 'Estimated $' + interest.toLocaleString() + ' Interest Saved';
    });

    const infSlider = document.getElementById('sim-inflation');
    const infText = document.getElementById('sim-inflation-val');
    infSlider?.addEventListener('input', (e) => {
      infText.textContent = '+' + e.target.value + '%';
    });
  }
}

// Bootstrap application on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.app = new AuraApp();
});