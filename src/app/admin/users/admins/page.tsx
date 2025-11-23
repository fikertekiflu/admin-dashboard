'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  ShieldCheckIcon,
  UserCircleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon,
  PencilIcon,
  ArrowPathIcon,
  XMarkIcon,
  PhoneIcon,
  EnvelopeIcon,
  CalendarIcon,
  KeyIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock admin users data
const mockAdmins = [
  {
    id: 'admin_001',
    name: 'Admin User',
    email: 'admin@socialpay.et',
    phone: '+251 911 000 001',
    role: 'super_admin',
    status: 'active',
    permissions: ['all'],
    lastLogin: '2024-01-20T16:30:00Z',
    registrationDate: '2023-01-01',
    loginCount: 1245,
    twoFactorEnabled: true,
    lastPasswordChange: '2024-01-15',
  },
  {
    id: 'admin_002',
    name: 'Support Manager',
    email: 'support@socialpay.et',
    phone: '+251 922 000 002',
    role: 'admin',
    status: 'active',
    permissions: ['users', 'merchants', 'transactions', 'support'],
    lastLogin: '2024-01-20T14:20:00Z',
    registrationDate: '2023-06-15',
    loginCount: 892,
    twoFactorEnabled: true,
    lastPasswordChange: '2024-01-10',
  },
  {
    id: 'admin_003',
    name: 'Financial Manager',
    email: 'finance@socialpay.et',
    phone: '+251 933 000 003',
    role: 'admin',
    status: 'active',
    permissions: ['financials', 'settlements', 'payouts', 'reports'],
    lastLogin: '2024-01-20T12:15:00Z',
    registrationDate: '2023-08-20',
    loginCount: 567,
    twoFactorEnabled: false,
    lastPasswordChange: '2024-01-05',
  },
  {
    id: 'admin_004',
    name: 'Compliance Officer',
    email: 'compliance@socialpay.et',
    phone: '+251 944 000 004',
    role: 'admin',
    status: 'active',
    permissions: ['compliance', 'verification', 'kyc', 'audit'],
    lastLogin: '2024-01-20T10:45:00Z',
    registrationDate: '2023-09-10',
    loginCount: 456,
    twoFactorEnabled: true,
    lastPasswordChange: '2024-01-12',
  },
  {
    id: 'admin_005',
    name: 'System Administrator',
    email: 'sysadmin@socialpay.et',
    phone: '+251 955 000 005',
    role: 'admin',
    status: 'active',
    permissions: ['system', 'settings', 'logs', 'monitoring'],
    lastLogin: '2024-01-20T15:00:00Z',
    registrationDate: '2023-03-05',
    loginCount: 1234,
    twoFactorEnabled: true,
    lastPasswordChange: '2024-01-18',
  },
]

export default function AdminUsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedAdmin, setSelectedAdmin] = useState<typeof mockAdmins[0] | null>(null)

  const filteredAdmins = mockAdmins.filter(admin => {
    const matchesSearch = admin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         admin.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || admin.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'suspended':
        return 'bg-red-100 text-red-700 border-red-200'
      case 'inactive':
        return 'bg-gray-100 text-gray-700 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'super_admin':
        return 'bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white border-brand-green-600'
      case 'admin':
        return 'bg-brand-green-100 text-brand-green-700 border-brand-green-200'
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
              Admin Users
            </h1>
            <p className="text-gray-600 mt-1">
              Manage platform administrators and their permissions
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
              + Add Admin
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Admins</p>
                  <p className="text-3xl font-bold text-gray-900">{mockAdmins.length}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <ShieldCheckIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Super Admins</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockAdmins.filter(a => a.role === 'super_admin').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-gold-500 to-brand-gold-600 rounded-2xl shadow-lg">
                  <ShieldCheckIcon className="h-8 w-8 text-white" />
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
                    {mockAdmins.filter(a => a.status === 'active').length}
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
                  <p className="text-sm font-medium text-gray-600 mb-1">2FA Enabled</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockAdmins.filter(a => a.twoFactorEnabled).length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <LockClosedIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search admin users..."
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
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Admin Users Table */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Admin Accounts ({filteredAdmins.length})
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Platform administrators and their access levels
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredAdmins.length === 0 ? (
              <div className="text-center py-12">
                <ShieldCheckIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No admin users found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Admin</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Contact</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Role & Status</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Security</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Last Login</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAdmins.map((admin) => (
                      <tr
                        key={admin.id}
                        className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-brand-green-50/50 hover:to-brand-gold-50/50 transition-all duration-200"
                      >
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-base shadow-lg">
                              {admin.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-base">{admin.name}</p>
                              <p className="text-sm text-gray-500">{admin.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{admin.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <PhoneIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{admin.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-2">
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getRoleBadge(admin.role))}>
                              {admin.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                            </span>
                            <br />
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getStatusBadge(admin.status))}>
                              {admin.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-2">
                            {admin.twoFactorEnabled ? (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 text-xs font-bold rounded-lg border border-green-200">
                                <LockClosedIcon className="h-3 w-3" />
                                2FA Enabled
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded-lg border border-yellow-200">
                                <XCircleIcon className="h-3 w-3" />
                                2FA Disabled
                              </span>
                            )}
                            <p className="text-xs text-gray-500">Login: {admin.loginCount}</p>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <p className="text-sm font-medium text-gray-900">{formatTimeAgo(admin.lastLogin)}</p>
                            <p className="text-xs text-gray-500">{formatDate(admin.lastLogin)}</p>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedAdmin(admin)}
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
      {selectedAdmin && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {selectedAdmin.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedAdmin.name}</h2>
                    <p className="text-gray-600">Administrator</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedAdmin(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Section */}
              <div className="flex items-center gap-3">
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getRoleBadge(selectedAdmin.role))}>
                  {selectedAdmin.role === 'super_admin' ? 'Super Admin' : 'Admin'}
                </span>
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedAdmin.status))}>
                  {selectedAdmin.status}
                </span>
                {selectedAdmin.twoFactorEnabled ? (
                  <span className="px-4 py-2 bg-green-100 text-green-700 text-sm font-bold rounded-lg border border-green-200">
                    2FA Enabled
                  </span>
                ) : (
                  <span className="px-4 py-2 bg-yellow-100 text-yellow-700 text-sm font-bold rounded-lg border border-yellow-200">
                    2FA Disabled
                  </span>
                )}
              </div>

              {/* Contact Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Email</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAdmin.email}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <PhoneIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Phone</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedAdmin.phone}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Registered</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedAdmin.registrationDate)}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <ClockIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Last Login</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatTimeAgo(selectedAdmin.lastLogin)}</p>
                  </div>
                </div>
              </div>

              {/* Permissions */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Permissions</h3>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex flex-wrap gap-2">
                    {selectedAdmin.permissions.map((permission, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-brand-green-100 text-brand-green-700 text-xs font-semibold rounded-lg border border-brand-green-200"
                      >
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Security Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Security Information</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Two-Factor Authentication</span>
                    <span className={cn(
                      'px-3 py-1 text-xs font-bold rounded-lg',
                      selectedAdmin.twoFactorEnabled ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    )}>
                      {selectedAdmin.twoFactorEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Total Logins</span>
                    <span className="text-sm font-bold text-gray-900">{selectedAdmin.loginCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Last Password Change</span>
                    <span className="text-sm font-bold text-gray-900">{formatDate(selectedAdmin.lastPasswordChange)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  Edit Permissions
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-50 font-semibold rounded-xl transition-all">
                  Reset Password
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


