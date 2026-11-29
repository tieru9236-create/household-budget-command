// AuraBudget Pre-loaded Household Mock Dataset
export const householdData = {
  profile: {
    familyName: "The Sterling-Vance Household",
    currency: "USD",
    currencySymbol: "$",
    currentMonth: "November 2026",
    members: ["Alex", "Morgan", "Leo (Age 6)", "Joint Account"]
  },
  accounts: [
    { id: "acc-1", name: "Chase Premier Checking", type: "Liquid", balance: 14250.80 },
    { id: "acc-2", name: "High-Yield Savings (Marcus 4.4%)", type: "Emergency", balance: 38400.00 },
    { id: "acc-3", name: "Vanguard Total Market Index", type: "Investment", balance: 112850.50 },
    { id: "acc-4", name: "Fidelity 401(k) Combined", type: "Retirement", balance: 184500.00 },
    { id: "acc-5", name: "Mortgage (30yr Fixed 3.25%)", type: "Liability", balance: -312400.00 },
    { id: "acc-6", name: "Subaru Outback Auto Loan", type: "Liability", balance: -11450.00 }
  ],
  monthlyTarget: {
    grossIncome: 14500,
    netIncome: 11200,
    savingsTarget: 3360 // 30% of net
  },
  envelopes: [
    { id: "env-1", category: "Mortgage & Property Tax", budgeted: 2850, spent: 2850, color: "#3b82f6" },
    { id: "env-2", category: "Groceries & Farmers Market", budgeted: 1100, spent: 942, color: "#10b981" },
    { id: "env-3", category: "Utilities (Power/Water/Gigabit)", budgeted: 420, spent: 395, color: "#06b6d4" },
    { id: "env-4", category: "Childcare & Leo Activities", budgeted: 1250, spent: 1250, color: "#8b5cf6" },
    { id: "env-5", category: "Dining Out & Social", budgeted: 650, spent: 580, color: "#f59e0b" },
    { id: "env-6", category: "Auto & Transit", budgeted: 550, spent: 480, color: "#6366f1" },
    { id: "env-7", category: "Health & Wellness", budgeted: 380, spent: 290, color: "#ec4899" },
    { id: "env-8", category: "Home Maintenance & Buffer", budgeted: 500, spent: 215, color: "#14b8a6" }
  ],
  transactions: [
    { id: "tx-1", date: "2026-11-28", desc: "Whole Foods Market", envelope: "Groceries & Farmers Market", member: "Morgan", amount: -142.60, type: "expense" },
    { id: "tx-2", date: "2026-11-27", desc: "Anthropic / Claude Team Sub", envelope: "Home Maintenance & Buffer", member: "Alex", amount: -30.00, type: "expense" },
    { id: "tx-3", date: "2026-11-26", desc: "First Tech CU Mortgage AutoPay", envelope: "Mortgage & Property Tax", member: "Joint Account", amount: -2850.00, type: "expense" },
    { id: "tx-4", date: "2026-11-25", desc: "Direct Deposit - Tech Lead Salary", envelope: "Income", member: "Alex", amount: 5850.00, type: "income" },
    { id: "tx-5", date: "2026-11-24", desc: "Direct Deposit - Design Consultancy", envelope: "Income", member: "Morgan", amount: 3750.00, type: "income" },
    { id: "tx-6", date: "2026-11-23", desc: "Trader Joe's Pantry Restock", envelope: "Groceries & Farmers Market", member: "Alex", amount: -88.45, type: "expense" },
    { id: "tx-7", date: "2026-11-22", desc: "Swim Club Lessons - Leo", envelope: "Childcare & Leo Activities", member: "Joint Account", amount: -160.00, type: "expense" },
    { id: "tx-8", date: "2026-11-20", desc: "Pacific Gas & Electric (PG&E)", envelope: "Utilities (Power/Water/Gigabit)", member: "Joint Account", amount: -215.30, type: "expense" },
    { id: "tx-9", date: "2026-11-18", desc: "Bistro Bella Roma Family Dinner", envelope: "Dining Out & Social", member: "Morgan", amount: -128.50, type: "expense" },
    { id: "tx-10", date: "2026-11-15", desc: "Direct Deposit - Biweekly Retainer", envelope: "Income", member: "Alex", amount: 2850.00, type: "income" }
  ],
  goals: [
    { id: "goal-1", title: "6-Month Emergency Vault", target: 45000, current: 38400, targetDate: "2027-04-01", color: "#10b981" },
    { id: "goal-2", title: "Japan Family Trip (Spring 2027)", target: 9500, current: 6200, targetDate: "2027-03-20", color: "#3b82f6" },
    { id: "goal-3", title: "Subaru Auto Loan Payoff Early", target: 11450, current: 6800, targetDate: "2027-08-01", color: "#f59e0b" },
    { id: "goal-4", title: "Solar + Home Battery Install", target: 18000, current: 4500, targetDate: "2027-11-01", color: "#8b5cf6" }
  ]
};