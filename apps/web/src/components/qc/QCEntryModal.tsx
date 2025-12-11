'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Beaker } from 'lucide-react';

interface QCEntryModalProps {
  onSuccess?: () => void;
}

export function QCEntryModal({ onSuccess }: QCEntryModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    controlName: '',
    level: '',
    value: '',
    unit: '',
    date: new Date().toISOString().split('T')[0],
    instrumentId: '',
    notes: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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
      const response = await fetch('/api/qc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          controlName: '',
          level: '',
          value: '',
          unit: '',
          date: new Date().toISOString().split('T')[0],
          instrumentId: '',
          notes: '',
        });
        setIsOpen(false);
        onSuccess?.();
      }
    } catch (error) {
      console.error('Error creating QC entry:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg hover:shadow-lg hover:shadow-rose-500/30 transition-all font-semibold">
          <Plus className="w-4 h-4" />
          New QC Entry
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/40 backdrop-blur-xl border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Quality Control Entry</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Control Name
            </label>
            <input
              type="text"
              name="controlName"
              value={formData.controlName}
              onChange={handleChange}
              placeholder="e.g., Hemoglobin Control"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Control Level
            </label>
            <select
              name="level"
              value={formData.level}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
              required
            >
              <option value="">Select Level</option>
              <option value="normal">Normal</option>
              <option value="high">High</option>
              <option value="low">Low</option>
            </select>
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
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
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
                placeholder="g/dL"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Instrument ID
            </label>
            <input
              type="text"
              name="instrumentId"
              value={formData.instrumentId}
              onChange={handleChange}
              placeholder="e.g., HEMO-001"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any observations or notes..."
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-rose-400/50 focus:ring-1 focus:ring-rose-400/30 transition-all resize-none h-16"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-r from-rose-500 to-rose-600 text-white rounded-lg hover:shadow-lg hover:shadow-rose-500/30 transition-all font-semibold text-sm"
          >
            Save QC Entry
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
