'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, ArrowRight } from 'lucide-react';

interface StockMovementModalProps {
  onSuccess?: () => void;
}

export function StockMovementModal({ onSuccess }: StockMovementModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    itemId: '',
    movementType: 'out',
    quantity: '',
    reason: '',
    destination: '',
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
      const response = await fetch('/api/stock-movements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          itemId: '',
          movementType: 'out',
          quantity: '',
          reason: '',
          destination: '',
          notes: '',
        });
        setIsOpen(false);
        onSuccess?.();
      }
    } catch (error) {
      console.error('Error recording movement:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all font-semibold">
          <ArrowRight className="w-4 h-4" />
          Record Movement
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/40 backdrop-blur-xl border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Record Stock Movement</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Item ID
            </label>
            <input
              type="text"
              name="itemId"
              value={formData.itemId}
              onChange={handleChange}
              placeholder="Item ID"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Movement Type
            </label>
            <select
              name="movementType"
              value={formData.movementType}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
            >
              <option value="out">Stock Out</option>
              <option value="in">Stock In</option>
              <option value="adjustment">Adjustment</option>
              <option value="transfer">Transfer</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Reason
            </label>
            <select
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
            >
              <option value="">Select Reason</option>
              <option value="usage">Usage</option>
              <option value="waste">Waste/Damaged</option>
              <option value="expired">Expired</option>
              <option value="restock">Restock</option>
              <option value="return">Return</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Destination / Source
            </label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Lab A, Storage Room"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all"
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
              placeholder="Additional notes..."
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/30 transition-all resize-none h-16"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-lg hover:shadow-lg hover:shadow-amber-500/30 transition-all font-semibold text-sm"
          >
            Record Movement
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
