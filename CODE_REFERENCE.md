# 📖 Complete Code Reference - Daily Sales Record

## File: Dashboard.jsx (Main Component)

### Component Structure
```
Dashboard (Main Container)
├── HomeView
│   ├── StatCard (4x)
│   └── MenuCard (8x)
├── CustomersView
├── ProductsView
├── SalesView
├── ReportsView
├── ExpenseView
├── IncomeView
├── OrdersView
└── ActivityView
```

### State Variables

```javascript
// Tab navigation
const [activeTab, setActiveTab] = useState('home')

// Sales statistics
const [salesData, setSalesData] = useState({
  todaySales: 0.00,
  todayProfit: 0.00,
  salesCount: 0,
  todayExpense: 180.00,
})

// Data collections
const [customers, setCustomers] = useState([])
const [products, setProducts] = useState([])
const [sales, setSales] = useState([])
const [expenses, setExpenses] = useState([])
const [income, setIncome] = useState([])
const [orders, setOrders] = useState([])
const [activities, setActivities] = useState([])
```

### Chart Data

```javascript
const chartData = [
  { name: 'Mon', sales: 4000, profit: 2400 },
  { name: 'Tue', sales: 3000, profit: 1398 },
  // ... 7 days of data
]

const productCategories = [
  { name: 'Electronics', value: 40 },
  { name: 'Accessories', value: 30 },
  { name: 'Software', value: 20 },
  { name: 'Services', value: 10 },
]

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']
```

---

## Component: HomeView

**Purpose**: Main dashboard with stats and navigation

**Key Elements**:
- 4 Stat Cards showing: Sales, Profit, Count, Expense
- 8 Menu Cards for navigation

**Code Example**:
```javascript
const HomeView = () => (
  <div className="space-y-6 pb-6">
    <div className="grid grid-cols-2 gap-4">
      <StatCard 
        label="Today's Sales"
        value={`$${salesData.todaySales.toFixed(2)}`}
        bgColor="bg-green-100"
      />
      {/* ... more cards */}
    </div>
    <div className="grid grid-cols-2 gap-4">
      {/* 8 MenuCard components */}
    </div>
  </div>
)
```

---

## Component: StatCard

**Purpose**: Display a statistic with label and value

**Props**:
- `label` (string) - Card title
- `value` (string/number) - Display value
- `bgColor` (string) - Tailwind background color
- `valueColor` (string) - Optional text color

**Code**:
```javascript
const StatCard = ({ label, value, bgColor, valueColor = 'text-gray-900' }) => (
  <div className={`${bgColor} p-6 rounded-xl`}>
    <p className="text-gray-700 text-sm font-medium">{label}</p>
    <p className={`text-3xl font-bold ${valueColor}`}>{value}</p>
  </div>
)
```

---

## Component: MenuCard

**Purpose**: Navigation button to each module

**Props**:
- `icon` (string) - Emoji icon
- `label` (string) - Module name
- `onClick` (function) - Navigation handler

**Code**:
```javascript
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
)
```

---

## Component: CustomersView

**Purpose**: Add, view, and delete customers

**Features**:
- Add customer (name + email)
- Display list of customers
- Delete functionality
- Activity logging

**Key Code**:
```javascript
<button onClick={() => {
  const name = prompt('Customer Name:')
  if (!name) return
  const email = prompt('Email:')
  if (name && email) {
    setCustomers([...customers, { id: Date.now(), name, email, date: new Date().toLocaleDateString() }])
    addActivity(`Added customer: ${name}`)
  }
}}>
  + Add Customer
</button>
```

---

## Component: ProductsView

**Purpose**: Manage product inventory

**Features**:
- Add products with price
- Display product list
- Delete products
- Price validation

**Key Code**:
```javascript
const newProduct = { 
  id: Date.now(), 
  name, 
  price: parseFloat(price) 
}
setProducts([...products, newProduct])
```

---

## Component: SalesView

**Purpose**: Record sales and display trend

**Features**:
- Record daily sales
- Bar chart visualization
- Automatic calculations
- Sales list

**Key Code**:
```javascript
const saleAmount = parseFloat(amount)
setSalesData({
  ...salesData,
  todaySales: salesData.todaySales + saleAmount,
  salesCount: salesData.salesCount + 1,
  todayProfit: (salesData.todaySales + saleAmount) - salesData.todayExpense
})
```

**Charts Used**:
```javascript
<ResponsiveContainer width="100%" height={250}>
  <BarChart data={chartData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
    <Bar dataKey="sales" fill="#10b981" radius={[8, 8, 0, 0]} />
  </BarChart>
</ResponsiveContainer>
```

---

## Component: ReportsView

**Purpose**: Analytics with multiple chart types

**Features**:
- Line chart (Sales & Profit)
- Pie chart (Category Distribution)
- Summary statistics

**Charts Used**:

**Line Chart**:
```javascript
<LineChart data={chartData}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} />
  <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={2} />
</LineChart>
```

