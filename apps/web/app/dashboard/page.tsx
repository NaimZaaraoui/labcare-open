'use client';

import React from 'react';
import {
  Activity,
  TrendingUp,
  Clock,
  AlertTriangle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  FlaskConical,
  Users,
  FileText,
  Package,
  ChevronRight,
  Plus,
  UserPlus,
  ClipboardList,
  TestTube2,
  Sun,
  Sunrise,
  Moon,
} from 'lucide-react';
import Link from 'next/link';

// Get greeting based on time of day
function getGreeting(): { text: string; icon: React.ElementType } {
  const hour = new Date().getHours();
  if (hour < 12) return { text: 'Good morning', icon: Sunrise };
  if (hour < 18) return { text: 'Good afternoon', icon: Sun };
  return { text: 'Good evening', icon: Moon };
}

// Quick Actions
const quickActions = [
  { name: 'New Analysis', href: '/dashboard/analyses/new', icon: Plus, color: 'from-[#00B5CC] to-[#0099AA]', description: 'Create order' },
  { name: 'Add Patient', href: '/dashboard/patients/new', icon: UserPlus, color: 'from-blue-500 to-blue-600', description: 'Register new' },
  { name: 'Enter Results', href: '/dashboard/results', icon: ClipboardList, color: 'from-green-500 to-green-600', description: 'Pending entry' },
  { name: 'QC Entry', href: '/dashboard/qc', icon: TestTube2, color: 'from-orange-500 to-orange-600', description: 'Daily QC' },
];

// KPI Data
const stats = [
  {
    name: 'Today\'s Analyses',
    value: '147',
    change: '+12%',
    trend: 'up',
    icon: FlaskConical,
    color: 'teal',
  },
  {
    name: 'Pending Results',
    value: '23',
    change: '-5%',
    trend: 'down',
    icon: Clock,
    color: 'orange',
  },
  {
    name: 'Patients Today',
    value: '64',
    change: '+8%',
    trend: 'up',
    icon: Users,
    color: 'blue',
  },
  {
    name: 'QC Alerts',
    value: '2',
    change: 'Action needed',
    trend: 'alert',
    icon: AlertTriangle,
    color: 'red',
  },
];

// Recent Analyses
const recentAnalyses = [
  { id: 'ORD-2024-00147', patient: 'Ahmed Ben Salem', tests: ['CBC', 'Glucose'], status: 'completed', time: '14:23', urgent: true },
  { id: 'ORD-2024-00146', patient: 'Fatima Trabelsi', tests: ['Creatinine', 'Urea'], status: 'in_progress', time: '13:45', urgent: false },
  { id: 'ORD-2024-00145', patient: 'Mohamed Ali', tests: ['Cholesterol'], status: 'validated', time: '12:18', urgent: false },
  { id: 'ORD-2024-00144', patient: 'Sara Mansour', tests: ['CBC'], status: 'pending', time: '11:52', urgent: true },
  { id: 'ORD-2024-00143', patient: 'Karim Bouaziz', tests: ['Glucose', 'HbA1c'], status: 'completed', time: '10:15', urgent: false },
];

// QC Alerts
const qcAlerts = [
  { test: 'Glucose', level: 'Level 2', value: 105.2, rule: '1-2s', status: 'warning', time: '10:30' },
  { test: 'Creatinine', level: 'Level 1', value: 1.45, rule: '2-2s', status: 'critical', time: '09:15' },
];

// Low Stock
const lowStock = [
  { name: 'CBC Reagent Kit', current: 15, minimum: 20, unit: 'tests' },
  { name: 'Blood Tubes (EDTA)', current: 45, minimum: 100, unit: 'pcs' },
  { name: 'Latex Gloves (M)', current: 2, minimum: 5, unit: 'boxes' },
];

