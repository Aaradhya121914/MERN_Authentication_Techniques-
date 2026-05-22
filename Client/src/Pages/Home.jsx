import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'
import Navbar from '../Components/Navbar'

const Home = () => {
  const { isAuthenticated, user, loading } = useAuth()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    setIsLoggedIn(isAuthenticated)
  }, [isAuthenticated])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Navbar */}
      <Navbar />
      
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
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4">Secure Authentication</h2>
                <p className="text-lg text-white/80">Advanced security with modern technology</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Content */}
        <div className="flex-1 lg:w-3/5 flex items-center justify-center p-8">
          <div className="w-full max-w-2xl">
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-green-500 rounded-full mr-3"></div>
                <h1 className="text-3xl font-bold text-white">MERN Auth</h1>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                {isLoggedIn ? 'Welcome Back!' : 'Join MERN Auth'}
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                {isLoggedIn 
                  ? 'You are successfully logged in to your secure dashboard'
                  : 'Secure authentication system with email verification and password reset functionality'
                }
              </p>
            </div>

            {/* User Status */}
            {isLoggedIn ? (
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 mb-8">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Dashboard Access</h3>
                    <p className="text-gray-300">Your account is verified and secure</p>
                  </div>
                </div>
                <Link 
                  to="/logout"
                  className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Logout
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link 
                    to="/login"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold text-center transition-colors duration-200"
                  >
                    Sign In
                  </Link>
                  <Link 
                    to="/register"
                    className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-4 rounded-lg font-semibold text-center border border-gray-600 transition-colors duration-200"
                  >
                    Join Now
                  </Link>
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-white">Email Verification</h3>
                    </div>
                    <p className="text-gray-300 text-sm">Secure account verification through email OTP</p>
                  </div>

                  <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-semibold text-white">Password Reset</h3>
                    </div>
                    <p className="text-gray-300 text-sm">Secure password recovery with OTP verification</p>
                  </div>
                </div>
              </div>
            )}

            {/* Additional Info */}
            <div className="mt-8 p-4 bg-gray-800 rounded-lg border border-gray-700">
              <p className="text-gray-300 text-sm">
                Please read our privacy statement to understand how we plan to use your personal information.{' '}
                <a href="#" className="text-green-400 hover:text-green-300 underline">privacy statement</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
