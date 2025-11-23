'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ExclamationTriangleIcon,
  ServerIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  XMarkIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock system alerts
const systemAlerts = [
  {
    id: 'SYS-2024-001',
    alertType: 'High CPU Usage',
    severity: 'High',
    component: 'Payment Gateway',
    detectedAt: '2024-01-20T14:30:00Z',
    status: 'Active',
    description: 'CPU usage has exceeded 85% for the past 15 minutes',
    resolution: 'Scaling up server resources',
    affectedServices: ['Payment Processing', 'Transaction API'],
  },
  {
    id: 'SYS-2024-002',
    alertType: 'Database Connection Pool',
    severity: 'Medium',
    component: 'Database Server',
    detectedAt: '2024-01-20T12:15:00Z',
    status: 'Resolved',
    description: 'Database connection pool reached 80% capacity',
    resolution: 'Connection pool increased and optimized',
    affectedServices: ['User Management', 'Transaction History'],
  },
  {
    id: 'SYS-2024-003',
    alertType: 'API Response Time',
    severity: 'Medium',
    component: 'API Gateway',
    detectedAt: '2024-01-19T16:45:00Z',
    status: 'Active',
    description: 'Average API response time increased to 2.5s',
    resolution: 'Investigating slow queries and optimizing endpoints',
    affectedServices: ['All API Endpoints'],
  },
  {
    id: 'SYS-2024-004',
    alertType: 'Disk Space Warning',
    severity: 'Low',
    component: 'File Storage',
    detectedAt: '2024-01-19T10:20:00Z',
    status: 'Resolved',
    description: 'Disk usage reached 75% capacity',
    resolution: 'Cleaned up temporary files and logs',
    affectedServices: ['Document Storage'],
  },
  {
    id: 'SYS-2024-005',
    alertType: 'Memory Leak Detected',
    severity: 'High',
    component: 'Application Server',
    detectedAt: '2024-01-18T14:30:00Z',
    status: 'Resolved',
    description: 'Memory usage continuously increasing over 24 hours',
    resolution: 'Fixed memory leak in transaction processing module',
    affectedServices: ['Transaction Processing'],
  },
]

export default function SystemAlertsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedAlert, setSelectedAlert] = useState<typeof systemAlerts[0] | null>(null)

  const filteredAlerts = systemAlerts.filter(alert => {
    const matchesSearch = alert.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.alertType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.component.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSeverity = severityFilter === 'all' || alert.severity.toLowerCase() === severityFilter.toLowerCase()
    const matchesStatus = statusFilter === 'all' || alert.status.toLowerCase() === statusFilter.toLowerCase()
    return matchesSearch && matchesSeverity && matchesStatus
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

  const getSeverityBadge = (severity: string) => {
    switch (severity.toLowerCase()) {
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

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-red-100 text-red-700'
      case 'resolved':
        return 'bg-green-100 text-green-700'
      case 'investigating':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const totalAlerts = systemAlerts.length
  const activeAlerts = systemAlerts.filter(a => a.status === 'Active').length
  const highSeverity = systemAlerts.filter(a => a.severity === 'High').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              System Alerts
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor system health and infrastructure alerts
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-6 py-3 bg-gradient-to-r from-red-50 to-red-100 border-2 border-red-300 rounded-xl">
              <span className="text-base font-bold text-red-700">
                {activeAlerts} Active Alerts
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
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <ServerIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Active Alerts</p>
                  <p className="text-3xl font-bold text-gray-900">{activeAlerts}</p>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">High Severity</p>
                  <p className="text-3xl font-bold text-gray-900">{highSeverity}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl shadow-lg">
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
                  placeholder="Search by alert ID, type, or component..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Severities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="investigating">Investigating</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* System Alerts List */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">System Alerts ({filteredAlerts.length})</CardTitle>
              <CardDescription className="text-gray-600">Infrastructure and system health alerts</CardDescription>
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
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors group cursor-pointer border-l-4 border-blue-500"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                      <ServerIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 group-hover:text-brand-green-600 transition-colors">
                        {alert.alertType}
                      </p>
                      <p className="text-sm text-gray-600">{alert.id} • {alert.component}</p>
                      <p className="text-xs text-gray-500 mt-1">{alert.description}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">{alert.component}</p>
                      <p className="text-xs text-gray-500">{formatTimeAgo(alert.detectedAt)}</p>
                    </div>
                    
                    <div className="text-right">
                      <div className="flex items-center gap-2 justify-end mb-1">
                        <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', getSeverityBadge(alert.severity))}>
                          {alert.severity}
                        </span>
                        <span className={cn('px-2 py-1 text-xs font-semibold rounded-full', getStatusBadge(alert.status))}>
                          {alert.status}
                        </span>
                      </div>
                    </div>
                    
                    <EyeIcon className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                  </div>
                </div>
              ))}
            </div>
            
            {filteredAlerts.length === 0 && (
              <div className="text-center py-12">
                <ServerIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No system alerts found</p>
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
                  <p className="text-gray-600 mt-1">System Alert Details</p>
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
              {/* Status */}
              <div className={cn(
                'flex items-center justify-between p-6 rounded-xl border',
                selectedAlert.status === 'Active'
                  ? 'bg-gradient-to-br from-red-50 to-red-100 border-red-200'
                  : 'bg-gradient-to-br from-green-50 to-green-100 border-green-200'
              )}>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getSeverityBadge(selectedAlert.severity))}>
                      {selectedAlert.severity} Severity
                    </span>
                    <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedAlert.status))}>
                      {selectedAlert.status}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 font-semibold">{selectedAlert.alertType}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Component</p>
                  <p className="text-sm font-semibold text-gray-900">{selectedAlert.component}</p>
                </div>
              </div>

              {/* Alert Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Alert Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <InformationCircleIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Alert Type</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAlert.alertType}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ServerIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Component</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAlert.component}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Detected At</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedAlert.detectedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <div className="flex items-start gap-3">
                  <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-yellow-700">Description</p>
                    <p className="text-sm text-yellow-600 mt-1">{selectedAlert.description}</p>
                  </div>
                </div>
              </div>

              {/* Resolution */}
              {selectedAlert.resolution && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <CheckCircleIcon className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-green-700">Resolution</p>
                      <p className="text-sm text-green-600 mt-1">{selectedAlert.resolution}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Affected Services */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Affected Services</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedAlert.affectedServices.map((service, index) => (
                    <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                {selectedAlert.status === 'Active' && (
                  <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                    Mark as Resolved
                  </button>
                )}
                <button className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-xl transition-all">
                  View System Metrics
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

