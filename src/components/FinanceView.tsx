/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  DollarSign, 
  Receipt, 
  FileCheck2, 
  Plus, 
  PlusCircle, 
  Search,
  CheckCircle,
  AlertCircle,
  TrendingDown
} from 'lucide-react';
import { Invoice, Payment, Expense } from '../types';

interface FinanceViewProps {
  invoices: Invoice[];
  payments: Payment[];
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id' | 'expenseNo' | 'createdAt'>) => void;
  onRecordPayment: (payment: Omit<Payment, 'id' | 'paymentNo' | 'createdAt'>) => void;
}

export default function FinanceView({
  invoices,
  payments,
  expenses,
  onAddExpense,
  onRecordPayment
}: FinanceViewProps) {
  const [finSubTab, setFinSubTab] = useState<'invoices' | 'payments' | 'expenses'>('invoices');
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Expense Form State
  const [expenseAmount, setExpenseAmount] = useState(50);
  const [expenseCat, setExpenseCat] = useState<any>('Technician Fuel');
  const [expenseMerchant, setExpenseMerchant] = useState('Shell Toowong');
  const [expenseNotes, setExpenseNotes] = useState('');

  // Payment Form State
  const [payInvoiceId, setPayInvoiceId] = useState('');
  const [payAmount, setPayAmount] = useState(100);
  const [payMethod, setPayMethod] = useState<any>('Credit Card');
  const [payNotes, setPayNotes] = useState('');

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddExpense({
      amount: Number(expenseAmount),
      category: expenseCat,
      merchant: expenseMerchant,
      notes: expenseNotes,
      status: 'Approved'
    });
    setExpenseMerchant('');
    setExpenseNotes('');
    setShowExpenseModal(false);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payInvoiceId) return;
    const inv = invoices.find(i => i.id === payInvoiceId);
    if (!inv) return;

    onRecordPayment({
      invoiceId: payInvoiceId,
      invoiceNo: inv.invoiceNo,
      customerName: inv.customerName,
      amount: Number(payAmount),
      paymentMethod: payMethod,
      type: Number(payAmount) >= inv.totalAmount - inv.amountPaid ? 'Payment' : 'Partial',
      notes: payNotes
    });
    setPayInvoiceId('');
    setPayNotes('');
    setShowPaymentModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Sub tabs */}
      <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold w-max">
        <button
          onClick={() => setFinSubTab('invoices')}
          className={`px-4 py-2 rounded-lg transition ${finSubTab === 'invoices' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Quotes to Invoices
        </button>
        <button
          onClick={() => setFinSubTab('payments')}
          className={`px-4 py-2 rounded-lg transition ${finSubTab === 'payments' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Payments (Refunds/Partial)
        </button>
        <button
          onClick={() => setFinSubTab('expenses')}
          className={`px-4 py-2 rounded-lg transition ${finSubTab === 'expenses' ? 'bg-white text-sky-600 shadow-xs' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Expense Tracking
        </button>
      </div>

      {/* FINANCE SUBTAB: INVOICES */}
      {finSubTab === 'invoices' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Receivables Ledger & Due Dates
            </h3>
            <button
              onClick={() => setShowPaymentModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center space-x-1 shadow-sm transition"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Record Client Payment</span>
            </button>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-bold font-mono uppercase text-[10px]">
                  <th className="py-3 pr-4">Invoice No</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Due Date</th>
                  <th className="py-3 px-4 text-right">Total Amount</th>
                  <th className="py-3 px-4 text-right">Amount Paid</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/40 transition">
                    <td className="py-3 pr-4 font-bold font-mono text-slate-900">{inv.invoiceNo}</td>
                    <td className="py-3 px-4 font-semibold text-slate-700">{inv.customerName}</td>
                    <td className="py-3 px-4 font-mono text-slate-500">{inv.dueDate}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-slate-800">${inv.totalAmount.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right font-mono text-emerald-600 font-bold">${inv.amountPaid.toFixed(2)}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        inv.status === 'Fully Paid' ? 'bg-emerald-100 text-emerald-800' :
                        inv.status === 'Partially Paid' ? 'bg-amber-100 text-amber-800' :
                        'bg-rose-100 text-rose-800'
                      }`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* FINANCE SUBTAB: PAYMENTS */}
      {finSubTab === 'payments' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 overflow-hidden">
          <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider mb-4">
            Authorized Transaction History Ledger
          </h3>
          <div className="divide-y divide-slate-100 text-xs">
            {payments.map((p) => (
              <div key={p.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-950 font-mono">{p.paymentNo}</span>
                    <span className="text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 font-mono">Invoice {p.invoiceNo}</span>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-1">{p.customerName}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Method: {p.paymentMethod} · Notes: "{p.notes || 'N/A'}"</p>
                </div>

                <div className="flex items-center space-x-4">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    p.type === 'Payment' ? 'bg-emerald-50 text-emerald-700' :
                    p.type === 'Partial' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                  }`}>
                    {p.type}
                  </span>
                  <span className="font-mono font-bold text-sm text-slate-800">${p.amount.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FINANCE SUBTAB: EXPENSES */}
      {finSubTab === 'expenses' && (
        <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-xs font-bold font-mono text-slate-400 uppercase tracking-wider">
              Field Expense Ledger & Payout Approvals
            </h3>
            <button
              onClick={() => setShowExpenseModal(true)}
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-1.5 px-3 rounded-lg text-xs flex items-center space-x-1 shadow-xs transition"
            >
              <Plus className="h-4 w-4" />
              <span>Record Expense</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {expenses.map((e) => (
              <div key={e.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 font-mono">{e.expenseNo}</span>
                    <span className="text-[10px] bg-slate-100 text-slate-500 font-mono px-2 py-0.5 rounded-full">
                      {e.category}
                    </span>
                  </div>
                  <h4 className="font-semibold text-slate-800 mt-1">{e.merchant}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Notes: "{e.notes || 'N/A'}"</p>
                </div>

                <div className="flex items-center space-x-6 text-right">
                  <div className="font-mono">
                    <span className="text-slate-400 text-[10px] block">Amount</span>
                    <span className="font-bold text-rose-600">${e.amount.toFixed(2)}</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[9px] uppercase tracking-wider font-mono">
                    {e.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RECORD CLIENT PAYMENT MODAL */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-emerald-600" />
              <span>Record Client Payment Slip</span>
            </h3>
            <form onSubmit={handlePaymentSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Target Invoice</label>
                <select
                  required
                  value={payInvoiceId}
                  onChange={e => {
                    setPayInvoiceId(e.target.value);
                    const invoice = invoices.find(i => i.id === e.target.value);
                    if (invoice) {
                      setPayAmount(invoice.totalAmount - invoice.amountPaid);
                    }
                  }}
                  className="w-full border border-slate-200 rounded-xl p-2"
                >
                  <option value="">-- Choose Receivable --</option>
                  {invoices.filter(i => i.status !== 'Fully Paid').map(i => (
                    <option key={i.id} value={i.id}>
                      {i.invoiceNo} - {i.customerName} (Bal: ${(i.totalAmount - i.amountPaid).toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Amount Paid ($)</label>
                  <input
                    type="number"
                    required
                    value={payAmount}
                    onChange={e => setPayAmount(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Payment Method</label>
                  <select
                    value={payMethod}
                    onChange={e => setPayMethod(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Credit Card">Credit Card (Stripe)</option>
                    <option value="EFT Bank Transfer">EFT Bank Transfer</option>
                    <option value="Cash">Cash Handover</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Reference Notes</label>
                <input
                  type="text"
                  value={payNotes}
                  onChange={e => setPayNotes(e.target.value)}
                  placeholder="Txn ID, dynamic details..."
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 text-white rounded-xl font-bold"
                >
                  Record Payment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* RECORD EXPENSE MODAL */}
      {showExpenseModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center space-x-2">
              <Receipt className="h-5 w-5 text-sky-600" />
              <span>Record Technician Field Expense</span>
            </h3>
            <form onSubmit={handleExpenseSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Category</label>
                  <select
                    value={expenseCat}
                    onChange={e => setExpenseCat(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-xl p-2"
                  >
                    <option value="Technician Fuel">Technician Fuel</option>
                    <option value="Contractor Payout">Contractor Payout</option>
                    <option value="Tools & Equipment">Tools & Equipment</option>
                    <option value="Office Supplies">Office Supplies</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-500 mb-1">Amount Spent ($)</label>
                  <input
                    type="number"
                    required
                    value={expenseAmount}
                    onChange={e => setExpenseAmount(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-xl p-2.5 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Merchant / Vendor</label>
                <input
                  type="text"
                  required
                  value={expenseMerchant}
                  onChange={e => setExpenseMerchant(e.target.value)}
                  placeholder="e.g. Caltex Milton"
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Reference/Van Notes</label>
                <input
                  type="text"
                  value={expenseNotes}
                  onChange={e => setExpenseNotes(e.target.value)}
                  placeholder="Fuel for Van 3, plumbing sealants..."
                  className="w-full border border-slate-200 rounded-xl p-2.5"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowExpenseModal(false)}
                  className="px-4 py-2 text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-600 text-white rounded-xl font-bold"
                >
                  Approve Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
