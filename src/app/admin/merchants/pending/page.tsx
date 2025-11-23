'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  BuildingStorefrontIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  DocumentTextIcon,
  EyeIcon,
  ArrowPathIcon,
  XMarkIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock pending merchants data
const pendingMerchants = [
  {
    id: 'merch_pending_001',
    name: 'New Retail Store',
    email: 'contact@newretail.et',
    phone: '+251 911 111 111',
    registrationDate: '2024-01-20',
    businessType: 'E-commerce',
    industry: 'Retail',
    submittedAt: '2024-01-20T08:30:00Z',
    documents: {
      businessLicense: true,
      taxId: true,
      bankStatement: false,
      idDocument: true,
    },
    businessInfo: {
      legalName: 'New Retail Store PLC',
      tradingName: 'New Retail Store',
      registrationNumber: 'BR-2024-001',
      taxId: 'TIN-2024-001',
      address: 'Addis Ababa, Ethiopia',
      website: 'www.newretail.et',
    },
  },
  {
    id: 'merch_pending_002',
    name: 'Digital Marketing Agency',
    email: 'hello@digitalmarketing.et',
    phone: '+251 922 222 222',
    registrationDate: '2024-01-19',
    businessType: 'Services',
    industry: 'Marketing',
    submittedAt: '2024-01-19T14:20:00Z',
    documents: {
      businessLicense: true,
      taxId: true,
      bankStatement: true,
      idDocument: true,
    },
    businessInfo: {
      legalName: 'Digital Marketing Agency Ltd',
      tradingName: 'Digital Marketing Agency',
      registrationNumber: 'BR-2024-002',
      taxId: 'TIN-2024-002',
      address: 'Addis Ababa, Ethiopia',
      website: 'www.digitalmarketing.et',
    },
  },
  {
    id: 'merch_pending_003',
    name: 'Fresh Food Market',
    email: 'info@freshfood.et',
    phone: '+251 933 333 333',
    registrationDate: '2024-01-18',
    businessType: 'Food & Beverage',
    industry: 'Retail',
    submittedAt: '2024-01-18T10:15:00Z',
    documents: {
      businessLicense: true,
      taxId: false,
      bankStatement: true,
      idDocument: true,
    },
    businessInfo: {
      legalName: 'Fresh Food Market PLC',
      tradingName: 'Fresh Food Market',
      registrationNumber: 'BR-2024-003',
      taxId: 'TIN-2024-003',
      address: 'Addis Ababa, Ethiopia',
      website: 'www.freshfood.et',
    },
  },
  {
    id: 'merch_pending_004',
    name: 'Tech Startup Hub',
    email: 'contact@techstartup.et',
    phone: '+251 944 444 444',
    registrationDate: '2024-01-17',
    businessType: 'Services',
    industry: 'Technology',
    submittedAt: '2024-01-17T16:45:00Z',
    documents: {
      businessLicense: true,
      taxId: true,
      bankStatement: true,
      idDocument: false,
    },
    businessInfo: {
      legalName: 'Tech Startup Hub Ltd',
      tradingName: 'Tech Startup Hub',
      registrationNumber: 'BR-2024-004',
      taxId: 'TIN-2024-004',
      address: 'Addis Ababa, Ethiopia',
      website: 'www.techstartup.et',
    },
  },
  {
    id: 'merch_pending_005',
    name: 'Beauty Salon & Spa',
    email: 'bookings@beautysalon.et',
    phone: '+251 955 555 555',
    registrationDate: '2024-01-16',
    businessType: 'Services',
    industry: 'Beauty & Wellness',
    submittedAt: '2024-01-16T11:30:00Z',
    documents: {
      businessLicense: true,
      taxId: true,
      bankStatement: true,
      idDocument: true,
    },
    businessInfo: {
      legalName: 'Beauty Salon & Spa PLC',
      tradingName: 'Beauty Salon & Spa',
      registrationNumber: 'BR-2024-005',
      taxId: 'TIN-2024-005',
      address: 'Addis Ababa, Ethiopia',
      website: 'www.beautysalon.et',
    },
  },
]

