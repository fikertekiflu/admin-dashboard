'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ChartBarIcon,
  BanknotesIcon,
  CreditCardIcon,
  BuildingStorefrontIcon,
  CalendarIcon,
  ArrowDownTrayIcon,
  FunnelIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock revenue data
const revenueStats = [
  {
    title: 'Total Revenue',
    value: '2,450,000',
    currency: 'ETB',
    change: '+12.5%',
    trending: 'up',
    changeText: 'vs last month',
    icon: CurrencyDollarIcon,
    highlighted: true,
  },
  {
    title: 'Platform Fees',
    value: '245,000',
    currency: 'ETB',
    change: '+8.2%',
    trending: 'up',
    changeText: 'vs last month',
    icon: BanknotesIcon,
    highlighted: false,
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
    title: 'Avg Transaction',
    value: '1,985',
    currency: 'ETB',
    change: '-2.1%',
    trending: 'down',
    changeText: 'vs last month',
    icon: CreditCardIcon,
    highlighted: false,
  },
]

const revenueByMethod = [
  { name: 'Telebirr', amount: 1029000, percentage: 42, color: 'bg-brand-green-500', transactions: 518 },
  { name: 'CBE Birr', amount: 686000, percentage: 28, color: 'bg-blue-500', transactions: 345 },
  { name: 'M-Birr', amount: 441000, percentage: 18, color: 'bg-brand-gold-500', transactions: 222 },
  { name: 'Bank Transfer', amount: 294000, percentage: 12, color: 'bg-purple-500', transactions: 148 },
]

const revenueByMerchant = [
  {
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    revenue: 450000,
    transactions: 225,
    fee: 4500,
    status: 'active',
  },
  {
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    revenue: 380000,
    transactions: 190,
    fee: 3800,
    status: 'active',
  },
  {
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    revenue: 320000,
    transactions: 160,
    fee: 3200,
    status: 'active',
  },
  {
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    revenue: 280000,
    transactions: 140,
    fee: 2800,
    status: 'active',
  },
  {
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    revenue: 250000,
    transactions: 125,
    fee: 2500,
    status: 'active',
  },
  {
    merchantId: 'merch_006',
    merchantName: 'Fashion Boutique',
    revenue: 220000,
    transactions: 110,
    fee: 2200,
    status: 'active',
  },
]

const monthlyRevenue = [
  { month: 'Jan', revenue: 1850000, fees: 185000 },
  { month: 'Feb', revenue: 2100000, fees: 210000 },
  { month: 'Mar', revenue: 1950000, fees: 195000 },
  { month: 'Apr', revenue: 2250000, fees: 225000 },
  { month: 'May', revenue: 2400000, fees: 240000 },
  { month: 'Jun', revenue: 2450000, fees: 245000 },
]

export default function RevenueOverviewPage() {
  const [dateRange, setDateRange] = useState('month')
  const [selectedMerchant, setSelectedMerchant] = useState<string | null>(null)

  const maxRevenue = Math.max(...monthlyRevenue.map(r => r.revenue))

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Revenue Overview
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor platform revenue and financial performance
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
            <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <FunnelIcon className="h-4 w-4" />
              Filter
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white rounded-xl hover:from-brand-green-600 hover:to-brand-green-700 transition-all shadow-lg shadow-brand-green-500/25">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {revenueStats.map((stat, index) => (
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

        {/* Revenue Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Monthly Revenue Trend</CardTitle>
              <CardDescription className="text-gray-600">Revenue and fees over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {monthlyRevenue.map((month, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{month.month}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-gray-600">
                          Revenue: ₿{(month.revenue / 1000).toFixed(0)}K
                        </span>
                        <span className="text-sm font-semibold text-brand-green-600">
                          Fees: ₿{(month.fees / 1000).toFixed(0)}K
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
                          style={{ width: `${(month.fees / maxRevenue) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Revenue by Payment Method */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-gray-900">Revenue by Method</CardTitle>
              <CardDescription className="text-gray-600">Distribution by payment method</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueByMethod.map((method, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-900">{method.name}</span>
                      <span className="text-sm font-semibold text-gray-600">{method.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className={cn(method.color, 'h-full rounded-full transition-all duration-1000 ease-out')}
                        style={{ width: `${method.percentage}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>₿{(method.amount / 1000).toFixed(0)}K</span>
                      <span>{method.transactions} transactions</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Revenue</span>
                  <span className="font-semibold text-gray-900">₿2,450,000 ETB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Transactions</span>
                  <span className="font-semibold text-gray-900">1,233</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Platform Fees</span>
                  <span className="font-semibold text-brand-green-600">₿245,000 ETB</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Merchants by Revenue */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Top Merchants by Revenue</CardTitle>
              <CardDescription className="text-gray-600">Highest revenue generating merchants</CardDescription>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Merchant</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Revenue</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Transactions</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Fees</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {revenueByMerchant.map((merchant) => (
                    <tr
                      key={merchant.merchantId}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => setSelectedMerchant(merchant.merchantId)}
                    >
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-semibold text-gray-900">{merchant.merchantName}</p>
                          <p className="text-sm text-gray-500">ID: {merchant.merchantId}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="font-bold text-gray-900">₿{merchant.revenue.toLocaleString()}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm text-gray-600">{merchant.transactions}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm font-semibold text-brand-green-600">₿{merchant.fee.toLocaleString()}</p>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
                          {merchant.status}
                        </span>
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

