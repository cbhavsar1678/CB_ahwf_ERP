/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  propertyType: 'Residential' | 'Commercial' | 'Industrial';
  notes?: string;
}

export interface Customer {
  id: string;
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  properties: Property[];
  createdAt: string;
  status: 'Active' | 'Inactive';
}

export type TrackedProduct = 'Whole House Filter' | 'OXY RICH RO' | 'UV Sterilizer' | 'Water Softener' | 'Alkaline RO System' | 'Service Maintenance';

export interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  companyName?: string;
  suburb?: string;
  postcode?: string;
  productOfInterest: TrackedProduct;
  source: string;
  status: 'New' | 'In Progress' | 'Quoted' | 'Won' | 'Lost';
  estimatedValue: number;
  notes?: string;
  createdAt: string;
}

export interface Technician {
  id: string;
  name: string;
  email: string;
  phone: string;
  abn: string; // Australian Business Number or equivalent
  licensing: string; // e.g., "Plumbing Lic #PL12039, Electrical Connect"
  hourlyRate: number;
  rating: number;
  skills: string[];
  status: 'Active' | 'On Leave' | 'Suspended';
}

export interface ServiceChecklist {
  preInstallInspection: boolean;
  pressureTestPsi: number;
  membraneSealed: boolean;
  flushExecuted: boolean;
  leakCheckPassed: boolean;
  customerSigned: boolean;
}

export interface Job {
  id: string;
  jobNo: string; // e.g. JOB-1002
  customerId: string;
  customerName: string;
  propertyAddress: string;
  technicianId: string;
  technicianName: string;
  jobType: 'Installation' | 'Repair' | 'Routine Service' | 'Emergency';
  scheduledDate: string; // YYYY-MM-DD
  timeSlot: 'Morning (8AM-12PM)' | 'Afternoon (12PM-4PM)' | 'Evening (4PM-8PM)';
  status: 'Pending' | 'Dispatched' | 'In Progress' | 'Completed' | 'Cancelled';
  price: number;
  warrantyPeriodMonths: number;
  checklist: ServiceChecklist;
  notes?: string;
  createdAt: string;
}

export interface Warranty {
  id: string;
  jobId: string;
  jobNo: string;
  customerName: string;
  productName: string;
  serialNumber: string;
  startDate: string;
  expiryDate: string;
  status: 'Active' | 'Expired' | 'Voided';
}

export interface Subscription {
  id: string;
  customerId: string;
  customerName: string;
  planName: 'PureFlow Premium' | 'RO Maintenance Plus' | 'Commercial Pure Ultra';
  priceMonthly: number;
  startDate: string;
  nextRenewalDate: string; // Used for 1-month pre-expiry trigger logic
  status: 'Active' | 'Pending Cancel' | 'Expired';
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  barcode: string; // e.g., "9312345678901"
  qrCode: string;  // QR payload
  serialNumber?: string;
  category: string;
  stockLevel: number;
  reorderLevel: number; // For Low Stock Alerts
  uom: string; // Unit of Measure (pcs, pack, liters)
  unitCost: number;
  retailPrice: number;
  supplierId: string;
  supplierName: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  paymentTerms: string; // e.g., "Net 30"
  abn?: string;
}

export interface PurchaseOrder {
  id: string;
  poNo: string;
  supplierId: string;
  supplierName: string;
  items: { itemId: string; name: string; quantity: number; cost: number }[];
  totalAmount: number;
  status: 'Draft' | 'Sent' | 'Goods Received' | 'Cancelled';
  createdAt: string;
}

export interface SupplierReturn {
  id: string;
  returnNo: string;
  supplierId: string;
  supplierName: string;
  items: { itemId: string; name: string; quantity: number; reason: string }[];
  status: 'Pending' | 'Shipped' | 'Refunded';
  createdAt: string;
}

export interface Quote {
  id: string;
  quoteNo: string;
  customerId: string;
  customerName: string;
  leadId?: string;
  items: { description: string; qty: number; unitPrice: number; total: number }[];
  subtotal: number;
  taxRate: number; // e.g. 0.10 for GST
  taxAmount: number;
  totalAmount: number;
  status: 'Draft' | 'Sent' | 'Approved' | 'Declined' | 'Converted';
  validUntil: string;
  createdAt: string;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  customerId: string;
  customerName: string;
  quoteId?: string;
  quoteNo?: string;
  items: { description: string; qty: number; unitPrice: number; total: number }[];
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  amountPaid: number;
  status: 'Unpaid' | 'Partially Paid' | 'Fully Paid' | 'Overdue' | 'Refunded';
  dueDate: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  paymentNo: string;
  invoiceId: string;
  invoiceNo: string;
  customerName: string;
  amount: number;
  paymentMethod: 'Credit Card' | 'EFT Bank Transfer' | 'Cash' | 'Stripe';
  type: 'Payment' | 'Partial' | 'Refund';
  notes?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  expenseNo: string;
  category: 'Technician Fuel' | 'Contractor Payout' | 'Tools & Equipment' | 'Office Supplies' | 'Marketing';
  amount: number;
  technicianId?: string;
  technicianName?: string;
  merchant: string;
  notes?: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  ticketNo: string;
  customerName: string;
  subject: string;
  category: 'System Malfunction' | 'Leakage Alert' | 'Filter Change Required' | 'Billing Dispute';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  createdAt: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  tags: string[];
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  audience: 'All' | 'Technicians' | 'Customers';
  createdAt: string;
}

export interface MarketingCampaign {
  id: string;
  name: string;
  channel: 'Email' | 'SMS' | 'WhatsApp';
  audience: string;
  sentCount: number;
  openRate?: number;
  conversionRate?: number;
  status: 'Draft' | 'Scheduled' | 'Sent' | 'Active';
  createdAt: string;
}

export interface ReferralTracker {
  id: string;
  referrerName: string;
  refereeName: string;
  rewardType: string;
  status: 'Pending' | 'Approved' | 'Paid';
  createdAt: string;
}

export interface RBACRole {
  name: string;
  permissions: {
    dashboard: boolean;
    crm: boolean;
    operations: boolean;
    resources: boolean;
    finance: boolean;
    reports: boolean;
    support: boolean;
    marketing: boolean;
    settings: boolean;
    sysadmin: boolean;
  };
}

export interface Taxonomy {
  categories: string[];
  locations: string[];
  states: string[];
  uoms: string[];
  paymentTerms: string[];
  statuses: string[];
  taxRates: { name: string; rate: number }[];
}

export interface Sale {
  id: string;
  saleNo: string;
  customerId: string;
  customerName: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  status: 'Completed' | 'Pending' | 'Cancelled';
  saleDate: string;
  paymentMethod: string;
  installationSite: string;
  salesRep: string;
}

export interface Inquiry {
  id: string;
  name: string;
  customerName?: string;
  address?: string;
  subject?: string;
  message?: string;
  serviceInterest?: string;
  email: string;
  phone: string;
  companyName?: string;
  source: any;
  interestProduct?: string;
  notes?: string;
  status: any;
  createdAt: string;
}

