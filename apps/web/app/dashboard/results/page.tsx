'use client';

import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Eye, Edit2, Clock, AlertTriangle, CheckCircle, FlaskConical } from 'lucide-react';
import { ResultEntryModal } from '@/components/results/ResultEntryModal';

// Mock pending analyses
const mockPendingAnalyses = [
  {
    id: 1,
    orderNumber: 'ORD-2024-00147',
    patient: { name: 'Ahmed Ben Salem', fileNumber: 'P-2024-001', age: 46, gender: 'MALE' },
    tests: [
      { code: 'CBC', name: 'Complete Blood Count', hasResults: false },
      { code: 'GLU', name: 'Glucose', hasResults: false },
    ],
    isUrgent: true,
    receivedDate: '2024-12-06',
    receivedTime: '14:23',
  },
  {
    id: 2,
    orderNumber: 'ORD-2024-00146',
    patient: { name: 'Fatima Trabelsi', fileNumber: 'P-2024-002', age: 32, gender: 'FEMALE' },
    tests: [
      { code: 'CREA', name: 'Creatinine', hasResults: true },
      { code: 'UREA', name: 'Urea', hasResults: false },
    ],
    isUrgent: false,
    receivedDate: '2024-12-06',
    receivedTime: '13:45',
  },
  {
    id: 3,
    orderNumber: 'ORD-2024-00144',
    patient: { name: 'Sara Mansour', fileNumber: 'P-2024-004', age: 28, gender: 'FEMALE' },
    tests: [{ code: 'CBC', name: 'Complete Blood Count', hasResults: false }],
    isUrgent: true,
    receivedDate: '2024-12-06',
    receivedTime: '11:52',
  },
  {
    id: 4,
    orderNumber: 'ORD-2024-00143',
    patient: { name: 'Karim Bouaziz', fileNumber: 'P-2024-005', age: 52, gender: 'MALE' },
    tests: [
      { code: 'GLU', name: 'Glucose', hasResults: false },
      { code: 'HBA1C', name: 'HbA1c', hasResults: false },
    ],
    isUrgent: false,
    receivedDate: '2024-12-06',
    receivedTime: '10:15',
  },
];

export default function ResultsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [urgentFilter, setUrgentFilter] = useState<'all' | 'urgent' | 'normal'>('all');
  const [selectedAnalysis, setSelectedAnalysis] = useState<typeof mockPendingAnalyses[0] | null>(null);

  const filteredAnalyses = mockPendingAnalyses.filter((analysis) => {
    const matchesSearch =
      analysis.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.patient.fileNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesUrgent =
      urgentFilter === 'all' ||
      (urgentFilter === 'urgent' && analysis.isUrgent) ||
      (urgentFilter === 'normal' && !analysis.isUrgent);

    return matchesSearch && matchesUrgent;
  });

  const stats = {
    pending: mockPendingAnalyses.length,
    urgent: mockPendingAnalyses.filter((a) => a.isUrgent).length,
    inProgress: mockPendingAnalyses.filter((a) => a.tests.some((t) => t.hasResults)).length,
    completed: 28,
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Results Entry</h1>
            <p className="text-gray-500 mt-1">Enter and validate test results</p>
          </div>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-500">{stats.pending}</div>
                <div className="text-sm text-gray-500">Pending Entry</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-500">{stats.urgent}</div>
                <div className="text-sm text-gray-500">Urgent</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                <FlaskConical className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
                <div className="text-sm text-gray-500">In Progress</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
                <div className="text-sm text-gray-500">Completed Today</div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by order number, patient name..."
                className="w-full h-11 pl-11 pr-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={urgentFilter}
                onChange={(e) => setUrgentFilter(e.target.value as any)}
                className="h-11 px-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-700 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
              >
                <option value="all">All Orders</option>
                <option value="urgent">Urgent Only</option>
                <option value="normal">Normal Only</option>
              </select>
            </div>
          </div>
        </div>

        {/* Pending Analyses Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-900">Pending Results Entry</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Patient</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Age/Gender</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tests</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Progress</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Received</th>
                  <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAnalyses.map((analysis) => {
                  const completedTests = analysis.tests.filter((t) => t.hasResults).length;
                  const totalTests = analysis.tests.length;
                  const progress = (completedTests / totalTests) * 100;

                  return (
                    <tr key={analysis.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#00B5CC] bg-[#00B5CC]/10 px-2.5 py-1 rounded-lg">
                            {analysis.orderNumber}
                          </span>
                          {analysis.isUrgent && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-100 text-red-600 rounded animate-pulse">
                              URGENT
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-gray-900">{analysis.patient.name}</div>
                        <div className="text-xs text-gray-500">{analysis.patient.fileNumber}</div>
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {analysis.patient.age}y •{' '}
                        <span className={analysis.patient.gender === 'MALE' ? 'text-blue-600' : 'text-pink-600'}>
                          {analysis.patient.gender === 'MALE' ? 'M' : 'F'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {analysis.tests.map((test) => (
                            <span
                              key={test.code}
                              className={`px-2 py-1 text-xs font-medium rounded-lg ${
                                test.hasResults
                                  ? 'bg-green-50 text-green-700 ring-1 ring-green-200'
                                  : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {test.code}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 w-24 bg-gray-100 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                progress === 100
                                  ? 'bg-gradient-to-r from-green-400 to-green-500'
                                  : progress > 0
                                  ? 'bg-gradient-to-r from-blue-400 to-blue-500'
                                  : 'bg-gray-300'
                              }`}
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-500 font-mono tabular-nums w-10">
                            {completedTests}/{totalTests}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="text-gray-900 text-sm">{analysis.receivedDate}</div>
                        <div className="text-xs text-gray-500 font-mono">{analysis.receivedTime}</div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => setSelectedAnalysis(analysis)}
                            className="px-3 py-1.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-xs font-semibold rounded-lg transition-all shadow-sm flex items-center gap-1.5"
                          >
                            <Edit2 className="w-3 h-3" />
                            Enter Results
                          </button>
                          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Eye className="w-4 h-4 text-gray-400 hover:text-[#00B5CC]" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Result Entry Modal */}
      {selectedAnalysis && (
        <ResultEntryModal
          analysis={selectedAnalysis}
          onClose={() => setSelectedAnalysis(null)}
        />
      )}
    </>
  );
}