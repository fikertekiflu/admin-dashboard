'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CurrencyDollarIcon,
  CheckCircleIcon,
  ClockIcon,
  ArrowDownTrayIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  BuildingStorefrontIcon,
  BanknotesIcon,
  CalendarIcon,
  XMarkIcon,
  EyeIcon,
  DocumentTextIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock settlement history
const settlements = [
  {
    id: 'SET-2024-001',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    amount: 450000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-20T14:30:00Z',
    accountNumber: '****1234',
    bankName: 'Commercial Bank of Ethiopia',
    transactionCount: 225,
    fees: 4500,
    netAmount: 445500,
    reference: 'REF-2024-001',
  },
  {
    id: 'SET-2024-002',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    amount: 380000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-20T12:15:00Z',
    accountNumber: '****5678',
    bankName: 'Awash Bank',
    transactionCount: 190,
    fees: 3800,
    netAmount: 376200,
    reference: 'REF-2024-002',
  },
  {
    id: 'SET-2024-003',
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    amount: 320000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-19T16:00:00Z',
    accountNumber: '****9012',
    bankName: 'Dashen Bank',
    transactionCount: 160,
    fees: 3200,
    netAmount: 316800,
    reference: 'REF-2024-003',
  },
  {
    id: 'SET-2024-004',
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    amount: 280000,
    currency: 'ETB',
    status: 'Processing',
    completedAt: null,
    accountNumber: '****3456',
    bankName: 'Commercial Bank of Ethiopia',
    transactionCount: 140,
    fees: 2800,
    netAmount: 277200,
    reference: 'REF-2024-004',
  },
  {
    id: 'SET-2024-005',
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    amount: 250000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-19T10:30:00Z',
    accountNumber: '****7890',
    bankName: 'Awash Bank',
    transactionCount: 125,
    fees: 2500,
    netAmount: 247500,
    reference: 'REF-2024-005',
  },
  {
    id: 'SET-2024-006',
    merchantId: 'merch_006',
    merchantName: 'Fashion Boutique',
    amount: 220000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-18T15:20:00Z',
    accountNumber: '****2345',
    bankName: 'Dashen Bank',
    transactionCount: 110,
    fees: 2200,
    netAmount: 217800,
    reference: 'REF-2024-006',
  },
  {
    id: 'SET-2024-007',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    amount: 150000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-17T11:00:00Z',
    accountNumber: '****1234',
    bankName: 'Commercial Bank of Ethiopia',
    transactionCount: 75,
    fees: 1500,
    netAmount: 148500,
    reference: 'REF-2024-007',
  },
  {
    id: 'SET-2024-008',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    amount: 120000,
    currency: 'ETB',
    status: 'Completed',
    completedAt: '2024-01-16T09:45:00Z',
    accountNumber: '****5678',
    bankName: 'Awash Bank',
    transactionCount: 60,
    fees: 1200,
    netAmount: 118800,
    reference: 'REF-2024-008',
  },
]

