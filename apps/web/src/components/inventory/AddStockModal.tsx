'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Package, Boxes } from 'lucide-react';

interface AddStockModalProps {
  onSuccess?: () => void;
}

export function AddStockModal({ onSuccess }: AddStockModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    itemName: '',
    category: '',
    quantity: '',
    unit: '',
    expiryDate: '',
    supplier: '',
    cost: '',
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
      const response = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          itemName: '',
          category: '',
          quantity: '',
          unit: '',
          expiryDate: '',
          supplier: '',
          cost: '',
        });
        setIsOpen(false);
        onSuccess?.();
      }
    } catch (error) {
      console.error('Error adding stock:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all font-semibold">
          <Plus className="w-4 h-4" />
          Add Stock
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white/40 backdrop-blur-xl border border-white/20">
        <DialogHeader>
          <DialogTitle className="text-slate-900">Add Stock Item</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Item Name
            </label>
            <input
              type="text"
              name="itemName"
              value={formData.itemName}
              onChange={handleChange}
              placeholder="e.g., Blood Collection Tubes"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
              required
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
              required
            >
              <option value="">Select Category</option>
              <option value="consumables">Consumables</option>
              <option value="reagents">Reagents</option>
              <option value="equipment">Equipment</option>
              <option value="supplies">Supplies</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-2">
                Quantity
              </label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="100"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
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
                placeholder="boxes/pieces"
                className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Expiry Date
            </label>
            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Supplier
            </label>
            <input
              type="text"
              name="supplier"
              value={formData.supplier}
              onChange={handleChange}
              placeholder="Supplier name"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-2">
              Unit Cost
            </label>
            <input
              type="number"
              step="0.01"
              name="cost"
              value={formData.cost}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full px-3 py-2 bg-white/40 border border-white/30 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:border-green-400/50 focus:ring-1 focus:ring-green-400/30 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg hover:shadow-green-500/30 transition-all font-semibold text-sm"
          >
            Add Stock
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
