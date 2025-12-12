
'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Edit,
  Phone,
  Mail,
  MapPin,
  Calendar,
  User,
  FileText,
  Download,
  Printer,
  Clock,
  FlaskConical,
  AlertCircle,
  CheckCircle,
  Activity,
  Plus,
  Loader2,
  XCircle,
} from 'lucide-react';

interface Patient {
  id: number;
  fileNumber: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  age: number | null;
  gender: 'MALE' | 'FEMALE';
  phone: string | null;
  emergencyPhone: string | null;
  email: string | null;
  address: string | null;
  city: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  analyzes: Analysis[];
  _count: {
    analyzes: number;
  };
}

interface Analysis {
  id: number;
  orderNumber: string;
  receivedDate: string;
  performedDate: string | null;
  validatedDate: string | null;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'VALIDATED' | 'DELIVERED' | 'CANCELLED';
  isUrgent: boolean;
  prescribingDoctor: string | null;
  results: Result[];
}

interface Result {
  id: number;
  value: string | null;
  numericValue: number | null;
  unit: string | null;
  referenceMin: number | null;
  referenceMax: number | null;
  interpretation: 'NORMAL' | 'LOW' | 'HIGH' | 'CRITICAL_LOW' | 'CRITICAL_HIGH' | 'INDETERMINATE';
  comment: string | null;
  test: {
    code: string;
    name: string;
  };
}

