'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ChevronDownIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ShoppingCartIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ClockIcon,
  ChartBarIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

const stats = [
  {
    title: 'Total Revenue',
    value: '125,450',
    currency: 'ETB',
    change: '+12.5%',
    changeText: 'from last month',
    trending: 'up',
    icon: CurrencyDollarIcon,
    gradient: 'from-brand-green-500 to-brand-green-600',
  },
  {
    title: 'Total Transactions',
    value: '45,678',
    change: '+8.2%',
    changeText: 'from last month',
    trending: 'up',
    icon: ShoppingCartIcon,
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Active Merchants',
    value: '1,247',
    change: '+5.2%',
    changeText: 'from last month',
    trending: 'up',
    icon: BuildingStorefrontIcon,
    gradient: 'from-brand-gold-500 to-brand-gold-600',
  },
  {
    title: 'Total Users',
    value: '15,892',
    change: '+15.8%',
    changeText: 'from last month',
    trending: 'up',
    icon: UsersIcon,
    gradient: 'from-purple-500 to-purple-600',
  },
]

const quickActions = [
  {
    title: 'Pending Approvals',
    count: 5,
    icon: BuildingStorefrontIcon,
    color: 'bg-red-500',
    href: '/admin/merchants/pending',
  },
  {
    title: 'Pending Payouts',
    count: 8,
    icon: CurrencyDollarIcon,
    color: 'bg-yellow-500',
    href: '/admin/payments/payouts',
  },
  {
    title: 'KYC Review Queue',
    count: 12,
    icon: ClockIcon,
    color: 'bg-blue-500',
    href: '/admin/verification/kyc',
  },
  {
    title: 'Fraud Alerts',
    count: 2,
    icon: SparklesIcon,
    color: 'bg-orange-500',
    href: '/admin/alerts/fraud',
  },
]

const recentActivities = [
  {
    id: 1,
    type: 'merchant',
    action: 'New merchant registration',
    name: 'EthioMart Store',
    time: '2 minutes ago',
    status: 'pending',
    icon: BuildingStorefrontIcon,
  },
  {
    id: 2,
    type: 'transaction',
    action: 'Large transaction processed',
    name: '₿25,000 ETB',
    time: '15 minutes ago',
    status: 'completed',
    icon: ShoppingCartIcon,
  },
  {
    id: 3,
    type: 'payout',
    action: 'Withdrawal request',
    name: '₿125,000 ETB',
    time: '1 hour ago',
    status: 'pending',
    icon: CurrencyDollarIcon,
  },
  {
    id: 4,
    type: 'verification',
    action: 'KYC document submitted',
    name: 'Tech Solutions PLC',
    time: '2 hours ago',
    status: 'pending',
    icon: ClockIcon,
  },
]

const chartData = [
  { day: 'Mon', revenue: 12400, transactions: 45 },
  { day: 'Tue', revenue: 15200, transactions: 62 },
  { day: 'Wed', revenue: 18900, transactions: 78 },
  { day: 'Thu', revenue: 22100, transactions: 89 },
  { day: 'Fri', revenue: 28500, transactions: 94 },
  { day: 'Sat', revenue: 19200, transactions: 67 },
  { day: 'Sun', revenue: 16800, transactions: 58 },
]

