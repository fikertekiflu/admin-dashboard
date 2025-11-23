'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  MagnifyingGlassIcon,
  UsersIcon,
  UserCircleIcon,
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
  ShieldCheckIcon,
  CreditCardIcon,
  CurrencyDollarIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'

// Mock user data
const mockUsers = [
  {
    id: 'user_001',
    name: 'Abebe Kebede',
    email: 'abebe.kebede@example.et',
    phone: '+251 911 111 111',
    role: 'merchant',
    status: 'active',
    merchantName: 'EthioMart Store',
    merchantId: 'merch_001',
    registrationDate: '2024-01-15',
    lastLogin: '2024-01-20T14:30:00Z',
    totalTransactions: 45,
    totalSpent: 125000,
    accountType: 'Merchant Account',
  },
  {
    id: 'user_002',
    name: 'Sara Ahmed',
    email: 'sara.ahmed@example.et',
    phone: '+251 922 222 222',
    role: 'customer',
    status: 'active',
    merchantName: null,
    merchantId: null,
    registrationDate: '2024-01-10',
    lastLogin: '2024-01-20T12:15:00Z',
    totalTransactions: 12,
    totalSpent: 45000,
    accountType: 'Customer Account',
  },
  {
    id: 'user_003',
    name: 'Michael Tadesse',
    email: 'michael.tadesse@example.et',
    phone: '+251 933 333 333',
    role: 'merchant',
    status: 'active',
    merchantName: 'Tech Solutions PLC',
    merchantId: 'merch_002',
    registrationDate: '2024-01-08',
    lastLogin: '2024-01-20T10:45:00Z',
    totalTransactions: 89,
    totalSpent: 234000,
    accountType: 'Merchant Account',
  },
  {
    id: 'user_004',
    name: 'Hanna Getachew',
    email: 'hanna.getachew@example.et',
    phone: '+251 944 444 444',
    role: 'customer',
    status: 'active',
    merchantName: null,
    merchantId: null,
    registrationDate: '2024-01-12',
    lastLogin: '2024-01-19T16:20:00Z',
    totalTransactions: 8,
    totalSpent: 12000,
    accountType: 'Customer Account',
  },
  {
    id: 'user_005',
    name: 'Daniel Yohannes',
    email: 'daniel.yohannes@example.et',
    phone: '+251 955 555 555',
    role: 'merchant',
    status: 'suspended',
    merchantName: 'Retail Hub',
    merchantId: 'merch_004',
    registrationDate: '2023-12-20',
    lastLogin: '2024-01-15T08:30:00Z',
    totalTransactions: 23,
    totalSpent: 56000,
    accountType: 'Merchant Account',
  },
  {
    id: 'user_006',
    name: 'Meron Assefa',
    email: 'meron.assefa@example.et',
    phone: '+251 966 666 666',
    role: 'customer',
    status: 'active',
    merchantName: null,
    merchantId: null,
    registrationDate: '2024-01-18',
    lastLogin: '2024-01-20T09:15:00Z',
    totalTransactions: 3,
    totalSpent: 8500,
    accountType: 'Customer Account',
  },
  {
    id: 'user_007',
    name: 'Yonas Tesfaye',
    email: 'yonas.tesfaye@example.et',
    phone: '+251 977 777 777',
    role: 'merchant',
    status: 'active',
    merchantName: 'Food Express',
    merchantId: 'merch_005',
    registrationDate: '2024-01-05',
    lastLogin: '2024-01-20T16:00:00Z',
    totalTransactions: 156,
    totalSpent: 456000,
    accountType: 'Merchant Account',
  },
  {
    id: 'user_008',
    name: 'Tigist Bekele',
    email: 'tigist.bekele@example.et',
    phone: '+251 988 888 888',
    role: 'customer',
    status: 'active',
    merchantName: null,
    merchantId: null,
    registrationDate: '2024-01-14',
    lastLogin: '2024-01-20T11:30:00Z',
    totalTransactions: 19,
    totalSpent: 67000,
    accountType: 'Customer Account',
  },
]

