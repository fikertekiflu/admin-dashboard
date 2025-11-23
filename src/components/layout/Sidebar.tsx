'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import {
  HomeIcon,
  BuildingStorefrontIcon,
  UsersIcon,
  CreditCardIcon,
  BanknotesIcon,
  ShieldCheckIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  CogIcon,
  ClipboardDocumentListIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline'
import { useState } from 'react'

interface SidebarProps {
  onClose?: () => void
}

const menuItems = [
  {
    name: 'Overview',
    href: '/admin/dashboard',
    icon: HomeIcon,
  },
  {
    name: 'Merchants',
    icon: BuildingStorefrontIcon,
    children: [
      { name: 'All Merchants', href: '/admin/merchants' },
      { name: 'Pending Approval', href: '/admin/merchants/pending', badge: 5 },
    ],
  },
  {
    name: 'Users & Accounts',
    icon: UsersIcon,
    children: [
      { name: 'All Users', href: '/admin/users' },
      { name: 'Admin Accounts', href: '/admin/users/admins' },
    ],
  },
  {
    name: 'Transactions',
    icon: CreditCardIcon,
    children: [
      { name: 'All Transactions', href: '/admin/transactions' },
      { name: 'Pending', href: '/admin/transactions/pending', badge: 12 },
      { name: 'Failed', href: '/admin/transactions/failed', badge: 3 },
    ],
  },
  {
    name: 'Payments & Payouts',
    icon: BanknotesIcon,
    badge: 8,
    children: [
      { name: 'Revenue Overview', href: '/admin/payments/revenue' },
      { name: 'Pending Payouts', href: '/admin/payments/payouts', badge: 8 },
      { name: 'Settlement History', href: '/admin/payments/settlements' },
    ],
  },
  {
    name: 'Verification & Compliance',
    icon: ShieldCheckIcon,
    badge: 12,
    children: [
      { name: 'KYC Review Queue', href: '/admin/verification/kyc', badge: 12 },
      { name: 'Document Verification', href: '/admin/verification/documents' },
      { name: 'Compliance Status', href: '/admin/verification/compliance' },
    ],
  },
  {
    name: 'Alerts & Issues',
    icon: ExclamationTriangleIcon,
    badge: 2,
    children: [
      { name: 'Fraud Alerts', href: '/admin/alerts/fraud', badge: 2 },
      { name: 'Failed Transactions', href: '/admin/alerts/failed' },
      { name: 'System Alerts', href: '/admin/alerts/system' },
    ],
  },
  {
    name: 'Reports & Analytics',
    icon: ChartBarIcon,
    children: [
      { name: 'Platform Analytics', href: '/admin/reports/analytics' },
      { name: 'Merchant Reports', href: '/admin/reports/merchants' },
      { name: 'Financial Reports', href: '/admin/reports/financial' },
    ],
  },
  {
    name: 'Platform Settings',
    icon: CogIcon,
    children: [
      { name: 'General Settings', href: '/admin/settings/general' },
      { name: 'Payment Gateways', href: '/admin/settings/gateways' },
      // { name: 'System Health', href: '/admin/settings/health' },
    ],
  },
]

export function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname()
  const [openMenus, setOpenMenus] = useState<string[]>([])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  const toggleMenu = (name: string) => {
    setOpenMenus(prev =>
      prev.includes(name) ? prev.filter(m => m !== name) : [...prev, name]
    )
  }

  const handleLinkClick = () => {
    if (onClose) {
      onClose()
    }
  }

  return (
    <div className="flex h-full w-64 flex-col bg-gradient-to-b from-white via-gray-50 to-white shadow-xl border-r border-gray-100">
      {/* Logo Section */}
      <div className="flex flex-col items-center justify-center h-24 px-6 border-b border-gray-100 bg-gradient-to-r from-brand-green-50 to-brand-gold-50">
        <Link href="/admin/dashboard" className="flex flex-col items-center group" onClick={handleLinkClick}>
          <div className="relative mb-2">
            <Image 
              src="/logo.png" 
              alt="Social Pay" 
              width={160} 
              height={32} 
              className="transition-transform duration-200 group-hover:scale-105" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-green-500/10 to-brand-gold-500/10 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          </div>
          <div className="text-xs font-semibold text-gray-600">
            Admin Portal
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-4 py-6 overflow-y-auto">
        {menuItems.map((item) => {
          if (item.children) {
            const isOpen = openMenus.includes(item.name)
            const hasActiveChild = item.children.some(child => isActive(child.href))

            return (
              <div key={item.name}>
                <button
                  type="button"
                  onClick={() => toggleMenu(item.name)}
                  className={cn(
                    'w-full flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200',
                    hasActiveChild
                      ? 'bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-gradient-to-r hover:from-brand-green-50 hover:to-brand-gold-50 hover:text-brand-green-700'
                  )}
                >
                  <div className="flex items-center">
                    <item.icon className="h-5 w-5 mr-3" />
                    <span>{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                        {item.badge}
                      </span>
                    )}
                    {isOpen ? (
                      <ChevronDownIcon className="h-4 w-4" />
                    ) : (
                      <ChevronRightIcon className="h-4 w-4" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="ml-8 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.name}
                        href={child.href}
                        onClick={handleLinkClick}
                        className={cn(
                          'flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200',
                          isActive(child.href)
                            ? 'bg-brand-green-50 text-brand-green-700 font-bold'
                            : 'text-gray-700 hover:bg-brand-green-50 hover:text-brand-green-700'
                        )}
                      >
                        <span>{child.name}</span>
                        {child.badge && (
                          <span className="px-2 py-0.5 text-xs font-bold bg-red-500 text-white rounded-full">
                            {child.badge}
                          </span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )
          }

          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={handleLinkClick}
              className={cn(
                'flex items-center rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200',
                isActive(item.href)
                  ? 'bg-gradient-to-r from-brand-green-500 to-brand-green-600 text-white shadow-lg'
                  : 'text-gray-700 hover:bg-gradient-to-r hover:from-brand-green-50 hover:to-brand-gold-50 hover:text-brand-green-700'
              )}
            >
              <item.icon className="h-5 w-5 mr-3" />
              <span>{item.name}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-gray-100 bg-gradient-to-r from-gray-50 to-white p-4">
        <div className="text-center">
          <p className="text-xs text-gray-500 font-medium">Admin Portal</p>
          <p className="text-xs text-gray-400 mt-1">Social Pay Platform</p>
        </div>
      </div>
    </div>
  )
}

