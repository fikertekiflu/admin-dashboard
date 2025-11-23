'use client'

import { Fragment, useState } from 'react'
import { Menu, Transition } from '@headlessui/react'
import { 
  Bars3Icon, 
  BellIcon, 
  UserCircleIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  CogIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline'
import { cn } from '@/lib/utils'
import { useRouter } from 'next/navigation'

interface HeaderProps {
  onMobileMenuToggle?: () => void
}

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated')
    localStorage.removeItem('admin_email')
    router.push('/admin/login')
  }

  const adminName = typeof window !== 'undefined' ? localStorage.getItem('admin_name') || 'SocialPay' : 'SocialPay'
  const adminEmail = typeof window !== 'undefined' ? localStorage.getItem('admin_email') || 'socialpay.email.com' : 'socialpay.email.com'

  return (
    <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center border-b border-gray-200/50 bg-white/95 backdrop-blur-xl px-4 shadow-sm sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <div className="flex items-center flex-shrink-0 lg:hidden">
        <button 
          type="button" 
          onClick={onMobileMenuToggle}
          className="-m-2.5 p-2.5 text-gray-700 hover:text-brand-green-600 rounded-xl hover:bg-brand-green-50 transition-all duration-200"
        >
          <span className="sr-only">Open sidebar</span>
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      {/* Main flex: search (center) and right controls */}
      <div className="flex flex-1 items-center justify-between w-full">
        {/* Search Bar (centered) */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-lg">
            <div className="relative w-full group">
              {/* Search Icon */}
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 group-focus-within:text-brand-green-500 transition-colors duration-200" />
              </div>
              <input
                type="search"
                placeholder="Search merchants, transactions, users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 rounded-xl bg-gray-50 text-gray-900 placeholder:text-gray-500 border border-gray-200 shadow-sm hover:shadow-md focus:bg-white focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-x-2 sm:gap-x-4 md:gap-x-6 ml-4">
          {/* Notifications */}
          <button 
            type="button" 
            className="relative p-2 text-gray-400 hover:text-brand-green-600 bg-gray-50 hover:bg-brand-green-50 rounded-xl transition-all duration-200 hover:shadow-md group"
          >
            <span className="sr-only">View notifications</span>
            <BellIcon className="h-6 w-6 group-hover:animate-pulse" aria-hidden="true" />
            <span className="absolute top-1 right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-gradient-to-r from-red-500 to-red-600 shadow-lg"></span>
            </span>
          </button>

          {/* Profile dropdown */}
          <Menu as="div" className="relative">
            <Menu.Button className="flex items-center gap-x-3 p-2 hover:bg-brand-green-50 rounded-xl transition-all duration-200 hover:shadow-md group">
              <span className="sr-only">Open user menu</span>
              <div className="relative">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-r from-brand-green-500 to-brand-green-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-200 group-hover:scale-105">
                  <span className="text-white font-bold text-sm">
                    {adminName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-green-400 to-brand-gold-400 opacity-0 group-hover:opacity-20 transition-opacity duration-200" />
              </div>
              <span className="hidden lg:flex lg:flex-col lg:items-start">
                <span className="text-sm font-bold text-gray-900 group-hover:text-brand-green-700 transition-colors duration-200">
                  {adminName}
                </span>
                <span className="text-xs text-gray-500 group-hover:text-brand-green-600 transition-colors duration-200">
                  {adminEmail}
                </span>
              </span>
              <ChevronDownIcon className="h-4 w-4 text-gray-400 group-hover:text-brand-green-600 transition-colors duration-200" />
            </Menu.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="transform opacity-0 scale-95"
              enterTo="transform opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="transform opacity-100 scale-100"
              leaveTo="transform opacity-0 scale-95"
            >
              <Menu.Items className="absolute right-0 z-40 mt-2 w-56 origin-top-right rounded-xl bg-white py-2 shadow-xl ring-1 ring-gray-900/5 focus:outline-none border border-gray-100">
                {/* User Info Header */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">
                    {adminName}
                  </p>
                  <p className="text-xs text-gray-500">
                    {adminEmail}
                  </p>
                </div>
                
                {/* Menu Items */}
                <div className="py-2">
                  <Menu.Item>
                    {({ active }) => (
                      <a
                        href="/admin/settings/general"
                        className={cn(
                          active ? 'bg-brand-green-50 text-brand-green-700' : 'text-gray-900',
                          'flex items-center gap-x-3 px-4 py-2 text-sm font-medium transition-colors duration-150'
                        )}
                      >
                        <CogIcon className="h-5 w-5" />
                        <span>Settings</span>
                      </a>
                    )}
                  </Menu.Item>
                  
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={handleLogout}
                        className={cn(
                          active ? 'bg-red-50 text-red-700' : 'text-gray-900',
                          'flex w-full items-center gap-x-3 px-4 py-2 text-sm font-medium transition-colors duration-150'
                        )}
                      >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                        <span>Sign out</span>
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Transition>
          </Menu>
        </div>
      </div>
    </header>
  )
}

