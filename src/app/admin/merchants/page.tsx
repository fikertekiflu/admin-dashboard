'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  BuildingStorefrontIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
  ArrowPathIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  CreditCardIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock merchant data
const mockMerchants = [
  {
    id: 'merch_001',
    name: 'EthioMart Store',
    email: 'contact@ethiomart.et',
    phone: '+251 911 234 567',
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-15',
    totalTransactions: 1245,
    totalRevenue: 2450000,
    lastActivity: '2024-01-20T14:30:00Z',
    businessType: 'E-commerce',
    industry: 'Retail',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.ethiomart.et',
  },
  {
    id: 'merch_002',
    name: 'Tech Solutions PLC',
    email: 'info@techsolutions.et',
    phone: '+251 922 345 678',
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-10',
    totalTransactions: 892,
    totalRevenue: 1890000,
    lastActivity: '2024-01-20T12:15:00Z',
    businessType: 'Services',
    industry: 'Technology',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.techsolutions.et',
  },
  {
    id: 'merch_003',
    name: 'Digital Services Co.',
    email: 'hello@digitalservices.et',
    phone: '+251 933 456 789',
    status: 'active',
    verificationStatus: 'pending',
    registrationDate: '2024-01-18',
    totalTransactions: 234,
    totalRevenue: 456000,
    lastActivity: '2024-01-20T10:45:00Z',
    businessType: 'Services',
    industry: 'Digital',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.digitalservices.et',
  },
  {
    id: 'merch_004',
    name: 'Retail Hub',
    email: 'support@retailhub.et',
    phone: '+251 944 567 890',
    status: 'suspended',
    verificationStatus: 'verified',
    registrationDate: '2023-12-20',
    totalTransactions: 567,
    totalRevenue: 1120000,
    lastActivity: '2024-01-15T08:20:00Z',
    businessType: 'E-commerce',
    industry: 'Retail',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.retailhub.et',
  },
  {
    id: 'merch_005',
    name: 'Food Express',
    email: 'orders@foodexpress.et',
    phone: '+251 955 678 901',
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-05',
    totalTransactions: 3456,
    totalRevenue: 6780000,
    lastActivity: '2024-01-20T16:00:00Z',
    businessType: 'Food & Beverage',
    industry: 'Restaurant',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.foodexpress.et',
  },
  {
    id: 'merch_006',
    name: 'Fashion Boutique',
    email: 'info@fashionboutique.et',
    phone: '+251 966 789 012',
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2024-01-12',
    totalTransactions: 678,
    totalRevenue: 1345000,
    lastActivity: '2024-01-20T13:30:00Z',
    businessType: 'E-commerce',
    industry: 'Fashion',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.fashionboutique.et',
  },
  {
    id: 'merch_007',
    name: 'Health Care Plus',
    email: 'contact@healthcareplus.et',
    phone: '+251 977 890 123',
    status: 'active',
    verificationStatus: 'pending',
    registrationDate: '2024-01-19',
    totalTransactions: 123,
    totalRevenue: 245000,
    lastActivity: '2024-01-20T09:15:00Z',
    businessType: 'Services',
    industry: 'Healthcare',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.healthcareplus.et',
  },
  {
    id: 'merch_008',
    name: 'Auto Parts Store',
    email: 'sales@autoparts.et',
    phone: '+251 988 901 234',
    status: 'active',
    verificationStatus: 'verified',
    registrationDate: '2023-11-30',
    totalTransactions: 1890,
    totalRevenue: 3780000,
    lastActivity: '2024-01-20T15:45:00Z',
    businessType: 'E-commerce',
    industry: 'Automotive',
    address: 'Addis Ababa, Ethiopia',
    website: 'www.autoparts.et',
  },
]

