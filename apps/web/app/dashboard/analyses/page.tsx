'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Filter,
  Download,
  RefreshCw,
  Eye,
  Edit,
  Printer,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
} from 'lucide-react';

const mockAnalyses = [
  {
    id: 1,
    orderNumber: 'ORD-2024-00147',
    patient: 'Ahmed Ben Salem',
    fileNumber: 'P-2024-001',
    tests: ['CBC', 'Glucose'],
    status: 'COMPLETED',
    isUrgent: true,
    date: '2024-12-06',
    time: '14:23',
    technician: 'Dr. Sarah Johnson',
  },
  {
    id: 2,
    orderNumber: 'ORD-2024-00146',
    patient: 'Fatima Trabelsi',
    fileNumber: 'P-2024-002',
    tests: ['Creatinine', 'Urea'],
    status: 'IN_PROGRESS',
    isUrgent: false,
    date: '2024-12-06',
    time: '13:45',
    technician: 'Tech. Ahmed Ali',
  },
  {
    id: 3,
    orderNumber: 'ORD-2024-00145',
    patient: 'Mohamed Ali',
    fileNumber: 'P-2024-003',
    tests: ['Cholesterol', 'Triglycerides'],
    status: 'VALIDATED',
    isUrgent: false,
    date: '2024-12-06',
    time: '12:18',
    technician: 'Dr. Sarah Johnson',
  },
  {
    id: 4,
    orderNumber: 'ORD-2024-00144',
    patient: 'Sara Mansour',
    fileNumber: 'P-2024-004',
    tests: ['CBC'],
    status: 'PENDING',
    isUrgent: true,
    date: '2024-12-06',
    time: '11:52',
    technician: null,
  },
  {
    id: 5,
    orderNumber: 'ORD-2024-00143',
    patient: 'Karim Bouaziz',
    fileNumber: 'P-2024-005',
    tests: ['Glucose', 'HbA1c'],
    status: 'COMPLETED',
    isUrgent: false,
    date: '2024-12-06',
    time: '10:15',
    technician: 'Tech. Mohamed Said',
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType; bg: string; text: string }> = {
  PENDING: { label: 'Pending', color: 'gray', icon: Clock, bg: 'bg-gray-100', text: 'text-gray-700' },
  IN_PROGRESS: { label: 'In Progress', color: 'orange', icon: AlertCircle, bg: 'bg-orange-50', text: 'text-orange-700' },
  COMPLETED: { label: 'Completed', color: 'blue', icon: CheckCircle, bg: 'bg-blue-50', text: 'text-blue-700' },
  VALIDATED: { label: 'Validated', color: 'green', icon: CheckCircle, bg: 'bg-green-50', text: 'text-green-700' },
  DELIVERED: { label: 'Delivered', color: 'purple', icon: CheckCircle, bg: 'bg-purple-50', text: 'text-purple-700' },
  CANCELLED: { label: 'Cancelled', color: 'red', icon: XCircle, bg: 'bg-red-50', text: 'text-red-700' },
};

const stats = [
  { label: 'Total Today', value: '47', color: 'teal', icon: FlaskConical },
  { label: 'Pending', value: '12', color: 'gray', icon: Clock },
  { label: 'In Progress', value: '8', color: 'orange', icon: AlertCircle },
  { label: 'Completed', value: '20', color: 'blue', icon: CheckCircle },
  { label: 'Validated', value: '7', color: 'green', icon: CheckCircle },
];

export default function AnalysesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredAnalyses = mockAnalyses.filter((analysis) => {
    const matchesSearch =
      analysis.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      analysis.fileNumber.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || analysis.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredAnalyses.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedAnalyses = filteredAnalyses.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analyses</h1>
          <p className="text-gray-500 mt-1">Manage lab analysis orders</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
            <RefreshCw className="w-5 h-5" />
          </button>
          <Link
            href="/dashboard/analyses/new"
            className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            New Analysis
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {stats.map((stat) => {
          const colorStyles = {
            teal: { bg: 'bg-[#00B5CC]/10', icon: 'text-[#00B5CC]', value: 'text-[#00B5CC]' },
            gray: { bg: 'bg-gray-100', icon: 'text-gray-500', value: 'text-gray-700' },
            orange: { bg: 'bg-orange-50', icon: 'text-orange-500', value: 'text-orange-500' },
            blue: { bg: 'bg-blue-50', icon: 'text-blue-500', value: 'text-blue-600' },
            green: { bg: 'bg-green-50', icon: 'text-green-500', value: 'text-green-600' },
          }[stat.color] || { bg: 'bg-gray-50', icon: 'text-gray-500', value: 'text-gray-700' };

          return (
            <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${colorStyles.bg} flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 ${colorStyles.icon}`} />
                </div>
                <div>
                  <div className={`text-2xl font-bold ${colorStyles.value}`}>{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              </div>
            </div>
          );
        })}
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
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-11 px-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-700 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
            >
              <option value="all">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="VALIDATED">Validated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Analyses Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Patient</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Tests</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date/Time</th>
                <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Technician</th>
                <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {paginatedAnalyses.map((analysis) => {
                const status = statusConfig[analysis.status];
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
                      <div className="font-medium text-gray-900">{analysis.patient}</div>
                      <div className="text-xs text-gray-500">{analysis.fileNumber}</div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-wrap gap-1.5">
                        {analysis.tests.map((test) => (
                          <span
                            key={test}
                            className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-lg"
                          >
                            {test}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg ${status.bg} ${status.text}`}>
                        <status.icon className="w-3.5 h-3.5" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-gray-900">{analysis.date}</div>
                      <div className="text-xs text-gray-500 font-mono">{analysis.time}</div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {analysis.technician || <span className="text-gray-400">—</span>}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                          <Eye className="w-4 h-4 text-gray-400 hover:text-[#00B5CC]" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit">
                          <Edit className="w-4 h-4 text-gray-400 hover:text-orange-500" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Print">
                          <Printer className="w-4 h-4 text-gray-400 hover:text-green-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
          <div className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-700">{startIndex + 1}</span> to{' '}
            <span className="font-semibold text-gray-700">{Math.min(startIndex + itemsPerPage, filteredAnalyses.length)}</span> of{' '}
            <span className="font-semibold text-gray-700">{filteredAnalyses.length}</span> analyses
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 text-gray-600" />
            </button>
            <span className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 tabular-nums">
              {currentPage} / {totalPages || 1}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}