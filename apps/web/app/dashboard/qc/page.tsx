'use client';

import React, { useState } from 'react';
import {
  Plus,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  Calendar,
  Package,
} from 'lucide-react';
import { QCEntryModal } from '@/components/qc/QCEntryModal';
import { LeveyJenningsChart } from '@/components/qc/LeveyJenningsChart';

// Mock QC data
const mockQCData = {
  glucose: [
    { date: '2024-12-01', value: 98.5, mean: 100, sd: 3, zScore: -0.5, status: 'ACCEPTED' as const },
    { date: '2024-12-02', value: 102.1, mean: 100, sd: 3, zScore: 0.7, status: 'ACCEPTED' as const },
    { date: '2024-12-03', value: 105.2, mean: 100, sd: 3, zScore: 1.73, status: 'WARNING' as const },
    { date: '2024-12-04', value: 99.8, mean: 100, sd: 3, zScore: -0.07, status: 'ACCEPTED' as const },
    { date: '2024-12-05', value: 101.5, mean: 100, sd: 3, zScore: 0.5, status: 'ACCEPTED' as const },
    { date: '2024-12-06', value: 97.2, mean: 100, sd: 3, zScore: -0.93, status: 'ACCEPTED' as const },
  ],
};

const mockControlLots = [
  {
    id: 1,
    test: 'Glucose',
    lotNumber: 'L2024-023',
    level: 'Level 2',
    targetMean: 100.0,
    targetSD: 3.0,
    openedDate: '2024-11-01',
    expiryDate: '2025-01-31',
    measurementsCount: 45,
    isActive: true,
  },
  {
    id: 2,
    test: 'Creatinine',
    lotNumber: 'L2024-015',
    level: 'Level 2',
    targetMean: 1.2,
    targetSD: 0.08,
    openedDate: '2024-10-15',
    expiryDate: '2025-02-15',
    measurementsCount: 62,
    isActive: true,
  },
  {
    id: 3,
    test: 'Cholesterol',
    lotNumber: 'L2024-019',
    level: 'Level 2',
    targetMean: 180.0,
    targetSD: 8.0,
    openedDate: '2024-11-10',
    expiryDate: '2025-03-10',
    measurementsCount: 28,
    isActive: true,
  },
];

const recentAlerts = [
  {
    date: '2024-12-06',
    time: '10:30',
    test: 'Glucose',
    level: 'Level 2',
    value: 105.2,
    rule: '1-2s',
    status: 'warning',
  },
];

export default function QCPage() {
  const [selectedTest, setSelectedTest] = useState('glucose');
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'overview' | 'charts' | 'lots'>('overview');

  const stats = {
    totalMeasurements: 47,
    accepted: 45,
    warnings: 1,
    rejected: 1,
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Quality Control</h1>
            <p className="text-gray-500 mt-1">Monitor and manage QC measurements</p>
          </div>
          <button
            onClick={() => setIsEntryModalOpen(true)}
            className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New QC Entry
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#00B5CC]/10 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-[#00B5CC]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#00B5CC]">{stats.totalMeasurements}</div>
                <div className="text-sm text-gray-500">Today's Measurements</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{stats.accepted}</div>
                <div className="text-sm text-gray-500">Accepted</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-500">{stats.warnings}</div>
                <div className="text-sm text-gray-500">Warnings</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-500">{stats.rejected}</div>
                <div className="text-sm text-gray-500">Rejected</div>
              </div>
            </div>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 p-1.5 flex gap-1.5">
          {[
            { key: 'overview', label: 'Overview', icon: BarChart3 },
            { key: 'charts', label: 'L-J Charts', icon: TrendingUp },
            { key: 'lots', label: 'Control Lots', icon: Package },
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => setViewMode(mode.key as any)}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                viewMode === mode.key
                  ? 'bg-gradient-to-r from-[#00B5CC] to-[#0099AA] text-white shadow-lg shadow-[#00B5CC]/20'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <mode.icon className="w-4 h-4" />
              {mode.label}
            </button>
          ))}
        </div>

        {/* Overview Mode */}
        {viewMode === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Alerts */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                  <h3 className="font-semibold text-gray-900">Recent Alerts</h3>
                </div>
                <span className="px-2.5 py-1 text-xs font-bold bg-orange-100 text-orange-600 rounded-lg">{recentAlerts.length}</span>
              </div>
              <div className="p-5">
                {recentAlerts.length > 0 ? (
                  <div className="space-y-3">
                    {recentAlerts.map((alert, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-orange-50 border border-orange-100 rounded-xl"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="font-semibold text-orange-700 mb-1">{alert.test}</div>
                            <div className="text-xs text-orange-600">
                              {alert.level} • Rule: {alert.rule}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs text-gray-500">{alert.date}</div>
                            <div className="text-xs text-gray-500 font-mono">{alert.time}</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-700">
                            Measured: <span className="font-mono font-semibold">{alert.value}</span>
                          </div>
                          <span className="px-2.5 py-1 text-xs font-bold bg-orange-200 text-orange-800 rounded-lg uppercase">{alert.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-400 text-sm">
                    No QC alerts today ✓
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <h3 className="text-sm font-semibold text-gray-900">Active Control Lots</h3>
                </div>
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {mockControlLots.filter((l) => l.isActive).length}
                </div>
                <div className="text-sm text-gray-500">Currently in use</div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-blue-600" />
                  <h3 className="text-sm font-semibold text-gray-900">This Month</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Measurements</span>
                    <span className="font-mono font-semibold text-gray-900">1,247</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Acceptance Rate</span>
                    <span className="font-mono font-semibold text-green-600">98.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Charts Mode */}
        {viewMode === 'charts' && (
          <div className="space-y-6">
            {/* Test Selector */}
            <div className="bg-white rounded-2xl border border-gray-100 p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Test
              </label>
              <select
                value={selectedTest}
                onChange={(e) => setSelectedTest(e.target.value)}
                className="h-11 px-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-700 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
              >
                <option value="glucose">Glucose</option>
                <option value="creatinine">Creatinine</option>
                <option value="cholesterol">Cholesterol</option>
              </select>
            </div>

            {/* Levey-Jennings Chart */}
            <LeveyJenningsChart data={mockQCData[selectedTest as keyof typeof mockQCData]} testName="Glucose" />
          </div>
        )}

        {/* Control Lots Mode */}
        {viewMode === 'lots' && (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-gray-900">Control Lots</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Test</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Lot Number</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Level</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Target Mean ± SD</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Measurements</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Expiry</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockControlLots.map((lot) => (
                    <tr key={lot.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-4 font-medium text-gray-900">{lot.test}</td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-sm text-[#00B5CC] bg-[#00B5CC]/10 px-2.5 py-1 rounded-lg">
                          {lot.lotNumber}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-600">{lot.level}</td>
                      <td className="px-5 py-4">
                        <span className="font-mono text-gray-700">
                          {lot.targetMean} ± {lot.targetSD}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-mono text-gray-700 tabular-nums">{lot.measurementsCount}</td>
                      <td className="px-5 py-4 font-mono text-sm text-gray-500">{lot.expiryDate}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${lot.isActive ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                          {lot.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* QC Entry Modal */}
      <QCEntryModal isOpen={isEntryModalOpen} onClose={() => setIsEntryModalOpen(false)} />
    </>
  );
}