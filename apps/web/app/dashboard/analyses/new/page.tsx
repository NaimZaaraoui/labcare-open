'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Search,
  Plus,
  X,
  FileText,
  User,
  TestTube2,
  AlertCircle,
  ArrowLeft,
  Save,
} from 'lucide-react';

// Mock data
const mockPatients = [
  { id: 1, fileNumber: 'P-2024-001', name: 'Ahmed Ben Salem', age: 46, gender: 'M' },
  { id: 2, fileNumber: 'P-2024-002', name: 'Fatima Trabelsi', age: 32, gender: 'F' },
  { id: 3, fileNumber: 'P-2024-003', name: 'Mohamed Ali', age: 59, gender: 'M' },
  { id: 4, fileNumber: 'P-2024-004', name: 'Sara Mansour', age: 28, gender: 'F' },
];

const testCategories = [
  {
    name: 'Hematology',
    tests: [
      { id: 1, code: 'CBC', name: 'Complete Blood Count', price: 15.0 },
      { id: 2, code: 'ESR', name: 'Erythrocyte Sedimentation Rate', price: 8.0 },
      { id: 3, code: 'PT', name: 'Prothrombin Time', price: 12.0 },
    ],
  },
  {
    name: 'Biochemistry',
    tests: [
      { id: 4, code: 'GLU', name: 'Glucose', price: 5.0 },
      { id: 5, code: 'UREA', name: 'Urea', price: 6.0 },
      { id: 6, code: 'CREA', name: 'Creatinine', price: 6.0 },
      { id: 7, code: 'CHOL', name: 'Cholesterol', price: 8.0 },
      { id: 8, code: 'TRIG', name: 'Triglycerides', price: 8.0 },
      { id: 9, code: 'HBA1C', name: 'HbA1c (Glycated Hemoglobin)', price: 25.0 },
    ],
  },
  {
    name: 'Immunology',
    tests: [
      { id: 10, code: 'CRP', name: 'C-Reactive Protein', price: 10.0 },
      { id: 11, code: 'ASO', name: 'Anti-Streptolysin O', price: 12.0 },
    ],
  },
];

