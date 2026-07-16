/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sliders, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Barcode, 
  Truck, 
  Package, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle, 
  X,
  FileText,
  Scan,
  Store,
  DollarSign
} from 'lucide-react';
import { InventoryItem, Supplier, PurchaseOrder, SupplierReturn } from '../types';

interface InventoryViewProps {
  inventory: InventoryItem[];
  setInventory: React.Dispatch<React.SetStateAction<InventoryItem[]>>;
  suppliers: Supplier[];
  setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
  purchaseOrders: PurchaseOrder[];
  setPurchaseOrders: React.Dispatch<React.SetStateAction<PurchaseOrder[]>>;
  supplierReturns: SupplierReturn[];
  setSupplierReturns: React.Dispatch<React.SetStateAction<SupplierReturn[]>>;
}

export default function InventoryView({
  inventory,
  setInventory,
  suppliers,
  setSuppliers,
  purchaseOrders,
  setPurchaseOrders,
  supplierReturns,
  setSupplierReturns
}: InventoryViewProps) {
  const [subTab, setSubTab] = useState<'inventory' | 'suppliers' | 'orders' | 'returns'>('inventory');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Barcode Scanner simulation state
  const [scannerInput, setScannerInput] = useState('');
  const [scannerNotification, setScannerNotification] = useState<string | null>(null);

  // Modals
  const [showItemModal, setShowItemModal] = useState(false);
  const [showSupplierModal, setShowSupplierModal] = useState(false);
  const [showPoModal, setShowPoModal] = useState(false);
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [viewingItem, setViewingItem] = useState<InventoryItem | null>(null);

  // Form - Item state
  const [formPartName, setFormPartName] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formBarcode, setFormBarcode] = useState('');
  const [formCategory, setFormCategory] = useState('Filters');
  const [formLocation, setFormLocation] = useState('Brisbane Central Depot');
  const [formDescription, setFormDescription] = useState('');
  const [formCostPrice, setFormCostPrice] = useState(15);
  const [formSalePrice, setFormSalePrice] = useState(45);
  const [formGstIncluded, setFormGstIncluded] = useState(true);
  const [formInitialStock, setFormInitialStock] = useState(100);
  const [formReorderLevel, setFormReorderLevel] = useState(20);
  const [formUom, setFormUom] = useState('pcs');
  const [formWarrantyMonths, setFormWarrantyMonths] = useState(12);
  const [formSupplierId, setFormSupplierId] = useState('');

  // Form - Supplier state
  const [formSupName, setFormSupName] = useState('');
  const [formSupContact, setFormSupContact] = useState('');
  const [formSupPhone, setFormSupPhone] = useState('');
  const [formSupEmail, setFormSupEmail] = useState('');
  const [formSupTerms, setFormSupTerms] = useState('Net 30');
  const [formSupAbn, setFormSupAbn] = useState('');

  // Form - Return state
  const [formRetSupId, setFormRetSupId] = useState('');
  const [formRetItemId, setFormRetItemId] = useState('');
  const [formRetQty, setFormRetQty] = useState(5);
  const [formRetReason, setFormRetReason] = useState('Damaged seal thread');

  // Form - PO state
  const [formPoSupId, setFormPoSupId] = useState('');
  const [formPoItemId, setFormPoItemId] = useState('');
  const [formPoQty, setFormPoQty] = useState(50);

  // BARCODE SCANNING SIMULATOR
  const triggerBarcodeScan = (barcodeToScan?: string) => {
    const code = barcodeToScan || scannerInput;
    if (!code) {
      alert("Please enter a barcode number to simulate the scanner machine!");
      return;
    }
    const match = inventory.find(i => i.barcode === code || i.sku.toLowerCase() === code.toLowerCase());
    if (match) {
      setViewingItem(match);
      setScannerNotification(`✓ Scanner Machine Detected: ${match.name} (SKU: ${match.sku})`);
      setShowViewModal(true);
      setScannerInput('');
      setTimeout(() => setScannerNotification(null), 4000);
    } else {
      alert(`Barcode "${code}" not found. You can add a new part with this barcode using the Add Part button!`);
    }
  };

  // Item Submit
  const handleItemSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const supName = suppliers.find(s => s.id === formSupplierId)?.name || 'Local Wholesale Ltd';
    if (editingItem) {
      setInventory(prev => prev.map(i => i.id === editingItem.id ? {
        ...i,
        name: formPartName,
        sku: formSku,
        barcode: formBarcode,
        category: formCategory,
        uom: formUom,
        unitCost: Number(formCostPrice),
        retailPrice: Number(formSalePrice),
        stockLevel: Number(formInitialStock),
        reorderLevel: Number(formReorderLevel),
        supplierId: formSupplierId,
        supplierName: supName,
        serialNumber: `SN-${formSku}-${Date.now().toString().slice(-4)}`
      } : i));
    } else {
      const newItem: InventoryItem = {
        id: `ITEM-0${inventory.length + 1}`,
        sku: formSku,
        name: formPartName,
        barcode: formBarcode,
        qrCode: `SKU:${formSku}|BARCODE:${formBarcode}`,
        category: formCategory,
        stockLevel: Number(formInitialStock),
        reorderLevel: Number(formReorderLevel),
        uom: formUom,
        unitCost: Number(formCostPrice),
        retailPrice: Number(formSalePrice),
        supplierId: formSupplierId || 'SUPP-001',
        supplierName: supName
      };
      setInventory(prev => [newItem, ...prev]);
    }
    setShowItemModal(false);
  };

  // Supplier Submit
  const handleSupplierSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingSupplier) {
      setSuppliers(prev => prev.map(s => s.id === editingSupplier.id ? {
        ...s,
        name: formSupName,
        contactName: formSupContact,
        phone: formSupPhone,
        email: formSupEmail,
        paymentTerms: formSupTerms,
        abn: formSupAbn
      } : s));
    } else {
      const newSup: Supplier = {
        id: `SUPP-0${suppliers.length + 1}`,
        name: formSupName,
        contactName: formSupContact,
        phone: formSupPhone,
        email: formSupEmail,
        paymentTerms: formSupTerms,
        abn: formSupAbn
      };
      setSuppliers(prev => [...prev, newSup]);
    }
    setShowSupplierModal(false);
  };

  // PO Submit
  const handlePoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = suppliers.find(s => s.id === formPoSupId);
    const item = inventory.find(i => i.id === formPoItemId);
    if (!sup || !item) return;

    const newPo: PurchaseOrder = {
      id: `PO-${Date.now()}`,
      poNo: `PO-AHWF-${purchaseOrders.length + 1}`,
      supplierId: formPoSupId,
      supplierName: sup.name,
      items: [{
        itemId: formPoItemId,
        name: item.name,
        quantity: Number(formPoQty),
        cost: item.unitCost
      }],
      totalAmount: Number(formPoQty) * item.unitCost,
      status: 'Sent',
      createdAt: '2026-07-15'
    };
    setPurchaseOrders(prev => [newPo, ...prev]);
    // Auto increment inventory stock level
    setInventory(prev => prev.map(i => i.id === formPoItemId ? { ...i, stockLevel: i.stockLevel + Number(formPoQty) } : i));
    setShowPoModal(false);
  };

  // Return Submit
  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sup = suppliers.find(s => s.id === formRetSupId);
    const item = inventory.find(i => i.id === formRetItemId);
    if (!sup || !item) return;

    const newRet: SupplierReturn = {
      id: `RET-${Date.now()}`,
      returnNo: `RET-${Date.now().toString().slice(-4)}`,
      supplierId: formRetSupId,
      supplierName: sup.name,
      items: [{
        itemId: formRetItemId,
        name: item.name,
        quantity: Number(formRetQty),
        reason: formRetReason
      }],
      status: 'Pending',
      createdAt: '2026-07-15'
    };
    setSupplierReturns(prev => [newRet, ...prev]);
    // Decrement stock level
    setInventory(prev => prev.map(i => i.id === formRetItemId ? { ...i, stockLevel: Math.max(0, i.stockLevel - Number(formRetQty)) } : i));
    setShowReturnModal(false);
  };

  // Delete Handlers
  const handleDeleteItem = (id: string) => {
    if (confirm("Are you sure you want to delete this inventory item?")) {
      setInventory(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleDeleteSupplier = (id: string) => {
    if (confirm("Are you sure you want to delete this supplier?")) {
      setSuppliers(prev => prev.filter(s => s.id !== id));
    }
  };

  // Open Modals
  const handleOpenAddItem = () => {
    setEditingItem(null);
    setFormPartName('');
    setFormSku(`FL-${Math.floor(1000 + Math.random() * 9000)}`);
    setFormBarcode(String(Math.floor(9300000000000 + Math.random() * 999999999)));
    setFormCategory('Filters');
    setFormLocation('Brisbane Depot');
    setFormDescription('');
    setFormCostPrice(25);
    setFormSalePrice(75);
    setFormInitialStock(80);
    setFormReorderLevel(15);
    setFormUom('pcs');
    setFormWarrantyMonths(12);
    if (suppliers.length > 0) setFormSupplierId(suppliers[0].id);
    setShowItemModal(true);
  };

  const handleOpenEditItem = (item: InventoryItem) => {
    setEditingItem(item);
    setFormPartName(item.name);
    setFormSku(item.sku);
    setFormBarcode(item.barcode);
    setFormCategory(item.category);
    setFormInitialStock(item.stockLevel);
    setFormReorderLevel(item.reorderLevel);
    setFormUom(item.uom);
    setFormCostPrice(item.unitCost);
    setFormSalePrice(item.retailPrice);
    setFormSupplierId(item.supplierId);
    setShowItemModal(true);
    setShowViewModal(false);
  };

  const handleOpenAddSupplier = () => {
    setEditingSupplier(null);
    setFormSupName('');
    setFormSupContact('');
    setFormSupPhone('');
    setFormSupEmail('');
    setFormSupTerms('Net 30');
    setFormSupAbn('');
    setShowSupplierModal(true);
  };

  const handleOpenEditSupplier = (sup: Supplier) => {
    setEditingSupplier(sup);
    setFormSupName(sup.name);
    setFormSupContact(sup.contactName);
    setFormSupPhone(sup.phone);
    setFormSupEmail(sup.email);
    setFormSupTerms(sup.paymentTerms);
    setFormSupAbn(sup.abn || '');
    setShowSupplierModal(true);
  };

  const exportCSV = () => {
    let headers = "";
    let rows = "";
    if (subTab === 'inventory') {
      headers = "ID,PartName,SKU,Barcode,Category,StockLevel,Cost,RetailPrice\n";
      rows = inventory.map(i => `"${i.id}","${i.name}","${i.sku}","${i.barcode}","${i.category}",${i.stockLevel},${i.unitCost},${i.retailPrice}`).join("\n");
    } else {
      headers = "ID,SupplierName,Contact,Phone,Email,Terms\n";
      rows = suppliers.map(s => `"${s.id}","${s.name}","${s.contactName}","${s.phone}","${s.email}","${s.paymentTerms}"`).join("\n");
    }
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_${subTab}_report.csv`;
    link.click();
  };

  const exportPDF = () => {
    alert("Compiling certified Australian Water Filtration Inventory & Stock Ledger...");
    const content = `
      ===========================================================
               AUSSIE HOME WATER - PARTS & STOCK LEDGER
      ===========================================================
      Generated: 2026-07-15 UTC
      Total Unique Items: ${inventory.length} Categories
      Total Suppliers Audited: ${suppliers.length} Partners
      
      Parts Level Log:
      -----------------------------------------------------------
      ${inventory.map(i => `${i.sku} - ${i.name} - Stock: ${i.stockLevel} ${i.uom} - Cost: $${i.unitCost} - Ret: $${i.retailPrice}`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_inventory_audit_${Date.now()}.pdf`;
    link.click();
  };

  // Filter lists
  const filteredItems = inventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.barcode.includes(searchTerm)
  );

  const filteredSuppliers = suppliers.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.contactName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Parts & Inventory Hub</h2>
          <p className="text-xs text-slate-500 font-medium">Verify stock counts of filter cartridges, under-sink membranes, log purchase orders, and audit supplier returns.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={exportCSV}
            className="px-3.5 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <Download className="h-4 w-4 text-brand-blue-500" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={exportPDF}
            className="px-3.5 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center space-x-1.5 shadow-xs"
          >
            <FileText className="h-4 w-4 text-brand-blue-500" />
            <span>Export PDF</span>
          </button>

          {subTab === 'inventory' && (
            <button
              onClick={handleOpenAddItem}
              className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Add Part / Item</span>
            </button>
          )}

          {subTab === 'suppliers' && (
            <button
              onClick={handleOpenAddSupplier}
              className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Add Supplier</span>
            </button>
          )}

          {subTab === 'orders' && (
            <button
              onClick={() => setShowPoModal(true)}
              className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Raise PO</span>
            </button>
          )}

          {subTab === 'returns' && (
            <button
              onClick={() => setShowReturnModal(true)}
              className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
            >
              <Plus className="h-4.5 w-4.5" />
              <span>Log Return</span>
            </button>
          )}
        </div>
      </div>

      {/* Barcode Scanner Machine Integration Block */}
      <div className="bg-gradient-to-r from-slate-900 to-[#041226] rounded-3xl p-5 border border-[#082142] text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-brand-gold-400 font-bold font-mono text-xs">
            <Scan className="h-4.5 w-4.5 animate-pulse text-brand-gold-400" />
            <span>BARCODE SCANNER MACHINE EMULATOR</span>
          </div>
          <p className="text-xs text-slate-300">Scan or type the barcode value of any filtration part to instantly load, view, modify or dispatch stock levels.</p>
        </div>

        <div className="flex items-center space-x-2 bg-white/10 p-1.5 rounded-xl border border-white/10">
          <input
            type="text"
            placeholder="Scan / Type Barcode (e.g. 9312345678901)"
            value={scannerInput}
            onChange={e => setScannerInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') triggerBarcodeScan(); }}
            className="bg-transparent focus:outline-hidden text-xs px-2 py-1 text-white placeholder-slate-400 w-48 font-mono"
          />
          <button
            onClick={() => triggerBarcodeScan()}
            className="bg-[#0151aa] hover:bg-[#004da1] text-white px-3 py-1.5 rounded-lg text-[11px] font-black tracking-wide uppercase transition"
          >
            Trigger Scan
          </button>
        </div>
      </div>

      {scannerNotification && (
        <div className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-mono animate-bounce flex items-center space-x-2">
          <CheckCircle className="h-4 w-4" />
          <span>{scannerNotification}</span>
        </div>
      )}

      {/* Sub tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-2xl text-xs font-semibold w-max border border-slate-200/50">
        <button
          onClick={() => setSubTab('inventory')}
          className={`px-4.5 py-2.5 rounded-xl transition-all ${subTab === 'inventory' ? 'bg-white text-[#0151aa] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Inventory Ledger
        </button>
        <button
          onClick={() => setSubTab('suppliers')}
          className={`px-4.5 py-2.5 rounded-xl transition-all ${subTab === 'suppliers' ? 'bg-white text-[#0151aa] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Suppliers Directory
        </button>
        <button
          onClick={() => setSubTab('orders')}
          className={`px-4.5 py-2.5 rounded-xl transition-all ${subTab === 'orders' ? 'bg-white text-[#0151aa] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Purchase Orders
        </button>
        <button
          onClick={() => setSubTab('returns')}
          className={`px-4.5 py-2.5 rounded-xl transition-all ${subTab === 'returns' ? 'bg-white text-[#0151aa] shadow-xs font-bold' : 'text-slate-500 hover:text-slate-800'}`}
        >
          POS Returns
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder={`Search ${subTab}...`}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

        {subTab === 'inventory' && (
          <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
            <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-lg transition ${viewMode === 'list' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}>
              <List className="h-4 w-4" />
            </button>
            <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-white text-[#0151aa] shadow-xs' : 'text-slate-400'}`}>
              <Grid className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Main content split */}

      {/* SUBTAB: INVENTORY */}
      {subTab === 'inventory' && (
        viewMode === 'list' ? (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                    <th className="p-4">SKU / Code</th>
                    <th className="p-4">Part / Product Name</th>
                    <th className="p-4">Barcode Identifier</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Stock Level</th>
                    <th className="p-4 text-right">Cost Price</th>
                    <th className="p-4 text-right">Sale Price</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                  {filteredItems.map(item => {
                    const isLowStock = item.stockLevel <= item.reorderLevel;
                    return (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition">
                        <td className="p-4 font-mono font-bold text-slate-900">{item.sku}</td>
                        <td className="p-4">
                          <div className="font-bold text-slate-900">{item.name}</div>
                          <div className="text-[10px] text-slate-400">Supplier: {item.supplierName}</div>
                        </td>
                        <td className="p-4 font-mono text-slate-500">
                          <div className="flex items-center space-x-1">
                            <Barcode className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                            <span>{item.barcode}</span>
                          </div>
                        </td>
                        <td className="p-4"><span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono uppercase text-[9px] font-bold">{item.category}</span></td>
                        <td className="p-4 font-mono font-bold">
                          <span className={`px-2 py-0.5 rounded-lg ${isLowStock ? 'bg-rose-100 text-rose-800 font-extrabold' : 'bg-slate-100 text-slate-800'}`}>
                            {item.stockLevel} {item.uom} {isLowStock && '⚠️ LOW'}
                          </span>
                        </td>
                        <td className="p-4 text-right font-mono text-slate-500">${item.unitCost.toFixed(2)}</td>
                        <td className="p-4 text-right font-mono font-bold text-slate-950">${item.retailPrice.toFixed(2)}</td>
                        <td className="p-4 text-right space-x-1">
                          <button onClick={() => { setViewingItem(item); setShowViewModal(true); }} className="p-1 text-slate-400 hover:text-[#0151aa]"><Eye className="h-4 w-4" /></button>
                          <button onClick={() => handleOpenEditItem(item)} className="p-1 text-slate-400 hover:text-amber-600"><Edit3 className="h-4 w-4" /></button>
                          <button onClick={() => handleDeleteItem(item.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 font-mono">{item.sku}</span>
                    <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase ${
                      item.stockLevel <= item.reorderLevel ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>{item.stockLevel <= item.reorderLevel ? 'Low Stock' : 'In Stock'}</span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-sm">{item.name}</h3>
                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">Barcode: {item.barcode}</div>

                  <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-sans">Stock Level:</span>
                      <strong className="text-slate-900">{item.stockLevel} {item.uom}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-sans">Selling price:</span>
                      <strong className="text-brand-blue-700">${item.retailPrice}</strong>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-sans">Cost: ${item.unitCost}</span>
                  <div className="flex space-x-1">
                    <button onClick={() => { setViewingItem(item); setShowViewModal(true); }} className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-lg border border-slate-100"><Eye className="h-4 w-4" /></button>
                    <button onClick={() => handleOpenEditItem(item)} className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100"><Edit3 className="h-4 w-4" /></button>
                    <button onClick={() => handleDeleteItem(item.id)} className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-rose-600 rounded-lg border border-slate-100"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      {/* SUBTAB: SUPPLIERS */}
      {subTab === 'suppliers' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                <th className="p-4">ID</th>
                <th className="p-4">Supplier Name</th>
                <th className="p-4">Contact Person</th>
                <th className="p-4">Phone</th>
                <th className="p-4">Email</th>
                <th className="p-4">Payment Terms</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
              {filteredSuppliers.map(sup => (
                <tr key={sup.id} className="hover:bg-slate-50/50 transition">
                  <td className="p-4 font-mono font-bold text-slate-900">{sup.id}</td>
                  <td className="p-4 font-bold text-slate-900">{sup.name}</td>
                  <td className="p-4">{sup.contactName}</td>
                  <td className="p-4 font-mono">{sup.phone}</td>
                  <td className="p-4 font-mono text-brand-blue-600">{sup.email}</td>
                  <td className="p-4 font-medium text-slate-500">{sup.paymentTerms}</td>
                  <td className="p-4 text-right space-x-1">
                    <button onClick={() => handleOpenEditSupplier(sup)} className="p-1 text-slate-400 hover:text-amber-600"><Edit3 className="h-4 w-4" /></button>
                    <button onClick={() => handleDeleteSupplier(sup.id)} className="p-1 text-slate-400 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SUBTAB: POs */}
      {subTab === 'orders' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs p-6">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">Issued Purchase Orders</h3>
          <div className="divide-y divide-slate-100 text-xs space-y-4">
            {purchaseOrders.map(po => (
              <div key={po.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 font-mono">{po.poNo}</span>
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-bold text-[9px] font-mono">{po.status}</span>
                  </div>
                  <p className="text-slate-700 font-semibold mt-1">Supplier: {po.supplierName}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">Dispatched on: {po.createdAt}</p>
                </div>
                <div className="text-right font-mono">
                  <span className="text-slate-400 text-[10px] block">Order Value</span>
                  <span className="font-bold text-slate-800">${po.totalAmount.toFixed(2)} AUD</span>
                </div>
              </div>
            ))}
            {purchaseOrders.length === 0 && (
              <div className="text-center py-10 text-slate-400 italic">No Purchase Orders generated. Click "Raise PO" to order parts from wholesale channels.</div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB: RETURNS */}
      {subTab === 'returns' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs p-6">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">Supplier RMA Returns</h3>
          <div className="divide-y divide-slate-100 text-xs">
            {supplierReturns.map(ret => (
              <div key={ret.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 font-mono">{ret.returnNo}</span>
                    <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-bold text-[9px] font-mono">{ret.status}</span>
                  </div>
                  <p className="text-slate-700 font-semibold mt-1">Supplier: {ret.supplierName}</p>
                  <p className="text-[10px] text-rose-500 font-mono mt-0.5">Item returned: {ret.items?.[0]?.name} (Qty: {ret.items?.[0]?.quantity})</p>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 text-[10px] block">Reason</span>
                  <span className="font-bold text-slate-700 text-xs">{ret.items?.[0]?.reason || 'Warranty claim'}</span>
                </div>
              </div>
            ))}
            {supplierReturns.length === 0 && (
              <div className="text-center py-10 text-slate-400 italic">No returns registered. Click "Log Return" to process damaged items.</div>
            )}
          </div>
        </div>
      )}

      {/* ADD ITEM MODAL */}
      {showItemModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 overflow-y-auto max-h-[90vh]">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">{editingItem ? 'Edit Filtration Part' : 'Add New Filtration Part'}</h3>
              <button onClick={() => setShowItemModal(false)} className="p-1 text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleItemSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Part / Item Name</label>
                  <input type="text" required value={formPartName} onChange={e => setFormPartName(e.target.value)} placeholder="e.g. Activated Carbon Filter block" className="w-full border border-slate-200 rounded-xl p-2.5" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Category</label>
                  <select value={formCategory} onChange={e => setFormCategory(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-semibold">
                    <option value="Filters">Replacement Filters & Cartridges</option>
                    <option value="Membranes">RO Membranes & Core Seals</option>
                    <option value="UV Spares">UV Lamps & Sterilizer Spares</option>
                    <option value="Fittings">Fittings, Pipe & Valves</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">SKU Code</label>
                  <input type="text" required value={formSku} onChange={e => setFormSku(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Barcode Identifier</label>
                  <input type="text" required value={formBarcode} onChange={e => setFormBarcode(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Cost Price ($ AUD)</label>
                  <input type="number" required value={formCostPrice} onChange={e => setFormCostPrice(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Retail Sale Price ($ AUD)</label>
                  <input type="number" required value={formSalePrice} onChange={e => setFormSalePrice(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Initial Stock Qty</label>
                  <input type="number" required value={formInitialStock} onChange={e => setFormInitialStock(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Reorder Alert Level</label>
                  <input type="number" required value={formReorderLevel} onChange={e => setFormReorderLevel(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Unit of Measure (UOM)</label>
                  <select value={formUom} onChange={e => setFormUom(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white">
                    <option value="pcs">Pieces (pcs)</option>
                    <option value="pack">Pack of 3</option>
                    <option value="box">Whole Box</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Supplier Association</label>
                  <select value={formSupplierId} onChange={e => setFormSupplierId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-semibold">
                    {suppliers.map(s => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Warranty Period (Months)</label>
                  <select value={formWarrantyMonths} onChange={e => setFormWarrantyMonths(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white">
                    <option value={12}>12 Months Standard</option>
                    <option value={24}>24 Months Extended</option>
                    <option value={36}>36 Months Premium</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowItemModal(false)} className="px-4 py-2 text-slate-500 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer">Save Filtration Part</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD SUPPLIER MODAL */}
      {showSupplierModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">{editingSupplier ? 'Edit Supplier Details' : 'Register New Supplier'}</h3>
              <button onClick={() => setShowSupplierModal(false)} className="p-1 text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSupplierSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Supplier Company Name</label>
                <input type="text" required value={formSupName} onChange={e => setFormSupName(e.target.value)} placeholder="e.g. Queensland Water Wholesalers" className="w-full border border-slate-200 rounded-xl p-2.5" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Contact Name</label>
                  <input type="text" required value={formSupContact} onChange={e => setFormSupContact(e.target.value)} placeholder="David Smith" className="w-full border border-slate-200 rounded-xl p-2.5" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Supplier ABN</label>
                  <input type="text" value={formSupAbn} onChange={e => setFormSupAbn(e.target.value)} placeholder="34 100 200 900" className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Phone</label>
                  <input type="text" required value={formSupPhone} onChange={e => setFormSupPhone(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Email</label>
                  <input type="email" required value={formSupEmail} onChange={e => setFormSupEmail(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5" />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Payment Terms</label>
                <select value={formSupTerms} onChange={e => setFormSupTerms(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700">
                  <option value="Net 30">Net 30 Days (Standard)</option>
                  <option value="Net 15">Net 15 Days</option>
                  <option value="COD">Cash On Delivery (COD)</option>
                </select>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowSupplierModal(false)} className="px-4 py-2 text-slate-500 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer">Register Supplier</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PO MODAL */}
      {showPoModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Raise Wholesale Purchase Order</h3>
              <button onClick={() => setShowPoModal(false)} className="p-1 text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handlePoSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Select Supplier</label>
                <select value={formPoSupId} onChange={e => setFormPoSupId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-bold">
                  <option value="">-- Choose Supplier --</option>
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Select Filtration Part to Restock</label>
                <select value={formPoItemId} onChange={e => setFormPoItemId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-bold">
                  <option value="">-- Choose Part --</option>
                  {inventory.map(i => (
                    <option key={i.id} value={i.id}>{i.sku} - {i.name} (${i.unitCost} cost)</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Wholesale Quantity</label>
                <input type="number" value={formPoQty} onChange={e => setFormPoQty(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowPoModal(false)} className="px-4 py-2 text-slate-500 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer">Dispatch Purchase Order</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RETURN MODAL */}
      {showReturnModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">Log RMA Supplier Return</h3>
              <button onClick={() => setShowReturnModal(false)} className="p-1 text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleReturnSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Select Supplier</label>
                <select value={formRetSupId} onChange={e => setFormRetSupId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-bold">
                  <option value="">-- Choose Supplier --</option>
                  {suppliers.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Select Returned Part / Component</label>
                <select value={formRetItemId} onChange={e => setFormRetItemId(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5 bg-white text-slate-700 font-bold">
                  <option value="">-- Choose Part --</option>
                  {inventory.map(i => (
                    <option key={i.id} value={i.id}>{i.sku} - {i.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">RMA Return Qty</label>
                  <input type="number" value={formRetQty} onChange={e => setFormRetQty(Number(e.target.value))} className="w-full border border-slate-200 rounded-xl p-2.5 font-mono" />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">RMA Reason</label>
                  <input type="text" value={formRetReason} onChange={e => setFormRetReason(e.target.value)} className="w-full border border-slate-200 rounded-xl p-2.5" />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button type="button" onClick={() => setShowReturnModal(false)} className="px-4 py-2 text-slate-500 font-bold">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold cursor-pointer">Submit Return File</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW PART MODAL */}
      {showViewModal && viewingItem && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button onClick={() => setShowViewModal(false)} className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"><X className="h-5 w-5" /></button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-2 border border-indigo-100">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">{viewingItem.sku}</h3>
              <p className="text-xs font-bold text-brand-blue-700 mt-1">{viewingItem.name}</p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-400 font-medium">Barcode value:</span>
                  <strong className="text-slate-900 font-mono text-[11px]">{viewingItem.barcode}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Stock count:</span>
                  <strong className="text-emerald-700 font-mono">{viewingItem.stockLevel} {viewingItem.uom}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reorder Alert Trigger:</span>
                  <strong className="text-slate-700 font-mono">{viewingItem.reorderLevel} units</strong>
                </div>
              </div>

              <div className="p-4 bg-brand-blue-50/10 rounded-2xl border border-brand-blue-100/50 space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Wholesale Unit Cost:</span>
                  <strong className="text-slate-900 font-mono">${viewingItem.unitCost.toFixed(2)} AUD</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Customer Retail Price:</span>
                  <strong className="text-brand-blue-700 font-mono font-extrabold">${viewingItem.retailPrice.toFixed(2)} AUD</strong>
                </div>
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEditItem(viewingItem)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Filtration Part</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
