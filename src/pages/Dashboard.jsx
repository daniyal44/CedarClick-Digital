import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

const StatsCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-500 group-hover:shadow-xl border border-slate-100/20">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-1">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
      </div>
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
        color === 'teal' ? 'bg-teal-500' : color === 'blue' ? 'bg-blue-500' : color === 'purple' ? 'bg-purple-500' : color === 'orange' ? 'bg-orange-500' : color === 'green' ? 'bg-green-500' : 'bg-slate-500'
      } text-white`}>
        <i className={`${icon} text-2xl`}></i>
      </div>
    </div>
  </div>
);

const ActivityRow = ({ activity }) => (
  <div className="group rounded-xl border border-slate-100/20 hover:border-slate-200 transition-colors duration-300 cursor-pointer overflow-hidden">
    <div className="p-5 md:p-6 flex items-start gap-5">
      <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center flex-shrink-0">
        <i className="fas fa-file-alt text-slate-400 text-sm" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-slate-400 text-sm line-clamp-1">{activity.name}</p>
        {activity.supplier && <p className="text-slate-500 text-xs mt-1">By {activity.supplier}</p>}
      </div>
    </div>
    <div className="flex-1 min-w-0 flex flex-col gap-2">
      <p className="text-slate-400 text-xs line-clamp-1">{activity.category}</p>
      <p className="text-slate-500 text-xs line-clamp-1">{activity.date}</p>
    </div>
    <div className="w-16 h-3 rounded-full bg-slate-300 overflow-hidden mt-3">
      <div className="h-3 rounded-full bg-teal-500 w-20% transition-all duration-700 ease-out" style={{ width: '20%' }}></div>
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('darkMode') === 'true' || false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [timeRange, setTimeRange] = useState('week');

  // Dashboard stats
  const dashboardStats = useMemo(() => [
    { title: 'Total Revenue', value: '$45,231', color: 'teal', icon: 'fa-dollar-sign' },
    { title: 'Active Users', value: '1,892', color: 'blue', icon: 'fa-users' },
    { title: 'Total Orders', value: '1,234', color: 'purple', icon: 'fa-shopping-cart' },
    { title: 'Conversion Rate', value: '3.24%', color: 'orange', icon: 'fa-chart-line' },
  ], []);

  // Activities data
  const activities = useMemo(() => [
    { id: '#1234', name: 'Wireless Headphones', category: 'Electronics', price: '$89.99', status: 'Active', date: '2024-01-15', supplier: 'TechGear Inc.' },
    { id: '#1235', name: 'Smart Watch Series 5', category: 'Electronics', price: '$299.99', status: 'Active', date: '2024-01-14', supplier: 'Wearable Tech' },
    { id: '#1236', name: 'Laptop Stand Pro', category: 'Accessories', price: '$49.99', status: 'Pending', date: '2024-01-13', supplier: 'Office Essentials' },
    { id: '#1237', name: 'Mechanical Keyboard', category: 'Electronics', price: '$129.99', status: 'Active', date: '2024-01-12', supplier: 'Gaming Gear Co.' },
    { id: '#1238', name: 'Wireless Mouse', category: 'Accessories', price: '$39.99', status: 'Sold Out', date: '2024-01-11', supplier: 'Peripheral Masters' },
  ], []);

  // System metrics
  const systemMetrics = useMemo(() => ({
    totalUsers: 2543,
    activeUsers: 1892,
    totalRevenue: 45231,
    totalOrders: 1234,
    conversionRate: 3.24,
    avgOrderValue: 36.67,
    systemUptime: 99.9,
    serverLoad: 45,
    newUsersToday: 42,
    pendingOrders: 23,
    refunds: 5,
    avgResponseTime: '1.2s'
  }), []);

  // Performance data
  const performanceData = useMemo(() => ({
    dailyVisitors: [1200, 1900, 1500, 2100, 2300, 1800, 1400],
    revenueByCategory: [
      { category: 'Electronics', value: 45000, color: '#3B82F6' },
      { category: 'Accessories', value: 22000, color: '#10B981' },
      { category: 'Software', value: 18000, color: '#8B5CF6' },
      { category: 'Books', value: 12000, color: '#F59E0B' },
      { category: 'Other', value: 8000, color: '#EF4444' }
    ],
    topCountries: [
      { country: 'USA', visitors: 4500, percentage: 35 },
      { country: 'UK', visitors: 2800, percentage: 22 },
      { country: 'Germany', visitors: 1900, percentage: 15 },
      { country: 'Canada', visitors: 1200, percentage: 9 },
      { country: 'Australia', visitors: 900, percentage: 7 }
    ]
  }), []);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('darkMode', newMode.toString());
    if (newMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Minimal scroll handling
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
      {/* Top Navigation */}
      <nav className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-purple-600 rounded-xl flex items-center justify-center mr-3">
                  <i className="fas fa-chart-line text-white"></i>
                </div>
                <div>
                  <h1 className="text-xl font-bold">MDK Dashboard</h1>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Analytics & Metrics</p>
                </div>
              </div>
              <div className="ml-10 hidden md:flex items-center space-x-1">
                <a href="#" className="px-4 py-2 text-sm font-medium text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-gray-700 rounded-lg">Dashboard</a>
                <a href="#" className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">Analytics</a>
                <a href="#" className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg">Reports</a>
                <a href="#" className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-50 rounded-lg">Settings</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 dark:text-white"
                />
                <i className="fas fa-search absolute left-3 top-2.5 text-gray-400"></i>
              </div>
              <button
                onClick={toggleDarkMode}
                className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <i className={`fas ${darkMode ? 'fa-sun' : 'fa-moon'}`}></i>
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg relative"
                >
                  <i className="fas fa-bell"></i>
                  {systemMetrics.serverLoad > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                  )}
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 z-50">
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Activities</p>
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                      {activities.slice(0, 3).map(activity => (
                        <div key={activity.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-900 border-b border-gray-100 dark:border-gray-700 last:border-0">
                          <div className="flex items-start">
                            <div className="w-2 h-2 rounded-full mt-2 mr-3 bg-teal-500"></div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800 dark:text-white">{activity.name}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.date}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center">
                <img
                  className="h-9 w-9 rounded-full"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop"
                  alt="User"
                />
                <div className="ml-3">
                  <p className="text-sm font-medium">John Doe</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Administrator</p>
                </div>
              </div>
              <button
                className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center"
              >
                <i className="fas fa-sign-out-alt mr-2"></i>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Overview */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold">Dashboard Overview</h2>
              <p className="text-gray-600 dark:text-gray-400">Real-time metrics and analytics</p>
            </div>
            <div className="flex items-center space-x-2">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg"
              >
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <button className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg">
                <i className="fas fa-download mr-2"></i>Export
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {dashboardStats.map((stat, index) => (
              <StatsCard key={index} {...stat} />
            ))}
          </div>
        </div>

        {/* Activities Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Activity */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Recent Activity</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Latest products and transactions</p>
              </div>
              <button className="text-teal-500 dark:text-teal-400 hover:text-teal-400">View All</button>
            </div>

            <div className="space-y-4">
              {activities.map(activity => (
                <ActivityRow key={activity.id} activity={activity} />
              ))}
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">System Health</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Current system status</p>
            </div>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Server Load</span>
                  <span className="text-sm font-medium">{systemMetrics.serverLoad}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                  <div className="h-3 rounded-full bg-teal-500" style={{ width: `${systemMetrics.serverLoad}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">System Uptime</span>
                  <span className="text-sm font-medium">{systemMetrics.systemUptime}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                  <div className="h-3 rounded-full bg-green-500" style={{ width: `${systemMetrics.systemUptime}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Database Usage</span>
                  <span className="text-sm font-medium">78%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                  <div className="h-3 rounded-full bg-blue-500" style={{ width: '78%' }}></div>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-700 pt-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center text-sm">
                    <p className="text-2xl font-bold text-teal-500">{systemMetrics.avgResponseTime}</p>
                    <p className="text-slate-500">Avg Response Time</p>
                  </div>
                  <div className="text-center text-sm">
                    <p className="text-2xl font-bold text-green-500">99.9%</p>
                    <p className="text-slate-500">Uptime</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts & Data */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-semibold">Revenue Overview</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Monthly revenue trends</p>
              </div>
              <div className="flex space-x-2">
                <button className="px-3 py-1 text-sm bg-teal-100 dark:bg-teal-900 text-teal-300 dark:text-teal-400 rounded-lg">Revenue</button>
              </div>
            </div>
            <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-sm text-gray-500">
              Chart placeholder
            </div>
          </div>

          {/* Performance Chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold">Revenue by Category</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Distribution across categories</p>
            </div>
            <div className="h-56 bg-slate-200 dark:bg-slate-700 rounded-lg flex items-center justify-center text-sm text-gray-500">
              Chart placeholder
            </div>
          </div>
        </div>

        {/* Top Countries */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Top Countries</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Visitor distribution by country</p>
          </div>
          <div className="space-y-4">
            {performanceData.topCountries.map((country, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900 flex items-center justify-center mr-3">
                    <span className="text-sm font-medium">{country.country.substring(0, 2)}</span>
                  </div>
                  <div>
                    <p className="font-medium">{country.country}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{country.visitors.toLocaleString()} visitors</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{country.percentage}%</p>
                  <div className="w-32 h-2 bg-slate-300 dark:bg-slate-600 rounded-full overflow-hidden">
                    <div className="h-full bg-teal-500" style={{ width: `${country.percentage}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;