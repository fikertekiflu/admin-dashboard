'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  DocumentTextIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  XMarkIcon,
  BuildingStorefrontIcon,
  PhotoIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock document verification data
const documents = [
  {
    id: 'DOC-2024-001',
    merchantId: 'merch_007',
    merchantName: 'GreenTech Solutions',
    documentType: 'Business License',
    status: 'Pending',
    uploadedAt: '2024-01-20T10:00:00Z',
    verifiedAt: null,
    verifiedBy: null,
    fileName: 'business_license_001.pdf',
    fileSize: '2.4 MB',
    expiryDate: '2025-12-31',
    documentNumber: 'BL-2024-001',
  },
  {
    id: 'DOC-2024-002',
    merchantId: 'merch_007',
    merchantName: 'GreenTech Solutions',
    documentType: 'Tax Certificate',
    status: 'Verified',
    uploadedAt: '2024-01-20T09:30:00Z',
    verifiedAt: '2024-01-20T11:00:00Z',
    verifiedBy: 'Admin User',
    fileName: 'tax_certificate_001.pdf',
    fileSize: '1.8 MB',
    expiryDate: '2024-12-31',
    documentNumber: 'TC-2024-001',
  },
  {
    id: 'DOC-2024-003',
    merchantId: 'merch_008',
    merchantName: 'Urban Fashion Hub',
    documentType: 'ID Document',
    status: 'Pending',
    uploadedAt: '2024-01-20T09:00:00Z',
    verifiedAt: null,
    verifiedBy: null,
    fileName: 'id_document_001.jpg',
    fileSize: '3.2 MB',
    expiryDate: '2026-05-15',
    documentNumber: 'ID-2024-001',
  },
  {
    id: 'DOC-2024-004',
    merchantId: 'merch_008',
    merchantName: 'Urban Fashion Hub',
    documentType: 'Bank Statement',
    status: 'Rejected',
    uploadedAt: '2024-01-19T15:20:00Z',
    verifiedAt: '2024-01-19T16:00:00Z',
    verifiedBy: 'Admin User',
    fileName: 'bank_statement_001.pdf',
    fileSize: '4.1 MB',
    expiryDate: null,
    documentNumber: 'BS-2024-001',
    rejectionReason: 'Document is not clear, please upload a clearer version',
  },
  {
    id: 'DOC-2024-005',
    merchantId: 'merch_009',
    merchantName: 'Foodie Express',
    documentType: 'Business License',
    status: 'Verified',
    uploadedAt: '2024-01-19T14:00:00Z',
    verifiedAt: '2024-01-19T15:30:00Z',
    verifiedBy: 'Admin User',
    fileName: 'business_license_002.pdf',
    fileSize: '2.1 MB',
    expiryDate: '2025-11-30',
    documentNumber: 'BL-2024-002',
  },
  {
    id: 'DOC-2024-006',
    merchantId: 'merch_010',
    merchantName: 'Digital Marketing Pro',
    documentType: 'Tax Certificate',
    status: 'Pending',
    uploadedAt: '2024-01-19T12:00:00Z',
    verifiedAt: null,
    verifiedBy: null,
    fileName: 'tax_certificate_002.pdf',
    fileSize: '1.9 MB',
    expiryDate: '2024-12-31',
    documentNumber: 'TC-2024-002',
  },
  {
    id: 'DOC-2024-007',
    merchantId: 'merch_011',
    merchantName: 'HealthCare Plus',
    documentType: 'ID Document',
    status: 'Verified',
    uploadedAt: '2024-01-18T16:00:00Z',
    verifiedAt: '2024-01-18T17:00:00Z',
    verifiedBy: 'Admin User',
    fileName: 'id_document_002.jpg',
    fileSize: '2.8 MB',
    expiryDate: '2027-03-20',
    documentNumber: 'ID-2024-002',
  },
  {
    id: 'DOC-2024-008',
    merchantId: 'merch_012',
    merchantName: 'EduTech Academy',
    documentType: 'ID Document',
    status: 'Pending',
    uploadedAt: '2024-01-18T11:15:00Z',
    verifiedAt: null,
    verifiedBy: null,
    fileName: 'id_document_003.jpg',
    fileSize: '3.5 MB',
    expiryDate: '2026-08-10',
    documentNumber: 'ID-2024-003',
  },
  {
    id: 'DOC-2024-009',
    merchantId: 'merch_013',
    merchantName: 'AutoCare Services',
    documentType: 'Bank Statement',
    status: 'Verified',
    uploadedAt: '2024-01-17T14:30:00Z',
    verifiedAt: '2024-01-17T15:45:00Z',
    verifiedBy: 'Admin User',
    fileName: 'bank_statement_002.pdf',
    fileSize: '3.8 MB',
    expiryDate: null,
    documentNumber: 'BS-2024-002',
  },
  {
    id: 'DOC-2024-010',
    merchantId: 'merch_014',
    merchantName: 'Home Decor Studio',
    documentType: 'Bank Statement',
    status: 'Pending',
    uploadedAt: '2024-01-17T10:20:00Z',
    verifiedAt: null,
    verifiedBy: null,
    fileName: 'bank_statement_003.pdf',
    fileSize: '4.2 MB',
    expiryDate: null,
    documentNumber: 'BS-2024-003',
  },
]

