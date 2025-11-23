'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ChartBarIcon,
  CurrencyDollarIcon,
  UsersIcon,
  BuildingStorefrontIcon,
  CreditCardIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock analytics data
const platformStats = [
  {
    title: 'Total Revenue',
    value: '12,450,000',
    currency: 'ETB',
    change: '+15.2%',
    trending: 'up',
    changeText: 'vs last month',
    icon: CurrencyDollarIcon,
    highlighted: true,
  },
  {
    title: 'Active Merchants',
    value: '1,234',
    change: '+45',
    trending: 'up',
    changeText: 'new this month',
    icon: BuildingStorefrontIcon,
    highlighted: false,
  },
  {
    title: 'Total Users',
    value: '45,678',
    change: '+1,234',
    trending: 'up',
    changeText: 'new this month',
    icon: UsersIcon,
    highlighted: false,
  },
  {
    title: 'Transactions',
    value: '125,890',
    change: '+8.5%',
    trending: 'up',
    changeText: 'vs last month',
    icon: CreditCardIcon,
    highlighted: false,
  },
]

const monthlyData = [
  { month: 'Jan', revenue: 8500000, transactions: 85000, merchants: 1100, users: 42000 },
  { month: 'Feb', revenue: 9200000, transactions: 92000, merchants: 1150, users: 43000 },
  { month: 'Mar', revenue: 9800000, transactions: 98000, merchants: 1180, users: 44000 },
  { month: 'Apr', revenue: 10500000, transactions: 105000, merchants: 1200, users: 45000 },
  { month: 'May', revenue: 11200000, transactions: 112000, merchants: 1210, users: 45500 },
  { month: 'Jun', revenue: 12450000, transactions: 125890, merchants: 1234, users: 45678 },
]

const topMerchants = [
  { merchantName: 'EthioMart Store', revenue: 450000, transactions: 225, growth: '+12%' },
  { merchantName: 'Tech Solutions PLC', revenue: 380000, transactions: 190, growth: '+8%' },
  { merchantName: 'Digital Services Co.', revenue: 320000, transactions: 160, growth: '+15%' },
  { merchantName: 'Retail Hub', revenue: 280000, transactions: 140, growth: '+5%' },
  { merchantName: 'Food Express', revenue: 250000, transactions: 125, growth: '+20%' },
]

export default function PlatformAnalyticsPage() {
  const [dateRange, setDateRange] = useState('month')

  const maxRevenue = Math.max(...monthlyData.map(d => d.revenue))
  const maxTransactions = Math.max(...monthlyData.map(d => d.transactions))

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Platform Analytics
            </h1>
            <p className="text-gray-600 mt-1">
              Comprehensive platform performance and analytics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white rounded-xl hover:from-brand-green-600 hover:to-brand-green-700 transition-all shadow-lg shadow-brand-green-500/25">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {platformStats.map((stat, index) => (
            <Card
              key={index}
              className={cn(
                'border-0 shadow-lg transition-all duration-300 hover:shadow-xl',
                stat.highlighted
                  ? 'bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white'
                  : 'bg-white'
              )}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={cn(
                        'p-2 rounded-xl',
                        stat.highlighted 
                          ? 'bg-white/20 backdrop-blur-sm' 
                          : 'bg-brand-green-50'
                      )}>
                        <stat.icon className={cn(
                          'h-5 w-5',
                          stat.highlighted ? 'text-white' : 'text-brand-green-600'
                        )} />
                      </div>
                      <p className={cn(
                        'text-sm font-medium',
                        stat.highlighted ? 'text-white/90' : 'text-gray-600'
                      )}>
                        {stat.title}
                      </p>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-baseline gap-1">
                        {stat.currency && (
                          <span className={cn(
                            'text-sm font-medium',
                            stat.highlighted ? 'text-white/80' : 'text-gray-500'
                          )}>
                            {stat.currency}
                          </span>
                        )}
                        <p className={cn(
                          'text-2xl font-bold',
                          stat.highlighted ? 'text-white' : 'text-gray-900'
                        )}>
                          {stat.value}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {stat.trending === 'up' && (
                          <ArrowTrendingUpIcon className={cn(
                            'h-4 w-4',
                            stat.highlighted ? 'text-green-200' : 'text-green-500'
                          )} />
                        )}
                        {stat.trending === 'down' && (
                          <ArrowTrendingDownIcon className={cn(
                            'h-4 w-4',
                            stat.highlighted ? 'text-red-200' : 'text-red-500'
                          )} />
                        )}
                        <span className={cn(
                          'text-sm font-medium',
                          stat.trending === 'up' && (stat.highlighted ? 'text-green-200' : 'text-green-600'),
                          stat.trending === 'down' && (stat.highlighted ? 'text-red-200' : 'text-red-600')
                        )}>
                          {stat.change}
                        </span>
                      </div>
                      
                      {stat.changeText && (
                        <p className={cn(
                          'text-xs',
                          stat.highlighted ? 'text-white/70' : 'text-gray-500'
                        )}>
                          {stat.changeText}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Revenue Trend</CardTitle>
              <CardDescription className="text-gray-600">Monthly revenue over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyData.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{month.month}</span>
                      <span className="text-sm font-semibold text-gray-600">
                        ₿{(month.revenue / 1000).toFixed(0)}K
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-brand-green-500 to-brand-green-600 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${(month.revenue / maxRevenue) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Transaction Trend */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Transaction Trend</CardTitle>
              <CardDescription className="text-gray-600">Monthly transactions over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyData.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{month.month}</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {month.transactions.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${(month.transactions / maxTransactions) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Merchants */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Top Performing Merchants</CardTitle>
            <CardDescription className="text-gray-600">Highest revenue generating merchants this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Merchant</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Transactions</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {topMerchants.map((merchant, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <p className="font-semibold text-gray-900">{merchant.merchantName}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="font-bold text-gray-900">₿{merchant.revenue.toLocaleString()}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm text-gray-600">{merchant.transactions}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-sm font-semibold text-green-600">{merchant.growth}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

