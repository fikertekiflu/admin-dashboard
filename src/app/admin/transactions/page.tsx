'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowPathIcon,
  EyeIcon,
  XMarkIcon,
  CalendarIcon,
  BuildingStorefrontIcon,
  UserCircleIcon,
  ChartBarIcon,
  EllipsisVerticalIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock transaction data
const mockTransactions = [
  {
    id: 'TXN-2024-001',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    customerName: 'Abebe Kebede',
    customerEmail: 'abebe@example.et',
    amount: 25000,
    currency: 'ETB',
    status: 'Completed',
    paymentMethod: 'Telebirr',
    transactionType: 'payment',
    createdAt: '2024-01-20T14:30:00Z',
    completedAt: '2024-01-20T14:30:15Z',
    fee: 250,
    netAmount: 24750,
  },
  {
    id: 'TXN-2024-002',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    customerName: 'Sara Ahmed',
    customerEmail: 'sara@example.et',
    amount: 8900,
    currency: 'ETB',
    status: 'Processing',
    paymentMethod: 'CBE Birr',
    transactionType: 'payment',
    createdAt: '2024-01-20T12:15:00Z',
    completedAt: null,
    fee: 89,
    netAmount: 8811,
  },
  {
    id: 'TXN-2024-003',
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    customerName: 'Michael Tadesse',
    customerEmail: 'michael@example.et',
    amount: 52000,
    currency: 'ETB',
    status: 'Failed',
    paymentMethod: 'Bank Transfer',
    transactionType: 'payment',
    createdAt: '2024-01-20T10:45:00Z',
    completedAt: null,
    fee: 0,
    netAmount: 0,
    failureReason: 'Insufficient funds',
  },
  {
    id: 'TXN-2024-004',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    customerName: 'Hanna Getachew',
    customerEmail: 'hanna@example.et',
    amount: 15500,
    currency: 'ETB',
    status: 'Completed',
    paymentMethod: 'Telebirr',
    transactionType: 'payment',
    createdAt: '2024-01-20T09:20:00Z',
    completedAt: '2024-01-20T09:20:12Z',
    fee: 155,
    netAmount: 15345,
  },
  {
    id: 'TXN-2024-005',
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    customerName: 'Daniel Yohannes',
    customerEmail: 'daniel@example.et',
    amount: 3200,
    currency: 'ETB',
    status: 'Completed',
    paymentMethod: 'M-Birr',
    transactionType: 'payment',
    createdAt: '2024-01-20T08:15:00Z',
    completedAt: '2024-01-20T08:15:08Z',
    fee: 32,
    netAmount: 3168,
  },
  {
    id: 'TXN-2024-006',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    customerName: 'Meron Assefa',
    customerEmail: 'meron@example.et',
    amount: 125000,
    currency: 'ETB',
    status: 'Completed',
    paymentMethod: 'CBE Birr',
    transactionType: 'payment',
    createdAt: '2024-01-19T16:30:00Z',
    completedAt: '2024-01-19T16:30:20Z',
    fee: 1250,
    netAmount: 123750,
  },
  {
    id: 'TXN-2024-007',
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    customerName: 'Yonas Tesfaye',
    customerEmail: 'yonas@example.et',
    amount: 45000,
    currency: 'ETB',
    status: 'Refunded',
    paymentMethod: 'Telebirr',
    transactionType: 'refund',
    createdAt: '2024-01-19T14:20:00Z',
    completedAt: '2024-01-19T14:20:15Z',
    fee: 0,
    netAmount: -45000,
  },
  {
    id: 'TXN-2024-008',
    merchantId: 'merch_006',
    merchantName: 'Fashion Boutique',
    customerName: 'Tigist Bekele',
    customerEmail: 'tigist@example.et',
    amount: 67000,
    currency: 'ETB',
    status: 'Completed',
    paymentMethod: 'Bank Transfer',
    transactionType: 'payment',
    createdAt: '2024-01-19T11:30:00Z',
    completedAt: '2024-01-19T11:30:25Z',
    fee: 670,
    netAmount: 66330,
  },
]

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [methodFilter, setMethodFilter] = useState('all')
  const [dateRange, setDateRange] = useState('today')
  const [selectedTransaction, setSelectedTransaction] = useState<typeof mockTransactions[0] | null>(null)

  const filteredTransactions = mockTransactions.filter(txn => {
    const matchesSearch = txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || txn.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesMethod = methodFilter === 'all' || txn.paymentMethod === methodFilter
    return matchesSearch && matchesStatus && matchesMethod
  })

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-700'
      case 'processing':
        return 'bg-yellow-100 text-yellow-700'
      case 'failed':
        return 'bg-red-100 text-red-700'
      case 'refunded':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000)
    
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`
    return `${Math.floor(diffInMinutes / 1440)} days ago`
  }

  const getAvatar = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
  }

  // Calculate stats
  const totalRevenue = mockTransactions
    .filter(t => t.status === 'Completed' && t.transactionType === 'payment')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const totalTransactions = mockTransactions.length
  const completedTransactions = mockTransactions.filter(t => t.status === 'Completed').length
  const totalFees = mockTransactions
    .filter(t => t.status === 'Completed')
    .reduce((sum, t) => sum + t.fee, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              All Transactions
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and manage all platform transactions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CurrencyDollarIcon className="h-8 w-8 text-white/80" />
                <span className="text-sm font-medium text-white/80">Total Revenue</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">₿{(totalRevenue / 1000).toFixed(0)}K</p>
              <p className="text-sm text-white/70">ETB</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CreditCardIcon className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Total Transactions</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{totalTransactions}</p>
              <p className="text-sm text-gray-500">{completedTransactions} completed</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Success Rate</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {((completedTransactions / totalTransactions) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-gray-500">{completedTransactions} of {totalTransactions}</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ChartBarIcon className="h-8 w-8 text-brand-gold-600" />
                <span className="text-sm font-medium text-gray-600">Total Fees</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">₿{(totalFees / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-500">ETB collected</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-2 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by ID, merchant, or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="failed">Failed</option>
                <option value="refunded">Refunded</option>
              </select>
              <select
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Methods</option>
                <option value="Telebirr">Telebirr</option>
                <option value="CBE Birr">CBE Birr</option>
                <option value="M-Birr">M-Birr</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Transactions List - Matching Merchant Dashboard Design */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Transactions ({filteredTransactions.length})</CardTitle>
              <CardDescription className="text-gray-600">All platform transactions</CardDescription>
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
            <div className="space-y-4">
              {filteredTransactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                  onClick={() => setSelectedTransaction(transaction)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {getAvatar(transaction.customerName)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {transaction.customerName}
                      </p>
                      <p className="text-sm text-gray-600">{transaction.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₿{transaction.amount.toLocaleString()} {transaction.currency}</p>
                      <p className="text-sm text-gray-600">{transaction.paymentMethod}</p>
                    </div>
                    
                    <div className="text-right">
                      <span className={cn(
                        'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                        getStatusBadge(transaction.status)
                      )}>
                        {transaction.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">{formatTimeAgo(transaction.createdAt)}</p>
                    </div>
                    
                    <EllipsisVerticalIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredTransactions.length === 0 && (
              <div className="text-center py-12">
                <CreditCardIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No transactions found</p>
              </div>
            )}
            
            <div className="mt-6 text-center">
              <button className="text-brand-green-600 hover:text-brand-green-700 font-semibold text-sm transition-colors">
                View All Transactions →
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedTransaction.id}</h2>
                  <p className="text-gray-600 mt-1">Transaction Details</p>
                </div>
                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status & Amount */}
              <div className="flex items-center justify-between p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <div>
                  <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedTransaction.status))}>
                    {selectedTransaction.status}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-gray-900">
                    ₿{selectedTransaction.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{selectedTransaction.currency}</p>
                </div>
              </div>

              {/* Transaction Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Transaction Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Merchant</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedTransaction.merchantName}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {selectedTransaction.merchantId}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <UserCircleIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Customer</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedTransaction.customerName}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedTransaction.customerEmail}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCardIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Payment Method</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedTransaction.paymentMethod}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Created At</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedTransaction.createdAt)}</p>
                  </div>
                </div>
              </div>

              {/* Financial Details */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Financial Details</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Transaction Amount</span>
                    <span className="text-sm font-bold text-gray-900">₿{selectedTransaction.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Processing Fee</span>
                    <span className="text-sm font-bold text-gray-900">₿{selectedTransaction.fee.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Net Amount</span>
                    <span className="text-sm font-bold text-gray-900">₿{selectedTransaction.netAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  View Receipt
                </button>
                {selectedTransaction.status === 'Completed' && (
                  <button className="flex-1 px-6 py-3 bg-white border-2 border-blue-500 text-blue-600 hover:bg-blue-50 font-semibold rounded-xl transition-all">
                    Process Refund
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


