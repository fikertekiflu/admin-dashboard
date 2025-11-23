'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  CreditCardIcon,
  CheckCircleIcon,
  XCircleIcon,
  CogIcon,
  EyeIcon,
  EyeSlashIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock payment gateways
const paymentGateways = [
  {
    id: 'gw_001',
    name: 'Telebirr',
    provider: 'Ethio Telecom',
    status: 'Active',
    apiKey: 'sk_live_telebirr_****1234',
    apiSecret: 'sec_****5678',
    webhookUrl: 'https://api.socialpay.et/webhooks/telebirr',
    testMode: false,
    transactionCount: 12500,
    successRate: 98.5,
    lastSync: '2024-01-20T14:30:00Z',
  },
  {
    id: 'gw_002',
    name: 'CBE Birr',
    provider: 'Commercial Bank of Ethiopia',
    status: 'Active',
    apiKey: 'sk_live_cbe_****9012',
    apiSecret: 'sec_****3456',
    webhookUrl: 'https://api.socialpay.et/webhooks/cbe',
    testMode: false,
    transactionCount: 8900,
    successRate: 97.2,
    lastSync: '2024-01-20T12:15:00Z',
  },
  {
    id: 'gw_003',
    name: 'M-Birr',
    provider: 'M-Birr',
    status: 'Active',
    apiKey: 'sk_live_mbirr_****7890',
    apiSecret: 'sec_****2345',
    webhookUrl: 'https://api.socialpay.et/webhooks/mbirr',
    testMode: false,
    transactionCount: 5600,
    successRate: 96.8,
    lastSync: '2024-01-20T10:00:00Z',
  },
  {
    id: 'gw_004',
    name: 'Bank Transfer',
    provider: 'Multiple Banks',
    status: 'Inactive',
    apiKey: 'sk_live_bank_****6789',
    apiSecret: 'sec_****0123',
    webhookUrl: 'https://api.socialpay.et/webhooks/bank',
    testMode: true,
    transactionCount: 3200,
    successRate: 95.1,
    lastSync: '2024-01-19T16:00:00Z',
  },
]

export default function PaymentGatewaysPage() {
  const [gateways, setGateways] = useState(paymentGateways)
  const [showSecrets, setShowSecrets] = useState<{ [key: string]: boolean }>({})
  const [selectedGateway, setSelectedGateway] = useState<typeof paymentGateways[0] | null>(null)

  const toggleSecret = (id: string) => {
    setShowSecrets(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleStatus = (id: string) => {
    setGateways(prev => prev.map(gw => 
      gw.id === id ? { ...gw, status: gw.status === 'Active' ? 'Inactive' : 'Active' } : gw
    ))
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

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-700'
      case 'inactive':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto space-y-6 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
              Payment Gateways
            </h1>
            <p className="text-gray-600 mt-1">
              Manage payment gateway integrations and configurations
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
            <PlusIcon className="h-5 w-5" />
            Add Gateway
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Gateways</p>
                  <p className="text-3xl font-bold text-gray-900">{gateways.length}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <CreditCardIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Active Gateways</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {gateways.filter(g => g.status === 'Active').length}
                  </p>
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Transactions</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {gateways.reduce((sum, g) => sum + g.transactionCount, 0).toLocaleString()}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-gold-500 to-brand-gold-600 rounded-2xl shadow-lg">
                  <CreditCardIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Avg Success Rate</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {(gateways.reduce((sum, g) => sum + g.successRate, 0) / gateways.length).toFixed(1)}%
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payment Gateways List */}
        <div className="grid grid-cols-1 gap-6">
          {gateways.map((gateway) => (
            <Card key={gateway.id} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                        <CreditCardIcon className="h-8 w-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-bold text-gray-900">{gateway.name}</h3>
                          <span className={cn(
                            'px-3 py-1 text-xs font-semibold rounded-full',
                            getStatusBadge(gateway.status)
                          )}>
                            {gateway.status}
                          </span>
                          {gateway.testMode && (
                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                              Test Mode
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{gateway.provider}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-xs font-medium text-gray-500 mb-1">API Key</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-mono text-gray-900">{gateway.apiKey}</p>
                          <button
                            onClick={() => toggleSecret(gateway.id)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            {showSecrets[gateway.id] ? (
                              <EyeSlashIcon className="h-4 w-4" />
                            ) : (
                              <EyeIcon className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-xs font-medium text-gray-500 mb-1">API Secret</p>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-mono text-gray-900">
                            {showSecrets[gateway.id] ? gateway.apiSecret : 'sec_********'}
                          </p>
                          <button
                            onClick={() => toggleSecret(gateway.id)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            {showSecrets[gateway.id] ? (
                              <EyeSlashIcon className="h-4 w-4" />
                            ) : (
                              <EyeIcon className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-xs font-medium text-gray-500 mb-1">Transactions</p>
                        <p className="text-sm font-semibold text-gray-900">{gateway.transactionCount.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <p className="text-xs font-medium text-gray-500 mb-1">Success Rate</p>
                        <p className="text-sm font-semibold text-green-600">{gateway.successRate}%</p>
                      </div>
                    </div>

                    <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                      <p className="text-xs font-medium text-gray-500 mb-1">Webhook URL</p>
                      <p className="text-sm font-mono text-gray-900">{gateway.webhookUrl}</p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <button
                      onClick={() => setSelectedGateway(gateway)}
                      className="p-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                    >
                      <PencilIcon className="h-5 w-5 text-gray-600" />
                    </button>
                    <button
                      onClick={() => toggleStatus(gateway.id)}
                      className={cn(
                        'p-3 rounded-xl transition-colors',
                        gateway.status === 'Active'
                          ? 'bg-red-100 hover:bg-red-200'
                          : 'bg-green-100 hover:bg-green-200'
                      )}
                    >
                      {gateway.status === 'Active' ? (
                        <XCircleIcon className="h-5 w-5 text-red-600" />
                      ) : (
                        <CheckCircleIcon className="h-5 w-5 text-green-600" />
                      )}
                    </button>
                    <button className="p-3 bg-red-100 hover:bg-red-200 rounded-xl transition-colors">
                      <TrashIcon className="h-5 w-5 text-red-600" />
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