export default function DocumentVerificationPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [selectedDocument, setSelectedDocument] = useState<typeof documents[0] | null>(null)

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.documentType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || doc.status.toLowerCase() === statusFilter.toLowerCase()
    const matchesType = typeFilter === 'all' || doc.documentType === typeFilter
    return matchesSearch && matchesStatus && matchesType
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

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / 3600000)
    
    if (diffInHours < 24) return `${diffInHours} hours ago`
    return `${Math.floor(diffInHours / 24)} days ago`
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'verified':
        return 'bg-green-100 text-green-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'rejected':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getDocumentIcon = (type: string) => {
    return DocumentTextIcon
  }

  const totalDocuments = documents.length
  const pendingDocuments = documents.filter(d => d.status === 'Pending').length
  const verifiedDocuments = documents.filter(d => d.status === 'Verified').length
  const rejectedDocuments = documents.filter(d => d.status === 'Rejected').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Document Verification
            </h1>
            <p className="text-gray-600 mt-1">
              Review and verify merchant documents
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white rounded-xl hover:from-brand-green-600 hover:to-brand-green-700 transition-all shadow-lg shadow-brand-green-500/25">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Documents</p>
                  <p className="text-3xl font-bold text-gray-900">{totalDocuments}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <DocumentTextIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
                  <p className="text-3xl font-bold text-gray-900">{pendingDocuments}</p>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Verified</p>
                  <p className="text-3xl font-bold text-gray-900">{verifiedDocuments}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Rejected</p>
                  <p className="text-3xl font-bold text-gray-900">{rejectedDocuments}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg">
                  <XCircleIcon className="h-8 w-8 text-white" />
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
                  placeholder="Search by document ID, merchant name, or document type..."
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
                <option value="verified">Verified</option>
                <option value="rejected">Rejected</option>
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Types</option>
                <option value="Business License">Business License</option>
                <option value="Tax Certificate">Tax Certificate</option>
                <option value="ID Document">ID Document</option>
                <option value="Bank Statement">Bank Statement</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Documents List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Documents ({filteredDocuments.length})</CardTitle>
              <CardDescription className="text-gray-600">All merchant documents for verification</CardDescription>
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
              {filteredDocuments.map((doc) => {
                const DocIcon = getDocumentIcon(doc.documentType)
                return (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                    onClick={() => setSelectedDocument(doc)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                        <DocIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                          {doc.documentType}
                        </p>
                        <p className="text-sm text-gray-600">{doc.id} • {doc.merchantName}</p>
                        <p className="text-xs text-gray-500 mt-1">{doc.fileName} • {doc.fileSize}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">{formatTimeAgo(doc.uploadedAt)}</p>
                        {doc.verifiedBy && (
                          <p className="text-xs text-gray-500">by {doc.verifiedBy}</p>
                        )}
                      </div>
                      
                      <div className="text-right">
                        <span className={cn(
                          'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                          getStatusBadge(doc.status)
                        )}>
                          {doc.status}
                        </span>
                      </div>
                      
                      <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                  </div>
                )
              })}
            </div>
            
            {filteredDocuments.length === 0 && (
              <div className="text-center py-12">
                <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No documents found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Document Details Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedDocument.id}</h2>
                  <p className="text-gray-600 mt-1">Document Verification Details</p>
                </div>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status */}
              <div className={cn(
                'flex items-center justify-between p-6 rounded-xl border',
                selectedDocument.status === 'Verified'
                  ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
                  : selectedDocument.status === 'Rejected'
                  ? 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
                  : 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200'
              )}>
                <div>
                  <span className={cn(
                    'px-4 py-2 text-sm font-bold rounded-lg border',
                    getStatusBadge(selectedDocument.status)
                  )}>
                    {selectedDocument.status}
                  </span>
                  {selectedDocument.rejectionReason && (
                    <p className="text-sm text-red-700 mt-2">{selectedDocument.rejectionReason}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Document Number</p>
                  <p className="text-sm font-semibold text-gray-900">{selectedDocument.documentNumber}</p>
                </div>
              </div>

              {/* Document Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Document Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Merchant</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedDocument.merchantName}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {selectedDocument.merchantId}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <DocumentTextIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Document Type</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedDocument.documentType}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <PhotoIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">File</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedDocument.fileName}</p>
                    <p className="text-xs text-gray-500 mt-1">{selectedDocument.fileSize}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Uploaded</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedDocument.uploadedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Document Preview */}
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
                <div className="flex items-center justify-center h-64 bg-white rounded-lg border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <PhotoIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Document Preview</p>
                    <button className="mt-2 text-sm text-brand-green-600 hover:text-brand-green-700 font-medium">
                      View Full Document
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                {selectedDocument.status === 'Pending' && (
                  <>
                    <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                      Verify Document
                    </button>
                    <button className="flex-1 px-6 py-3 bg-white border-2 border-red-500 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all">
                      Reject Document
                    </button>
                  </>
                )}
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  Download Document
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

