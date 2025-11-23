'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ShieldCheckIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  BuildingStorefrontIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserCircleIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock compliance status data
const complianceStatus = [
  {
    merchantId: 'merch_001',
    merchantName: 'EthioMart Store',
    businessName: 'EthioMart Store',
    complianceScore: 95,
    status: 'Compliant',
    lastReview: '2024-01-15T10:00:00Z',
    nextReview: '2024-04-15T10:00:00Z',
    requirements: {
      kyc: { status: 'complete', expiry: '2025-01-15' },
      businessLicense: { status: 'complete', expiry: '2025-12-31' },
      taxCertificate: { status: 'complete', expiry: '2024-12-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'complete', expiry: '2024-12-31' },
    },
    violations: 0,
    riskLevel: 'Low',
  },
  {
    merchantId: 'merch_002',
    merchantName: 'Tech Solutions PLC',
    businessName: 'Tech Solutions PLC',
    complianceScore: 88,
    status: 'Compliant',
    lastReview: '2024-01-10T14:30:00Z',
    nextReview: '2024-04-10T14:30:00Z',
    requirements: {
      kyc: { status: 'complete', expiry: '2025-01-10' },
      businessLicense: { status: 'complete', expiry: '2025-11-30' },
      taxCertificate: { status: 'warning', expiry: '2024-03-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'complete', expiry: '2024-12-31' },
    },
    violations: 0,
    riskLevel: 'Low',
  },
  {
    merchantId: 'merch_003',
    merchantName: 'Digital Services Co.',
    businessName: 'Digital Services Co.',
    complianceScore: 75,
    status: 'At Risk',
    lastReview: '2024-01-05T09:00:00Z',
    nextReview: '2024-02-05T09:00:00Z',
    requirements: {
      kyc: { status: 'complete', expiry: '2024-12-31' },
      businessLicense: { status: 'warning', expiry: '2024-02-28' },
      taxCertificate: { status: 'expired', expiry: '2023-12-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'complete', expiry: '2024-12-31' },
    },
    violations: 1,
    riskLevel: 'Medium',
  },
  {
    merchantId: 'merch_004',
    merchantName: 'Retail Hub',
    businessName: 'Retail Hub',
    complianceScore: 92,
    status: 'Compliant',
    lastReview: '2024-01-12T11:20:00Z',
    nextReview: '2024-04-12T11:20:00Z',
    requirements: {
      kyc: { status: 'complete', expiry: '2025-01-12' },
      businessLicense: { status: 'complete', expiry: '2025-10-31' },
      taxCertificate: { status: 'complete', expiry: '2024-12-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'complete', expiry: '2024-12-31' },
    },
    violations: 0,
    riskLevel: 'Low',
  },
  {
    merchantId: 'merch_005',
    merchantName: 'Food Express',
    businessName: 'Food Express',
    complianceScore: 65,
    status: 'Non-Compliant',
    lastReview: '2023-12-20T15:45:00Z',
    nextReview: '2024-01-20T15:45:00Z',
    requirements: {
      kyc: { status: 'expired', expiry: '2023-12-31' },
      businessLicense: { status: 'expired', expiry: '2023-12-31' },
      taxCertificate: { status: 'expired', expiry: '2023-12-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'warning', expiry: '2024-01-31' },
    },
    violations: 3,
    riskLevel: 'High',
  },
  {
    merchantId: 'merch_006',
    merchantName: 'Fashion Boutique',
    businessName: 'Fashion Boutique',
    complianceScore: 85,
    status: 'Compliant',
    lastReview: '2024-01-08T13:00:00Z',
    nextReview: '2024-04-08T13:00:00Z',
    requirements: {
      kyc: { status: 'complete', expiry: '2025-01-08' },
      businessLicense: { status: 'complete', expiry: '2025-09-30' },
      taxCertificate: { status: 'complete', expiry: '2024-12-31' },
      bankAccount: { status: 'complete', expiry: null },
      insurance: { status: 'warning', expiry: '2024-02-28' },
    },
    violations: 0,
    riskLevel: 'Low',
  },
]

export default function ComplianceStatusPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')
  const [selectedMerchant, setSelectedMerchant] = useState<typeof complianceStatus[0] | null>(null)

  const filteredCompliance = complianceStatus.filter(comp => {
    const matchesSearch = comp.merchantId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comp.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         comp.businessName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || comp.status.toLowerCase() === statusFilter.toLowerCase().replace(' ', '-')
    const matchesRisk = riskFilter === 'all' || comp.riskLevel.toLowerCase() === riskFilter.toLowerCase()
    return matchesSearch && matchesStatus && matchesRisk
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'compliant':
        return 'bg-green-100 text-green-700'
      case 'at risk':
        return 'bg-yellow-100 text-yellow-700'
      case 'non-compliant':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getRiskBadge = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return 'bg-green-100 text-green-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'high':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getRequirementStatus = (status: string) => {
    switch (status) {
      case 'complete':
        return { color: 'bg-green-100 text-green-700', icon: CheckCircleIcon }
      case 'warning':
        return { color: 'bg-yellow-100 text-yellow-700', icon: ExclamationTriangleIcon }
      case 'expired':
        return { color: 'bg-red-100 text-red-700', icon: XCircleIcon }
      default:
        return { color: 'bg-gray-100 text-gray-700', icon: ClockIcon }
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600'
    if (score >= 75) return 'text-yellow-600'
    return 'text-red-600'
  }

  const totalMerchants = complianceStatus.length
  const compliantMerchants = complianceStatus.filter(c => c.status === 'Compliant').length
  const atRiskMerchants = complianceStatus.filter(c => c.status === 'At Risk').length
  const nonCompliantMerchants = complianceStatus.filter(c => c.status === 'Non-Compliant').length
  const avgComplianceScore = Math.round(
    complianceStatus.reduce((sum, c) => sum + c.complianceScore, 0) / complianceStatus.length
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Compliance Status
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor merchant compliance and regulatory requirements
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white rounded-xl hover:from-brand-green-600 hover:to-brand-green-700 transition-all shadow-lg shadow-brand-green-500/25">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-500 to-brand-green-600 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ShieldCheckIcon className="h-8 w-8 text-white/80" />
                <span className="text-sm font-medium text-white/80">Compliant</span>
              </div>
              <p className="text-3xl font-bold text-white mb-1">{compliantMerchants}</p>
              <p className="text-sm text-white/70">of {totalMerchants} merchants</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ChartBarIcon className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">Avg Score</span>
              </div>
              <p className={cn('text-3xl font-bold mb-1', getScoreColor(avgComplianceScore))}>
                {avgComplianceScore}%
              </p>
              <p className="text-sm text-gray-500">Compliance score</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
                <span className="text-sm font-medium text-gray-600">At Risk</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{atRiskMerchants}</p>
              <p className="text-sm text-gray-500">Merchants</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <XCircleIcon className="h-8 w-8 text-red-600" />
                <span className="text-sm font-medium text-gray-600">Non-Compliant</span>
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{nonCompliantMerchants}</p>
              <p className="text-sm text-gray-500">Merchants</p>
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
                  placeholder="Search by merchant ID or name..."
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
                <option value="compliant">Compliant</option>
                <option value="at-risk">At Risk</option>
                <option value="non-compliant">Non-Compliant</option>
              </select>
              <select
                value={riskFilter}
                onChange={(e) => setRiskFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Risk Levels</option>
                <option value="low">Low Risk</option>
                <option value="medium">Medium Risk</option>
                <option value="high">High Risk</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Compliance Status List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Compliance Status ({filteredCompliance.length})</CardTitle>
              <CardDescription className="text-gray-600">Merchant compliance overview</CardDescription>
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
              {filteredCompliance.map((comp) => (
                <div
                  key={comp.merchantId}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer"
                  onClick={() => setSelectedMerchant(comp)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
                      {comp.merchantName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {comp.businessName}
                      </p>
                      <p className="text-sm text-gray-600">{comp.merchantId} • {comp.merchantName}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={cn('px-2 py-0.5 text-xs font-semibold rounded-full', getRiskBadge(comp.riskLevel))}>
                          {comp.riskLevel} Risk
                        </span>
                        {comp.violations > 0 && (
                          <span className="text-xs text-red-600">
                            {comp.violations} violation{comp.violations > 1 ? 's' : ''}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className={cn('text-2xl font-bold', getScoreColor(comp.complianceScore))}>
                        {comp.complianceScore}%
                      </p>
                      <p className="text-xs text-gray-500">Compliance Score</p>
                    </div>
                    
                    <div className="text-right">
                      <span className={cn(
                        'inline-flex px-3 py-1 text-xs font-semibold rounded-full',
                        getStatusBadge(comp.status)
                      )}>
                        {comp.status}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">Next review: {formatDate(comp.nextReview)}</p>
                    </div>
                    
                    <ShieldCheckIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredCompliance.length === 0 && (
              <div className="text-center py-12">
                <ShieldCheckIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No compliance records found</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Compliance Details Modal */}
      {selectedMerchant && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedMerchant.merchantId}</h2>
                  <p className="text-gray-600 mt-1">Compliance Details</p>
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
              {/* Status & Score */}
              <div className={cn(
                'flex items-center justify-between p-6 rounded-xl border',
                selectedMerchant.status === 'Compliant'
                  ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
                  : selectedMerchant.status === 'Non-Compliant'
                  ? 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
                  : 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200'
              )}>
                <div>
                  <span className={cn(
                    'px-4 py-2 text-sm font-bold rounded-lg border',
                    getStatusBadge(selectedMerchant.status)
                  )}>
                    {selectedMerchant.status}
                  </span>
                  <span className={cn('ml-3 px-4 py-2 text-sm font-bold rounded-lg', getRiskBadge(selectedMerchant.riskLevel))}>
                    {selectedMerchant.riskLevel} Risk
                  </span>
                </div>
                <div className="text-right">
                  <p className={cn('text-4xl font-bold', getScoreColor(selectedMerchant.complianceScore))}>
                    {selectedMerchant.complianceScore}%
                  </p>
                  <p className="text-sm text-gray-600">Compliance Score</p>
                </div>
              </div>

              {/* Merchant Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Merchant Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Business Name</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedMerchant.businessName}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <UserCircleIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Merchant Name</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedMerchant.merchantName}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Last Review</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedMerchant.lastReview)}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Next Review</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedMerchant.nextReview)}</p>
                  </div>
                </div>
              </div>

              {/* Compliance Requirements */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Compliance Requirements</h3>
                <div className="space-y-3">
                  {Object.entries(selectedMerchant.requirements).map(([key, req]) => {
                    const statusInfo = getRequirementStatus(req.status)
                    const StatusIcon = statusInfo.icon
                    return (
                      <div key={key} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <StatusIcon className={cn('h-5 w-5', statusInfo.color.replace('bg-', 'text-').replace('-100', '-600'))} />
                            <div>
                              <p className="text-sm font-semibold text-gray-900 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              {req.expiry && (
                                <p className="text-xs text-gray-500">
                                  Expires: {formatDate(req.expiry)}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className={cn('px-3 py-1 text-xs font-semibold rounded-full', statusInfo.color)}>
                            {req.status}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  Schedule Review
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  Export Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

