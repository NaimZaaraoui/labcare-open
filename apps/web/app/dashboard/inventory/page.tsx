'use client';

import React, { useState } from 'react';
import {
  Plus,
  Search,
  Download,
  RefreshCw,
  Package,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { AddStockModal } from '@/components/inventory/AddStockModal';
import { StockMovementModal } from '@/components/inventory/StockMovementModal';

const mockReagents = [
  {
    id: 1,
    code: 'REG-001',
    name: 'CBC Reagent Kit',
    supplier: 'MedLab Supplies',
    lotNumber: 'LOT-2024-456',
    currentStock: 15,
    minimumStock: 20,
    unit: 'tests',
    expiryDate: '2025-03-15',
    unitPrice: 2.5,
    location: 'Shelf A2',
  },
  {
    id: 2,
    code: 'REG-002',
    name: 'Glucose Reagent',
    supplier: 'BioTest Inc',
    lotNumber: 'LOT-2024-123',
    currentStock: 250,
    minimumStock: 100,
    unit: 'tests',
    expiryDate: '2025-06-20',
    unitPrice: 0.8,
    location: 'Shelf A3',
  },
  {
    id: 3,
    code: 'REG-003',
    name: 'Creatinine Reagent',
    supplier: 'BioTest Inc',
    lotNumber: 'LOT-2024-234',
    currentStock: 180,
    minimumStock: 100,
    unit: 'tests',
    expiryDate: '2025-05-10',
    unitPrice: 0.9,
    location: 'Shelf A3',
  },
];

const mockConsumables = [
  {
    id: 1,
    code: 'CONS-001',
    name: 'Blood Collection Tubes (EDTA)',
    category: 'TUBES',
    currentStock: 45,
    minimumStock: 100,
    unit: 'pieces',
    unitPrice: 0.25,
  },
  {
    id: 2,
    code: 'CONS-002',
    name: 'Latex Gloves (Medium)',
    category: 'GLOVES',
    currentStock: 2,
    minimumStock: 5,
    unit: 'boxes',
    unitPrice: 12.0,
  },
  {
    id: 3,
    code: 'CONS-003',
    name: 'Alcohol Swabs',
    category: 'DISINFECTANT',
    currentStock: 8,
    minimumStock: 10,
    unit: 'boxes',
    unitPrice: 5.5,
  },
];

const recentMovements = [
  { date: '2024-12-06', item: 'CBC Reagent Kit', type: 'USAGE', quantity: -10, user: 'Tech. Ahmed' },
  { date: '2024-12-06', item: 'Glucose Reagent', type: 'RECEIPT', quantity: +100, user: 'Manager Sarah' },
  { date: '2024-12-05', item: 'Latex Gloves (M)', type: 'USAGE', quantity: -1, user: 'Tech. Fatima' },
];

export default function InventoryPage() {
  const [activeTab, setActiveTab] = useState<'reagents' | 'consumables'>('reagents');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const items = activeTab === 'reagents' ? mockReagents : mockConsumables;
  
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lowStockCount = items.filter((item) => item.currentStock < item.minimumStock).length;
  const expiringCount = mockReagents.filter((r) => {
    const daysToExpiry = Math.floor(
      (new Date(r.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysToExpiry <= 30;
  }).length;

  const getDaysToExpiry = (expiryDate: string) => {
    return Math.floor(
      (new Date(expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
  };

  return (
    <>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory</h1>
            <p className="text-gray-500 mt-1">Manage reagents and consumables</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
              <Download className="w-5 h-5" />
            </button>
            <button className="p-2.5 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors text-gray-600">
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-[#00B5CC]/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Item
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#00B5CC]/10 flex items-center justify-center">
                <Package className="w-5 h-5 text-[#00B5CC]" />
              </div>
              <div>
                <div className="text-2xl font-bold text-[#00B5CC]">{items.length}</div>
                <div className="text-sm text-gray-500">Total Items</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-red-500">{lowStockCount}</div>
                <div className="text-sm text-gray-500">Low Stock</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-500">{expiringCount}</div>
                <div className="text-sm text-gray-500">Expiring Soon</div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:shadow-gray-100 transition-all">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                <Package className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {items.filter((i) => i.currentStock >= i.minimumStock).length}
                </div>
                <div className="text-sm text-gray-500">Adequate Stock</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl border border-gray-100 p-1.5 flex gap-1.5">
          {[
            { key: 'reagents', label: 'Reagents', count: mockReagents.length },
            { key: 'consumables', label: 'Consumables', count: mockConsumables.length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.key
                  ? 'bg-gradient-to-r from-[#00B5CC] to-[#0099AA] text-white shadow-lg shadow-[#00B5CC]/20'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or code..."
              className="w-full h-11 pl-11 pr-4 text-sm bg-gray-50 border-2 border-transparent rounded-xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#00B5CC] focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item: any) => {
            const isLowStock = item.currentStock < item.minimumStock;
            const stockPercentage = (item.currentStock / item.minimumStock) * 100;
            const daysToExpiry = item.expiryDate ? getDaysToExpiry(item.expiryDate) : null;
            const isExpiringSoon = daysToExpiry !== null && daysToExpiry <= 30;

            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-5 hover:shadow-lg hover:shadow-gray-100 transition-all ${isLowStock ? 'border-red-200' : 'border-gray-100'}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Package className={`w-4 h-4 ${isLowStock ? 'text-red-500' : 'text-[#00B5CC]'}`} />
                      <span className="font-mono text-xs text-gray-500">{item.code}</span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm mb-1">{item.name}</h3>
                    {item.supplier && (
                      <p className="text-xs text-gray-400">{item.supplier}</p>
                    )}
                  </div>
                  {isLowStock && (
                    <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
                  )}
                </div>

                {/* Stock Info */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Current Stock</span>
                    <span className={`font-mono font-semibold ${isLowStock ? 'text-red-500' : 'text-gray-900'}`}>
                      {item.currentStock} {item.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Minimum</span>
                    <span className="font-mono text-gray-500">{item.minimumStock} {item.unit}</span>
                  </div>

                  {/* Stock Bar */}
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all ${
                        stockPercentage < 50
                          ? 'bg-gradient-to-r from-red-400 to-red-500'
                          : stockPercentage < 100
                          ? 'bg-gradient-to-r from-orange-400 to-orange-500'
                          : 'bg-gradient-to-r from-green-400 to-green-500'
                      }`}
                      style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                    ></div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="space-y-1.5 text-xs border-t border-gray-100 pt-4">
                  {item.lotNumber && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Lot Number</span>
                      <span className="font-mono text-gray-600">{item.lotNumber}</span>
                    </div>
                  )}
                  {item.expiryDate && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Expiry</span>
                      <span className={`font-mono ${isExpiringSoon ? 'text-orange-500' : 'text-gray-600'}`}>
                        {item.expiryDate} {isExpiringSoon && `(${daysToExpiry}d)`}
                      </span>
                    </div>
                  )}
                  {item.location && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Location</span>
                      <span className="text-gray-600">{item.location}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Unit Price</span>
                    <span className="font-mono text-gray-600">{item.unitPrice.toFixed(2)} TND</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setSelectedItem(item)}
                    className="w-full px-4 py-2.5 bg-gradient-to-r from-[#00B5CC] to-[#0099AA] hover:from-[#0099AA] hover:to-[#008899] text-white text-sm font-semibold rounded-xl transition-all shadow-md shadow-[#00B5CC]/20"
                  >
                    Record Movement
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Movements */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">Recent Stock Movements</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {recentMovements.map((movement, idx) => (
              <div key={idx} className="px-5 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2.5 rounded-xl ${
                      movement.type === 'RECEIPT'
                        ? 'bg-green-50 border border-green-100'
                        : 'bg-orange-50 border border-orange-100'
                    }`}
                  >
                    {movement.type === 'RECEIPT' ? (
                      <ArrowDownRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-orange-500" />
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{movement.item}</div>
                    <div className="text-xs text-gray-400">{movement.user}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`text-sm font-mono font-semibold ${
                      movement.quantity > 0 ? 'text-green-600' : 'text-orange-500'
                    }`}
                  >
                    {movement.quantity > 0 ? '+' : ''}
                    {movement.quantity}
                  </div>
                  <div className="text-xs text-gray-400">{movement.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddStockModal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} />
      {selectedItem && (
        <StockMovementModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </>
  );
}