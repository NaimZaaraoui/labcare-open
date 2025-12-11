'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, TestTube2, Microscope } from 'lucide-react';

interface ResultEntryModalProps {
  onSuccess?: () => void;
}

export function ResultEntryModal({ onSuccess }: ResultEntryModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    testName: '',
    patientId: '',
    value: '',
    unit: '',
    referenceRange: '',
    status: 'pending',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          testName: '',
          patientId: '',
          value: '',
          unit: '',
          referenceRange: '',
          status: 'pending',
        });
        setIsOpen(false);
        onSuccess?.();
      }
    } catch (error) {
      console.error('Error creating result:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all font-semibold">
          <Plus className="w-4 h-4" />
          New Result
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/40 backdrop-blur-xl border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Enter Lab Result</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Patient ID
            </label>
            <input
              type="text"
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              placeholder="Patient ID"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Test Name
            </label>
            <input
              type="text"
              name="testName"
              value={formData.testName}
              onChange={handleChange}
              placeholder="e.g., Hemoglobin, Glucose"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Value
              </label>
              <input
                type="number"
                step="0.01"
                name="value"
                value={formData.value}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Unit
              </label>
              <input
                type="text"
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                placeholder="mg/dL"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Reference Range
            </label>
            <input
              type="text"
              name="referenceRange"
              value={formData.referenceRange}
              onChange={handleChange}
              placeholder="e.g., 70-100"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-purple-400/50 focus:ring-1 focus:ring-purple-400/30 transition-all"
            >
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="abnormal">Abnormal</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/30 transition-all font-semibold text-sm"
          >
            Save Result
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
