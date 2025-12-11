'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, FlaskConical, Shield, Zap } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      router.push('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Left Side - Branding & Visual */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative bg-gradient-to-br from-[#00B5CC] via-[#00A3B8] to-[#0891A3] p-12 flex-col justify-between">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 -right-32 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
          
          {/* DNA Helix Pattern */}
          <svg className="absolute right-0 top-0 h-full opacity-[0.08]" viewBox="0 0 200 800" fill="none">
            <path d="M100 0 Q150 100 100 200 Q50 300 100 400 Q150 500 100 600 Q50 700 100 800" stroke="white" strokeWidth="2" fill="none"/>
            <path d="M100 0 Q50 100 100 200 Q150 300 100 400 Q50 500 100 600 Q150 700 100 800" stroke="white" strokeWidth="2" fill="none"/>
            {[0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750].map((y, i) => (
              <line key={i} x1="60" y1={y} x2="140" y2={y} stroke="white" strokeWidth="1" opacity="0.5"/>
            ))}
          </svg>
        </div>
        
        {/* Logo & Title */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">LabCare</span>
          </div>
          <p className="text-white/70 text-sm font-medium ml-1">Open Laboratory Information System</p>
        </div>
        
        {/* Feature Highlights */}
        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight">
            Next-Generation<br />Lab Management
          </h2>
          <p className="text-white/80 text-lg max-w-md leading-relaxed">
            Streamline your laboratory workflows with a modern, intuitive platform designed for healthcare professionals.
          </p>
          
          <div className="flex flex-col gap-4 pt-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">Real-time Results</p>
                <p className="text-white/60 text-sm">Instant updates across all devices</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-semibold">HIPAA Compliant</p>
                <p className="text-white/60 text-sm">Enterprise-grade security</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Stats */}
        <div className="relative z-10 flex gap-12">
          <div>
            <p className="text-3xl font-bold text-white">50K+</p>
            <p className="text-white/60 text-sm">Tests processed daily</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">99.9%</p>
            <p className="text-white/60 text-sm">System uptime</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">24/7</p>
            <p className="text-white/60 text-sm">Support available</p>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-[#FAFBFC]">
        {/* Mobile Logo */}
        <div className="lg:hidden mb-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#00B5CC] to-[#0891A3] rounded-2xl mb-4 shadow-lg shadow-[#00B5CC]/25">
            <FlaskConical className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">LabCare</h1>
          <p className="text-sm text-gray-500 mt-1">Laboratory Information System</p>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-[400px]">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-500">Enter your credentials to access your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                Email address
              </label>
              <div className={`relative rounded-xl transition-all duration-200 ${focusedField === 'email' ? 'ring-2 ring-[#00B5CC]/30' : ''}`}>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="you@hospital.org"
                  autoComplete="email"
                  className={`w-full h-[52px] px-4 text-[15px] bg-white border-2 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none transition-colors ${
                    focusedField === 'email' ? 'border-[#00B5CC]' : 'border-gray-200 hover:border-gray-300'
                  }`}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                  Password
                </label>
                <button type="button" className="text-sm text-[#00B5CC] hover:text-[#0099AA] font-medium transition-colors">
                  Forgot?
                </button>
              </div>
              <div className={`relative rounded-xl transition-all duration-200 ${focusedField === 'password' ? 'ring-2 ring-[#00B5CC]/30' : ''}`}>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className={`w-full h-[52px] px-4 pr-12 text-[15px] bg-white border-2 rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none transition-colors ${
                    focusedField === 'password' ? 'border-[#00B5CC]' : 'border-gray-200 hover:border-gray-300'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isLoading || !email || !password}
              className="w-full h-[52px] bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-[15px] font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#00B5CC]/50 focus:ring-offset-2 shadow-lg shadow-[#00B5CC]/25 hover:shadow-xl hover:shadow-[#00B5CC]/30 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              {isLoading ? (
                <span className="inline-flex items-center gap-2">
                  <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">Demo Access</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Demo Buttons */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                setEmail('admin@lab.tn');
                setPassword('demo');
              }}
              className="flex-1 h-11 text-sm font-medium text-gray-600 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              👨‍💼 Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail('tech@lab.tn');
                setPassword('demo');
              }}
              className="flex-1 h-11 text-sm font-medium text-gray-600 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all"
            >
              🔬 Technician
            </button>
          </div>

          {/* Footer */}
          <p className="mt-10 text-center text-xs text-gray-400">
            © 2025 LabCare LIMS • Version 1.0.0 • Open Source
          </p>
        </div>
      </div>
    </div>
  );
}