import { useState, useEffect } from 'react';
import { Download, FileText, Calendar, TrendingUp, TrendingDown, PieChart } from 'lucide-react';
import * as XLSX from 'xlsx';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { transactionStorage } from '../utils/storage';

function Reports() {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [reportType, setReportType] = useState('monthly');
  const [transactions, setTransactions] = useState([]);

  // Load transactions from localStorage
  useEffect(() => {
    const storedTransactions = transactionStorage.getAll();
    setTransactions(storedTransactions);
  }, []);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i);

  // Filter transactions by selected month and year
  const filteredTransactions = transactions.filter(transaction => {
    const transactionDate = new Date(transaction.date);
    return transactionDate.getMonth() + 1 === selectedMonth && 
           transactionDate.getFullYear() === selectedYear;
  });

  // Calculate statistics
  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalExpense = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const netSavings = totalIncome - totalExpense;

  // Group expenses by category
  const expensesByCategory = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      const category = t.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += Math.abs(t.amount);
      return acc;
    }, {});

  const categoryData = Object.entries(expensesByCategory).map(([category, amount]) => ({
    category,
    amount
  }));

  // Prepare data for CSV download
  const prepareCSVData = () => {
    const csvData = filteredTransactions.map(transaction => ({
      'Date': new Date(transaction.date).toLocaleDateString('en-GB'),
      'Description': transaction.description,
      'Category': transaction.category,
      'Type': transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1),
      'Amount (₹)': Math.abs(transaction.amount).toLocaleString(),
      'Debit': transaction.type === 'expense' ? Math.abs(transaction.amount).toLocaleString() : '',
      'Credit': transaction.type === 'income' ? Math.abs(transaction.amount).toLocaleString() : ''
    }));

    // Add summary rows
    csvData.push({});
    csvData.push({
      'Date': 'Summary',
      'Description': '',
      'Category': '',
      'Type': '',
      'Amount (₹)': '',
      'Debit': '',
      'Credit': ''
    });
    csvData.push({
      'Date': 'Total Income',
      'Description': '',
      'Category': '',
      'Type': '',
      'Amount (₹)': totalIncome.toLocaleString(),
      'Debit': '',
      'Credit': ''
    });
    csvData.push({
      'Date': 'Total Expense',
      'Description': '',
      'Category': '',
      'Type': '',
      'Amount (₹)': totalExpense.toLocaleString(),
      'Debit': '',
      'Credit': ''
    });
    csvData.push({
      'Date': 'Net Savings',
      'Description': '',
      'Category': '',
      'Type': '',
      'Amount (₹)': netSavings.toLocaleString(),
      'Debit': '',
      'Credit': ''
    });

    return csvData;
  };

  // Download as CSV
  const downloadCSV = () => {
    const csvData = prepareCSVData();
    const worksheet = XLSX.utils.json_to_sheet(csvData);
    const csv = XLSX.utils.sheet_to_csv(worksheet);
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `SpendMate_Report_${months[selectedMonth - 1]}_${selectedYear}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download as Excel
  const downloadExcel = () => {
    const csvData = prepareCSVData();
    
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(csvData);
    
    // Set column widths
    worksheet['!cols'] = [
      { wch: 12 },  // Date
      { wch: 30 },  // Description
      { wch: 15 },  // Category
      { wch: 10 },  // Type
      { wch: 15 },  // Amount
      { wch: 15 },  // Debit
      { wch: 15 }   // Credit
    ];
    
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');
    
    // Add category summary sheet
    const categorySheet = XLSX.utils.json_to_sheet(
      categoryData.map(item => ({
        'Category': item.category,
        'Amount (₹)': item.amount.toLocaleString()
      }))
    );
    categorySheet['!cols'] = [
      { wch: 20 },
      { wch: 15 }
    ];
    XLSX.utils.book_append_sheet(workbook, categorySheet, 'Category Summary');
    
    // Download
    XLSX.writeFile(workbook, `SpendMate_Report_${months[selectedMonth - 1]}_${selectedYear}.xlsx`);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>
        <p className="text-gray-600 mt-2">Detailed financial reports and insights</p>
      </div>

      {/* Filters and Download Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative">
              <Calendar className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {months.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
            </div>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={downloadCSV}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-lg flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download CSV
            </button>
            <button
              onClick={downloadExcel}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200 shadow-lg flex items-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Excel
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Income</p>
              <h3 className="text-3xl font-bold text-gray-800 mt-2">₹{totalIncome.toLocaleString()}</h3>
              <p className="text-sm text-gray-500 mt-1">{filteredTransactions.filter(t => t.type === 'income').length} transactions</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Expense</p>
              <h3 className="text-3xl font-bold text-gray-800 mt-2">₹{totalExpense.toLocaleString()}</h3>
              <p className="text-sm text-gray-500 mt-1">{filteredTransactions.filter(t => t.type === 'expense').length} transactions</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <TrendingDown className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Net Savings</p>
              <h3 className={`text-3xl font-bold mt-2 ${netSavings >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ₹{Math.abs(netSavings).toLocaleString()}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {netSavings >= 0 ? 'Surplus' : 'Deficit'}
              </p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <PieChart className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Category-wise Expenses */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Expenses by Category</h2>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              No expense data available
            </div>
          )}
        </div>

        {/* Category Breakdown Table */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Category Breakdown</h2>
          <div className="overflow-auto max-h-80">
            {categoryData.length > 0 ? (
              <table className="w-full">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">%</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {categoryData.map((item) => {
                    const percentage = ((item.amount / totalExpense) * 100).toFixed(1);
                    return (
                      <tr key={item.category} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-800">{item.category}</td>
                        <td className="px-4 py-3 text-sm text-gray-800 text-right">₹{item.amount.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-gray-600 text-right">{percentage}%</td>
                      </tr>
                    );
                  })}
                  <tr className="bg-gray-50 font-semibold">
                    <td className="px-4 py-3 text-sm text-gray-800">Total</td>
                    <td className="px-4 py-3 text-sm text-gray-800 text-right">₹{totalExpense.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-800 text-right">100%</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <div className="text-center text-gray-500 py-8">No data available</div>
            )}
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Transaction Details ({filteredTransactions.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Description</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Type</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-800">
                      {new Date(transaction.date).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">{transaction.description}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{transaction.category}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.type === 'income' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-semibold text-right ${
                      transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}₹{Math.abs(transaction.amount).toLocaleString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    No transactions found for the selected period
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
