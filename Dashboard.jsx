import React, { useState } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [salesData, setSalesData] = useState({
    todaySales: 0.00,
    todayProfit: 0.00,
    salesCount: 0,
    todayExpense: 180.00,
  });

  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [sales, setSales] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activities, setActivities] = useState([]);

  // Mock chart data
  const chartData = [
    { name: 'Mon', sales: 4000, profit: 2400 },
    { name: 'Tue', sales: 3000, profit: 1398 },
    { name: 'Wed', sales: 2000, profit: 9800 },
    { name: 'Thu', sales: 2780, profit: 3908 },
    { name: 'Fri', sales: 1890, profit: 4800 },
    { name: 'Sat', sales: 2390, profit: 3800 },
    { name: 'Sun', sales: 2490, profit: 4300 },
  ];

  const productCategories = [
    { name: 'Electronics', value: 40 },
    { name: 'Accessories', value: 30 },
    { name: 'Software', value: 20 },
    { name: 'Services', value: 10 },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  // ========== HOME VIEW ==========
  const HomeView = () => (
    <div className="space-y-6 pb-6">
      {/* Sales Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          label="Today's Sales"
          value={`$${salesData.todaySales.toFixed(2)}`}
          bgColor="bg-green-100"
        />
        <StatCard 
          label="Today's Profit"
          value={`$${salesData.todayProfit.toFixed(2)}`}
          bgColor="bg-green-100"
        />
        <StatCard 
          label="Sales Count"
          value={salesData.salesCount}
          bgColor="bg-green-100"
        />
        <StatCard 
          label="Today's Expense"
          value={`$${salesData.todayExpense.toFixed(2)}`}
          bgColor="bg-green-100"
          valueColor="text-red-600"
        />
      </div>

      {/* Menu Grid - 8 Modules */}
      <div className="grid grid-cols-2 gap-4">
        <MenuCard 
          icon="👥"
          label="Customers"
          onClick={() => setActiveTab('customers')}
        />
        <MenuCard 
          icon="📦"
          label="Products"
          onClick={() => setActiveTab('products')}
        />
        <MenuCard 
          icon="🛒"
          label="Sales"
          onClick={() => setActiveTab('sales')}
        />
        <MenuCard 
          icon="📊"
          label="Reports"
          onClick={() => setActiveTab('reports')}
        />
        <MenuCard 
          icon="💰"
          label="Expense"
          onClick={() => setActiveTab('expense')}
        />
        <MenuCard 
          icon="📈"
          label="Income"
          onClick={() => setActiveTab('income')}
        />
        <MenuCard 
          icon="📋"
          label="Orders"
          onClick={() => setActiveTab('orders')}
        />
        <MenuCard 
          icon="⚡"
          label="Activity"
          onClick={() => setActiveTab('activity')}
        />
      </div>
    </div>
  );

  // ========== STAT CARD COMPONENT ==========
  const StatCard = ({ label, value, bgColor, valueColor = 'text-gray-900' }) => (
    <div className={`${bgColor} p-6 rounded-xl`}>
      <p className="text-gray-700 text-sm font-medium">{label}</p>
      <p className={`text-3xl font-bold ${valueColor}`}>{value}</p>
    </div>
  );

  // ========== MENU CARD COMPONENT ==========
  const MenuCard = ({ icon, label, onClick }) => (
    <button
      onClick={onClick}
      className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-200 active:scale-95"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-3xl">
          {icon}
        </div>
        <p className="text-gray-900 font-semibold text-lg text-center">{label}</p>
      </div>
    </button>
  );

  // ========== CUSTOMERS VIEW ==========
  const CustomersView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
      <button
        onClick={() => {
          const name = prompt('Customer Name:');
          if (!name) return;
          const email = prompt('Email:');
          if (name && email) {
            const newCustomer = { id: Date.now(), name, email, date: new Date().toLocaleDateString() };
            setCustomers([...customers, newCustomer]);
            addActivity(`Added customer: ${name}`);
          }
        }}
        className="w-full bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 font-medium transition"
      >
        + Add Customer
      </button>
      <div className="space-y-2">
        {customers.map((c) => (
          <div key={c.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900">{c.name}</p>
                <p className="text-sm text-gray-600">{c.email}</p>
              </div>
              <button
                onClick={() => setCustomers(customers.filter(x => x.id !== c.id))}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {customers.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No customers yet. Add one to get started!</p>
        )}
      </div>
    </div>
  );

  // ========== PRODUCTS VIEW ==========
  const ProductsView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Products</h2>
      <button
        onClick={() => {
          const name = prompt('Product Name:');
          if (!name) return;
          const price = prompt('Price ($):');
          if (name && price && !isNaN(price)) {
            const newProduct = { id: Date.now(), name, price: parseFloat(price) };
            setProducts([...products, newProduct]);
            addActivity(`Added product: ${name}`);
          } else {
            alert('Please enter a valid price');
          }
        }}
        className="w-full bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 font-medium transition"
      >
        + Add Product
      </button>
      <div className="space-y-2">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900">{p.name}</p>
                <p className="text-sm text-green-600 font-medium">${p.price.toFixed(2)}</p>
              </div>
              <button
                onClick={() => setProducts(products.filter(x => x.id !== p.id))}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No products yet. Add one to get started!</p>
        )}
      </div>
    </div>
  );

  // ========== SALES VIEW ==========
  const SalesView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Sales</h2>
      <button
        onClick={() => {
          const amount = prompt('Sale Amount ($):');
          if (amount && !isNaN(amount)) {
            const saleAmount = parseFloat(amount);
            setSales([...sales, { 
              id: Date.now(), 
              amount: saleAmount, 
              date: new Date().toLocaleDateString() 
            }]);
            setSalesData({
              ...salesData,
              todaySales: salesData.todaySales + saleAmount,
              salesCount: salesData.salesCount + 1,
              todayProfit: (salesData.todaySales + saleAmount) - salesData.todayExpense
            });
            addActivity(`Recorded sale: $${saleAmount.toFixed(2)}`);
          } else {
            alert('Please enter a valid amount');
          }
        }}
        className="w-full bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 font-medium transition"
      >
        + Record Sale
      </button>

      {/* Sales Chart */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 overflow-x-auto">
        <h3 className="font-semibold text-gray-900 mb-4">Sales Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Bar dataKey="sales" fill="#10b981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Sales List */}
      <div className="space-y-2">
        {sales.length > 0 && (
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Recent Sales</h3>
            {sales.map((s) => (
              <div key={s.id} className="bg-white p-3 rounded-lg border border-gray-200 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">{s.date}</p>
                  <p className="font-semibold text-gray-900">${s.amount.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => setSales(sales.filter(x => x.id !== s.id))}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
        {sales.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No sales recorded yet.</p>
        )}
      </div>
    </div>
  );

  // ========== REPORTS VIEW ==========
  const ReportsView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Reports</h2>

      {/* Line Chart */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 overflow-x-auto">
        <h3 className="font-semibold text-gray-900 mb-4">Sales & Profit Trend</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
            <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-4">Sales by Category</h3>
        <ResponsiveContainer width="100%" height={250}>
          <PieChart>
            <Pie
              data={productCategories}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {productCategories.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}%`} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <p className="text-sm text-gray-600">Total Sales</p>
          <p className="text-2xl font-bold text-green-600">${salesData.todaySales.toFixed(2)}</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-600">Total Profit</p>
          <p className="text-2xl font-bold text-blue-600">${salesData.todayProfit.toFixed(2)}</p>
        </div>
      </div>
    </div>
  );

  // ========== EXPENSE VIEW ==========
  const ExpenseView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Expenses</h2>
      <button
        onClick={() => {
          const description = prompt('Expense Description:');
          if (!description) return;
          const amount = prompt('Amount ($):');
          if (description && amount && !isNaN(amount)) {
            const expenseAmount = parseFloat(amount);
            setExpenses([...expenses, { 
              id: Date.now(), 
              description, 
              amount: expenseAmount,
              date: new Date().toLocaleDateString()
            }]);
            setSalesData({
              ...salesData,
              todayExpense: salesData.todayExpense + expenseAmount,
              todayProfit: salesData.todaySales - (salesData.todayExpense + expenseAmount)
            });
            addActivity(`Added expense: ${description}`);
          } else {
            alert('Please enter valid information');
          }
        }}
        className="w-full bg-red-500 text-white px-4 py-3 rounded-lg hover:bg-red-600 font-medium transition"
      >
        + Add Expense
      </button>

      {/* Total Expense Card */}
      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
        <p className="text-sm text-gray-600">Total Expenses</p>
        <p className="text-3xl font-bold text-red-600">${salesData.todayExpense.toFixed(2)}</p>
      </div>

      {/* Expenses List */}
      <div className="space-y-2">
        {expenses.map((e) => (
          <div key={e.id} className="bg-white p-4 rounded-lg border border-red-200 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900">{e.description}</p>
                <p className="text-xs text-gray-500">{e.date}</p>
              </div>
              <div className="text-right">
                <p className="text-red-600 font-semibold">${e.amount.toFixed(2)}</p>
                <button
                  onClick={() => setExpenses(expenses.filter(x => x.id !== e.id))}
                  className="text-red-500 hover:text-red-700 text-xs font-medium mt-1"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {expenses.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No expenses recorded yet.</p>
        )}
      </div>
    </div>
  );

  // ========== INCOME VIEW ==========
  const IncomeView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Income</h2>
      <button
        onClick={() => {
          const source = prompt('Income Source:');
          if (!source) return;
          const amount = prompt('Amount ($):');
          if (source && amount && !isNaN(amount)) {
            const incomeAmount = parseFloat(amount);
            setIncome([...income, { 
              id: Date.now(), 
              source, 
              amount: incomeAmount,
              date: new Date().toLocaleDateString()
            }]);
            addActivity(`Added income: ${source}`);
          } else {
            alert('Please enter valid information');
          }
        }}
        className="w-full bg-blue-500 text-white px-4 py-3 rounded-lg hover:bg-blue-600 font-medium transition"
      >
        + Add Income
      </button>

      {/* Total Income Card */}
      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
        <p className="text-sm text-gray-600">Total Income</p>
        <p className="text-3xl font-bold text-blue-600">
          ${income.reduce((sum, i) => sum + i.amount, 0).toFixed(2)}
        </p>
      </div>

      {/* Income List */}
      <div className="space-y-2">
        {income.map((i) => (
          <div key={i.id} className="bg-white p-4 rounded-lg border border-blue-200 hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-gray-900">{i.source}</p>
                <p className="text-xs text-gray-500">{i.date}</p>
              </div>
              <div className="text-right">
                <p className="text-blue-600 font-semibold">${i.amount.toFixed(2)}</p>
                <button
                  onClick={() => setIncome(income.filter(x => x.id !== i.id))}
                  className="text-red-500 hover:text-red-700 text-xs font-medium mt-1"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {income.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No income recorded yet.</p>
        )}
      </div>
    </div>
  );

  // ========== ORDERS VIEW ==========
  const OrdersView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
      <button
        onClick={() => {
          const itemName = prompt('Item Name:');
          if (!itemName) return;
          const quantity = prompt('Quantity:');
          if (itemName && quantity && !isNaN(quantity)) {
            const newOrder = { 
              id: Date.now(), 
              itemName, 
              quantity: parseInt(quantity),
              status: 'Pending',
              date: new Date().toLocaleDateString()
            };
            setOrders([...orders, newOrder]);
            addActivity(`Created order: ${itemName}`);
          } else {
            alert('Please enter valid information');
          }
        }}
        className="w-full bg-green-500 text-white px-4 py-3 rounded-lg hover:bg-green-600 font-medium transition"
      >
        + New Order
      </button>

      {/* Orders List */}
      <div className="space-y-2">
        {orders.map((o) => (
          <div key={o.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-semibold text-gray-900">Order #{o.id.toString().slice(-6)}</p>
                <p className="text-sm text-gray-600">{o.itemName} x {o.quantity}</p>
              </div>
              <button
                onClick={() => setOrders(orders.filter(x => x.id !== o.id))}
                className="text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Delete
              </button>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">{o.date}</span>
              <select
                value={o.status}
                onChange={(e) => {
                  const updated = orders.map(x => 
                    x.id === o.id ? { ...x, status: e.target.value } : x
                  );
                  setOrders(updated);
                }}
                className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-700"
              >
                <option>Pending</option>
                <option>Processing</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </select>
            </div>
          </div>
        ))}
        {orders.length === 0 && (
          <p className="text-gray-500 text-center py-12 text-sm">No orders yet.</p>
        )}
      </div>
    </div>
  );

  // ========== ACTIVITY VIEW ==========
  const ActivityView = () => (
    <div className="space-y-4 pb-6">
      <h2 className="text-2xl font-bold text-gray-900">Activity Log</h2>
      <div className="space-y-2">
        {activities.length > 0 ? (
          activities.slice().reverse().map((activity) => (
            <div key={activity.id} className="bg-white p-4 rounded-lg border border-gray-200 hover:shadow-md transition">
              <p className="text-gray-900 font-medium">{activity.text}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-12 text-sm">No activity yet. Start recording sales and expenses!</p>
        )}
      </div>
    </div>
  );

  // ========== HELPER FUNCTION ==========
  const addActivity = (text) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setActivities([...activities, { 
      id: Date.now(), 
      text, 
      time
    }]);
  };

  // ========== MAIN RENDER ==========
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-green-500 text-white sticky top-0 z-50 shadow-md">
        <div className="flex justify-between items-center p-4 max-w-2xl mx-auto">
          <h1 className="text-xl font-bold">Daily Sales Record</h1>
          {activeTab !== 'home' && (
            <button
              onClick={() => setActiveTab('home')}
              className="bg-green-600 hover:bg-green-700 px-3 py-2 rounded-lg text-sm font-medium transition"
            >
              ← Back
            </button>
          )}
        </div>
      </header>

      {/* Content */}
      <main className="p-4 max-w-2xl mx-auto">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'customers' && <CustomersView />}
        {activeTab === 'products' && <ProductsView />}
        {activeTab === 'sales' && <SalesView />}
        {activeTab === 'reports' && <ReportsView />}
        {activeTab === 'expense' && <ExpenseView />}
        {activeTab === 'income' && <IncomeView />}
        {activeTab === 'orders' && <OrdersView />}
        {activeTab === 'activity' && <ActivityView />}
      </main>
    </div>
  );
}
