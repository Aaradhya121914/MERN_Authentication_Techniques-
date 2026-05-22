import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

const EmailVerify = () => {
  const { sendVerifyOtp, verifyEmail, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [userId, setUserId] = useState('')
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)

  useEffect(() => {
    // अगर user already authenticated है तो home page पर redirect करना
    if (isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  const handleSendOtp = async () => {
    if (!userId.trim()) {
      setErrors({ userId: 'User ID is required' })
      return
    }

    setIsLoading(true)
    try {
      const result = await sendVerifyOtp(userId)
      if (result.success) {
        setOtpSent(true)
        setErrors({})
      } else {
        setErrors({ submit: result.message })
      }
    } catch (error) {
      setErrors({ submit: 'Failed to send OTP' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    
    if (!otp.trim()) {
      setErrors({ otp: 'OTP is required' })
      return
    }

    setIsLoading(true)
    try {
      const result = await verifyEmail(userId, otp)
      if (result.success) {
        navigate('/login')
      } else {
        setErrors({ submit: result.message })
      }
    } catch (error) {
      setErrors({ submit: 'Verification failed' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navbar */}
      <nav className="bg-gray-900 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-green-500 rounded-full mr-3"></div>
              <Link to="/" className="text-xl font-bold text-white hover:text-green-400 transition-colors duration-200">
                MERN Auth
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex min-h-screen">
        {/* Left Section - Image */}
        <div className="hidden lg:flex lg:w-2/5 relative">
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80')`
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4">Email Verification</h2>
                <p className="text-lg text-white/80">Secure your account with email verification</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Email Verification Form */}
        <div className="flex-1 lg:w-3/5 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-full mr-3"></div>
                <h1 className="text-2xl font-bold text-white">MERN Auth</h1>
              </div>
              <h2 className="text-3xl font-bold text-white mb-2">Email Verification</h2>
              <p className="text-gray-300">Verify your email address to complete registration</p>
            </div>

            {/* Email Verification Form */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-8">
              {!otpSent ? (
                // User ID Input Form
                <div className="space-y-6">
                  <div>
                    <label htmlFor="userId" className="block text-sm font-medium text-white mb-2">
                      User ID
                    </label>
                    <input
                      type="text"
                      id="userId"
                      value={userId}
                      onChange={(e) => setUserId(e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                        errors.userId ? 'border-red-400' : ''
                      }`}
                      placeholder="Enter your User ID"
                    />
                    {errors.userId && (
                      <p className="mt-1 text-sm text-red-400">{errors.userId}</p>
                    )}
                  </div>

                  {errors.submit && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                      <p className="text-red-400 text-sm">{errors.submit}</p>
                    </div>
                  )}

                  <button
                    onClick={handleSendOtp}
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Sending OTP...
                      </div>
                    ) : (
                      'Send Verification OTP'
                    )}
                  </button>
                </div>
              ) : (
                // OTP Verification Form
                <form onSubmit={handleVerifyOtp} className="space-y-6">
                  <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-white mb-2">
                      Verification OTP
                    </label>
                    <input
                      type="text"
                      id="otp"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className={`w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 ${
                        errors.otp ? 'border-red-400' : ''
                      }`}
                      placeholder="Enter 6-digit OTP"
                      maxLength="6"
                    />
                    {errors.otp && (
                      <p className="mt-1 text-sm text-red-400">{errors.otp}</p>
                    )}
                  </div>

                  {errors.submit && (
                    <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3">
                      <p className="text-red-400 text-sm">{errors.submit}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-4 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Verifying...
                      </div>
                    ) : (
                      'Verify Email'
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOtpSent(false)}
                    className="w-full text-gray-300 hover:text-white text-sm transition-colors duration-200"
                  >
                    Back to User ID
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmailVerify
