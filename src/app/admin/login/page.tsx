'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { 
  EyeIcon, 
  EyeSlashIcon, 
  ArrowRightIcon,
  ShieldCheckIcon,
  LockClosedIcon,
  CheckCircleIcon,
  CreditCardIcon,
} from '@heroicons/react/24/outline'
import { ShieldCheckIcon as ShieldCheckIconSolid, CreditCardIcon as CreditCardIconSolid, CheckCircleIcon as CheckCircleIconSolid } from '@heroicons/react/24/solid'

export default function AdminLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Please enter both email and password')
      return
    }

    setIsLoading(true)
    
    // Mock authentication - in real app, this would call an API
    setTimeout(() => {
      // For demo purposes, accept any email/password
      setIsLoading(false)
      // Store mock auth state
      localStorage.setItem('admin_authenticated', 'true')
      localStorage.setItem('admin_email', email)
      localStorage.setItem('admin_name', 'SocialPay')
      router.push('/admin/dashboard')
    }, 1000)
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-green-50 via-white to-brand-gold-50">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-64 h-64 bg-brand-green-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
          <div className="absolute top-32 right-20 w-64 h-64 bg-brand-gold-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-brand-green-300/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        </div>
      </div>
      {/* Centered Login Container */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Welcome to{' '}
              <span className="bg-gradient-to-r from-brand-green-600 to-brand-gold-500 bg-clip-text text-transparent">
                Social Pay
              </span>
            </h1>
            <p className="text-gray-600 text-sm">
              Admin Portal - Secure platform administration
            </p>
          </div>
          {/* Form Container */}
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6">
            <div className="text-center mb-6">
              <Link href="/admin/login" className="inline-block">
                <Image
                  src="/logo.png"
                  alt="Social Pay Logo"
                  width={200}
                  height={10}
                  className="object-contain mx-auto mb-4 cursor-pointer hover:opacity-80 transition-opacity"
                  priority
                />
              </Link>
              <h2 className="text-xl font-bold text-gray-900 mb-1">
                Welcome Back
              </h2>
              <p className="text-gray-600 text-sm">
                Sign in with your admin credentials
              </p>
            </div>
            {error && (
              <div className="mb-4 p-3 bg-red-50/80 backdrop-blur-sm border border-red-200/60 rounded-xl">
                <p className="text-red-600 text-sm font-medium text-center">{error}</p>
              </div>
            )}
            <form onSubmit={handleLogin} className="space-y-4" noValidate>
              <div className="space-y-3">
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white/60 backdrop-blur-sm border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm"
                    placeholder="admin@socialpay.et"
                  />
                </div>
                <div className="group">
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2.5 bg-white/60 backdrop-blur-sm border border-gray-200/60 rounded-xl focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-sm pr-10"
                      placeholder="Your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
                    >
                      {showPassword ? (
                        <EyeSlashIcon className="h-5 w-5" />
                      ) : (
                        <EyeIcon className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="submit"
                disabled={isLoading || !email || !password}
                className="group w-full bg-gradient-to-r from-brand-green-500 to-brand-gold-400 hover:from-brand-green-600 hover:to-brand-gold-500 text-white font-semibold py-2.5 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    <span>Signing in...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <span>Sign In</span>
                    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                )}
              </button>
            </form>
          </div>
          {/* Features Section */}
          <div className="mt-6 space-y-4">
            <div className="flex justify-center space-x-6 text-center">
              {[
                { icon: ShieldCheckIconSolid, text: 'Secure' },
                { icon: CreditCardIconSolid, text: 'Fast' },
                { icon: CheckCircleIconSolid, text: 'Trusted' }
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-brand-green-500 to-brand-gold-400 rounded-lg flex items-center justify-center mb-1">
                    <feature.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs text-gray-600 font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
