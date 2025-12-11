'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Loader2 } from 'lucide-react';

interface AddPatientModalProps {
  onSuccess?: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export function AddPatientModal({ onSuccess, isOpen = false, setIsOpen }: AddPatientModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    birthDate: '',
    gender: 'MALE' as const,
    medicalHistory: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await fetch('/api/patients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          birthDate: '',
          gender: 'MALE',
          medicalHistory: '',
        });
        setIsOpen(false);
        toast.success('Patient added successfully!', {
          description: `${formData.firstName} ${formData.lastName} has been added to the system.`,
        });
        onSuccess?.();
      } else {
        toast.error('Failed to add patient', {
          description: 'Please try again or contact support.',
        });
      }
    } catch (error) {
      console.error('Error creating patient:', error);
      toast.error('Error creating patient', {
        description: 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all font-semibold">
          <Plus className="w-4 h-4" />
          New Patient
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90vh] bg-white/40 backdrop-blur-xl border border-white/20 flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Add New Patient</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto space-y-4 px-6 pb-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="John"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Doe"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Date of Birth
            </label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all"
              required
            >
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
          </div>


          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Medical History
            </label>
            <textarea
              name="medicalHistory"
              value={formData.medicalHistory}
              onChange={handleChange}
              placeholder="Any relevant medical conditions or medications..."
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/30 transition-all resize-none h-20"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
          >
            {isLoading ? (
              <motion.div
                className="flex items-center justify-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Loader2 className="w-4 h-4 animate-spin" />
                Adding...
              </motion.div>
            ) : (
              'Add Patient'
            )}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
