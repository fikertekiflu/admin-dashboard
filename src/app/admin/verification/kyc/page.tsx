'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ShieldCheckIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  XMarkIcon,
  UserCircleIcon,
  BuildingStorefrontIcon,
  DocumentTextIcon,
  CalendarIcon,
  ExclamationTriangleIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock KYC review queue
const kycQueue = [
  {
    id: 'KYC-2024-001',
    merchantId: 'merch_007',
    merchantName: 'GreenTech Solutions',
    businessName: 'GreenTech Solutions PLC',
    submittedAt: '2024-01-20T10:00:00Z',
    status: 'Pending',
    priority: 'High',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'contact@greentech.et',
    contactPhone: '+251911234567',
    businessType: 'Technology Services',
    registrationNumber: 'REG-2024-001',
  },
  {
    id: 'KYC-2024-002',
    merchantId: 'merch_008',
    merchantName: 'Urban Fashion Hub',
    businessName: 'Urban Fashion Hub Ltd',
    submittedAt: '2024-01-20T09:30:00Z',
    status: 'Pending',
    priority: 'Medium',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'pending', verified: false },
    },
    contactEmail: 'info@urbanfashion.et',
    contactPhone: '+251922345678',
    businessType: 'Retail',
    registrationNumber: 'REG-2024-002',
  },
  {
    id: 'KYC-2024-003',
    merchantId: 'merch_009',
    merchantName: 'Foodie Express',
    businessName: 'Foodie Express Restaurant',
    submittedAt: '2024-01-19T15:20:00Z',
    status: 'Pending',
    priority: 'High',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'hello@foodieexpress.et',
    contactPhone: '+251933456789',
    businessType: 'Food & Beverage',
    registrationNumber: 'REG-2024-003',
  },
  {
    id: 'KYC-2024-004',
    merchantId: 'merch_010',
    merchantName: 'Digital Marketing Pro',
    businessName: 'Digital Marketing Pro Agency',
    submittedAt: '2024-01-19T12:00:00Z',
    status: 'Pending',
    priority: 'Low',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'pending', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'contact@digitalmarketing.et',
    contactPhone: '+251944567890',
    businessType: 'Marketing Services',
    registrationNumber: 'REG-2024-004',
  },
  {
    id: 'KYC-2024-005',
    merchantId: 'merch_011',
    merchantName: 'HealthCare Plus',
    businessName: 'HealthCare Plus Clinic',
    submittedAt: '2024-01-18T14:30:00Z',
    status: 'Pending',
    priority: 'High',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'info@healthcareplus.et',
    contactPhone: '+251955678901',
    businessType: 'Healthcare',
    registrationNumber: 'REG-2024-005',
  },
  {
    id: 'KYC-2024-006',
    merchantId: 'merch_012',
    merchantName: 'EduTech Academy',
    businessName: 'EduTech Academy Institute',
    submittedAt: '2024-01-18T11:15:00Z',
    status: 'Pending',
    priority: 'Medium',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'pending', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'contact@edutech.et',
    contactPhone: '+251966789012',
    businessType: 'Education',
    registrationNumber: 'REG-2024-006',
  },
  {
    id: 'KYC-2024-007',
    merchantId: 'merch_013',
    merchantName: 'AutoCare Services',
    businessName: 'AutoCare Services Garage',
    submittedAt: '2024-01-17T16:45:00Z',
    status: 'Pending',
    priority: 'Medium',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'service@autocare.et',
    contactPhone: '+251977890123',
    businessType: 'Automotive',
    registrationNumber: 'REG-2024-007',
  },
  {
    id: 'KYC-2024-008',
    merchantId: 'merch_014',
    merchantName: 'Home Decor Studio',
    businessName: 'Home Decor Studio',
    submittedAt: '2024-01-17T10:20:00Z',
    status: 'Pending',
    priority: 'Low',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'pending', verified: false },
    },
    contactEmail: 'info@homedecor.et',
    contactPhone: '+251988901234',
    businessType: 'Interior Design',
    registrationNumber: 'REG-2024-008',
  },
  {
    id: 'KYC-2024-009',
    merchantId: 'merch_015',
    merchantName: 'Fitness Zone',
    businessName: 'Fitness Zone Gym',
    submittedAt: '2024-01-16T13:00:00Z',
    status: 'Pending',
    priority: 'Medium',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'contact@fitnesszone.et',
    contactPhone: '+251999012345',
    businessType: 'Fitness & Wellness',
    registrationNumber: 'REG-2024-009',
  },
  {
    id: 'KYC-2024-010',
    merchantId: 'merch_016',
    merchantName: 'PetCare Center',
    businessName: 'PetCare Center Veterinary',
    submittedAt: '2024-01-16T09:30:00Z',
    status: 'Pending',
    priority: 'Low',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'info@petcare.et',
    contactPhone: '+251900123456',
    businessType: 'Veterinary Services',
    registrationNumber: 'REG-2024-010',
  },
  {
    id: 'KYC-2024-011',
    merchantId: 'merch_017',
    merchantName: 'TechStart Inc',
    businessName: 'TechStart Inc',
    submittedAt: '2024-01-15T15:45:00Z',
    status: 'Pending',
    priority: 'High',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'hello@techstart.et',
    contactPhone: '+251911234567',
    businessType: 'Technology',
    registrationNumber: 'REG-2024-011',
  },
  {
    id: 'KYC-2024-012',
    merchantId: 'merch_018',
    merchantName: 'Beauty Salon Pro',
    businessName: 'Beauty Salon Pro',
    submittedAt: '2024-01-15T11:20:00Z',
    status: 'Pending',
    priority: 'Medium',
    documents: {
      businessLicense: { status: 'uploaded', verified: false },
      taxCertificate: { status: 'uploaded', verified: false },
      idDocument: { status: 'uploaded', verified: false },
      bankStatement: { status: 'uploaded', verified: false },
    },
    contactEmail: 'contact@beautysalon.et',
    contactPhone: '+251922345678',
    businessType: 'Beauty Services',
    registrationNumber: 'REG-2024-012',
  },
]

