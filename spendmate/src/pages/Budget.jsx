import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, X, Save, DollarSign } from 'lucide-react';
import { budgetStorage, transactionStorage } from '../utils/storage';

function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // Load budgets and transactions from localStorage on component mount
  useEffect(() => {
    const storedBudgets = budgetStorage.getAll();
    const storedTransactions = transactionStorage.getAll();
    setBudgets(storedBudgets);
    setTransactions(storedTransactions);
  }, []);

  // Calculate spent amount for each category from transactions
  const calculateSpentByCategory = (category) => {
    return transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  const [showModal, setShowModal] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [formData, setFormData] = useState({
    category: '',
    amount: '',
  });

  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Others'];
  const colors = ['bg-emerald-500', 'bg-teal-500', 'bg-cyan-500', 'bg-green-500', 'bg-lime-500', 'bg-blue-500', 'bg-purple-500', 'bg-pink-500'];

  const handleOpenModal = (budget = null) => {
    if (budget) {
      setEditingBudget(budget);
      setFormData({
        category: budget.category,
        amount: budget.amount,
      });
    } else {
      setEditingBudget(null);
      setFormData({ category: '', amount: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBudget(null);
    setFormData({ category: '', amount: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingBudget) {
      // Update existing budget
      const updatedBudget = budgetStorage.update(editingBudget.id, {
        category: formData.category,
        amount: Number(formData.amount)
      });
      
      // Reload all budgets from localStorage to ensure consistency
      const allBudgets = budgetStorage.getAll();
      setBudgets(allBudgets);
    } else {
      // Check if budget for this category already exists
      const existingBudget = budgets.find(b => b.category === formData.category);
      if (existingBudget) {
        alert(`Budget for ${formData.category} already exists. Please edit the existing budget instead.`);
        return;
      }
      
      // Add new budget
      const newBudget = budgetStorage.add({
        category: formData.category,
        amount: Number(formData.amount),
        color: colors[budgets.length % colors.length]
      });
      setBudgets([...budgets, newBudget]);
    }
    
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this budget?')) {
      budgetStorage.delete(id);
      setBudgets(budgets.filter(budget => budget.id !== id));
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getPercentage = (spent, amount) => {
    return Math.min((spent / amount) * 100, 100);
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 90) return 'bg-red-500';
    if (percentage >= 70) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Budget Management</h1>
          <p className="text-gray-600 mt-2">Set and track your budgets</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add New Budget
        </button>
      </div>

      {/* Budget Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((budget) => {
          const spent = calculateSpentByCategory(budget.category);
          const percentage = getPercentage(spent, budget.amount);
          const remaining = budget.amount - spent;
          
          return (
            <div key={budget.id} className="bg-gray-50 rounded-xl shadow-lg p-6 hover:shadow-xl transition duration-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 ${budget.color} rounded-lg flex items-center justify-center`}>
                    <DollarSign className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{budget.category}</h3>
                    <p className="text-sm text-gray-500">Budget Limit</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleOpenModal(budget)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition duration-200"
                    title="Edit"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(budget.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition duration-200"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Spent: ₹{spent.toLocaleString()}</span>
                  <span className="text-gray-600">Limit: ₹{budget.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {percentage.toFixed(0)}% used
                </p>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Remaining</span>
                  <span className={`font-bold text-lg ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ₹{Math.abs(remaining).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {budgets.length === 0 && (
        <div className="bg-gray-50 rounded-xl shadow-lg p-12 text-center">
          <DollarSign className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No budgets yet</h3>
          <p className="text-gray-500 mb-6">Start by creating your first budget to track your expenses</p>
          <button
            onClick={() => handleOpenModal()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
          >
            Create Budget
          </button>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-50 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingBudget ? 'Edit Budget' : 'Add New Budget'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600 transition duration-200"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="category">
                  Category
                </label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                  disabled={editingBudget !== null}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                {editingBudget && (
                  <p className="text-xs text-gray-500 mt-1">Category cannot be changed when editing</p>
                )}
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="amount">
                  Budget Amount (₹)
                </label>
                <input
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter budget amount"
                  min="0"
                  step="100"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg transition duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {editingBudget ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Budget;
