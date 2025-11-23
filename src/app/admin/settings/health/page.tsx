'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  ServerIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  CpuChipIcon,
  CircleStackIcon,
  GlobeAltIcon,
  ClockIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock system health data
const systemHealth = {
  overall: 'Healthy',
  uptime: '99.9%',
  lastCheck: '2024-01-20T14:30:00Z',
  services: [
    {
      name: 'API Gateway',
      status: 'Healthy',
      uptime: '99.95%',
      responseTime: '120ms',
      requests: '1.2M',
      errors: '0.05%',
    },
    {
      name: 'Payment Processing',
      status: 'Healthy',
      uptime: '99.92%',
      responseTime: '85ms',
      requests: '850K',
      errors: '0.08%',
    },
    {
      name: 'Database',
      status: 'Healthy',
      uptime: '99.98%',
      responseTime: '45ms',
      requests: '2.5M',
      errors: '0.02%',
    },
    {
      name: 'File Storage',
      status: 'Warning',
      uptime: '99.85%',
      responseTime: '180ms',
      requests: '320K',
      errors: '0.15%',
    },
    {
      name: 'Email Service',
      status: 'Healthy',
      uptime: '99.90%',
      responseTime: '250ms',
      requests: '45K',
      errors: '0.10%',
    },
    {
      name: 'SMS Service',
      status: 'Healthy',
      uptime: '99.88%',
      responseTime: '300ms',
      requests: '28K',
      errors: '0.12%',
    },
  ],
  resources: {
    cpu: { usage: 45, status: 'Normal' },
    memory: { usage: 62, status: 'Normal' },
    disk: { usage: 58, status: 'Normal' },
    network: { usage: 38, status: 'Normal' },
  },
}

export default function SystemHealthPage() {
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'healthy':
        return 'bg-green-100 text-green-700'
      case 'warning':
        return 'bg-yellow-100 text-yellow-700'
      case 'critical':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getResourceColor = (usage: number) => {
    if (usage >= 80) return 'text-red-600'
    if (usage >= 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              System Health
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor system performance and service health
            </p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {refreshing ? 'Refreshing...' : 'Refresh Status'}
          </button>
        </div>

        {/* Overall Health Status */}
        <Card className="border-0 shadow-lg bg-gradient-to-br from-brand-green-50 to-brand-green-100 border-2 border-brand-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-12 w-12 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">System Status: {systemHealth.overall}</h2>
                  <p className="text-gray-600 mt-1">Uptime: {systemHealth.uptime} • Last Check: {formatDate(systemHealth.lastCheck)}</p>
                </div>
              </div>
              <span className="px-6 py-3 bg-green-100 text-green-700 text-lg font-bold rounded-xl">
                All Systems Operational
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Resource Usage */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CpuChipIcon className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">CPU Usage</span>
              </div>
              <p className={cn('text-3xl font-bold mb-2', getResourceColor(systemHealth.resources.cpu.usage))}>
                {systemHealth.resources.cpu.usage}%
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-1000',
                    systemHealth.resources.cpu.usage >= 80 ? 'bg-red-500' :
                    systemHealth.resources.cpu.usage >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                  )}
                  style={{ width: `${systemHealth.resources.cpu.usage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Status: {systemHealth.resources.cpu.status}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <CircleStackIcon className="h-8 w-8 text-purple-600" />
                <span className="text-sm font-medium text-gray-600">Memory Usage</span>
              </div>
              <p className={cn('text-3xl font-bold mb-2', getResourceColor(systemHealth.resources.memory.usage))}>
                {systemHealth.resources.memory.usage}%
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-1000',
                    systemHealth.resources.memory.usage >= 80 ? 'bg-red-500' :
                    systemHealth.resources.memory.usage >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                  )}
                  style={{ width: `${systemHealth.resources.memory.usage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Status: {systemHealth.resources.memory.status}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <ServerIcon className="h-8 w-8 text-orange-600" />
                <span className="text-sm font-medium text-gray-600">Disk Usage</span>
              </div>
              <p className={cn('text-3xl font-bold mb-2', getResourceColor(systemHealth.resources.disk.usage))}>
                {systemHealth.resources.disk.usage}%
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-1000',
                    systemHealth.resources.disk.usage >= 80 ? 'bg-red-500' :
                    systemHealth.resources.disk.usage >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                  )}
                  style={{ width: `${systemHealth.resources.disk.usage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Status: {systemHealth.resources.disk.status}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <GlobeAltIcon className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium text-gray-600">Network Usage</span>
              </div>
              <p className={cn('text-3xl font-bold mb-2', getResourceColor(systemHealth.resources.network.usage))}>
                {systemHealth.resources.network.usage}%
              </p>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={cn(
                    'h-2 rounded-full transition-all duration-1000',
                    systemHealth.resources.network.usage >= 80 ? 'bg-red-500' :
                    systemHealth.resources.network.usage >= 60 ? 'bg-yellow-500' : 'bg-green-500'
                  )}
                  style={{ width: `${systemHealth.resources.network.usage}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-2">Status: {systemHealth.resources.network.status}</p>
            </CardContent>
          </Card>
        </div>

        {/* Service Health */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl font-bold text-gray-900">Service Health</CardTitle>
            <CardDescription className="text-gray-600">Individual service status and performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemHealth.services.map((service, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-lg">
                        <ServerIcon className="h-5 w-5 text-brand-green-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{service.name}</h3>
                        <span className={cn(
                          'px-2 py-1 text-xs font-semibold rounded-full',
                          getStatusBadge(service.status)
                        )}>
                          {service.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-xs text-gray-500">Uptime</p>
                      <p className="text-sm font-semibold text-gray-900">{service.uptime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Response Time</p>
                      <p className="text-sm font-semibold text-gray-900">{service.responseTime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Requests</p>
                      <p className="text-sm font-semibold text-gray-900">{service.requests}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Error Rate</p>
                      <p className={cn(
                        'text-sm font-semibold',
                        parseFloat(service.errors) > 0.1 ? 'text-red-600' : 'text-green-600'
                      )}>
                        {service.errors}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