export default function AllMerchantsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [verificationFilter, setVerificationFilter] = useState('all')
  const [selectedMerchant, setSelectedMerchant] = useState<typeof mockMerchants[0] | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('table')

  const filteredMerchants = mockMerchants.filter(merchant => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         merchant.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || merchant.status === statusFilter
    const matchesVerification = verificationFilter === 'all' || merchant.verificationStatus === verificationFilter
    return matchesSearch && matchesStatus && matchesVerification
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'suspended':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / 60000)
    
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`
    return `${Math.floor(diffInMinutes / 1440)} days ago`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              All Merchants
            </h1>
            <p className="text-gray-600 mt-1">
              Manage and monitor all registered merchants on the platform
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards - Bigger */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Merchants</p>
                  <p className="text-3xl font-bold text-gray-900">{mockMerchants.length}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <BuildingStorefrontIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Active</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockMerchants.filter(m => m.status === 'active').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Verified</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockMerchants.filter(m => m.verificationStatus === 'verified').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockMerchants.filter(m => m.verificationStatus === 'pending').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl shadow-lg">
                  <ClockIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search merchants by name or email..."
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
                <option value="active">Active</option>
                <option value="suspended">Suspended</option>
                <option value="pending">Pending</option>
              </select>
              <select
                value={verificationFilter}
                onChange={(e) => setVerificationFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Verification</option>
                <option value="verified">Verified</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Merchants Table - Enhanced */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Merchants ({filteredMerchants.length})
                </CardTitle>
                <CardDescription className="text-gray-600">
                  List of all registered merchants
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredMerchants.length === 0 ? (
              <div className="text-center py-12">
                <BuildingStorefrontIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No merchants found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Merchant</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Contact</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Status</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Performance</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Last Activity</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMerchants.map((merchant) => (
                      <tr
                        key={merchant.id}
                        className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-brand-green-50/50 hover:to-brand-gold-50/50 transition-all duration-200"
                      >
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-base shadow-lg">
                              {merchant.name.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-base">{merchant.name}</p>
                              <p className="text-sm text-gray-500">{merchant.industry}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{merchant.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <PhoneIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{merchant.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-2">
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getStatusBadge(merchant.status))}>
                              {merchant.status}
                            </span>
                            <br />
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getVerificationBadge(merchant.verificationStatus))}>
                              {merchant.verificationStatus}
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <CreditCardIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-sm font-semibold text-gray-900">{merchant.totalTransactions.toLocaleString()}</span>
                              <span className="text-xs text-gray-500">txns</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CurrencyDollarIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-sm font-semibold text-gray-900">₿{(merchant.totalRevenue / 1000).toFixed(0)}K</span>
                              <span className="text-xs text-gray-500">ETB</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-900">{formatTimeAgo(merchant.lastActivity)}</p>
                            <p className="text-xs text-gray-500">{formatDate(merchant.lastActivity)}</p>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedMerchant(merchant)}
                              className="p-2.5 text-brand-green-600 hover:text-white hover:bg-brand-green-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                              title="View Details"
                            >
                              <EyeIcon className="h-5 w-5" />
                            </button>
                            <button
                              className="p-2.5 text-blue-600 hover:text-white hover:bg-blue-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                              title="Edit"
                            >
                              <PencilIcon className="h-5 w-5" />
                            </button>
                            <button
                              className="p-2.5 text-gray-400 hover:text-white hover:bg-gray-600 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
                              title="Refresh"
                            >
                              <ArrowPathIcon className="h-5 w-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* View Details Modal */}
      {selectedMerchant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {selectedMerchant.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedMerchant.name}</h2>
                    <p className="text-gray-600">{selectedMerchant.industry}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMerchant(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Section */}
              <div className="flex items-center gap-3">
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedMerchant.status))}>
                  {selectedMerchant.status}
                </span>
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getVerificationBadge(selectedMerchant.verificationStatus))}>
                  {selectedMerchant.verificationStatus}
                </span>
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">Email</span>
                    </div>
                    <p className="text-base font-semibold text-gray-900">{selectedMerchant.email}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <PhoneIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">Phone</span>
                    </div>
                    <p className="text-base font-semibold text-gray-900">{selectedMerchant.phone}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <BuildingStorefrontIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">Address</span>
                    </div>
                    <p className="text-base font-semibold text-gray-900">{selectedMerchant.address}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <CalendarIcon className="h-5 w-5 text-gray-400" />
                      <span className="text-sm font-medium text-gray-600">Registered</span>
                    </div>
                    <p className="text-base font-semibold text-gray-900">{formatDate(selectedMerchant.registrationDate)}</p>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Performance Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-gradient-to-br from-brand-green-50 to-brand-green-100 rounded-xl border border-brand-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Total Transactions</span>
                      <CreditCardIcon className="h-5 w-5 text-brand-green-600" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{selectedMerchant.totalTransactions.toLocaleString()}</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-brand-gold-50 to-brand-gold-100 rounded-xl border border-brand-gold-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Total Revenue</span>
                      <CurrencyDollarIcon className="h-5 w-5 text-brand-gold-600" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">₿{selectedMerchant.totalRevenue.toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1">ETB</p>
                  </div>
                </div>
              </div>

              {/* Business Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Business Information</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Business Type</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedMerchant.businessType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Industry</span>
                    <span className="text-sm font-semibold text-gray-900">{selectedMerchant.industry}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Last Activity</span>
                    <span className="text-sm font-semibold text-gray-900">{formatTimeAgo(selectedMerchant.lastActivity)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  View Transactions
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-50 font-semibold rounded-xl transition-all">
                  Edit Merchant
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
