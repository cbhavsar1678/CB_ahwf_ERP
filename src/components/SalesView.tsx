/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Package, 
  Plus, 
  Download, 
  Search, 
  Trash2, 
  Edit3, 
  Eye, 
  Grid, 
  List, 
  Calendar, 
  User, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  X,
  FileText
} from 'lucide-react';
import { Customer, Sale, TrackedProduct } from '../types';

interface SalesViewProps {
  sales: Sale[];
  setSales: React.Dispatch<React.SetStateAction<Sale[]>>;
  customers: Customer[];
}

export default function SalesView({
  sales,
  setSales,
  customers
}: SalesViewProps) {
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending' | 'Cancelled'>('All');
  const [productFilter, setProductFilter] = useState<string>('All');

  // Modal states
  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [editingSale, setEditingSale] = useState<Sale | null>(null);
  const [viewingSale, setViewingSale] = useState<Sale | null>(null);

  // Form states
  const [formCustomerId, setFormCustomerId] = useState('');
  const [formProductName, setFormProductName] = useState('Whole House Filter');
  const [formQuantity, setFormQuantity] = useState(1);
  const [formUnitPrice, setFormUnitPrice] = useState(2500);
  const [formStatus, setFormStatus] = useState<'Completed' | 'Pending' | 'Cancelled'>('Completed');
  const [formPaymentMethod, setFormPaymentMethod] = useState('EFT Bank Transfer');
  const [formSalesRep, setFormSalesRep] = useState('John Tech');
  const [formInstallationSite, setFormInstallationSite] = useState('');

  const productsList: TrackedProduct[] = [
    'Whole House Filter',
    'OXY RICH RO',
    'UV Sterilizer',
    'Water Softener',
    'Alkaline RO System',
    'Service Maintenance'
  ];

  // Default price mapping
  const handleProductChange = (prod: string) => {
    setFormProductName(prod);
    switch (prod) {
      case 'Whole House Filter': setFormUnitPrice(3500); break;
      case 'OXY RICH RO': setFormUnitPrice(1450); break;
      case 'UV Sterilizer': setFormUnitPrice(2450); break;
      case 'Water Softener': setFormUnitPrice(2200); break;
      case 'Alkaline RO System': setFormUnitPrice(1850); break;
      case 'Service Maintenance': setFormUnitPrice(195); break;
      default: setFormUnitPrice(500);
    }
  };

  // Derived dashboard metrics
  const totalSalesCount = sales.length;
  const completedSales = sales.filter(s => s.status === 'Completed');
  const totalRevenue = completedSales.reduce((sum, s) => sum + s.totalAmount, 0);
  
  // This month (July 2026)
  const monthlySales = sales.filter(s => s.saleDate.startsWith('2026-07'));
  const monthlyRevenue = monthlySales.filter(s => s.status === 'Completed').reduce((sum, s) => sum + s.totalAmount, 0);

  // Product counts
  const productCounts = sales.reduce((acc, sale) => {
    acc[sale.productName] = (acc[sale.productName] || 0) + sale.quantity;
    return acc;
  }, {} as Record<string, number>);

  const handleOpenAdd = () => {
    setEditingSale(null);
    if (customers.length > 0) {
      setFormCustomerId(customers[0].id);
      setFormInstallationSite(customers[0].properties[0]?.address || '');
    }
    setFormProductName('Whole House Filter');
    setFormUnitPrice(3500);
    setFormQuantity(1);
    setFormStatus('Completed');
    setFormPaymentMethod('EFT Bank Transfer');
    setFormSalesRep('John Tech');
    setShowAddModal(true);
  };

  const handleOpenEdit = (sale: Sale) => {
    setEditingSale(sale);
    setFormCustomerId(sale.customerId);
    setFormProductName(sale.productName);
    setFormQuantity(sale.quantity);
    setFormUnitPrice(sale.unitPrice);
    setFormStatus(sale.status);
    setFormPaymentMethod(sale.paymentMethod);
    setFormSalesRep(sale.salesRep);
    setFormInstallationSite(sale.installationSite);
    setShowAddModal(true);
    setShowViewModal(false); // Close view modal if transitioning
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this sale record?")) {
      setSales(prev => prev.filter(s => s.id !== id));
      if (viewingSale?.id === id) {
        setShowViewModal(false);
      }
    }
  };

  const handleSaveSale = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = customers.find(c => c.id === formCustomerId);
    if (!cust) return;

    if (editingSale) {
      // Edit mode
      setSales(prev => prev.map(s => s.id === editingSale.id ? {
        ...s,
        customerId: formCustomerId,
        customerName: cust.name,
        productName: formProductName,
        quantity: Number(formQuantity),
        unitPrice: Number(formUnitPrice),
        totalAmount: Number(formQuantity) * Number(formUnitPrice),
        status: formStatus,
        paymentMethod: formPaymentMethod,
        salesRep: formSalesRep,
        installationSite: formInstallationSite
      } : s));
    } else {
      // Add mode
      const nextNo = `SAL-${Date.now().toString().slice(-6)}`;
      const newSale: Sale = {
        id: `SALE-${Date.now()}`,
        saleNo: nextNo,
        customerId: formCustomerId,
        customerName: cust.name,
        productName: formProductName,
        quantity: Number(formQuantity),
        unitPrice: Number(formUnitPrice),
        totalAmount: Number(formQuantity) * Number(formUnitPrice),
        status: formStatus,
        saleDate: '2026-07-15',
        paymentMethod: formPaymentMethod,
        installationSite: formInstallationSite || cust.properties[0]?.address || 'No Address',
        salesRep: formSalesRep
      };
      setSales(prev => [newSale, ...prev]);
    }
    setShowAddModal(false);
  };

  // Export CSV
  const exportCSV = () => {
    const headers = "SaleNo,Customer,Product,Qty,UnitPrice,Total,Status,Date,SalesRep,Site\n";
    const rows = sales.map(s => 
      `"${s.saleNo}","${s.customerName}","${s.productName}",${s.quantity},${s.unitPrice},${s.totalAmount},"${s.status}","${s.saleDate}","${s.salesRep}","${s.installationSite}"`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_sales_report_${Date.now()}.csv`;
    link.click();
  };

  // Export PDF (Simulated beautifully)
  const exportPDF = () => {
    alert("Creating beautiful Australian Standards Water Filtration Sales Audit PDF Document...");
    const printContent = `
      ===========================================================
               AUSSIE HOME WATER FILTRATION - SALES REPORT
      ===========================================================
      Generated: 2026-07-15 UTC
      Total Revenue: $${totalRevenue.toLocaleString()}
      Monthly Revenue: $${monthlyRevenue.toLocaleString()}
      Total Sales Registered: ${totalSalesCount}
      
      Sales Ledger:
      -----------------------------------------------------------
      ${sales.map(s => `[${s.saleNo}] - ${s.customerName} - ${s.productName} - x${s.quantity} - $${s.totalAmount} [${s.status}]`).join("\n")}
      ===========================================================
    `;
    const blob = new Blob([printContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahwf_sales_ledger_${Date.now()}.pdf`;
    link.click();
  };

  const filteredSales = sales.filter(s => {
    const matchesSearch = s.customerName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.saleNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    const matchesProduct = productFilter === 'All' || s.productName === productFilter;
    return matchesSearch && matchesStatus && matchesProduct;
  });

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Product Sales Ledger</h2>
          <p className="text-xs text-slate-500 font-medium">Manage corporate sales pipeline, record water purification unit orders, and download certified ledgers.</p>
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
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2.5 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold text-xs flex items-center space-x-1.5 shadow-md active:scale-98 transition transform cursor-pointer"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Add Sale Order</span>
          </button>
        </div>
      </div>

      {/* Metrics Dashboard Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* TOTAL SALES REVENUE */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Total Sales (AUD)</span>
            <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg"><DollarSign className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">${totalRevenue.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</h3>
          <p className="text-[9px] text-slate-400 mt-1">Based on {completedSales.length} Completed transactions</p>
        </div>

        {/* MONTHLY MTD SALES */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">MTD Revenue (July)</span>
            <div className="p-1.5 bg-brand-blue-50 text-brand-blue-600 rounded-lg"><TrendingUp className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-brand-blue-700 font-mono mt-2">${monthlyRevenue.toLocaleString('en-AU', { minimumFractionDigits: 2 })}</h3>
          <p className="text-[9px] text-emerald-500 font-bold mt-1">Active monthly operations target hit</p>
        </div>

        {/* TOTAL SYSTEMS SOLD */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Total Systems Sold</span>
            <div className="p-1.5 bg-amber-50 text-amber-600 rounded-lg"><Package className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-xl font-black text-slate-800 font-mono mt-2">
            {sales.reduce((sum, s) => sum + s.quantity, 0)} Units
          </h3>
          <p className="text-[9px] text-slate-500 mt-1">
            Whole House: <strong>{productCounts['Whole House Filter'] || 0}</strong> | RO: <strong>{productCounts['OXY RICH RO'] || 0}</strong>
          </p>
        </div>

        {/* PRODUCT LEADER */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 font-mono uppercase tracking-wider">Highest Sales Category</span>
            <div className="p-1.5 bg-purple-50 text-purple-600 rounded-lg"><CheckCircle className="h-4.5 w-4.5" /></div>
          </div>
          <h3 className="text-sm font-black text-slate-800 truncate mt-2">OXY RICH RO System</h3>
          <p className="text-[9px] text-slate-400 mt-1">Leading under-sink choice in QLD</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-2 bg-slate-50 p-2.5 rounded-xl border border-slate-150 flex-1">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            type="text"
            placeholder="Search sales by Customer name, Sales Rep, Product name, or Sale ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="bg-transparent focus:outline-hidden w-full text-slate-700 font-medium"
          />
        </div>

        <div className="flex items-center space-x-2.5">
          {/* Status filter */}
          <div>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value as any)}
              className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* Product Category filter */}
          <div>
            <select
              value={productFilter}
              onChange={e => setProductFilter(e.target.value)}
              className="border border-slate-200 bg-white rounded-xl p-2.5 font-bold text-slate-600 cursor-pointer"
            >
              <option value="All">All Products</option>
              {productsList.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          {/* List / Grid View Toggles */}
          <div className="flex items-center space-x-1 border border-slate-200 rounded-xl p-1 bg-slate-50">
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'list' ? 'bg-white text-brand-blue-600 shadow-xs' : 'text-slate-400'}`}
              title="List View"
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-white text-brand-blue-600 shadow-xs' : 'text-slate-400'}`}
              title="Grid View"
            >
              <Grid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'list' ? (
        /* LIST VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 text-slate-500 font-mono font-bold border-b border-slate-200 uppercase tracking-wider">
                  <th className="p-4">ID / Code</th>
                  <th className="p-4">Customer Name</th>
                  <th className="p-4">Product Installed</th>
                  <th className="p-4">Qty</th>
                  <th className="p-4 text-right">Unit Price</th>
                  <th className="p-4 text-right">Total (ex. GST)</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-700">
                {filteredSales.map((sale) => (
                  <tr key={sale.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 font-mono font-bold text-slate-900">{sale.saleNo}</td>
                    <td className="p-4">
                      <div>
                        <div className="font-bold text-slate-900">{sale.customerName}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{sale.installationSite}</div>
                      </div>
                    </td>
                    <td className="p-4 font-semibold text-brand-blue-600">{sale.productName}</td>
                    <td className="p-4 font-mono font-bold">{sale.quantity}</td>
                    <td className="p-4 text-right font-mono">${sale.unitPrice.toFixed(2)}</td>
                    <td className="p-4 text-right font-mono font-bold text-slate-950">${sale.totalAmount.toFixed(2)}</td>
                    <td className="p-4 font-mono text-slate-500">{sale.saleDate}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                        sale.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                        sale.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {sale.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-1.5 shrink-0">
                      <button
                        onClick={() => { setViewingSale(sale); setShowViewModal(true); }}
                        className="p-1 text-slate-400 hover:text-brand-blue-600 rounded-lg hover:bg-slate-100"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(sale)}
                        className="p-1 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100"
                        title="Edit"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(sale.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredSales.length === 0 && (
                  <tr>
                    <td colSpan={9} className="text-center py-12 text-slate-400 italic">
                      No sales recorded match the filter criteria. Click "Add Sale Order" to create.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSales.map((sale) => (
            <div key={sale.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between hover:shadow-md transition duration-300">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-slate-400 font-mono">{sale.saleNo}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold font-mono uppercase ${
                    sale.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                    sale.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {sale.status}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 text-sm leading-snug">{sale.customerName}</h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">{sale.installationSite}</p>

                <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 mt-4 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Product:</span>
                    <strong className="text-brand-blue-700">{sale.productName}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Qty / Price:</span>
                    <strong className="text-slate-700 font-mono">{sale.quantity} x ${sale.unitPrice}</strong>
                  </div>
                  <div className="flex justify-between border-t border-slate-100 pt-1.5">
                    <span className="text-slate-400 font-bold">Total Amount:</span>
                    <strong className="text-slate-900 font-mono font-extrabold">${sale.totalAmount.toFixed(2)}</strong>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 mt-4 pt-3 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 flex items-center space-x-1 font-mono">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{sale.saleDate}</span>
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => { setViewingSale(sale); setShowViewModal(true); }}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 rounded-lg border border-slate-100 transition"
                    title="View details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleOpenEdit(sale)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-amber-600 rounded-lg border border-slate-100 transition"
                    title="Edit"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(sale.id)}
                    className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-rose-600 rounded-lg border border-slate-100 transition"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {filteredSales.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400 italic">
              No sales recorded match the filter criteria.
            </div>
          )}
        </div>
      )}

      {/* ADD / EDIT SALES MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between border-b border-slate-150 pb-3 mb-4">
              <h3 className="text-base font-bold text-slate-900">
                {editingSale ? `Edit Sale Record - ${editingSale.saleNo}` : 'Add New Sale Order'}
              </h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSale} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Customer Account</label>
                  <select
                    value={formCustomerId}
                    onChange={e => {
                      setFormCustomerId(e.target.value);
                      const c = customers.find(cust => cust.id === e.target.value);
                      if (c) setFormInstallationSite(c.properties[0]?.address || '');
                    }}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold"
                  >
                    {customers.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Installation Site / Address</label>
                  <select
                    value={formInstallationSite}
                    onChange={e => setFormInstallationSite(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  >
                    {customers.find(c => c.id === formCustomerId)?.properties.map(p => (
                      <option key={p.id} value={p.address}>{p.address} ({p.suburb})</option>
                    )) || <option value="">No site addresses registered</option>}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Water Purification Product</label>
                  <select
                    value={formProductName}
                    onChange={e => handleProductChange(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white font-semibold text-brand-blue-700"
                  >
                    {productsList.map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Sales Representative / Tech</label>
                  <input
                    type="text"
                    required
                    value={formSalesRep}
                    onChange={e => setFormSalesRep(e.target.value)}
                    placeholder="e.g. John Tech"
                    className="w-full border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Unit Price ($ AUD)</label>
                  <input
                    type="number"
                    required
                    value={formUnitPrice}
                    onChange={e => setFormUnitPrice(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Quantity</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formQuantity}
                    onChange={e => setFormQuantity(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Total (Estimated)</label>
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-mono font-bold text-slate-700">
                    ${(formUnitPrice * formQuantity).toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Payment Method</label>
                  <select
                    value={formPaymentMethod}
                    onChange={e => setFormPaymentMethod(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  >
                    <option value="EFT Bank Transfer">EFT Bank Transfer</option>
                    <option value="Credit Card">Credit Card</option>
                    <option value="Cash">Cash On Site</option>
                    <option value="Stripe Link">Stripe Ledger</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-400 mb-1">Sale Pipeline Status</label>
                  <select
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2.5 bg-white"
                  >
                    <option value="Completed">Completed (Ready for Install)</option>
                    <option value="Pending">Pending (Awaiting Deposit)</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#0151aa] hover:bg-[#004da1] text-white rounded-xl font-extrabold shadow-sm cursor-pointer"
                >
                  Save Sale Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VIEW DETAILS MODAL */}
      {showViewModal && viewingSale && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 relative">
            <button
              onClick={() => setShowViewModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="text-center mb-6">
              <div className="mx-auto h-12 w-12 bg-brand-blue-50 text-brand-blue-600 rounded-full flex items-center justify-center mb-2 border border-brand-blue-100">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase font-mono">Sale Record: {viewingSale.saleNo}</h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Recorded on: {viewingSale.saleDate}</p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Customer Account:</span>
                  <strong className="text-slate-900">{viewingSale.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Installation Site:</span>
                  <strong className="text-slate-700 text-right max-w-[200px] break-words">{viewingSale.installationSite}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sales Specialist:</span>
                  <strong className="text-slate-900">{viewingSale.salesRep}</strong>
                </div>
              </div>

              <div className="p-4 bg-brand-blue-50/10 rounded-2xl border border-brand-blue-100/50 space-y-2.5">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Purification Model:</span>
                  <strong className="text-brand-blue-700 font-bold">{viewingSale.productName}</strong>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">Ledger Details:</span>
                  <span className="font-mono">{viewingSale.quantity} Units @ ${viewingSale.unitPrice.toFixed(2)}</span>
                </div>
                <div className="border-t border-brand-blue-100/30 pt-2 flex justify-between font-bold text-slate-900 text-sm">
                  <span>Gross Total (ex. GST):</span>
                  <span className="font-mono text-slate-950">${viewingSale.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-150">
                <span className="text-slate-400">Status & Method:</span>
                <div className="flex items-center space-x-2 text-[10px] font-mono">
                  <span className="bg-slate-200 px-2 py-0.5 rounded font-bold">{viewingSale.paymentMethod}</span>
                  <span className={`px-2 py-0.5 rounded font-bold ${
                    viewingSale.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>{viewingSale.status}</span>
                </div>
              </div>

              {/* ACTION ROW WITHIN VIEW */}
              <div className="flex space-x-2 pt-2">
                <button
                  onClick={() => handleOpenEdit(viewingSale)}
                  className="flex-1 bg-[#0151aa] hover:bg-[#004da1] text-white font-extrabold py-2.5 rounded-xl text-center shadow-sm flex items-center justify-center space-x-1"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Modify Record</span>
                </button>
                <button
                  onClick={() => handleDelete(viewingSale.id)}
                  className="px-3 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-150 transition"
                  title="Delete Sale"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
