'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
  XCircleIcon,
  EllipsisVerticalIcon,
  EyeIcon,
  XMarkIcon,
  CalendarIcon,
  BuildingStorefrontIcon,
  UserCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock failed transactions
const failedTransactions = [
  {
    id: 'TXN-2024-201',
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
    failureReason: 'Insufficient funds',
    retryCount: 0,
  },
  {
    id: 'TXN-2024-202',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    customerName: 'Abebe Kebede',
    customerEmail: 'abebe@example.et',
    amount: 15000,
    currency: 'ETB',
    status: 'Failed',
    paymentMethod: 'Telebirr',
    transactionType: 'payment',
    createdAt: '2024-01-20T09:30:00Z',
    failureReason: 'Network timeout',
    retryCount: 2,
  },
  {
    id: 'TXN-2024-203',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    customerName: 'Sara Ahmed',
    customerEmail: 'sara@example.et',
    amount: 35000,
    currency: 'ETB',
    status: 'Failed',
    paymentMethod: 'CBE Birr',
    transactionType: 'payment',
    createdAt: '2024-01-19T15:20:00Z',
    failureReason: 'Invalid account number',
    retryCount: 1,
  },
  {
    id: 'TXN-2024-204',
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    customerName: 'Daniel Yohannes',
    customerEmail: 'daniel@example.et',
    amount: 8500,
    currency: 'ETB',
    status: 'Failed',
    paymentMethod: 'M-Birr',
    transactionType: 'payment',
    createdAt: '2024-01-19T12:10:00Z',
    failureReason: 'Payment gateway error',
    retryCount: 3,
  },
  {
    id: 'TXN-2024-205',
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    customerName: 'Yonas Tesfaye',
    customerEmail: 'yonas@example.et',
    amount: 28000,
    currency: 'ETB',
    status: 'Failed',
    paymentMethod: 'Bank Transfer',
    transactionType: 'payment',
    createdAt: '2024-01-18T14:45:00Z',
    failureReason: 'Transaction declined by bank',
    retryCount: 0,
  },
]

export default function FailedTransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [methodFilter, setMethodFilter] = useState('all')
  const [selectedTransaction, setSelectedTransaction] = useState<typeof failedTransactions[0] | null>(null)

  const filteredTransactions = failedTransactions.filter(txn => {
    const matchesSearch = txn.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.customerName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesMethod = methodFilter === 'all' || txn.paymentMethod === methodFilter
    return matchesSearch && matchesMethod
  })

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

  const totalFailed = failedTransactions.length
  const totalAmount = failedTransactions.reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Failed Transactions
            </h1>
            <p className="text-gray-600 mt-1">
              Review and manage failed transaction attempts
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-6 py-3 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-xl">
              <span className="text-base font-bold text-red-700">
                {totalFailed} Failed
              </span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Failed</p>
                  <p className="text-3xl font-bold text-gray-900">{totalFailed}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg">
                  <XCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Amount</p>
                  <p className="text-3xl font-bold text-gray-900">₿{(totalAmount / 1000).toFixed(0)}K</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-gold-500 to-brand-gold-600 rounded-2xl shadow-lg">
                  <CurrencyDollarIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Retryable</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {failedTransactions.filter(t => t.retryCount < 3).length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg">
                  <ExclamationTriangleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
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
                  placeholder="Search failed transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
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
            </div>
          </CardContent>
        </Card>

        {/* Failed Transactions List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Failed Transactions ({filteredTransactions.length})</CardTitle>
              <CardDescription className="text-gray-600">Transactions that failed to process</CardDescription>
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
                      <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                        {transaction.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">{formatTimeAgo(transaction.createdAt)}</p>
                      <p className="text-xs text-red-600 mt-1">{transaction.failureReason}</p>
                    </div>
                    
                    <EllipsisVerticalIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredTransactions.length === 0 && (
              <div className="text-center py-12">
                <XCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No failed transactions found</p>
              </div>
            )}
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
                  <p className="text-gray-600 mt-1">Failed Transaction Details</p>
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
              <div className="flex items-center justify-between p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-xl border border-red-200">
                <div>
                  <span className="px-4 py-2 bg-red-100 text-red-700 text-sm font-bold rounded-lg border border-red-200">
                    {selectedTransaction.status}
                  </span>
                  <p className="text-sm text-red-700 mt-2 font-semibold">{selectedTransaction.failureReason}</p>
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

              {/* Failure Details */}
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <ExclamationTriangleIcon className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-700">Failure Reason</p>
                    <p className="text-sm text-red-600 mt-1">{selectedTransaction.failureReason}</p>
                    <p className="text-xs text-red-500 mt-2">Retry attempts: {selectedTransaction.retryCount}/3</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                {selectedTransaction.retryCount < 3 && (
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                    Retry Transaction
                  </button>
                )}
                <button className="flex-1 px-6 py-3 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