export default function KYCReviewQueuePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('all')
  const [selectedKYC, setSelectedKYC] = useState<typeof kycQueue[0] | null>(null)

  const filteredKYC = kycQueue.filter(kyc => {
    const matchesSearch = kyc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kyc.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         kyc.businessName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPriority = priorityFilter === 'all' || kyc.priority.toLowerCase() === priorityFilter.toLowerCase()
    return matchesSearch && matchesPriority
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

  const getDocumentStatus = (status: string) => {
    switch (status) {
      case 'uploaded':
        return { color: 'bg-green-100 text-green-700', text: 'Uploaded' }
      case 'pending':
        return { color: 'bg-yellow-100 text-yellow-700', text: 'Pending' }
      case 'verified':
        return { color: 'bg-blue-100 text-blue-700', text: 'Verified' }
      default:
        return { color: 'bg-gray-100 text-gray-700', text: 'Not Uploaded' }
    }
  }

  const totalPending = kycQueue.length
  const highPriority = kycQueue.filter(k => k.priority === 'High').length
  const documentsUploaded = kycQueue.filter(k => {
    const docs = k.documents
    return docs.businessLicense.status === 'uploaded' &&
           docs.taxCertificate.status === 'uploaded' &&
           docs.idDocument.status === 'uploaded' &&
           docs.bankStatement.status === 'uploaded'
  }).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              KYC Review Queue
            </h1>
            <p className="text-gray-600 mt-1">
              Review and verify merchant KYC submissions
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
                  <p className="text-sm font-medium text-gray-600 mb-1">High Priority</p>
                  <p className="text-3xl font-bold text-gray-900">{highPriority}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg">
                  <ExclamationTriangleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Complete Documents</p>
                  <p className="text-3xl font-bold text-gray-900">{documentsUploaded}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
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
                  placeholder="Search by KYC ID, merchant name, or business name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Priorities</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* KYC Queue List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">KYC Review Queue ({filteredKYC.length})</CardTitle>
              <CardDescription className="text-gray-600">Merchant KYC submissions awaiting review</CardDescription>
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
              {filteredKYC.map((kyc) => {
                const completeDocs = Object.values(kyc.documents).filter(d => d.status === 'uploaded').length
                const totalDocs = Object.keys(kyc.documents).length
                
                return (
                  <div
                    key={kyc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                    onClick={() => setSelectedKYC(kyc)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                        {getAvatar(kyc.merchantName)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                          {kyc.businessName}
                        </p>
                        <p className="text-sm text-gray-600">{kyc.id} • {kyc.merchantName}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={cn('px-2 py-0.5 text-xs font-semibold rounded-full', getPriorityBadge(kyc.priority))}>
                            {kyc.priority}
                          </span>
                          <span className="text-xs text-gray-500">
                            {completeDocs}/{totalDocs} documents
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">{kyc.businessType}</p>
                        <p className="text-sm text-gray-600">{formatTimeAgo(kyc.submittedAt)}</p>
                      </div>
                      
                      <div className="text-right">
                        <span className="inline-flex px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                          {kyc.status}
                        </span>
                      </div>
                      
                      <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                  </div>
                )
              })}
            </div>
            
            {filteredKYC.length === 0 && (
              <div className="text-center py-12">
                <ShieldCheckIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No KYC submissions found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* KYC Details Modal */}
      {selectedKYC && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedKYC.id}</h2>
                  <p className="text-gray-600 mt-1">KYC Review Details</p>
                </div>
                <button
                  onClick={() => setSelectedKYC(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status & Priority */}
              <div className="flex items-center justify-between p-6 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl border border-yellow-200">
                <div>
                  <span className="px-4 py-2 bg-yellow-100 text-yellow-700 text-sm font-bold rounded-lg border border-yellow-200">
                    {selectedKYC.status}
                  </span>
                  <span className={cn('ml-3 px-4 py-2 text-sm font-bold rounded-lg', getPriorityBadge(selectedKYC.priority))}>
                    {selectedKYC.priority} Priority
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Submitted</p>
                  <p className="text-sm font-semibold text-gray-900">{formatDate(selectedKYC.submittedAt)}</p>
                </div>
              </div>

              {/* Business Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Business Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Business Name</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedKYC.businessName}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <DocumentTextIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Registration Number</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedKYC.registrationNumber}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <UserCircleIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Business Type</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedKYC.businessType}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Contact</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedKYC.contactEmail}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedKYC.contactPhone}</p>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Documents</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(selectedKYC.documents).map(([key, doc]) => {
                    const status = getDocumentStatus(doc.status)
                    return (
                      <div key={key} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-semibold text-gray-900 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', status.color)}>
                            {status.text}
                          </span>
                        </div>
                        {doc.status === 'uploaded' && (
                          <button className="flex items-center gap-2 text-sm text-brand-green-600 hover:text-brand-green-700 font-medium mt-2">
                            <PhotoIcon className="h-4 w-4" />
                            View Document
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  Approve KYC
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all">
                  Reject KYC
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