export default function NewAnalysisPage() {
  const router = useRouter();
  const [step, setStep] = useState<'patient' | 'tests' | 'confirm'>('patient');
  
  // Patient selection
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);
  
  // Test selection
  const [selectedTests, setSelectedTests] = useState<number[]>([]);
  
  // Order details
  const [isUrgent, setIsUrgent] = useState(false);
  const [notes, setNotes] = useState('');
  const [prescribingDoctor, setPrescribingDoctor] = useState('');
  
  const [isSaving, setIsSaving] = useState(false);

  // Filter patients based on search
  const filteredPatients = mockPatients.filter(
    (p) =>
      p.name.toLowerCase().includes(patientSearch.toLowerCase()) ||
      p.fileNumber.toLowerCase().includes(patientSearch.toLowerCase())
  );

  // Get all selected test details
  const selectedTestDetails = testCategories
    .flatMap((cat) => cat.tests)
    .filter((test) => selectedTests.includes(test.id));

  const totalPrice = selectedTestDetails.reduce((sum, test) => sum + test.price, 0);

  const toggleTest = (testId: number) => {
    setSelectedTests((prev) =>
      prev.includes(testId) ? prev.filter((id) => id !== testId) : [...prev, testId]
    );
  };

  const handleSubmit = async () => {
    if (!selectedPatient || selectedTests.length === 0) return;
    
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Creating order:', {
        patient: selectedPatient,
        tests: selectedTestDetails,
        isUrgent,
        notes,
        prescribingDoctor,
      });
      
      setIsSaving(false);
      router.push('/dashboard/analyses');
    }, 1500);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-100">New Analysis Order</h1>
            <p className="text-sm text-slate-400 mt-1">Create a new lab analysis request</p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
        <div className="flex items-center justify-between">
          {[
            { key: 'patient', label: '1. Select Patient', icon: User },
            { key: 'tests', label: '2. Select Tests', icon: TestTube2 },
            { key: 'confirm', label: '3. Confirm', icon: FileText },
          ].map((s, idx) => (
            <div key={s.key} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center border-2 transition-colors ${
                    step === s.key
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400'
                      : selectedPatient && (s.key === 'patient' || (s.key === 'tests' && selectedTests.length > 0))
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                      : 'bg-slate-800 border-slate-700 text-slate-500'
                  }`}
                >
                  <s.icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-sm font-medium ${
                    step === s.key ? 'text-slate-100' : 'text-slate-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
              {idx < 2 && (
                <div className="flex-1 h-0.5 mx-4 bg-slate-800"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Patient Selection */}
      {step === 'patient' && (
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Select Patient</h2>
            
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={patientSearch}
                onChange={(e) => setPatientSearch(e.target.value)}
                placeholder="Search by name or file number..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
              />
            </div>

            {/* Patient List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredPatients.map((patient) => (
                <button
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                    selectedPatient?.id === patient.id
                      ? 'bg-cyan-500/10 border-cyan-500'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-slate-200">{patient.name}</div>
                      <div className="text-sm text-slate-400 mt-1">
                        {patient.fileNumber} • {patient.age}y • {patient.gender}
                      </div>
                    </div>
                    {selectedPatient?.id === patient.id && (
                      <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>

            <button
              className="w-full mt-4 p-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-slate-300 flex items-center justify-center gap-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add New Patient
            </button>
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => setStep('tests')}
              disabled={!selectedPatient}
              className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-lg transition-colors"
            >
              Next: Select Tests
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Test Selection */}
      {step === 'tests' && (
        <div className="space-y-6">
          {/* Selected Patient Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="font-medium text-slate-200">{selectedPatient?.name}</div>
                  <div className="text-sm text-slate-400">
                    {selectedPatient?.fileNumber} • {selectedPatient?.age}y • {selectedPatient?.gender}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setStep('patient')}
                className="text-sm text-cyan-400 hover:text-cyan-300"
              >
                Change
              </button>
            </div>
          </div>

          {/* Test Categories */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6">
            <h2 className="text-lg font-semibold text-slate-100">Select Tests</h2>

            {testCategories.map((category) => (
              <div key={category.name}>
                <h3 className="text-sm font-medium text-slate-300 mb-3">{category.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {category.tests.map((test) => (
                    <button
                      key={test.id}
                      onClick={() => toggleTest(test.id)}
                      className={`p-3 rounded-lg border transition-all text-left ${
                        selectedTests.includes(test.id)
                          ? 'bg-cyan-500/10 border-cyan-500'
                          : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-xs text-cyan-400">{test.code}</span>
                            <span className="font-medium text-slate-200 text-sm">{test.name}</span>
                          </div>
                          <div className="text-xs text-slate-400">{test.price.toFixed(2)} TND</div>
                        </div>
                        {selectedTests.includes(test.id) && (
                          <div className="w-5 h-5 bg-cyan-500 rounded flex items-center justify-center flex-shrink-0">
                            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm text-slate-400">
                {selectedTests.length} test{selectedTests.length !== 1 && 's'} selected
              </div>
              <div className="text-lg font-bold text-slate-100">
                Total: {totalPrice.toFixed(2)} TND
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep('patient')}
              className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg transition-colors"
            >
              Back
            </button>
            <button
              onClick={() => setStep('confirm')}
              disabled={selectedTests.length === 0}
              className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-medium rounded-lg transition-colors"
            >
              Next: Confirm Order
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirmation */}
      {step === 'confirm' && (
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 space-y-6">
            <h2 className="text-lg font-semibold text-slate-100">Order Summary</h2>

            {/* Patient */}
            <div>
              <div className="text-sm font-medium text-slate-400 mb-2">Patient</div>
              <div className="p-3 bg-slate-800/50 rounded-lg">
                <div className="font-medium text-slate-200">{selectedPatient?.name}</div>
                <div className="text-sm text-slate-400 mt-1">
                  {selectedPatient?.fileNumber} • {selectedPatient?.age}y • {selectedPatient?.gender}
                </div>
              </div>
            </div>

            {/* Tests */}
            <div>
              <div className="text-sm font-medium text-slate-400 mb-2">Selected Tests ({selectedTests.length})</div>
              <div className="space-y-2">
                {selectedTestDetails.map((test) => (
                  <div key={test.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                    <div>
                      <span className="font-mono text-xs text-cyan-400 mr-2">{test.code}</span>
                      <span className="text-sm text-slate-200">{test.name}</span>
                    </div>
                    <span className="text-sm text-slate-300">{test.price.toFixed(2)} TND</span>
                  </div>
                ))}
                <div className="flex items-center justify-between p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <span className="font-medium text-slate-200">Total</span>
                  <span className="text-lg font-bold text-cyan-400">{totalPrice.toFixed(2)} TND</span>
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div className="space-y-4">
              <div>
                <label className="flex items-center gap-2 cursor-pointer p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
                  <input
                    type="checkbox"
                    checked={isUrgent}
                    onChange={(e) => setIsUrgent(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-rose-500"
                  />
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-sm font-medium text-slate-200">Mark as Urgent</span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Prescribing Doctor (Optional)
                </label>
                <input
                  type="text"
                  value={prescribingDoctor}
                  onChange={(e) => setPrescribingDoctor(e.target.value)}
                  placeholder="Dr. Name"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  placeholder="Additional notes or instructions..."
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 resize-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setStep('tests')}
              className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSaving}
              className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 text-white font-medium rounded-lg flex items-center gap-2 transition-colors"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Creating Order...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Create Order</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}