export default function SettlementHistoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateRange, setDateRange] = useState('month')
  const [selectedSettlement, setSelectedSettlement] = useState<typeof settlements[0] | null>(null)

  const filteredSettlements = settlements.filter(settlement => {
    const matchesSearch = settlement.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         settlement.merchantName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || settlement.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatTimeAgo = (dateString: string | null) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / 3600000)
    
    if (diffInHours < 24) return `${diffInHours} hours ago`
    return `${Math.floor(diffInHours / 24)} days ago`
  }

  const getAvatar = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-700'
      case 'processing':
        return 'bg-yellow-100 text-yellow-700'
      case 'failed':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const totalSettlements = settlements.length
  const completedSettlements = settlements.filter(s => s.status === 'Completed').length
  const totalAmount = settlements
    .filter(s => s.status === 'Completed')
    .reduce((sum, s) => sum + s.amount, 0)
  const totalFees = settlements
    .filter(s => s.status === 'Completed')
    .reduce((sum, s) => sum + s.fees, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Settlement History
            </h1>
            <p className="text-gray-600 mt-1">
              View and track all merchant settlement transactions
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
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CurrencyDollarIcon className="h-8 w-8 text-white/80" />
                <span className="text-sm font-medium text-white/80">Total Settled</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">₿{(totalAmount / 1000).toFixed(0)}K</p>
              <p className="text-sm text-white/70">ETB</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Completed</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{completedSettlements}</p>
              <p className="text-sm text-gray-500">of {totalSettlements} total</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <BanknotesIcon className="h-8 w-8 text-brand-gold-600" />
                <span className="text-sm font-medium text-gray-600">Total Fees</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">₿{(totalFees / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-500">ETB collected</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Success Rate</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">
                {((completedSettlements / totalSettlements) * 100).toFixed(1)}%
              </p>
              <p className="text-sm text-gray-500">Completion rate</p>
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
                  placeholder="Search by settlement ID or merchant name..."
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
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Settlements List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Settlement History ({filteredSettlements.length})</CardTitle>
              <CardDescription className="text-gray-600">All merchant settlement records</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <FunnelIcon className="h-4 w-4" />
                Filter
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredSettlements.map((settlement) => (
                <div
                  key={settlement.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                  onClick={() => setSelectedSettlement(settlement)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {getAvatar(settlement.merchantName)}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {settlement.merchantName}
                      </p>
                      <p className="text-sm text-gray-600">{settlement.id}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₿{settlement.amount.toLocaleString()} {settlement.currency}</p>
                      <p className="text-sm text-gray-600">{settlement.bankName}</p>
                    </div>
                    
                    <div className="text-right">
                      <span className={cn(
                        'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                        getStatusBadge(settlement.status)
                      )}>
                        {settlement.status}
                      </span>
                      <p className="text-sm text-gray-500 mt-1">{formatTimeAgo(settlement.completedAt)}</p>
                    </div>
                    
                    <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredSettlements.length === 0 && (
              <div className="text-center py-12">
                <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No settlements found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Settlement Details Modal */}
      {selectedSettlement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedSettlement.id}</h2>
                  <p className="text-gray-600 mt-1">Settlement Details</p>
                </div>
                <button
                  onClick={() => setSelectedSettlement(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status & Amount */}
              <div className={cn(
                'flex items-center justify-between p-6 rounded-xl border',
                selectedSettlement.status === 'Completed'
                  ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
                  : 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200'
              )}>
                <div>
                  <span className={cn(
                    'px-4 py-2 text-sm font-bold rounded-lg border',
                    getStatusBadge(selectedSettlement.status)
                  )}>
                    {selectedSettlement.status}
                  </span>
                  {selectedSettlement.completedAt && (
                    <p className="text-sm text-gray-700 mt-2">
                      Completed {formatTimeAgo(selectedSettlement.completedAt)}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-gray-900">
                    ₿{selectedSettlement.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{selectedSettlement.currency}</p>
                </div>
              </div>

              {/* Settlement Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Settlement Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Merchant</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedSettlement.merchantName}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {selectedSettlement.merchantId}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BanknotesIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Bank Account</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedSettlement.bankName}</p>
                    <p className="text-xs text-gray-500 mt-1">Account: {selectedSettlement.accountNumber}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Completed At</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedSettlement.completedAt)}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <DocumentTextIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Reference</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedSettlement.reference}</p>
                  </div>
                </div>
              </div>

              {/* Financial Details */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Financial Details</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Settlement Amount</span>
                    <span className="text-sm font-bold text-gray-900">₿{selectedSettlement.amount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Platform Fees</span>
                    <span className="text-sm font-bold text-gray-900">₿{selectedSettlement.fees.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-200">
                    <span className="text-sm font-medium text-gray-600">Transaction Count</span>
                    <span className="text-sm font-bold text-gray-900">{selectedSettlement.transactionCount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Net Amount</span>
                    <span className="text-sm font-bold text-brand-green-600">₿{selectedSettlement.netAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  Download Receipt
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  View Transactions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