export default function AllUsersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedUser, setSelectedUser] = useState<typeof mockUsers[0] | null>(null)

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter
    return matchesSearch && matchesRole && matchesStatus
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
      case 'merchant':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'customer':
        return 'bg-purple-100 text-purple-700 border-purple-200'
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
              All Users
            </h1>
            <p className="text-gray-600 mt-1">
              Manage and monitor all platform users
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 text-sm border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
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
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{mockUsers.length}</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-brand-green-500 to-brand-green-600 rounded-2xl shadow-lg">
                  <UsersIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Merchants</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockUsers.filter(u => u.role === 'merchant').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <BuildingStorefrontIcon className="h-8 w-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Customers</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {mockUsers.filter(u => u.role === 'customer').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg">
                  <UserCircleIcon className="h-8 w-8 text-white" />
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
                    {mockUsers.filter(u => u.status === 'active').length}
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg">
                  <CheckCircleIcon className="h-8 w-8 text-white" />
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
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
                />
              </div>
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent text-sm"
              >
                <option value="all">All Roles</option>
                <option value="merchant">Merchant</option>
                <option value="customer">Customer</option>
                <option value="admin">Admin</option>
              </select>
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

        {/* Users Table */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  Users ({filteredUsers.length})
                </CardTitle>
                <CardDescription className="text-gray-600">
                  List of all platform users
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredUsers.length === 0 ? (
              <div className="text-center py-12">
                <UsersIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No users found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">User</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Contact</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Role & Status</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Activity</th>
                      <th className="text-left py-4 px-6 text-sm font-bold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-gray-100 hover:bg-gradient-to-r hover:from-brand-green-50/50 hover:to-brand-gold-50/50 transition-all duration-200"
                      >
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-base shadow-lg">
                              {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900 text-base">{user.name}</p>
                              <p className="text-sm text-gray-500">{user.accountType}</p>
                              {user.merchantName && (
                                <p className="text-xs text-gray-400 mt-1">Merchant: {user.merchantName}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <EnvelopeIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{user.email}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <PhoneIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-700">{user.phone}</span>
                            </div>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-2">
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getRoleBadge(user.role))}>
                              {user.role}
                            </span>
                            <br />
                            <span className={cn('inline-flex px-3 py-1.5 text-xs font-bold rounded-lg border', getStatusBadge(user.status))}>
                              {user.status}
                            </span>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <CreditCardIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-sm font-semibold text-gray-900">{user.totalTransactions}</span>
                              <span className="text-xs text-gray-500">txns</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <CurrencyDollarIcon className="h-4 w-4 text-gray-400" />
                              <span className="text-sm font-semibold text-gray-900">₿{(user.totalSpent / 1000).toFixed(0)}K</span>
                              <span className="text-xs text-gray-500">ETB</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Last: {formatTimeAgo(user.lastLogin)}</p>
                          </div>
                        </td>
                        <td className="py-5 px-6">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => setSelectedUser(user)}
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
      {selectedUser && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-brand-green-500 to-brand-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {selectedUser.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedUser.name}</h2>
                    <p className="text-gray-600">{selectedUser.accountType}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                >
                  <XMarkIcon className="h-6 w-6 text-gray-500" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Status Section */}
              <div className="flex items-center gap-3">
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getRoleBadge(selectedUser.role))}>
                  {selectedUser.role}
                </span>
                <span className={cn('px-4 py-2 text-sm font-bold rounded-lg border', getStatusBadge(selectedUser.status))}>
                  {selectedUser.status}
                </span>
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
                    <p className="text-sm font-semibold text-gray-900">{selectedUser.email}</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <PhoneIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Phone</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{selectedUser.phone}</p>
                  </div>
                  {selectedUser.merchantName && (
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-2 mb-1">
                        <BuildingStorefrontIcon className="h-4 w-4 text-gray-400" />
                        <span className="text-xs font-medium text-gray-500">Merchant</span>
                      </div>
                      <p className="text-sm font-semibold text-gray-900">{selectedUser.merchantName}</p>
                    </div>
                  )}
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-2 mb-1">
                      <CalendarIcon className="h-4 w-4 text-gray-400" />
                      <span className="text-xs font-medium text-gray-500">Registered</span>
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{formatDate(selectedUser.registrationDate)}</p>
                  </div>
                </div>
              </div>

              {/* Activity Metrics */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Metrics</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-gradient-to-br from-brand-green-50 to-brand-green-100 rounded-xl border border-brand-green-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Total Transactions</span>
                      <CreditCardIcon className="h-5 w-5 text-brand-green-600" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">{selectedUser.totalTransactions}</p>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-brand-gold-50 to-brand-gold-100 rounded-xl border border-brand-gold-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Total Spent</span>
                      <CurrencyDollarIcon className="h-5 w-5 text-brand-gold-600" />
                    </div>
                    <p className="text-3xl font-bold text-gray-900">₿{selectedUser.totalSpent.toLocaleString()}</p>
                    <p className="text-sm text-gray-600 mt-1">ETB</p>
                  </div>
                </div>
              </div>

              {/* Account Information */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Account Information</h3>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Account Type</span>
                    <span className="text-sm font-bold text-gray-900">{selectedUser.accountType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Last Login</span>
                    <span className="text-sm font-bold text-gray-900">{formatTimeAgo(selectedUser.lastLogin)}</span>
                  </div>
                  {selectedUser.merchantId && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-600">Merchant ID</span>
                      <span className="text-sm font-bold text-gray-900">{selectedUser.merchantId}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button className="flex-1 px-6 py-3 bg-gradient-to-r from-brand-green-500 to-brand-green-600 hover:from-brand-green-600 hover:to-brand-green-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl">
                  View Transactions
                </button>
                <button className="flex-1 px-6 py-3 bg-white border-2 border-brand-green-500 text-brand-green-600 hover:bg-brand-green-50 font-semibold rounded-xl transition-all">
                  Edit User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

