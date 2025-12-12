'use client';

import React, { useState } from 'react';
import {
  Search,
  Filter,
  Plus,
  Download,
  RefreshCw,
  MoreVertical,
  Edit,
  Eye,
  FileText,
  ChevronLeft,
  ChevronRight,
  Users,
  UserPlus,
  Calendar,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { AddPatientModal } from '@/components/patients/AddPatientModal';
import { usePatients } from '@/hooks/usePatients';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Fetch patients from API
  const { 
    data: patients = [], 
    isLoading, 
    isError, 
    error,
    refetch 
  } = usePatients({ 
    search: searchQuery || undefined, 
    gender: selectedGender !== 'all' ? selectedGender : undefined 
  });

  // Calculate stats from real data
  const stats = [
    { name: 'Total Patients', value: patients.length.toString(), icon: Users, color: 'teal' },
    { name: 'Male', value: patients.filter(p => p.gender === 'MALE').length.toString(), icon: UserPlus, color: 'blue' },
    { name: 'Female', value: patients.filter(p => p.gender === 'FEMALE').length.toString(), icon: UserPlus, color: 'pink' },
    { name: 'This Month', value: patients.filter(p => {
      const created = new Date(p.createdAt);
      const now = new Date();
      return created.getMonth() === now.getMonth() && created.getFullYear() === now.getFullYear();
    }).length.toString(), icon: Calendar, color: 'green' },
  ];

  const totalPages = Math.ceil(patients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPatients = patients.slice(startIndex, startIndex + itemsPerPage);


  const pathname = usePathname();
  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
            <p className="text-gray-500 mt-1">Manage patient records and history</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
              <Download className="w-5 h-5" />
            </button>
            <button 
              onClick={() => refetch()}
              className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600"
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Patient
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const colorStyles: Record<string, { bg: string; icon: string }> = {
              teal: { bg: 'bg-[#00B5CC]/10', icon: 'text-[#00B5CC]' },
              blue: { bg: 'bg-blue-50', icon: 'text-blue-500' },
              pink: { bg: 'bg-pink-50', icon: 'text-pink-500' },
              green: { bg: 'bg-green-50', icon: 'text-green-500' },
            };
            const colors = colorStyles[stat.color] || colorStyles.teal;

            return (
              <div
                key={stat.name}
                className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${colors!.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${colors!.icon}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.name}</div>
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
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search by name, file number, phone..."
                className="w-full h-11 pl-11 pr-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={selectedGender}
                onChange={(e) => {
                  setSelectedGender(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-11 px-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-700 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
              >
                <option value="all">All Genders</option>
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 flex flex-col items-center justify-center">
            <Loader2 className="w-8 h-8 text-[#00B5CC] animate-spin mb-4" />
            <p className="text-gray-500">Loading patients...</p>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-center gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800">Failed to load patients</h3>
              <p className="text-sm text-red-600">{error?.message || 'Please check your database connection'}</p>
            </div>
            <button 
              onClick={() => refetch()}
              className="ml-auto px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 text-sm font-medium rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Patients Table */}
        {!isLoading && !isError && (
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">File Number</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Patient Name</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Age / Gender</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">City</th>
                    <th className="px-5 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Analyses</th>
                    <th className="px-5 py-4 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {paginatedPatients.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                        {searchQuery || selectedGender !== 'all' 
                          ? 'No patients found matching your criteria' 
                          : 'No patients yet. Add your first patient!'}
                      </td>
                    </tr>
                  ) : (
                    paginatedPatients.map((patient) => (
                      <tr
                        key={patient.id}
                        className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                      >
                        <td className="px-5 py-4">
                          <span className="font-mono text-sm font-semibold text-[#00B5CC] bg-[#00B5CC]/10 px-2.5 py-1 rounded-lg">
                            {patient.fileNumber}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <Link href={`${pathname}/${patient.id}`} className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-semibold text-sm ${
                              patient.gender === 'MALE' ? 'bg-blue-500' : 'bg-pink-500'
                            }`}>
                              {patient.firstName[0]}{patient.lastName[0]}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">
                                {patient.firstName} {patient.lastName}
                              </div>
                              {patient.email && (
                                <div className="text-xs text-gray-400">{patient.email}</div>
                              )}
                            </div>
                          </Link>
                        </td>
                        <td className="px-5 py-4 text-gray-600">
                          {patient.age ? `${patient.age}y` : '—'} •{' '}
                          <span className={patient.gender === 'MALE' ? 'text-blue-600' : 'text-pink-600'}>
                            {patient.gender === 'MALE' ? 'M' : 'F'}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-gray-600 font-mono text-sm">
                          {patient.phone || '—'}
                        </td>
                        <td className="px-5 py-4 text-gray-600">
                          {patient.city || '—'}
                        </td>
                        <td className="px-5 py-4">
                          <span className="px-2.5 py-1 text-xs font-semibold bg-gray-100 text-gray-700 rounded-lg">
                            {patient._count?.analyzes || 0} tests
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-center gap-1">
                            <Link href={`${pathname}/${patient.id}`} className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Details">
                              <Eye className="w-4 h-4 text-gray-400 hover:text-[#00B5CC]" />
                            </Link>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Edit Patient">
                              <Edit className="w-4 h-4 text-gray-400 hover:text-orange-500" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View Analyses">
                              <FileText className="w-4 h-4 text-gray-400 hover:text-green-500" />
                            </button>
                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="More Options">
                              <MoreVertical className="w-4 h-4 text-gray-400" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {patients.length > 0 && (
              <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
                <div className="text-sm text-gray-500">
                  Showing <span className="font-semibold text-gray-700">{startIndex + 1}</span> to{' '}
                  <span className="font-semibold text-gray-700">{Math.min(startIndex + itemsPerPage, patients.length)}</span> of{' '}
                  <span className="font-semibold text-gray-700">{patients.length}</span> patients
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 tabular-nums">
                    {currentPage} / {totalPages || 1}
                  </span>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages || totalPages === 0}
                    className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Patient Modal */}
      <AddPatientModal
      isOpen={isAddModalOpen}
      setIsOpen={setIsAddModalOpen}
        onSuccess={() => {
          setIsAddModalOpen(false);
          refetch();
        }}
      />
    </>
  );
}