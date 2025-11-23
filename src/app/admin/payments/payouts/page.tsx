'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowDownTrayIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  BuildingStorefrontIcon,
  BanknotesIcon,
  CalendarIcon,
  XMarkIcon,
  EyeIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock pending payouts
const pendingPayouts = [
  {
    id: 'PO-2024-001',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    amount: 450000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-20T10:00:00Z',
    processingTime: '2 hours',
    accountNumber: '****1234',
    bankName: 'Commercial Bank of Ethiopia',
    reason: 'Weekly settlement',
  },
  {
    id: 'PO-2024-002',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    amount: 380000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-20T09:30:00Z',
    processingTime: '2.5 hours',
    accountNumber: '****5678',
    bankName: 'Awash Bank',
    reason: 'Monthly settlement',
  },
  {
    id: 'PO-2024-003',
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    amount: 320000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-20T08:15:00Z',
    processingTime: '3 hours',
    accountNumber: '****9012',
    bankName: 'Dashen Bank',
    reason: 'Weekly settlement',
  },
  {
    id: 'PO-2024-004',
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    amount: 280000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-19T16:00:00Z',
    processingTime: '18 hours',
    accountNumber: '****3456',
    bankName: 'Commercial Bank of Ethiopia',
    reason: 'Weekly settlement',
  },
  {
    id: 'PO-2024-005',
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    amount: 250000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-19T14:30:00Z',
    processingTime: '20 hours',
    accountNumber: '****7890',
    bankName: 'Awash Bank',
    reason: 'Weekly settlement',
  },
  {
    id: 'PO-2024-006',
    merchantId: 'merch_006',
    merchantName: 'Fashion Boutique',
    amount: 220000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-19T12:00:00Z',
    processingTime: '22 hours',
    accountNumber: '****2345',
    bankName: 'Dashen Bank',
    reason: 'Weekly settlement',
  },
  {
    id: 'PO-2024-007',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    amount: 150000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-18T10:00:00Z',
    processingTime: '36 hours',
    accountNumber: '****1234',
    bankName: 'Commercial Bank of Ethiopia',
    reason: 'Additional payout',
  },
  {
    id: 'PO-2024-008',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    amount: 120000,
    currency: 'ETB',
    status: 'Pending',
    requestedAt: '2024-01-18T08:00:00Z',
    processingTime: '38 hours',
    accountNumber: '****5678',
    bankName: 'Awash Bank',
    reason: 'Additional payout',
  },
]

export default function PendingPayoutsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedPayout, setSelectedPayout] = useState<typeof pendingPayouts[0] | null>(null)

  const filteredPayouts = pendingPayouts.filter(payout => {
    const matchesSearch = payout.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         payout.merchantName.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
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
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / 3600000)
    
    if (diffInHours < 24) return `${diffInHours} hours ago`
    return `${Math.floor(diffInHours / 24)} days ago`
  }

  const getAvatar = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
  }

  const totalPending = pendingPayouts.length
  const totalAmount = pendingPayouts.reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Pending Payouts
            </h1>
            <p className="text-gray-600 mt-1">
              Review and process merchant payout requests
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-6 py-3 bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-300 rounded-xl">
              <span className="text-base font-bold text-yellow-700">
                {totalPending} Pending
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Pending</p>
                  <p className="text-3xl font-bold text-gray-900">{totalPending}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg">
                  <ClockIcon className="h-8 w-8 text-white" />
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Processing</p>
                  <p className="text-3xl font-bold text-gray-900">18 hrs</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <ClockIcon className="h-8 w-8 text-white" />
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
                  placeholder="Search by payout ID or merchant name..."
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
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Pending Payouts List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Pending Payouts ({filteredPayouts.length})</CardTitle>
              <CardDescription className="text-gray-600">Payout requests awaiting processing</CardDescription>
            </div>
            <div className="flex items-center gap-2">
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
              {filteredPayouts.map((payout) => (
                <div
                  key={payout.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                  onClick={() => setSelectedPayout(payout)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {getAvatar(payout.merchantName)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {payout.merchantName}
                      </p>
                      <p className="text-sm text-gray-600">{payout.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₿{payout.amount.toLocaleString()} {payout.currency}</p>
                      <p className="text-sm text-gray-600">{payout.bankName}</p>
                    </div>
                    
                    <div className="text-right">
                      <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                        {payout.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">{formatTimeAgo(payout.requestedAt)}</p>
                      <p className="text-xs text-yellow-600 mt-1">Processing for {payout.processingTime}</p>
                    </div>
                    
                    <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredPayouts.length === 0 && (
              <div className="text-center py-12">
                <BanknotesIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No pending payouts found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Payout Details Modal */}
      {selectedPayout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPayout.id}</h2>
                  <p className="text-gray-600 mt-1">Payout Request Details</p>
                </div>
                <button
                  onClick={() => setSelectedPayout(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status & Amount */}
              <div className="flex items-center justify-between p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200">
                <div>
                  <span className="px-4 py-2 bg-yellow-100 text-yellow-700 text-sm font-bold rounded-lg border border-yellow-200">
                    {selectedPayout.status}
                  </span>
                  <p className="text-sm text-yellow-700 mt-2">Processing for {selectedPayout.processingTime}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-gray-900">
                    ₿{selectedPayout.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{selectedPayout.currency}</p>
                </div>
              </div>

              {/* Payout Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Payout Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Merchant</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedPayout.merchantName}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {selectedPayout.merchantId}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BanknotesIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Bank Account</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedPayout.bankName}</p>
                    <p className="text-xs text-gray-500 mt-1">Account: {selectedPayout.accountNumber}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Requested At</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedPayout.requestedAt)}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Reason</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedPayout.reason}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  Approve & Process
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all">
                  Reject Request
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  Request More Info
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

