import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User } from '@supabase/supabase-js';

interface HomeProps {
  user: User | null;
}

export default function Home({ user }: HomeProps) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false)
  const navigate = useNavigate()

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      navigate('/auth')
    }
  }

  const handleLogin = () => {
    navigate('/auth')
  }

  const handleRegister = () => {
    navigate('/auth?mode=register')
  }

  const handleLogout = async () => {
    const { supabase } = await import('../lib/supabase')
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-purple-950 to-slate-900 relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob pointer-events-none"></div>
      <div className="fixed top-1/2 -left-48 w-96 h-96 bg-pink-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000 pointer-events-none"></div>
      <div className="fixed -bottom-8 right-1/3 w-80 h-80 bg-blue-600/20 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000 pointer-events-none"></div>
      {/* Navigation Bar */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">FinalRAG</h1>
              </div>
            </div>

            {/* Desktop Navigation - All moved to right */}
            <div className="hidden md:flex items-center space-x-8">
              {/* Navigation Links */}
              <div className="flex items-baseline space-x-8">
                <div className="relative">
                  <button className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center">
                    Services 
                    <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
                
                <a href="#features" className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  Features
                </a>
                
                <a href="#pricing" className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  Pricing
                </a>
                
                <a href="#contact" className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200">
                  Contact
                </a>
              </div>

              {/* Authentication Buttons */}
              <div className="flex items-center space-x-4">
                {user ? (
                  <>
                    <button 
                      onClick={handleLogout}
                      className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    >
                      Log out
                    </button>
                    <button
                      onClick={() => navigate('/dashboard')}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                    >
                      Dashboard
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={handleLogin}
                      className="text-white/70 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                    >
                      Sign in
                    </button>
                    <button
                      onClick={handleRegister}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"
                    >
                      Sign up
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white/70 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-pink-500"
              >
                <span className="sr-only">Open main menu</span>
                <svg className={`${isMenuOpen ? 'hidden' : 'block'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg className={`${isMenuOpen ? 'block' : 'hidden'} h-6 w-6`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-white/10 backdrop-blur-md border-t border-white/20`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#services" className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium">Services</a>
            <a href="#features" className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium">Features</a>
            <a href="#pricing" className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium">Pricing</a>
            <a href="#contact" className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium">Contact</a>
          </div>
          <div className="pt-4 pb-3 border-t border-white/20">
            <div className="px-2 space-y-1">
              {user ? (
                <>
                  <button
                    onClick={handleLogout}
                    className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                  >
                    Log out
                  </button>
                  <button
                    onClick={() => navigate('/dashboard')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                  >
                    Dashboard
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleLogin}
                    className="text-white/70 hover:text-white hover:bg-white/10 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                  >
                    Sign in
                  </button>
                  <button
                    onClick={handleRegister}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                  >
                    Sign up
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-6">
                <span className="block">Intelligent Document</span>
                <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Analysis with RAG</span>
              </h1>
              <p className="text-lg text-white/70 max-w-3xl mb-8 leading-relaxed">
                Upload your documents and engage in natural conversations powered by advanced AI. Get instant answers, extract insights, and understand your data like never before.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleGetStarted}
                  className="flex justify-center items-center px-8 py-4 border border-transparent text-base font-semibold rounded-lg text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                >
                  Get started free
                </button>
                <a
                  href="#features"
                  className="flex justify-center items-center px-8 py-4 border-2 border-white/30 text-base font-semibold rounded-lg text-white hover:border-white/50 hover:bg-white/10 transition-all duration-200"
                >
                  Learn more
                </a>
              </div>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="relative w-full max-w-md">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl opacity-30 blur-2xl"></div>
                <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20">
                  <div className="space-y-4">
                    <div className="h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded w-3/4 opacity-70"></div>
                    <div className="h-4 bg-white/20 rounded w-full"></div>
                    <div className="h-4 bg-white/20 rounded w-5/6"></div>
                    <div className="pt-4 space-y-3">
                      <div className="h-3 bg-white/10 rounded w-full"></div>
                      <div className="h-3 bg-white/10 rounded w-4/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="py-12 md:py-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Powerful Features for Document Analysis
            </h2>
            <p className="text-lg md:text-xl text-white/70">
              Everything you need to understand and interact with your documents using advanced AI technology.
            </p>
          </div>
          
          <div className="mt-8 md:mt-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {/* Feature 1 */}
              <div className="group p-6 md:p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-purple-400/50 hover:shadow-2xl transition-all duration-300">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">Multi-Format Upload</h3>
                <p className="text-white/70">
                  Upload PDFs, Word documents, and other file formats. Our AI instantly processes and indexes your content.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group p-6 md:p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-pink-400/50 hover:shadow-2xl transition-all duration-300">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-pink-500 to-purple-500 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">Conversational AI</h3>
                <p className="text-white/70">
                  Ask natural questions and get intelligent, context-aware responses about your documents instantly.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group p-6 md:p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 hover:border-blue-400/50 hover:shadow-2xl transition-all duration-300">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">Smart Insights</h3>
                <p className="text-white/70">
                  Automatically extract key information, identify trends, and uncover actionable insights from your data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg md:text-xl text-white/70">
              Choose the perfect plan for your document analysis needs.
            </p>
          </div>
          
          <div className="mt-8 md:mt-12 grid grid-cols-1 gap-6 md:gap-8 md:grid-cols-3">
            {/* Free Plan */}
            <div className="relative rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 shadow-lg hover:shadow-2xl hover:border-white/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-2">Starter</h3>
              <p className="text-white/60 text-sm mb-6">Perfect for trying out</p>
              <p className="mb-6">
                <span className="text-5xl font-bold text-white">$0</span>
                <span className="text-white/60 ml-2">/month</span>
              </p>
              <button
                onClick={handleGetStarted}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-white/20 hover:bg-white/30 transition-colors duration-200 mb-8"
              >
                Start Free
              </button>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>5 document uploads/month</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>50 AI queries/month</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Basic document types</span>
                </li>
              </ul>
            </div>
            
            {/* Pro Plan */}
            <div className="relative rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border-2 border-purple-400/50 p-6 md:p-8 shadow-2xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <div className="absolute top-0 right-6 transform -translate-y-1/2">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                  Most Popular
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
              <p className="text-white/70 text-sm mb-6">For professionals & teams</p>
              <p className="mb-6">
                <span className="text-5xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">$29</span>
                <span className="text-white/60 ml-2">/month</span>
              </p>
              <button
                onClick={handleGetStarted}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 transition-all duration-200 mb-8 shadow-lg"
              >
                Start Free Trial
              </button>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>50 document uploads/month</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Unlimited AI queries</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Advanced document types</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>90-day chat history</span>
                </li>
              </ul>
            </div>
            
            {/* Enterprise Plan */}
            <div className="relative rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 shadow-lg hover:shadow-2xl hover:border-white/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
              <p className="text-white/60 text-sm mb-6">For large organizations</p>
              <p className="mb-6">
                <span className="text-5xl font-bold text-white">$99</span>
                <span className="text-white/60 ml-2">/month</span>
              </p>
              <button
                onClick={handleGetStarted}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-white/20 hover:bg-white/30 transition-colors duration-200 mb-8"
              >
                Contact Sales
              </button>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Unlimited everything</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>All document types</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>1-year chat history</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 text-pink-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Priority support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Get in touch
            </h2>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/70 mx-auto">
              Have questions? We're here to help.
            </p>
          </div>
          
          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            <div>
              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white">
                    Name
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="py-3 px-4 block w-full shadow-sm bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white">
                    Email
                  </label>
                  <div className="mt-1">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="py-3 px-4 block w-full shadow-sm bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white">
                    Message
                  </label>
                  <div className="mt-1">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="py-3 px-4 block w-full shadow-sm bg-white/10 border border-white/20 rounded-md text-white placeholder-white/50 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                    ></textarea>
                  </div>
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full inline-flex justify-center py-3 px-6 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
            
            <div>
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg p-6 md:p-8 h-full">
                <h3 className="text-lg font-medium text-white mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="ml-3 text-white">
                      <p className="text-sm text-white/70">Email</p>
                      <p className="text-base font-medium">info@finalrag.example.com</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div className="ml-3 text-white">
                      <p className="text-sm text-white/70">Phone</p>
                      <p className="text-base font-medium">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-6 w-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="ml-3 text-white">
                      <p className="text-sm text-white/70">Address</p>
                      <p className="text-base font-medium">123 AI Avenue, San Francisco, CA 94103</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md border-t border-white/20 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-medium">FinalRAG</h3>
              <p className="mt-2 text-white/60 text-sm">
                Document analysis with conversational AI
              </p>
            </div>
            
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider">Solutions</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Document Analysis</a></li>
                <li><a href="#" className="text-white/60 hover:text-white text-sm">AI Assistant</a></li>
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Data Extraction</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider">Resources</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Documentation</a></li>
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Blog</a></li>
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-sm font-medium uppercase tracking-wider">Legal</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Privacy Policy</a></li>
                <li><a href="#" className="text-white/60 hover:text-white text-sm">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/60 text-sm">
              © 2025 FinalRAG. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/40 hover:text-white/60">
                <span className="sr-only">Twitter</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white/60">
                <span className="sr-only">GitHub</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white/60">
                <span className="sr-only">LinkedIn</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