export default function PendingMerchantsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMerchant, setSelectedMerchant] = useState<typeof pendingMerchants[0] | null>(null)

  const filteredMerchants = pendingMerchants.filter(merchant =>
    merchant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    merchant.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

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

  const getDocumentStatus = (merchant: typeof pendingMerchants[0]) => {
    const total = Object.values(merchant.documents).length
    const completed = Object.values(merchant.documents).filter(Boolean).length
    return { completed, total }
  }

  const handleApprove = (merchantId: string) => {
    console.log('Approving merchant:', merchantId)
    alert(`Merchant ${merchantId} approved!`)
  }

  const handleReject = (merchantId: string) => {
    console.log('Rejecting merchant:', merchantId)
    alert(`Merchant ${merchantId} rejected!`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Pending Merchant Approvals
            </h1>
            <p className="text-gray-600 mt-1">
              Review and approve new merchant registrations
            </p>
          </div>
          <div className="px-6 py-3 bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-300 rounded-xl">
            <span className="text-base font-bold text-yellow-700">
              {pendingMerchants.length} Pending
            </span>
          </div>
        </div>

        {/* Stats - Simplified */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Pending</p>
                  <p className="text-3xl font-bold text-gray-900">{pendingMerchants.length}</p>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Complete Documents</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {pendingMerchants.filter(m => {
                      const docs = getDocumentStatus(m)
                      return docs.completed === docs.total
                    }).length}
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Incomplete Documents</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {pendingMerchants.filter(m => {
                      const docs = getDocumentStatus(m)
                      return docs.completed < docs.total
                    }).length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg">
                  <XCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search - Simplified */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-5">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search pending merchants..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              />
            </div>
          </CardContent>
        </Card>

        {/* Pending Merchants - Simplified Modern Cards */}
        <div className="space-y-4">
          {filteredMerchants.map((merchant) => {
            const docStatus = getDocumentStatus(merchant)
            const isComplete = docStatus.completed === docStatus.total

            return (
              <Card key={merchant.id} className="border-0 shadow-lg hover:shadow-xl transition-all duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Merchant Avatar */}
                    <div className="w-16 h-16 bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg flex-shrink-0">
                      {merchant.name.substring(0, 2).toUpperCase()}
                    </div>

                    {/* Merchant Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-900">{merchant.name}</h3>
                        {isComplete ? (
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-lg border border-green-200">
                            Complete
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-lg border border-yellow-200">
                            Incomplete
                          </span>
                        )}
                      </div>

                      {/* Contact Info */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-700">{merchant.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <PhoneIcon className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-700">{merchant.phone}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-700">{merchant.industry}</span>
                        </div>
                      </div>

                      {/* Document Status - Simplified */}
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-gray-700">Documents</span>
                          <span className="text-sm font-bold text-gray-900">
                            {docStatus.completed}/{docStatus.total}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          {Object.entries(merchant.documents).map(([doc, status]) => (
                            <div key={doc} className="flex items-center gap-1.5">
                              {status ? (
                                <CheckCircleIcon className="h-5 w-5 text-green-600" />
                              ) : (
                                <XCircleIcon className="h-5 w-5 text-red-600" />
                              )}
                              <span className="text-xs font-medium text-gray-600 capitalize">
                                {doc.replace(/([A-Z])/g, ' $1').trim().split(' ')[0]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 text-xs text-gray-500">
                        <CalendarIcon className="h-3 w-3 inline mr-1" />
                        Submitted {formatTimeAgo(merchant.submittedAt)}
                      </div>
                    </div>

                    {/* Actions - Simplified */}
                    <div className="flex flex-col gap-2 flex-shrink-0">
                      <button
                        onClick={() => setSelectedMerchant(merchant)}
                        className="px-4 py-2 text-sm font-semibold border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-50 rounded-xl transition-all"
                      >
                        <EyeIcon className="h-4 w-4 inline mr-2" />
                        View
                      </button>
                      <button
                        onClick={() => handleApprove(merchant.id)}
                        disabled={!isComplete}
                        className={cn(
                          'px-4 py-2 text-sm font-bold text-white rounded-xl transition-all shadow-lg',
                          isComplete
                            ? 'bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700'
                            : 'bg-gray-300 cursor-not-allowed'
                        )}
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(merchant.id)}
                        className="px-4 py-2 text-sm font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-all shadow-lg"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {filteredMerchants.length === 0 && (
          <Card className="border-0 shadow-lg">
            <CardContent className="p-12 text-center">
              <BuildingStorefrontIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-lg text-gray-600">No pending merchants found</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* View Details Modal - Fixed */}
      {selectedMerchant && (() => {
        const docStatus = getDocumentStatus(selectedMerchant)
        const isComplete = docStatus.completed === docStatus.total
        
        return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-brand-gold-500 to-brand-gold-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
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
                {/* Document Status */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Document Status</h3>
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {Object.entries(selectedMerchant.documents).map(([doc, status]) => (
                        <div key={doc} className="flex items-center gap-2 p-3 bg-white rounded-lg">
                          {status ? (
                            <CheckCircleIcon className="h-5 w-5 text-green-600" />
                          ) : (
                            <XCircleIcon className="h-5 w-5 text-red-600" />
                          )}
                          <span className="text-sm font-medium text-gray-700 capitalize">
                            {doc.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-500">Email</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{selectedMerchant.email}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <PhoneIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-500">Phone</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{selectedMerchant.phone}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPinIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-500">Address</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{selectedMerchant.businessInfo.address}</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <CalendarIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-500">Submitted</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{formatDate(selectedMerchant.submittedAt)}</p>
                    </div>
                  </div>
                </div>

                {/* Business Information */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">Business Information</h3>
                  <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Legal Name</span>
                      <span className="text-sm font-bold text-gray-900">{selectedMerchant.businessInfo.legalName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Registration Number</span>
                      <span className="text-sm font-bold text-gray-900">{selectedMerchant.businessInfo.registrationNumber}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Tax ID</span>
                      <span className="text-sm font-bold text-gray-900">{selectedMerchant.businessInfo.taxId}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Business Type</span>
                      <span className="text-sm font-bold text-gray-900">{selectedMerchant.businessType}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => handleApprove(selectedMerchant.id)}
                    disabled={!isComplete}
                    className={cn(
                      'flex-1 px-6 py-3 text-base font-bold text-white rounded-xl transition-all shadow-lg',
                      isComplete
                        ? 'bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 hover:shadow-xl'
                        : 'bg-gray-300 cursor-not-allowed'
                    )}
                  >
                    Approve Merchant
                  </button>
                  <button
                    onClick={() => handleReject(selectedMerchant.id)}
                    className="flex-1 px-6 py-3 text-base font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl transition-all shadow-lg hover:shadow-xl"
                  >
                    Reject Merchant
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })()}
    </div>
  )
}