const statusConfig: Record<string, { label: string; bg: string; text: string; border: string }> = {
  COMPLETED: { label: 'Completed', bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  VALIDATED: { label: 'Validated', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  DELIVERED: { label: 'Delivered', bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  IN_PROGRESS: { label: 'In Progress', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  PENDING: { label: 'Pending', bg: 'bg-gray-100', text: 'text-gray-600', border: 'border-gray-200' },
  CANCELLED: { label: 'Cancelled', bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' },
};

const interpretationConfig: Record<string, { icon: React.ElementType; color: string }> = {
  NORMAL: { icon: CheckCircle, color: 'text-green-600' },
  LOW: { icon: AlertCircle, color: 'text-orange-600' },
  HIGH: { icon: AlertCircle, color: 'text-orange-600' },
  CRITICAL_LOW: { icon: XCircle, color: 'text-red-600' },
  CRITICAL_HIGH: { icon: XCircle, color: 'text-red-600' },
  INDETERMINATE: { icon: AlertCircle, color: 'text-gray-600' },
};

export default function PatientDetailPage() {
const {id} = useParams<{id: string}>()

  console.log(id)
  const router = useRouter();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'documents'>('overview');

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const fetchPatient = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/patients/${id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch patient');
      }

      const data = await response.json();
      setPatient(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '—';
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const formatDateTime = (dateString: string | null) => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return `${date.toLocaleDateString('en-GB')} ${date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
  };

  const calculateAge = (birthDate: string | null) => {
    if (!birthDate) return null;
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  // Get abnormal results count
  const getAbnormalResultsCount = () => {
    if (!patient) return 0;
    return patient.analyzes.reduce((count, analysis) => {
      return count + analysis.results.filter(r => 
        r.interpretation !== 'NORMAL' && r.interpretation !== 'INDETERMINATE'
      ).length;
    }, 0);
  };

  // Get completed analyses count
  const getCompletedCount = () => {
    if (!patient) return 0;
    return patient.analyzes.filter(a => 
      a.status === 'COMPLETED' || a.status === 'VALIDATED' || a.status === 'DELIVERED'
    ).length;
  };

  // Get pending analyses count
  const getPendingCount = () => {
    if (!patient) return 0;
    return patient.analyzes.filter(a => 
      a.status === 'PENDING' || a.status === 'IN_PROGRESS'
    ).length;
  };

  // Get last visit date
  const getLastVisit = () => {
    if (!patient || patient.analyzes.length === 0) return null;
    return patient.analyzes[0]?.receivedDate;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-[#00B5CC] animate-spin mx-auto mb-4" />
          <p className="text-gray-500">Loading patient details...</p>
        </div>
      </div>
    );
  }

  if (error || !patient) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Patient Not Found</h1>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800">Error Loading Patient</h3>
              <p className="text-sm text-red-600">{error || 'Patient not found'}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const displayAge = patient.age || calculateAge(patient.birthDate);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Patient Details</h1>
            <p className="text-gray-500 mt-1">View and manage patient information</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
            <Printer className="w-5 h-5" />
          </button>
          <button className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Analysis
          </button>
        </div>
      </div>

      {/* Patient Info Card */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-[#00B5CC]/5 via-[#00B5CC]/3 to-transparent border-b border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00B5CC] to-[#0099AA] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[#00B5CC]/25">
              {patient.firstName[0]}{patient.lastName[0]}
            </div>

            {/* Patient Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">
                    {patient.firstName} {patient.lastName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                    <span className="font-mono font-semibold text-[#00B5CC] bg-[#00B5CC]/10 px-2.5 py-1 rounded-lg">
                      {patient.fileNumber}
                    </span>
                    {displayAge && (
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {displayAge} years old
                      </span>
                    )}
                    <span className={`px-2.5 py-1 rounded-lg font-medium ${
                      patient.gender === 'MALE' 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'bg-pink-50 text-pink-700'
                    }`}>
                      {patient.gender === 'MALE' ? 'Male' : 'Female'}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => router.push(`/dashboard/patients/${patient.id}/edit`)}
                  className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600"
                >
                  <Edit className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-3 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <FlaskConical className="w-4 h-4 text-[#00B5CC]" />
                    <span className="text-xs text-gray-500">Total Tests</span>
                  </div>
                  <p className="text-xl font-bold text-gray-900">{patient._count.analyzes}</p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-gray-500">Last Visit</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {getLastVisit() ? formatDate(getLastVisit()!) : '—'}
                  </p>
                </div>
                <div className="bg-white rounded-xl p-3 border border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <User className="w-4 h-4 text-blue-500" />
                    <span className="text-xs text-gray-500">Member Since</span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {formatDate(patient.createdAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-4 h-4 text-[#00B5CC]" />
              Contact Information
            </h3>
            <div className="space-y-3">
              {patient.phone && (
                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500">Phone</p>
                    <p className="font-mono text-gray-900">{patient.phone}</p>
                  </div>
                </div>
              )}
              {patient.emergencyPhone && (
                <div className="flex items-start gap-3 text-sm">
                  <Phone className="w-4 h-4 text-red-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500">Emergency Phone</p>
                    <p className="font-mono text-gray-900">{patient.emergencyPhone}</p>
                  </div>
                </div>
              )}
              {patient.email && (
                <div className="flex items-start gap-3 text-sm">
                  <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500">Email</p>
                    <p className="text-gray-900">{patient.email}</p>
                  </div>
                </div>
              )}
              {(patient.address || patient.city) && (
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500">Address</p>
                    {patient.address && <p className="text-gray-900">{patient.address}</p>}
                    {patient.city && <p className="text-gray-900">{patient.city}</p>}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Birth Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#00B5CC]" />
              Patient Information
            </h3>
            <div className="space-y-3">
              {patient.birthDate && (
                <div className="flex items-start gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-gray-500">Date of Birth</p>
                    <p className="font-mono text-gray-900">{formatDate(patient.birthDate)}</p>
                  </div>
                </div>
              )}
              <div className="flex items-start gap-3 text-sm">
                <Activity className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-500">Patient Status</p>
                  <p className="text-gray-900">Active</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Notes */}
        {patient.notes && (
          <div className="px-6 pb-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-amber-900 mb-1">Medical Notes</h4>
                  <p className="text-sm text-amber-800">{patient.notes}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-gray-100 p-1.5 flex gap-1.5">
        {[
          { key: 'overview', label: 'Overview', icon: Activity },
          { key: 'history', label: 'Analysis History', icon: FileText },
          { key: 'documents', label: 'Documents', icon: Download },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 ${
              activeTab === tab.key
                ? 'bg-gradient-to-r from-[#00B5CC] to-[#0099AA] text-white shadow-lg shadow-[#00B5CC]/20'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Summary */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">Completed Tests</h3>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-3xl font-bold text-green-600">{getCompletedCount()}</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">Pending Tests</h3>
                  <Clock className="w-5 h-5 text-orange-500" />
                </div>
                <p className="text-3xl font-bold text-orange-600">{getPendingCount()}</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-gray-900">Abnormal Results</h3>
                  <AlertCircle className="w-5 h-5 text-red-500" />
                </div>
                <p className="text-3xl font-bold text-red-600">{getAbnormalResultsCount()}</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
            {patient.analyzes.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No analysis history yet</p>
            ) : (
              <div className="space-y-3">
                {patient.analyzes.slice(0, 5).map((analysis) => (
                  <div key={analysis.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FlaskConical className="w-5 h-5 text-[#00B5CC]" />
                      <div>
                        <p className="font-mono text-sm font-semibold text-[#00B5CC]">
                          {analysis.orderNumber}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDateTime(analysis.receivedDate)}
                        </p>
                      </div>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${statusConfig[analysis.status]?.bg} ${statusConfig[analysis.status]?.text} ${statusConfig[analysis.status]?.border}`}>
                      {statusConfig[analysis.status]?.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Analysis History ({patient.analyzes.length})</h3>
          </div>
          
          {patient.analyzes.length === 0 ? (
            <div className="p-12 text-center">
              <FlaskConical className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No analysis history yet</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {patient.analyzes.map((analysis) => {
                const status = statusConfig[analysis.status];
                return (
                  <div key={analysis.id} className="p-5 hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="font-mono text-sm font-semibold text-[#00B5CC] bg-[#00B5CC]/10 px-2.5 py-1 rounded-lg">
                            {analysis.orderNumber}
                          </span>
                          <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg border ${status?.bg} ${status?.text} ${status?.border}`}>
                            {status?.label}
                          </span>
                          {analysis.isUrgent && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-red-100 text-red-600 rounded animate-pulse">
                              URGENT
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(analysis.receivedDate)}
                          </span>
                          {analysis.prescribingDoctor && (
                            <span>{analysis.prescribingDoctor}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Results */}
                    {analysis.results.length > 0 && (
                      <div className="space-y-2">
                        {analysis.results.map((result) => {
                          const interpretation = interpretationConfig[result.interpretation];
                          return (
                            <div
                              key={result.id}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                            >
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-[#00B5CC] font-semibold">
                                  {result.test.code}
                                </span>
                                <span className="text-sm text-gray-700">{result.test.name}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                {result.interpretation !== 'NORMAL' && (
                                  <interpretation.icon className={`w-4 h-4 ${interpretation?.color}`} />
                                )}
                                <span className={`text-sm font-mono font-semibold ${
                                  result.interpretation === 'NORMAL' ? 'text-gray-900' : interpretation?.color
                                }`}>
                                  {result.value} {result.unit}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-2">
                      <button className="px-3 py-1.5 text-sm font-medium text-[#00B5CC] hover:bg-[#00B5CC]/10 rounded-lg transition-colors">
                        View Report
                      </button>
                      <button className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        Download PDF
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <div className="bg-white rounded-2xl border border-gray-100 p-12">
          <div className="text-center">
            <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No Documents Yet</h3>
            <p className="text-gray-500 mb-6">Upload patient documents, reports, and medical records</p>
            <button className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2 mx-auto">
              <Plus className="w-4 h-4" />
              Upload Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
}