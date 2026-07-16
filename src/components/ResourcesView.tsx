/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, 
  Settings, 
  Barcode, 
  QrCode, 
  Truck, 
  FileText, 
  Plus, 
  AlertTriangle,
  FileCheck,
  RotateCcw,
  Star,
  Search,
  ChevronDown
} from 'lucide-react';
import { Technician, InventoryItem, Supplier, PurchaseOrder, SupplierReturn } from '../types';

interface ResourcesViewProps {
  technicians: Technician[];
  inventory: InventoryItem[];
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
  supplierReturns: SupplierReturn[];
  onAddInventoryItem: (item: Omit<InventoryItem, 'id'>) => void;
  onAddPurchaseOrder: (po: Omit<PurchaseOrder, 'id' | 'poNo' | 'createdAt'>) => void;
}

export default function ResourcesView({
  technicians,
  inventory,
  suppliers,
  purchaseOrders,
  supplierReturns,
  onAddInventoryItem,
  onAddPurchaseOrder
}: ResourcesViewProps) {
  const [resSubTab, setResSubTab] = useState<'techs' | 'inventory' | 'suppliers' | 'orders'>('techs');
  const [searchTerm, setSearchTerm] = useState('');
  const [showItemModal, setShowItemModal] = useState(false);
  const [showPoModal, setShowPoModal] = useState(false);

  // New Item State
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [barcode, setBarcode] = useState('');
  const [category, setCategory] = useState('Filters');
  const [stockLevel, setStockLevel] = useState(50);
  const [reorderLevel, setReorderLevel] = useState(15);
  const [uom, setUom] = useState('pcs');
  const [unitCost, setUnitCost] = useState(10);
  const [retailPrice, setRetailPrice] = useState(30);
  const [supplierId, setSupplierId] = useState('');

  // PO State
  const [poSupplierId, setPoSupplierId] = useState('');
  const [poItemId, setPoItemId] = useState('');
  const [poQty, setPoQty] = useState(20);

  const handleItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sku || !name || !barcode) return;
    const sName = suppliers.find(s => s.id === supplierId)?.name || 'Unknown Supplier';
    onAddInventoryItem({
      sku,
      name,
      barcode,
      qrCode: `SKU:${sku}|BARCODE:${barcode}`,
      category,
      stockLevel: Number(stockLevel),
      reorderLevel: Number(reorderLevel),
      uom,
      unitCost: Number(unitCost),
      retailPrice: Number(retailPrice),
      supplierId,
      supplierName: sName
    });
    setSku('');
    setName('');
    setBarcode('');
    setShowItemModal(false);
  };

  const handlePoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!poSupplierId || !poItemId) return;
    const s = suppliers.find(sup => sup.id === poSupplierId);
    const item = inventory.find(i => i.id === poItemId);
    if (!s || !item) return;

    onAddPurchaseOrder({
      supplierId: poSupplierId,
      supplierName: s.name,
      items: [{
        itemId: poItemId,
        name: item.name,
        quantity: poQty,
        cost: item.unitCost
      }],
      totalAmount: poQty * item.unitCost,
      status: 'Sent'
    });
    setShowPoModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Tab Selectors */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setResSubTab('techs')}
          className={`px-4 py-2 rounded-lg transition ${resSubTab === 'techs' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Technician Matrix
        </button>
        <button
          onClick={() => setResSubTab('inventory')}
          className={`px-4 py-2 rounded-lg transition ${resSubTab === 'inventory' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Inventory Ledger
        </button>
        <button
          onClick={() => setResSubTab('suppliers')}
          className={`px-4 py-2 rounded-lg transition ${resSubTab === 'suppliers' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Supplier Index
        </button>
        <button
          onClick={() => setResSubTab('orders')}
          className={`px-4 py-2 rounded-lg transition ${resSubTab === 'orders' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          POs & Returns
        </button>
      </div>

      {/* RESOURCES SUBTAB: TECH MATRIX */}
      {resSubTab === 'techs' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 overflow-hidden">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">
            Field Technician & Subcontractor Matrix
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {technicians.map((tech) => (
              <div key={tech.id} className="py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-bold text-slate-900 text-sm">{tech.name}</h4>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      tech.status === 'Active' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {tech.status}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">ABN: {tech.abn}</p>
                  <p className="text-sky-600 font-semibold">{tech.licensing}</p>
                </div>

                <div className="flex items-center space-x-6 text-right">
                  <div className="font-mono">
                    <span className="text-[10px] text-slate-400 block">Hourly Rate</span>
                    <span className="font-bold text-slate-700">${tech.hourlyRate}/hr</span>
                  </div>

                  <div className="flex items-center space-x-1 font-mono text-amber-500 font-bold bg-amber-50 px-2 py-1 rounded">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span>{tech.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESOURCES SUBTAB: INVENTORY LEDGER */}
      {resSubTab === 'inventory' && (
        <div className="space-y-6">
          {/* Low Stock Alerts Center */}
          {inventory.some(item => item.stockLevel <= item.reorderLevel) && (
            <div className="bg-rose-50 border-l-4 border-rose-500 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-rose-100 text-rose-600 rounded-xl mt-0.5 animate-pulse">
                  <AlertTriangle className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-rose-900 text-sm">Critical Inventory Alerts Center</h4>
                  <p className="text-rose-700 text-xs mt-0.5 leading-relaxed">
                    The following parts have dropped below reorder safety thresholds. Restock required immediately to avoid installation delays.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {inventory.filter(item => item.stockLevel <= item.reorderLevel).map(item => (
                      <span key={item.id} className="inline-flex items-center space-x-1.5 bg-rose-100/80 border border-rose-200 text-rose-900 font-mono font-bold text-[10px] px-2.5 py-1 rounded-lg">
                        <span>{item.name}:</span>
                        <span className="text-rose-700">{item.stockLevel} left</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <button
                  onClick={() => {
                    const lowItems = inventory.filter(item => item.stockLevel <= item.reorderLevel);
                    lowItems.forEach(item => {
                      onAddPurchaseOrder({
                        supplierId: item.supplierId,
                        supplierName: item.supplierName,
                        items: [{
                          itemId: item.id,
                          name: item.name,
                          quantity: 50,
                          cost: item.unitCost
                        }],
                        totalAmount: 50 * item.unitCost,
                        status: 'Sent'
                      });
                    });
                    alert(`Bulk Purchase Orders dispatched to suppliers for ${lowItems.length} low-stock items! Standard 2-day priority dispatch enabled.`);
                  }}
                  className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold font-mono px-4 py-2.5 rounded-xl shadow-xs transition duration-200 cursor-pointer"
                >
                  Bulk Auto-Reorder (+50 Units)
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Parts & Equipment Inventory
            </h3>
            <button
              id="add-item-btn"
              onClick={() => setShowItemModal(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center space-x-1 transition shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Register Item Barcode</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold font-mono uppercase text-[10px]">
                  <th className="py-3 pr-4">SKU / Item</th>
                  <th className="py-3 px-4">Barcode / QR</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-center">Stock level</th>
                  <th className="py-3 px-4 text-right">Unit Cost</th>
                  <th className="py-3 px-4 text-right">Retail price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inventory.map((item) => {
                  const isLow = item.stockLevel <= item.reorderLevel;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 pr-4">
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">{item.sku}</div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2 text-slate-500">
                          <Barcode className="h-4.5 w-4.5 text-slate-400" />
                          <span className="font-mono">{item.barcode}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-slate-600 font-semibold">{item.category}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`font-mono font-bold px-2 py-1 rounded-md text-[11px] ${
                          isLow ? 'bg-rose-100 text-rose-700 animate-pulse font-extrabold' : 'bg-slate-100 text-slate-700'
                        }`}>
                          {item.stockLevel} {item.uom}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-slate-600">${item.unitCost.toFixed(2)}</td>
                      <td className="py-3 px-4 text-right font-mono text-slate-800 font-bold">${item.retailPrice.toFixed(2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      )}

      {/* RESOURCES SUBTAB: SUPPLIERS */}
      {resSubTab === 'suppliers' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 overflow-hidden">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">
            Authorized Wholesale Suppliers
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {suppliers.map((sup) => (
              <div key={sup.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{sup.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Contact: {sup.contactName} · Email: {sup.email}</p>
                </div>
                <div className="flex items-center space-x-6 text-right">
                  <div className="font-mono">
                    <span className="text-[10px] text-slate-400 block">Payment Terms</span>
                    <span className="font-bold text-slate-700">{sup.paymentTerms}</span>
                  </div>
                  <span className="text-[11px] bg-slate-100 px-2 py-1 rounded font-mono font-bold text-slate-600">
                    ABN: {sup.abn || 'NONE'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESOURCES SUBTAB: POs & RETURNS */}
      {resSubTab === 'orders' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* Purchase Orders List */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 flex items-center space-x-1.5">
                <FileCheck className="h-4.5 w-4.5 text-sky-500" />
                <span>Purchase Orders</span>
              </h3>
              <button
                onClick={() => setShowPoModal(true)}
                className="text-[11px] text-sky-600 hover:underline font-bold"
              >
                + Create PO
              </button>
            </div>

            <div className="space-y-3">
              {purchaseOrders.map((po) => (
                <div key={po.id} className="p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-slate-900">{po.poNo}</span>
                    <span className="bg-sky-100 text-sky-800 font-bold px-2 py-0.5 rounded text-[9px]">
                      {po.status}
                    </span>
                  </div>
                  <p className="font-semibold text-slate-700 mt-1">{po.supplierName}</p>
                  <div className="flex justify-between border-t border-slate-100 mt-2 pt-2 font-mono">
                    <span className="text-slate-400">Total PO Value:</span>
                    <span className="font-bold text-slate-800">${po.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supplier Returns Ledger */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
            <div className="border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 flex items-center space-x-1.5">
                <RotateCcw className="h-4.5 w-4.5 text-rose-500" />
                <span>Supplier Return Logs</span>
              </h3>
            </div>

            <div className="space-y-3">
              {supplierReturns.map((ret) => (
                <div key={ret.id} className="p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-bold font-mono text-slate-900">{ret.returnNo}</span>
                    <span className="bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded text-[9px]">
                      {ret.status}
                    </span>
                  </div>
                  <p className="font-semibold text-slate-700 mt-1">{ret.supplierName}</p>
                  <p className="text-[10px] text-slate-400 italic mt-1">Reason: "{ret.items[0]?.reason || 'Incorrect parts'}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* REGISTER ITEM BARCODE MODAL */}
      {showItemModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <Barcode className="h-5 w-5 text-sky-600" />
              <span>Register New Inventory SKU</span>
            </h3>
            <form onSubmit={handleItemSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">SKU Code</label>
                  <input
                    type="text"
                    required
                    value={sku}
                    onChange={e => setSku(e.target.value)}
                    placeholder="e.g. FILT-CARBON-10"
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Barcode / EAN</label>
                  <input
                    type="text"
                    required
                    value={barcode}
                    onChange={e => setBarcode(e.target.value)}
                    placeholder="9311029304"
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Item Display Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="e.g. 5 Micron Carbon Block Filter"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Filters">Filters</option>
                    <option value="Membranes">Membranes</option>
                    <option value="UV Lamps">UV Lamps</option>
                    <option value="Systems">Systems</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Supplier</label>
                  <select
                    value={supplierId}
                    onChange={e => setSupplierId(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="">-- Choose Wholesaler --</option>
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Cost Price ($)</label>
                  <input
                    type="number"
                    value={unitCost}
                    onChange={e => setUnitCost(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Retail Price ($)</label>
                  <input
                    type="number"
                    value={retailPrice}
                    onChange={e => setRetailPrice(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowItemModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl font-bold"
                >
                  Register Barcode
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREATE PURCHASE ORDER MODAL */}
      {showPoModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <FileCheck className="h-5 w-5 text-sky-600" />
              <span>Draft Purchase Order</span>
            </h3>
            <form onSubmit={handlePoSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Supplier</label>
                <select
                  required
                  value={poSupplierId}
                  onChange={e => setPoSupplierId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2"
                >
                  <option value="">-- Select Wholesaler --</option>
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.paymentTerms})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Item to Reorder</label>
                <select
                  required
                  value={poItemId}
                  onChange={e => setPoItemId(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-2"
                >
                  <option value="">-- Select Filter/System --</option>
                  {inventory.map(i => (
                    <option key={i.id} value={i.id}>{i.name} (Stock: {i.stockLevel})</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Order Quantity</label>
                <input
                  type="number"
                  value={poQty}
                  onChange={e => setPoQty(Number(e.target.value))}
                  className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPoModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl font-bold"
                >
                  Authorize PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
