'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CurrencyDollarIcon,
  BanknotesIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowDownTrayIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock financial data
const financialStats = [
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
    title: 'Platform Fees',
    value: '1,245,000',
    currency: 'ETB',
    change: '+12.8%',
    trending: 'up',
    changeText: 'vs last month',
    icon: BanknotesIcon,
    highlighted: false,
  },
  {
    title: 'Net Profit',
    value: '11,205,000',
    currency: 'ETB',
    change: '+16.1%',
    trending: 'up',
    changeText: 'vs last month',
    icon: ChartBarIcon,
    highlighted: false,
  },
]

const monthlyFinancials = [
  { month: 'Jan', revenue: 8500000, fees: 850000, profit: 7650000 },
  { month: 'Feb', revenue: 9200000, fees: 920000, profit: 8280000 },
  { month: 'Mar', revenue: 9800000, fees: 980000, profit: 8820000 },
  { month: 'Apr', revenue: 10500000, fees: 1050000, profit: 9450000 },
  { month: 'May', revenue: 11200000, fees: 1120000, profit: 10080000 },
  { month: 'Jun', revenue: 12450000, fees: 1245000, profit: 11205000 },
]

const expenseBreakdown = [
  { category: 'Infrastructure', amount: 450000, percentage: 36 },
  { category: 'Operations', amount: 320000, percentage: 26 },
  { category: 'Marketing', amount: 250000, percentage: 20 },
  { category: 'Support', amount: 180000, percentage: 14 },
  { category: 'Other', amount: 45000, percentage: 4 },
]

export default function FinancialReportsPage() {
  const [dateRange, setDateRange] = useState('month')

  const maxRevenue = Math.max(...monthlyFinancials.map(d => d.revenue))
  const totalExpenses = expenseBreakdown.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Financial Reports
            </h1>
            <p className="text-gray-600 mt-1">
              Comprehensive financial performance and analysis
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {financialStats.map((stat, index) => (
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
                        {stat.currency && (
                          <span className={cn(
                            'text-lg font-semibold',
                            stat.highlighted ? 'text-white/80' : 'text-gray-600'
                          )}>
                            {stat.currency}
                          </span>
                        )}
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

        {/* Financial Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue & Profit Trend */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Revenue & Profit Trend</CardTitle>
              <CardDescription className="text-gray-600">Monthly financial performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {monthlyFinancials.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{month.month}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-gray-600">
                          Revenue: ₿{(month.revenue / 1000).toFixed(0)}K
                        </span>
                        <span className="text-sm font-semibold text-brand-green-600">
                          Profit: ₿{(month.profit / 1000).toFixed(0)}K
                        </span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div className="flex h-full">
                        <div
                          className="bg-gradient-to-r from-brand-green-500 to-brand-green-600 h-full rounded-l-full transition-all duration-1000 ease-out"
                          style={{ width: `${(month.revenue / maxRevenue) * 100}%` }}
                        />
                        <div
                          className="bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 h-full rounded-r-full transition-all duration-1000 ease-out"
                          style={{ width: `${(month.profit / maxRevenue) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Expense Breakdown */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Expense Breakdown</CardTitle>
              <CardDescription className="text-gray-600">Monthly expense distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenseBreakdown.map((expense, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{expense.category}</span>
                      <span className="text-sm font-semibold text-gray-600">{expense.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-1000 ease-out',
                          index === 0 ? 'bg-red-500' :
                          index === 1 ? 'bg-blue-500' :
                          index === 2 ? 'bg-yellow-500' :
                          index === 3 ? 'bg-purple-500' : 'bg-gray-500'
                        )}
                        style={{ width: `${expense.percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>₿{(expense.amount / 1000).toFixed(0)}K</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Expenses</span>
                  <span className="font-semibold text-gray-900">₿{(totalExpenses / 1000).toFixed(0)}K ETB</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