**Pie Chart**:
```javascript
<PieChart>
  <Pie
    data={productCategories}
    cx="50%"
    cy="50%"
    outerRadius={80}
    label={({ name, value }) => `${name}: ${value}%`}
    dataKey="value"
  >
    {productCategories.map((entry, index) => (
      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
    ))}
  </Pie>
  <Tooltip formatter={(value) => `${value}%`} />
</PieChart>
```

---

## Component: ExpenseView

**Purpose**: Track and manage expenses

**Features**:
- Add expenses with description
- Total expense calculation
- Profit auto-adjustment
- Delete expenses

**Key Code**:
```javascript
const expenseAmount = parseFloat(amount)
setSalesData({
  ...salesData,
  todayExpense: salesData.todayExpense + expenseAmount,
  todayProfit: salesData.todaySales - (salesData.todayExpense + expenseAmount)
})
```

---

## Component: IncomeView

**Purpose**: Track income sources

**Features**:
- Add multiple income sources
- Calculate total income
- View income history
- Delete income entries

**Key Code**:
```javascript
const totalIncome = income.reduce((sum, i) => sum + i.amount, 0)
```

---

## Component: OrdersView

**Purpose**: Manage orders and their status

**Features**:
- Create new orders
- Track quantity
- Change status (4 options)
- Delete orders

**Status Options**:
- Pending
- Processing
- Completed
- Cancelled

**Key Code**:
```javascript
<select
  value={o.status}
  onChange={(e) => {
    const updated = orders.map(x => 
      x.id === o.id ? { ...x, status: e.target.value } : x
    )
    setOrders(updated)
  }}
>
  <option>Pending</option>
  <option>Processing</option>
  <option>Completed</option>
  <option>Cancelled</option>
</select>
```

---

## Component: ActivityView

**Purpose**: Show activity log

**Features**:
- Real-time activity tracking
- Timestamp for each action
- Reverse chronological order
- Complete audit trail

**Key Code**:
```javascript
activities.slice().reverse().map((activity) => (
  <div key={activity.id} className="...">
    <p className="text-gray-900 font-medium">{activity.text}</p>
    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
  </div>
))
```

---

## Helper Function: addActivity

**Purpose**: Log user actions with timestamp

**Code**:
```javascript
const addActivity = (text) => {
  const now = new Date()
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  setActivities([...activities, { 
    id: Date.now(), 
    text, 
    time
  }])
}
```

**Usage**:
```javascript
addActivity(`Added customer: ${name}`)
addActivity(`Recorded sale: $${amount.toFixed(2)}`)
addActivity(`Added expense: ${description}`)
```

---

## Styling Classes Used

### Layout
- `space-y-4` - Vertical spacing
- `space-y-2` - Compact vertical spacing
- `gap-4` - Grid/flex gap
- `grid grid-cols-2` - 2-column grid
- `flex justify-between` - Space between items

### Colors
- `bg-green-500` - Primary button/accent
- `bg-green-100` - Light green background
- `bg-white` - Card background
- `bg-gray-50` - Page background
- `text-gray-900` - Main text
- `text-gray-600` - Secondary text
- `text-red-600` - Error/expense text
- `text-blue-600` - Info text

### Rounded Corners
- `rounded-lg` - Medium corners (8px)
- `rounded-xl` - Large corners (12px)
- `rounded-2xl` - Extra large corners (16px)
- `rounded-full` - Circle

### Interactive
- `hover:shadow-lg` - Hover effect
- `hover:bg-green-600` - Hover color
- `active:scale-95` - Press effect
- `transition` - Smooth animation

---

## Chart Libraries

### Recharts Components
- `ResponsiveContainer` - Makes charts responsive
- `BarChart` - Bar chart
- `LineChart` - Line chart
- `PieChart` - Pie chart
- `XAxis` - X-axis
- `YAxis` - Y-axis
- `CartesianGrid` - Grid background
- `Tooltip` - Hover tooltip
- `Legend` - Legend display
- `Bar` - Bar visual
- `Line` - Line visual
- `Pie` - Pie visual
- `Cell` - Color for pie slices

---

## Data Flow Diagram

```
User Interaction
       ↓
Button Click Handler
       ↓
Prompt for Input
       ↓
Validate Input
       ↓
Update State (useState)
       ↓
Add Activity Log
       ↓
Re-render Component
       ↓
Display Updated Data
```

---

## Example: Complete Sales Flow

```javascript
// 1. User clicks "Record Sale"
onClick={() => {
  // 2. Prompt for amount
  const amount = prompt('Sale Amount ($):')
  
  // 3. Validate
  if (amount && !isNaN(amount)) {
    const saleAmount = parseFloat(amount)
    
    // 4. Add to sales array
    setSales([...sales, { 
      id: Date.now(), 
      amount: saleAmount, 
      date: new Date().toLocaleDateString() 
    }])
    
    // 5. Update sales data
    setSalesData({
      ...salesData,
      todaySales: salesData.todaySales + saleAmount,
      salesCount: salesData.salesCount + 1,
      todayProfit: (salesData.todaySales + saleAmount) - salesData.todayExpense
    })
    
    // 6. Log activity
    addActivity(`Recorded sale: $${saleAmount.toFixed(2)}`)
  }
}
```

---

**End of Code Reference**