export default function AdminDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('today')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Platform Overview
            </h1>
            <p className="text-gray-600 mt-1">
              Real-time insights into your payment platform
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <CalendarIcon className="h-4 w-4 text-gray-500" />
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="text-sm font-medium text-gray-700 bg-transparent border-none outline-none cursor-pointer"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
              <ChevronDownIcon className="h-4 w-4 text-gray-500" />
            </div>
          </div>
        </div>

        {/* Stats Grid - Modern Card Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative overflow-hidden bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* Gradient Accent Bar */}
              <div className={cn('absolute top-0 left-0 right-0 h-1 bg-gradient-to-r', stat.gradient)} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    'p-3 rounded-xl bg-gradient-to-br',
                    stat.gradient,
                    'shadow-lg'
                  )}>
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  {stat.trending === 'up' && (
                    <div className="flex items-center gap-1 px-2 py-1 bg-green-50 rounded-lg">
                      <ArrowTrendingUpIcon className="h-4 w-4 text-green-600" />
                      <span className="text-xs font-semibold text-green-600">{stat.change}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <div className="flex items-baseline gap-2">
                    {stat.currency && (
                      <span className="text-sm font-medium text-gray-500">{stat.currency}</span>
                    )}
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <p className="text-xs text-gray-500">{stat.changeText}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart - Left Side */}
          <div className="lg:col-span-2 space-y-6">
            {/* Revenue Chart Card */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900">Revenue Trends</CardTitle>
                    <CardDescription className="text-gray-600">7-day revenue and transaction overview</CardDescription>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-brand-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-brand-gold-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Transactions</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-end justify-between gap-2">
                  {chartData.map((item, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center group">
                      <div className="relative w-full flex flex-col items-center gap-1 mb-2">
                        <div
                          className="w-full bg-gradient-to-t from-brand-green-500 to-brand-green-400 rounded-t-lg relative group-hover:from-brand-green-600 group-hover:to-brand-green-500 transition-all duration-200"
                          style={{ height: `${(item.revenue / 30000) * 200}px` }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            {item.revenue.toLocaleString()} ETB
                          </div>
                        </div>
                        <div
                          className="w-full bg-gradient-to-t from-brand-gold-500 to-brand-gold-400 rounded-t-lg group-hover:from-brand-gold-600 group-hover:to-brand-gold-500 transition-all duration-200"
                          style={{ height: `${(item.transactions / 100) * 120}px` }}
                        >
                          <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                            {item.transactions} txn
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Quick Actions</CardTitle>
                <CardDescription className="text-gray-600">Items requiring your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <div
                      key={index}
                      className="group p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-brand-green-300 hover:shadow-md transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className={cn('p-2 rounded-lg', action.color, 'bg-opacity-10')}>
                          <action.icon className={cn('h-5 w-5', action.color.replace('bg-', 'text-'))} />
                        </div>
                        <span className={cn(
                          'px-2.5 py-1 text-xs font-bold rounded-full text-white',
                          action.color
                        )}>
                          {action.count}
                        </span>
                      </div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {action.title}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Success Rate Card */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                    <ChartBarIcon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-white/90">Platform Success Rate</p>
                  <div className="flex items-baseline gap-2">
                    <p className="text-4xl font-bold text-white">98.7</p>
                    <span className="text-xl font-semibold text-white/80">%</span>
                  </div>
                  <div className="flex items-center gap-2 mt-4">
                    <ArrowTrendingUpIcon className="h-4 w-4 text-green-200" />
                    <span className="text-sm font-medium text-green-200">+0.3% from last month</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Recent Activities</CardTitle>
                <CardDescription className="text-gray-600">Latest platform events</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group"
                    >
                      <div className="p-2 bg-brand-green-50 rounded-lg group-hover:bg-brand-green-100 transition-colors">
                        <activity.icon className="h-4 w-4 text-brand-green-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm text-gray-900 group-hover:text-brand-green-600 transition-colors">
                          {activity.action}
                        </p>
                        <p className="text-xs text-gray-600 truncate">{activity.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn(
                            'inline-flex px-2 py-0.5 text-xs font-semibold rounded-full',
                            activity.status === 'completed' && 'bg-green-100 text-green-700',
                            activity.status === 'pending' && 'bg-yellow-100 text-yellow-700'
                          )}>
                            {activity.status}
                          </span>
                          <span className="text-xs text-gray-500">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <button className="w-full text-sm font-semibold text-brand-green-600 hover:text-brand-green-700 transition-colors">
                    View All Activities →
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Section - Recent Transactions */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Recent Transactions</CardTitle>
              <CardDescription className="text-gray-600">Latest payment activities across platform</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <MagnifyingGlassIcon className="h-4 w-4" />
                Search
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <FunnelIcon className="h-4 w-4" />
                Filter
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white rounded-xl hover:from-brand-green-600 hover:to-brand-green-700 transition-all shadow-lg shadow-brand-green-500/25">
                <ArrowDownTrayIcon className="h-4 w-4" />
                Export
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Merchant</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Transaction ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Method</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { merchant: 'EthioMart Store', id: 'TXN-2024-001', amount: '25,000 ETB', method: 'Telebirr', status: 'Completed', time: '2 min ago' },
                    { merchant: 'Tech Solutions PLC', id: 'TXN-2024-002', amount: '8,900 ETB', method: 'CBE Birr', status: 'Processing', time: '5 min ago' },
                    { merchant: 'Digital Services Co.', id: 'TXN-2024-003', amount: '52,000 ETB', method: 'Bank Transfer', status: 'Failed', time: '12 min ago' },
                    { merchant: 'Retail Hub', id: 'TXN-2024-004', amount: '15,500 ETB', method: 'Telebirr', status: 'Completed', time: '18 min ago' },
                    { merchant: 'Food Express', id: 'TXN-2024-005', amount: '3,200 ETB', method: 'M-Birr', status: 'Completed', time: '25 min ago' },
                  ].map((txn, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                            {txn.merchant.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="font-semibold text-gray-900">{txn.merchant}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{txn.id}</td>
                      <td className="py-3 px-4 font-semibold text-gray-900">{txn.amount}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{txn.method}</td>
                      <td className="py-3 px-4">
                        <span className={cn(
                          'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                          txn.status === 'Completed' && 'bg-green-100 text-green-700',
                          txn.status === 'Processing' && 'bg-yellow-100 text-yellow-700',
                          txn.status === 'Failed' && 'bg-red-100 text-red-700'
                        )}>
                          {txn.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-500">{txn.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 text-center">
              <button className="text-brand-green-600 hover:text-brand-green-700 font-semibold text-sm transition-colors">
                View All Transactions →
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
