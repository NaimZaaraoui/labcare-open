'use client';

import React, { useState } from 'react';
import { Search, Bell, Menu, LogOut } from 'lucide-react';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export function Header({ onMobileMenuToggle }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/40 border-b border-white/20 backdrop-blur-xl">
      <div className="h-full px-6 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-600 hover:text-blue-600"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search patients, orders, tests... (Ctrl+K)"
              className="w-full pl-10 pr-4 py-2 bg-white/20 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all backdrop-blur-sm"
            />
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Notifications */}
          <button className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-white/10 rounded-lg transition-colors group">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse group-hover:bg-red-600"></span>
          </button>

          {/* Divider */}
          <div className="h-6 w-px bg-white/20"></div>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900">Dr. Sarah Johnson</p>
              <p className="text-xs text-slate-500">Lab Manager</p>
            </div>
            <button className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-sm text-white cursor-pointer hover:shadow-lg hover:shadow-blue-400/30 transition-all focus:outline-none focus:ring-2 focus:ring-blue-400/50">
              SJ
            </button>
            <button className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50/20 rounded-lg transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
