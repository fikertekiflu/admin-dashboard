'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  XCircleIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  XMarkIcon,
  BuildingStorefrontIcon,
  CreditCardIcon,
  ClockIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock failed transaction alerts
const failedAlerts = [
  {
    id: 'FAIL-2024-001',
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    transactionId: 'TXN-2024-601',
    amount: 25000,
    currency: 'ETB',
    failureReason: 'Insufficient funds',
    failedAt: '2024-01-20T14:30:00Z',
    customerName: 'Abebe Kebede',
    customerEmail: 'abebe@example.et',
    paymentMethod: 'Telebirr',
    retryCount: 0,
    status: 'New',
    priority: 'Medium',
  },
  {
    id: 'FAIL-2024-002',
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    transactionId: 'TXN-2024-602',
    amount: 89000,
    currency: 'ETB',
    failureReason: 'Network timeout',
    failedAt: '2024-01-20T12:15:00Z',
    customerName: 'Sara Ahmed',
    customerEmail: 'sara@example.et',
    paymentMethod: 'CBE Birr',
    retryCount: 2,
    status: 'Retrying',
    priority: 'High',
  },
  {
    id: 'FAIL-2024-003',
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    transactionId: 'TXN-2024-603',
    amount: 52000,
    currency: 'ETB',
    failureReason: 'Invalid account number',
    failedAt: '2024-01-19T16:45:00Z',
    customerName: 'Michael Tadesse',
    customerEmail: 'michael@example.et',
    paymentMethod: 'Bank Transfer',
    retryCount: 1,
    status: 'Resolved',
    priority: 'Low',
  },
  {
    id: 'FAIL-2024-004',
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    transactionId: 'TXN-2024-604',
    amount: 3200,
    currency: 'ETB',
    failureReason: 'Payment gateway error',
    failedAt: '2024-01-19T10:20:00Z',
    customerName: 'Daniel Yohannes',
    customerEmail: 'daniel@example.et',
    paymentMethod: 'M-Birr',
    retryCount: 3,
    status: 'Escalated',
    priority: 'High',
  },
  {
    id: 'FAIL-2024-005',
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    transactionId: 'TXN-2024-605',
    amount: 28000,
    currency: 'ETB',
    failureReason: 'Transaction declined by bank',
    failedAt: '2024-01-18T14:30:00Z',
    customerName: 'Yonas Tesfaye',
    customerEmail: 'yonas@example.et',
    paymentMethod: 'Bank Transfer',
    retryCount: 0,
    status: 'New',
    priority: 'Medium',
  },
]

export default function FailedTransactionsAlertsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedAlert, setSelectedAlert] = useState<typeof failedAlerts[0] | null>(null)

  const filteredAlerts = failedAlerts.filter(alert => {
    const matchesSearch = alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.transactionId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || alert.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesPriority = priorityFilter === 'all' || alert.priority.toLowerCase() === priorityFilter.toLowerCase()
    return matchesSearch && matchesStatus && matchesPriority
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

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'new':
        return 'bg-red-100 text-red-700'
      case 'retrying':
        return 'bg-yellow-100 text-yellow-700'
      case 'resolved':
        return 'bg-green-100 text-green-700'
      case 'escalated':
        return 'bg-purple-100 text-purple-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'low':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const totalAlerts = failedAlerts.length
  const newAlerts = failedAlerts.filter(a => a.status === 'New').length
  const escalatedAlerts = failedAlerts.filter(a => a.status === 'Escalated').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Failed Transaction Alerts
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor and manage failed transaction alerts
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-6 py-3 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-xl">
              <span className="text-base font-bold text-red-700">
                {newAlerts} New Alerts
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Alerts</p>
                  <p className="text-3xl font-bold text-gray-900">{totalAlerts}</p>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">New Alerts</p>
                  <p className="text-3xl font-bold text-gray-900">{newAlerts}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg">
                  <ExclamationTriangleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Escalated</p>
                  <p className="text-3xl font-bold text-gray-900">{escalatedAlerts}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg">
                  <ExclamationTriangleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by alert ID, merchant, or transaction..."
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
                <option value="new">New</option>
                <option value="retrying">Retrying</option>
                <option value="resolved">Resolved</option>
                <option value="escalated">Escalated</option>
              </select>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Failed Alerts List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Failed Transaction Alerts ({filteredAlerts.length})</CardTitle>
              <CardDescription className="text-gray-600">Failed transactions requiring attention</CardDescription>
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
              {filteredAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer border-l-4 border-red-500"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <XCircleIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {alert.transactionId}
                      </p>
                      <p className="text-sm text-gray-600">{alert.id} • {alert.merchantName}</p>
                      <p className="text-xs text-red-600 mt-1">{alert.failureReason}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">₿{alert.amount.toLocaleString()} {alert.currency}</p>
                      <p className="text-xs text-gray-500">Retries: {alert.retryCount}/3</p>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', getPriorityBadge(alert.priority))}>
                          {alert.priority}
                        </span>
                        <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', getStatusBadge(alert.status))}>
                          {alert.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(alert.failedAt)}</p>
                    </div>
                    
                    <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredAlerts.length === 0 && (
              <div className="text-center py-12">
                <XCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No failed transaction alerts found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Alert Details Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedAlert.id}</h2>
                  <p className="text-gray-600 mt-1">Failed Transaction Alert Details</p>
                </div>
                <button
                  onClick={() => setSelectedAlert(null)}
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
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedAlert.status))}>
                      {selectedAlert.status}
                    </span>
                    <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getPriorityBadge(selectedAlert.priority))}>
                      {selectedAlert.priority} Priority
                    </span>
                  </div>
                  <p className="text-sm text-red-700 font-semibold">{selectedAlert.failureReason}</p>
                </div>
                <div className="text-right">
                  <p className="text-4xl font-bold text-gray-900">
                    ₿{selectedAlert.amount.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{selectedAlert.currency}</p>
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
                    <p className="text-sm font-semibold text-gray-900">{selectedAlert.merchantName}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {selectedAlert.merchantId}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CreditCardIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Transaction</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAlert.transactionId}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedAlert.paymentMethod}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <UserCircleIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Customer</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAlert.customerName}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedAlert.customerEmail}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Failed At</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedAlert.failedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Retry Information */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-yellow-700">Retry Information</p>
                    <p className="text-sm text-yellow-600 mt-1">
                      Retry attempts: {selectedAlert.retryCount}/3
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                {selectedAlert.status === 'New' && (
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                    Retry Transaction
                  </button>
                )}
                <button className="flex-1 px-6 py-3 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all">
                  Escalate Issue
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  Mark as Resolved
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

