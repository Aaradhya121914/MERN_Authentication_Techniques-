import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NewLogout = () => {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [logoutSuccess, setLogoutSuccess] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    // Check if user is already logged out
    const token = localStorage.getItem('token')
    if (!token) {
      setLogoutSuccess(true)
    }
  }, [])

  const handleLogout = async () => {
    setIsLoggingOut(true)
    
    try {
      const token = localStorage.getItem('token')
      
      if (token) {
        // Call logout API
        const response = await fetch('http://localhost:5000/api/auth/logout', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        })
        
        if (response.ok) {
          // Clear local storage
          localStorage.removeItem('token')
          setLogoutSuccess(true)
          
          // Redirect to login after 2 seconds
          setTimeout(() => {
            navigate('/new-login')
          }, 2000)
        } else {
          // Even if API fails, clear local storage
          localStorage.removeItem('token')
          setLogoutSuccess(true)
          setTimeout(() => {
            navigate('/new-login')
          }, 2000)
        }
      } else {
        setLogoutSuccess(true)
        setTimeout(() => {
          navigate('/new-login')
        }, 2000)
      }
    } catch (error) {
      // Even if API fails, clear local storage
      localStorage.removeItem('token')
      setLogoutSuccess(true)
      setTimeout(() => {
        navigate('/new-login')
      }, 2000)
    } finally {
      setIsLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image - Modern cityscape/corporate environment */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-gray-900/70 to-zinc-900/80"></div>
      </div>
      
      {/* Logout Form */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-white/15 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 text-center hover:bg-white/20 transition-all duration-300">
          {/* Header */}
          <div className="mb-8">
            <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center shadow-lg transition-all duration-500 ${
              logoutSuccess 
                ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                : 'bg-gradient-to-r from-red-500 to-rose-600'
            }`}>
              {logoutSuccess ? (
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              )}
            </div>
            <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">
              {logoutSuccess ? 'Successfully Signed Out' : 'Sign Out'}
            </h1>
            <p className="text-white/90 text-lg leading-relaxed">
              {logoutSuccess 
                ? 'Thank you for using our platform. You have been securely logged out.' 
                : 'Are you sure you want to sign out of your account?'
              }
            </p>
          </div>

          {!logoutSuccess ? (
            <>
              {/* Warning Message */}
              <div className="bg-amber-500/20 border border-amber-400/50 rounded-xl p-4 mb-6 backdrop-blur-sm">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 text-amber-300 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <p className="text-amber-200 text-sm font-medium">
                  You will be redirected to the login page after signing out
                </p>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full bg-gradient-to-r from-red-600 via-rose-600 to-pink-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-red-700 hover:via-rose-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mb-4 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                {isLoggingOut ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                    Signing Out...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Confirm Sign Out
                  </div>
                )}
              </button>

              {/* Cancel Button */}
              <Link 
                to="/"
                className="block w-full bg-white/10 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 border border-white/30 hover:border-white/50"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </div>
              </Link>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="bg-green-500/20 border border-green-400/50 rounded-xl p-6 mb-6 backdrop-blur-sm">
                <div className="flex items-center justify-center mb-3">
                  <div className="w-12 h-12 bg-green-500/30 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <p className="text-green-200 text-lg font-semibold mb-2">
                  Logout Successful
                </p>
                <p className="text-green-300 text-sm">
                  Redirecting to login page in a moment...
                </p>
              </div>

              {/* Manual redirect link */}
              <Link 
                to="/new-login"
                className="block w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                <div className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Go to Login Page
                </div>
              </Link>

              {/* Additional Options */}
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="text-white/80 text-sm mb-4">
                  Need to access your account again?
                </div>
                <div className="flex space-x-3">
                  <Link 
                    to="/register"
                    className="flex-1 text-center bg-white/10 text-white py-3 px-4 rounded-lg font-medium hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 text-sm border border-white/20"
                  >
                    Create Account
                  </Link>
                  <Link 
                    to="/reset-password"
                    className="flex-1 text-center bg-white/10 text-white py-3 px-4 rounded-lg font-medium hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200 text-sm border border-white/20"
                  >
                    Reset Password
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default NewLogout