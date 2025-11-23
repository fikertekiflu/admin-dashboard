'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  BuildingStorefrontIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  ChartBarIcon,
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock merchant reports
const merchantReports = [
  {
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    totalRevenue: 4500000,
    totalTransactions: 2250,
    successRate: 98.5,
    avgTransaction: 2000,
    growth: '+12%',
    status: 'Active',
    joinedDate: '2023-06-15',
  },
  {
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    totalRevenue: 3800000,
    totalTransactions: 1900,
    successRate: 97.2,
    avgTransaction: 2000,
    growth: '+8%',
    status: 'Active',
    joinedDate: '2023-07-20',
  },
  {
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    totalRevenue: 3200000,
    totalTransactions: 1600,
    successRate: 96.8,
    avgTransaction: 2000,
    growth: '+15%',
    status: 'Active',
    joinedDate: '2023-08-10',
  },
  {
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    totalRevenue: 2800000,
    totalTransactions: 1400,
    successRate: 98.1,
    avgTransaction: 2000,
    growth: '+5%',
    status: 'Active',
    joinedDate: '2023-09-05',
  },
  {
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    totalRevenue: 2500000,
    totalTransactions: 1250,
    successRate: 99.2,
    avgTransaction: 2000,
    growth: '+20%',
    status: 'Active',
    joinedDate: '2023-10-12',
  },
]

export default function MerchantReportsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateRange, setDateRange] = useState('month')

  const filteredMerchants = merchantReports.filter(merchant =>
    merchant.merchantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    merchant.merchantName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalRevenue = merchantReports.reduce((sum, m) => sum + m.totalRevenue, 0)
  const totalTransactions = merchantReports.reduce((sum, m) => sum + m.totalTransactions, 0)
  const avgSuccessRate = merchantReports.reduce((sum, m) => sum + m.successRate, 0) / merchantReports.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Merchant Reports
            </h1>
            <p className="text-gray-600 mt-1">
              Comprehensive merchant performance and analytics reports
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
          <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CurrencyDollarIcon className="h-8 w-8 text-white/80" />
                <span className="text-sm font-medium text-white/80">Total Revenue</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">₿{(totalRevenue / 1000000).toFixed(1)}M</p>
              <p className="text-sm text-white/70">ETB</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CreditCardIcon className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Transactions</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{totalTransactions.toLocaleString()}</p>
              <p className="text-sm text-gray-500">Across all merchants</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ChartBarIcon className="h-8 w-8 text-brand-gold-600" />
                <span className="text-sm font-medium text-gray-600">Avg Success Rate</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{avgSuccessRate.toFixed(1)}%</p>
              <p className="text-sm text-gray-500">Transaction success</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by merchant ID or name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
              <button className="flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <FunnelIcon className="h-4 w-4" />
                More Filters
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Merchant Reports Table */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Merchant Performance Report</CardTitle>
              <CardDescription className="text-gray-600">Detailed merchant analytics and metrics</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Merchant</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Total Revenue</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Transactions</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Success Rate</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Avg Transaction</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Growth</th>
                    <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredMerchants.map((merchant) => (
                    <tr key={merchant.merchantId} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-4">
                        <div>
                          <p className="font-semibold text-gray-900">{merchant.merchantName}</p>
                          <p className="text-sm text-gray-500">ID: {merchant.merchantId}</p>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="font-bold text-gray-900">₿{(merchant.totalRevenue / 1000).toFixed(0)}K</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm text-gray-600">{merchant.totalTransactions.toLocaleString()}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm font-semibold text-green-600">{merchant.successRate}%</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-sm text-gray-600">₿{merchant.avgTransaction.toLocaleString()}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="text-sm font-semibold text-green-600">{merchant.growth}</span>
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

