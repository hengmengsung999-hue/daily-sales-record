# 📊 Daily Sales Record - Complete Project

A modern, responsive React dashboard for managing daily sales, expenses, and business operations.

## ✨ Features

### 🏠 Dashboard Home
- Today's Sales (real-time counter)
- Today's Profit (auto-calculated)
- Sales Count
- Today's Expense
- 8 Quick-Access Modules

### 👥 Customers Module
- Add new customers with email
- View all customers
- Delete customers
- Activity tracking

### 📦 Products Module
- Add products with pricing
- View inventory
- Delete products
- Price tracking

### 🛒 Sales Module
- Record daily sales
- Real-time sales chart (Bar chart)
- Automatic profit calculation
- Sales history

### 📊 Reports Module
- Sales & Profit Line Chart
- Category Distribution Pie Chart
- Sales Summary Statistics
- Trend Analysis

### 💰 Expense Module
- Track daily expenses
- Add expense descriptions
- View total expenses
- Delete expenses
- Automatic profit adjustment

### 📈 Income Module
- Track multiple income sources
- View total income
- Income history
- Delete income entries

### 📋 Orders Module
- Create new orders
- Track order status (Pending, Processing, Completed, Cancelled)
- Order quantity management
- Delete orders

### ⚡ Activity Log
- Real-time activity tracking
- Timestamp for each action
- Complete audit trail
- No data loss tracking

## 🎨 Design Features

✅ **Mobile-First Design** - Optimized for phones, tablets, and desktops
✅ **Green Color Scheme** - Professional and user-friendly
✅ **Responsive Charts** - Interactive Recharts visualizations
✅ **Smooth Animations** - Hover effects and transitions
✅ **Clean UI** - Minimal design with maximum usability
✅ **Dark Mode Ready** - Can be extended for dark theme

## 📱 Responsive Layout

```
Mobile (< 640px)   → Single column grid
Tablet (640-1024px) → 2 column grid
Desktop (> 1024px)  → Full width optimized
```

## 🚀 Quick Start

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Then open http://localhost:3000

### Production Build
```bash
npm run build
```

## 📂 Project Structure

```
daily-sales-record/
├── Dashboard.jsx           # Main component (700+ lines)
├── App.jsx                # Root app component
├── main.jsx               # React entry point
├── index.html             # HTML file
├── index.css              # Global styles
├── package.json           # Dependencies
├── vite.config.js         # Vite config
├── tailwind.config.js     # Tailwind config
├── postcss.config.js      # PostCSS config
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 📊 Data Structure

### Sales Data State
```javascript
{
  todaySales: number,     // Total sales amount
  todayProfit: number,    // Sales - Expenses
  salesCount: number,     // Number of transactions
  todayExpense: number    // Total expenses
}
```

### Customers Array
```javascript
[
  {
    id: timestamp,
    name: string,
    email: string,
    date: string
  }
]
```

### Products Array
```javascript
[
  {
    id: timestamp,
    name: string,
    price: number
  }
]
```

### Sales Array
```javascript
[
  {
    id: timestamp,
    amount: number,
    date: string
  }
]
```

### Expenses Array
```javascript
[
  {
    id: timestamp,
    description: string,
    amount: number,
    date: string
  }
]
```

### Income Array
```javascript
[
  {
    id: timestamp,
    source: string,
    amount: number,
    date: string
  }
]
```

### Orders Array
```javascript
[
  {
    id: timestamp,
    itemName: string,
    quantity: number,
    status: 'Pending' | 'Processing' | 'Completed' | 'Cancelled',
    date: string
  }
]
```

### Activity Array
```javascript
[
  {
    id: timestamp,
    text: string,
    time: string
  }
]
```

## 🎯 Key Functions

### addActivity(text)
Adds a timestamped activity to the activity log.

### State Setters
- `setSalesData()` - Update sales statistics
- `setCustomers()` - Manage customers
- `setProducts()` - Manage products
- `setSales()` - Record sales
- `setExpenses()` - Track expenses
- `setIncome()` - Track income
- `setOrders()` - Manage orders
- `setActivities()` - Log activities

## 🎨 Customization Guide

### Change App Color (Green → Blue)
Replace all instances of:
- `bg-green-500` → `bg-blue-500`
- `bg-green-100` → `bg-blue-100`
- `text-green-600` → `text-blue-600`

### Change App Title
Edit line in header:
```javascript
<h1 className="text-xl font-bold">Daily Sales Record</h1>
```

### Add Logo
```javascript
import logo from './assets/logo.png'

// In header
<img src={logo} alt="Logo" className="h-8" />
```

### Add Dark Mode
Create `darkMode` state and apply conditional styling:
```javascript
const [darkMode, setDarkMode] = useState(false)

<div className={darkMode ? 'bg-gray-900' : 'bg-gray-50'}>
```

## 🔧 Technologies Used

| Tech | Purpose |
|------|---------|
| **React 18** | UI Framework |
| **Vite** | Build Tool |
| **Tailwind CSS** | Styling |
| **Recharts** | Charts & Graphs |
| **JavaScript ES6+** | Programming Language |

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "recharts": "^2.10.3"
}
```

## 🚀 Deployment Options

### Option 1: Vercel (Easiest)
```bash
npm run build
# Then push to GitHub and connect to Vercel
```

### Option 2: Firebase
```bash
npm run build
firebase deploy
```

### Option 3: Netlify
```bash
npm run build
# Drag & drop dist folder to Netlify
```

### Option 4: GitHub Pages
```bash
npm run build
# Push dist folder to gh-pages branch
```

## 💾 Data Persistence

Currently, all data is stored in browser memory and resets on page refresh.

To add persistent storage:

### With Firebase
```javascript
import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc } from 'firebase/firestore'

const db = getFirestore(app)

// When adding customer
await addDoc(collection(db, 'customers'), {
  name, email, date
})
```

### With LocalStorage
```javascript
// Save to localStorage
localStorage.setItem('salesData', JSON.stringify(salesData))

// Load from localStorage
const saved = localStorage.getItem('salesData')
if (saved) setSalesData(JSON.parse(saved))
```

## 🐛 Troubleshooting

**Q: npm not found**
A: Install Node.js from https://nodejs.org

**Q: Port 3000 already in use**
A: Change port in vite.config.js to 3001

**Q: Charts not displaying**
A: Make sure recharts is installed: `npm install recharts`

**Q: Tailwind styles not working**
A: Clear cache: `npm run dev` and refresh browser

## 📞 Support

- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- Tailwind Docs: https://tailwindcss.com
- Recharts Docs: https://recharts.org

## 📄 License

MIT License - feel free to use and modify!

---

**Built with ❤️ for Daily Sales Management**
