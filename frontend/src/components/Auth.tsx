import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { User } from '@supabase/supabase-js';

interface AuthProps {
  onLogin: (user: User) => void;
}

export default function Auth({ onLogin }: AuthProps) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState<boolean>(true)
  const [isResetPassword, setIsResetPassword] = useState<boolean>(false)
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)

  useEffect(() => {
    const mode = searchParams.get('mode')
    if (mode === 'register') {
      setIsLogin(false)
    }
  }, [searchParams])

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      if (isResetPassword) {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin + '/reset-password',
        })
        if (error) throw error
        setMessage('Password reset email sent! Check your inbox.')
      } else if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        if (data.user) {
          onLogin(data.user) // Notify parent component about the login
          navigate('/dashboard')
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name: name,
              full_name: name // Some apps use full_name instead
            }
          }
        })
        if (error) throw error
        if (data.user) {
          // Debug: Log what was stored
          console.log('User metadata:', data.user.user_metadata)
          
          if (data.user.email_confirmed_at) {
            onLogin(data.user) // Notify parent component about the signup
            navigate('/dashboard')
          } else {
            setMessage('Check your email for the confirmation link!')
          }
        }
      }
    } catch (error: any) {
      if (error.message === 'Invalid login credentials') {
        setError('Invalid email or password. Please check your credentials or sign up if you don\'t have an account.')
      } else {
        setError(error.message)
      }
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setError('')
    setMessage('')
    setName('')
    setEmail('')
    setPassword('')
  }

  const switchMode = (mode: 'login' | 'signup' | 'reset') => {
    resetForm()
    if (mode === 'reset') {
      setIsResetPassword(true)
      setIsLogin(false)
    } else if (mode === 'login') {
      setIsResetPassword(false)
      setIsLogin(true)
    } else {
      setIsResetPassword(false)
      setIsLogin(false)
    }
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center p-4 overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative">
      {/* Animated background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-pink-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 right-1/3 w-80 h-80 bg-blue-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,119,182,0))]"></div>

      {/* Animated grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      
      {/* Main Auth Card Container */}
      <div className="bg-white/8 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden relative max-w-5xl w-full z-10 border border-white/20">
        <div className="flex h-[550px]">
          {/* Left Side - Auth Form */}
          <div className="w-full md:w-1/2 px-6 md:px-8 py-8 md:py-12 flex flex-col justify-center bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl">
            <div className="w-full max-w-md mx-auto">
              {/* Logo */}
              <div className="mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <span className="text-white text-xl font-bold">FinalRAG</span>
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-1">
                  {isResetPassword ? 'Reset Password' : (isLogin ? 'Welcome Back!' : 'Create Account')}
                </h2>
                <p className="text-white/80 text-xs">
                  {isResetPassword ? 'Enter your email to receive a password reset link' : (isLogin ? 'Sign in to your account' : 'Join our community today')}
                </p>
              </div>

              <form onSubmit={handleAuth} className="space-y-3">
                {/* Name field for registration */}
                {!isLogin && !isResetPassword && (
                  <div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-pink-500 focus:bg-white/20 transition-all duration-200 text-white placeholder-white/50 text-sm font-medium"
                      placeholder="Full Name"
                    />
                  </div>
                )}

                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-pink-500 focus:bg-white/20 transition-all duration-200 text-white placeholder-white/50 text-sm font-medium"
                    placeholder="Email Address"
                  />
                </div>

                {/* Password field */}
                {!isResetPassword && (
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      className="w-full px-3 py-2.5 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-pink-500 focus:bg-white/20 transition-all duration-200 text-white placeholder-white/50 text-sm font-medium pr-10"
                      placeholder="Password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors duration-200"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {showPassword ? (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        )}
                      </svg>
                    </button>
                  </div>
                )}

                {isLogin && (
                  <div className="text-right pt-1">
                    <button
                      type="button"
                      onClick={() => switchMode('reset')}
                      className="text-xs text-pink-400 hover:text-pink-300 font-semibold transition-colors duration-200"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-3 py-2 rounded-lg text-xs font-medium backdrop-blur-sm">
                    {error}
                  </div>
                )}

                {/* Success Message */}
                {message && (
                  <div className="bg-green-500/20 border border-green-500/50 text-green-200 px-3 py-2 rounded-lg text-xs font-medium backdrop-blur-sm">
                    {message}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-2.5 px-4 rounded-lg font-semibold text-white transition-all duration-200 text-sm mt-4 ${loading
                    ? 'bg-gray-400 cursor-not-allowed opacity-50'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-md hover:shadow-lg transform hover:scale-105'
                    }`}
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Processing...</span>
                    </div>
                  ) : (
                    isResetPassword ? 'Send Reset Link' : (isLogin ? 'Sign In' : 'Create Account')
                  )}
                </button>
              </form>

              <div className="mt-4 relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/20"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white/80">or continue with</span>
                </div>
              </div>

              {/* Google Sign In Button */}
              <div className="mt-3">
                <button
                  type="button"
                  className="w-full flex items-center justify-center px-4 py-2 border-2 border-white/20 rounded-lg text-white hover:border-white/40 hover:bg-white/10 transition-all duration-200 font-semibold text-sm"
                >
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Sign in with Google
                </button>
              </div>

              {/* Navigation Links */}
              <div className="mt-4 text-center">
                {isResetPassword ? (
                  <div className="space-y-1.5">
                    <div>
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className="text-pink-400 hover:text-pink-300 font-semibold text-xs transition-colors"
                      >
                        ← Back to Sign In
                      </button>
                    </div>
                    <div className="text-white/60 text-xs">or</div>
                    <div>
                      <button
                        type="button"
                        onClick={() => switchMode('signup')}
                        className="text-pink-400 hover:text-pink-300 font-semibold text-xs transition-colors"
                      >
                        Create New Account
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-white/70 text-xs">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                      type="button"
                      onClick={() => switchMode(isLogin ? 'signup' : 'login')}
                      className="text-pink-400 hover:text-pink-300 font-semibold underline transition-colors"
                    >
                      {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Illustration (Part of the same card) */}
          <div className="hidden md:flex md:w-1/2 items-center justify-center p-8 bg-gradient-to-br from-purple-900 via-slate-900 to-slate-800 relative overflow-hidden">
            {/* Animated background blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-blue-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>

            {/* Illustration Container */}
            <div className="relative w-full h-auto max-w-lg z-10">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/20">
                
                {/* Decorative accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent rounded-t-3xl"></div>

                {/* Main content */}
                <div className="flex flex-col items-center justify-center text-center">
                  {/* Icon container with gradient background */}
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-lg opacity-50 animate-pulse"></div>
                    <div className="relative bg-gradient-to-br from-purple-500 to-pink-500 p-5 rounded-full">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Heading */}
                  <h3 className="text-3xl font-bold text-white mb-2 bg-gradient-to-r from-pink-200 to-purple-200 bg-clip-text text-transparent">
                    Powerful & Smart
                  </h3>
                  
                  {/* Description */}
                  <p className="text-white/70 text-sm leading-relaxed mb-8 max-w-xs">
                    Experience cutting-edge AI technology with military-grade security
                  </p>
                  
                  {/* Feature list */}
                  <div className="space-y-4 w-full mb-8">
                    <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-sm font-medium">Advanced AI Processing</span>
                    </div>
                    
                    <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-sm font-medium">Bank-Level Security</span>
                    </div>
                    
                    <div className="flex items-center justify-center gap-3 px-4 py-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition">
                      <div className="flex-shrink-0">
                        <svg className="w-5 h-5 text-pink-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-sm font-medium">Lightning-Fast Responses</span>
                    </div>
                  </div>

                  {/* Decorative bottom accent */}
                  <div className="flex gap-1 justify-center">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    <div className="w-2 h-2 bg-purple-500 rounded-full opacity-50"></div>
                    <div className="w-2 h-2 bg-blue-500 rounded-full opacity-30"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