export default function DashboardPage() {
  const greeting = getGreeting();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed': return { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', label: 'Completed' };
      case 'validated': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', label: 'Validated' };
      case 'in_progress': return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', label: 'In Progress' };
      case 'pending': return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', label: 'Pending' };
      default: return { bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200', label: status };
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header with Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <greeting.icon className="w-5 h-5 text-[#00B5CC]" />
            <span className="text-sm font-medium text-[#00B5CC]">{greeting.text}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, Dr. Sarah 👋</h1>
          <p className="text-gray-500 mt-1">Here's what's happening in your lab today.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span className="font-mono">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {quickActions.map((action) => (
          <Link
            key={action.name}
            href={action.href}
            className="group relative bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
            <div className="relative z-10">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 group-hover:bg-white/20 transition-colors shadow-lg`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <p className="font-semibold text-gray-900 group-hover:text-white transition-colors">{action.name}</p>
              <p className="text-xs text-gray-500 group-hover:text-white/80 transition-colors">{action.description}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const colorStyles = {
            teal: { bg: 'bg-[#00B5CC]/10', icon: 'text-[#00B5CC]', iconBg: 'bg-[#00B5CC]' },
            orange: { bg: 'bg-orange-50', icon: 'text-orange-500', iconBg: 'bg-orange-500' },
            blue: { bg: 'bg-blue-50', icon: 'text-blue-500', iconBg: 'bg-blue-500' },
            red: { bg: 'bg-red-50', icon: 'text-red-500', iconBg: 'bg-red-500' },
          }[stat.color] || { bg: 'bg-gray-50', icon: 'text-gray-500', iconBg: 'bg-gray-500' };

          return (
            <div
              key={stat.name}
              className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl ${colorStyles.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${colorStyles.icon}`} />
                </div>
                {stat.trend === 'up' && (
                  <div className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded-lg">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                  </div>
                )}
                {stat.trend === 'down' && (
                  <div className="flex items-center gap-1 text-green-600 text-xs font-semibold bg-green-50 px-2 py-1 rounded-lg">
                    <ArrowDownRight className="w-3 h-3" />
                    {stat.change}
                  </div>
                )}
                {stat.trend === 'alert' && (
                  <div className="text-red-500 text-xs font-semibold bg-red-50 px-2 py-1 rounded-lg">
                    {stat.change}
                  </div>
                )}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.name}</div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Analyses */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Recent Analyses</h2>
            <Link href="/dashboard/analyses" className="text-sm text-[#00B5CC] font-medium hover:text-[#0099AA] flex items-center gap-1">
              View all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="divide-y divide-gray-50">
            {recentAnalyses.map((analysis) => {
              const statusBadge = getStatusBadge(analysis.status);
              return (
                <div key={analysis.id} className="px-5 py-4 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                        <FlaskConical className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#00B5CC]">{analysis.id}</span>
                          {analysis.urgent && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-100 text-red-600 rounded animate-pulse">URGENT</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{analysis.patient}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex gap-1.5">
                        {analysis.tests.map((test) => (
                          <span key={test} className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg">
                            {test}
                          </span>
                        ))}
                      </div>
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${statusBadge.bg} ${statusBadge.text} border ${statusBadge.border}`}>
                        {statusBadge.label}
                      </span>
                      <span className="text-xs text-gray-400 font-mono w-12 text-right">{analysis.time}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* QC Alerts */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500" />
                <h2 className="font-semibold text-gray-900">QC Alerts</h2>
              </div>
              <span className="px-2 py-1 text-xs font-bold bg-orange-100 text-orange-600 rounded-lg">{qcAlerts.length}</span>
            </div>
            <div className="p-4 space-y-3">
              {qcAlerts.map((alert, idx) => (
                <div key={idx} className={`p-3 rounded-xl border ${alert.status === 'critical' ? 'bg-red-50 border-red-100' : 'bg-orange-50 border-orange-100'}`}>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className={`font-semibold text-sm ${alert.status === 'critical' ? 'text-red-700' : 'text-orange-700'}`}>{alert.test}</p>
                      <p className="text-xs text-gray-500">{alert.level} • Rule {alert.rule}</p>
                    </div>
                    <span className="text-xs text-gray-400">{alert.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-mono">Value: {alert.value}</span>
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${alert.status === 'critical' ? 'bg-red-200 text-red-800' : 'bg-orange-200 text-orange-800'}`}>
                      {alert.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Low Stock */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-red-500" />
                <h2 className="font-semibold text-gray-900">Low Stock</h2>
              </div>
              <Link href="/dashboard/inventory" className="text-sm text-[#00B5CC] font-medium hover:text-[#0099AA]">
                View
              </Link>
            </div>
            <div className="p-4 space-y-3">
              {lowStock.map((item, idx) => {
                const percentage = (item.current / item.minimum) * 100;
                return (
                  <div key={idx} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-700 font-medium">{item.name}</span>
                      <span className="text-red-500 font-mono font-semibold">{item.current}/{item.minimum}</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full transition-all"
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}