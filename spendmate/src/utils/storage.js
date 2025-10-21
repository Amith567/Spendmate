// Local Storage utility functions for SpendMate

const STORAGE_KEYS = {
  TRANSACTIONS: 'spendmate_transactions',
  BUDGETS: 'spendmate_budgets',
  NOTIFICATIONS: 'spendmate_notifications',
  USER_PREFERENCES: 'spendmate_user_preferences',
  DARK_MODE: 'darkMode'
};

// Generic storage functions
export const storage = {
  // Get item from localStorage
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting ${key} from localStorage:`, error);
      return null;
    }
  },

  // Set item to localStorage
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Error setting ${key} to localStorage:`, error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error);
      return false;
    }
  },

  // Clear all app data
  clearAll: () => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// Transaction-specific functions
export const transactionStorage = {
  getAll: () => {
    return storage.get(STORAGE_KEYS.TRANSACTIONS) || [];
  },

  save: (transactions) => {
    return storage.set(STORAGE_KEYS.TRANSACTIONS, transactions);
  },

  add: (transaction) => {
    const transactions = transactionStorage.getAll();
    const newTransaction = {
      ...transaction,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    transactions.unshift(newTransaction);
    transactionStorage.save(transactions);
    return newTransaction;
  },

  update: (id, updatedData) => {
    const transactions = transactionStorage.getAll();
    const index = transactions.findIndex(t => t.id === id);
    if (index !== -1) {
      transactions[index] = { ...transactions[index], ...updatedData };
      transactionStorage.save(transactions);
      return transactions[index];
    }
    return null;
  },

  delete: (id) => {
    const transactions = transactionStorage.getAll();
    const filtered = transactions.filter(t => t.id !== id);
    transactionStorage.save(filtered);
    return true;
  }
};

// Budget-specific functions
export const budgetStorage = {
  getAll: () => {
    return storage.get(STORAGE_KEYS.BUDGETS) || [];
  },

  save: (budgets) => {
    return storage.set(STORAGE_KEYS.BUDGETS, budgets);
  },

  add: (budget) => {
    const budgets = budgetStorage.getAll();
    const newBudget = {
      ...budget,
      id: Date.now(),
      createdAt: new Date().toISOString()
    };
    budgets.push(newBudget);
    budgetStorage.save(budgets);
    return newBudget;
  },

  update: (id, updatedData) => {
    const budgets = budgetStorage.getAll();
    const index = budgets.findIndex(b => b.id === id);
    if (index !== -1) {
      budgets[index] = { ...budgets[index], ...updatedData };
      budgetStorage.save(budgets);
      return budgets[index];
    }
    return null;
  },

  delete: (id) => {
    const budgets = budgetStorage.getAll();
    const filtered = budgets.filter(b => b.id !== id);
    budgetStorage.save(filtered);
    return true;
  }
};

// Notification-specific functions
export const notificationStorage = {
  getAll: () => {
    return storage.get(STORAGE_KEYS.NOTIFICATIONS) || [];
  },

  save: (notifications) => {
    return storage.set(STORAGE_KEYS.NOTIFICATIONS, notifications);
  },

  add: (notification) => {
    const notifications = notificationStorage.getAll();
    const newNotification = {
      ...notification,
      id: Date.now(),
      time: new Date().toISOString(),
      read: false
    };
    notifications.unshift(newNotification);
    notificationStorage.save(notifications);
    return newNotification;
  },

  markAsRead: (id) => {
    const notifications = notificationStorage.getAll();
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      notifications[index].read = true;
      notificationStorage.save(notifications);
      return true;
    }
    return false;
  },

  markAllAsRead: () => {
    const notifications = notificationStorage.getAll();
    const updated = notifications.map(n => ({ ...n, read: true }));
    notificationStorage.save(updated);
    return true;
  },

  delete: (id) => {
    const notifications = notificationStorage.getAll();
    const filtered = notifications.filter(n => n.id !== id);
    notificationStorage.save(filtered);
    return true;
  }
};

// User preferences
export const preferencesStorage = {
  get: () => {
    return storage.get(STORAGE_KEYS.USER_PREFERENCES) || {
      darkMode: false,
      currency: '₹',
      language: 'en-US'
    };
  },

  save: (preferences) => {
    return storage.set(STORAGE_KEYS.USER_PREFERENCES, preferences);
  },

  update: (key, value) => {
    const preferences = preferencesStorage.get();
    preferences[key] = value;
    preferencesStorage.save(preferences);
    return preferences;
  }
};

// Initialize default data if empty
export const initializeDefaultData = () => {
  // Default transactions
  if (!transactionStorage.getAll().length) {
    const defaultTransactions = [
      { description: 'Salary', category: 'Income', amount: 45000, date: '2025-10-01', type: 'income' },
      { description: 'Grocery Shopping', category: 'Food', amount: -1200, date: '2025-10-15', type: 'expense' },
      { description: 'Uber Ride', category: 'Transport', amount: -350, date: '2025-10-14', type: 'expense' },
      { description: 'Netflix Subscription', category: 'Entertainment', amount: -799, date: '2025-10-13', type: 'expense' },
      { description: 'Amazon Purchase', category: 'Shopping', amount: -2500, date: '2025-10-12', type: 'expense' }
    ];
    
    defaultTransactions.forEach(t => transactionStorage.add(t));
  }

  // Default budgets
  if (!budgetStorage.getAll().length) {
    const defaultBudgets = [
      { category: 'Food', amount: 10000, spent: 8000, color: 'bg-blue-500' },
      { category: 'Transport', amount: 5000, spent: 3500, color: 'bg-purple-500' },
      { category: 'Shopping', amount: 8000, spent: 7000, color: 'bg-pink-500' },
      { category: 'Entertainment', amount: 4000, spent: 2500, color: 'bg-green-500' }
    ];
    
    defaultBudgets.forEach(b => budgetStorage.add(b));
  }

  // Default notifications
  if (!notificationStorage.getAll().length) {
    const defaultNotifications = [
      {
        type: 'transaction',
        category: 'expense',
        title: 'New Expense Added',
        message: 'Grocery Shopping - ₹1,200',
        time: '5 min ago'
      },
      {
        type: 'budget',
        severity: 'warning',
        title: 'Budget Alert: Food',
        message: '80% of budget used (₹8,000 / ₹10,000)',
        time: '1 hour ago'
      }
    ];
    
    defaultNotifications.forEach(n => notificationStorage.add(n));
  }
};

export default {
  storage,
  transactionStorage,
  budgetStorage,
  notificationStorage,
  preferencesStorage,
  initializeDefaultData
};
