/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Customer,
  Lead,
  Technician,
  Job,
  Subscription,
  InventoryItem,
  Supplier,
  Quote,
  Invoice,
  Payment,
  Expense,
  SupportTicket,
  KnowledgeArticle,
  Announcement,
  MarketingCampaign,
  ReferralTracker,
  RBACRole,
  Taxonomy,
  Warranty
} from '../types';

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'CUST-001',
    name: 'Sarah Jenkins',
    email: 'sarah.j@gmail.com',
    phone: '0412 345 678',
    properties: [
      {
        id: 'PROP-001',
        address: '14 Alverstone Street',
        suburb: 'Toowong',
        state: 'QLD',
        postcode: '4066',
        propertyType: 'Residential',
        notes: 'Main residence. OXY RICH RO system installed under kitchen sink.'
      },
      {
        id: 'PROP-002',
        address: '3/89 Coronation Drive',
        suburb: 'Milton',
        state: 'QLD',
        postcode: '4064',
        propertyType: 'Commercial',
        notes: 'Rental property. Whole House pre-filter unit in garage.'
      }
    ],
    createdAt: '2025-01-10',
    status: 'Active'
  },
  {
    id: 'CUST-002',
    name: 'David Miller',
    companyName: 'Miller & Co Dentists',
    email: 'info@millerdentistry.com.au',
    phone: '07 3345 8899',
    properties: [
      {
        id: 'PROP-003',
        address: 'Level 2, 45 Queen Street',
        suburb: 'Brisbane City',
        state: 'QLD',
        postcode: '4000',
        propertyType: 'Commercial',
        notes: 'Dental clinic requires dual stage UV filtration + Carbon block. Checked quarterly.'
      }
    ],
    createdAt: '2024-06-15',
    status: 'Active'
  },
  {
    id: 'CUST-003',
    name: 'Amanda Ross',
    email: 'amanda.ross@outlook.com',
    phone: '0499 888 777',
    properties: [
      {
        id: 'PROP-004',
        address: '56 Koala Crescent',
        suburb: 'Carindale',
        state: 'QLD',
        postcode: '4152',
        propertyType: 'Residential',
        notes: 'Whole House filtration + Alkaline RO. Water pressure runs high (75 PSI).'
      }
    ],
    createdAt: '2025-03-22',
    status: 'Active'
  },
  {
    id: 'CUST-004',
    name: 'George Henderson',
    email: 'g.henderson@hotkey.net.au',
    phone: '0423 555 111',
    properties: [
      {
        id: 'PROP-005',
        address: '112 Sandgate Road',
        suburb: 'Clayfield',
        state: 'QLD',
        postcode: '4011',
        propertyType: 'Residential',
        notes: 'Sediment pre-filter replacement only.'
      }
    ],
    createdAt: '2025-11-05',
    status: 'Inactive'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'LEAD-001',
    customerName: 'Marcus Aurelius Cafe',
    email: 'hello@marcusaurelius.cafe',
    phone: '0411 999 888',
    propertyAddress: '90 Adelaide St, Brisbane City QLD 4000',
    productOfInterest: 'UV Sterilizer',
    source: 'Google Search',
    status: 'New',
    estimatedValue: 2450,
    notes: 'Inquiry for high flow rate UV filtration system to service industrial espresso machine. Urgent installation requested.',
    createdAt: '2026-07-14'
  },
  {
    id: 'LEAD-002',
    customerName: 'Robert Vance',
    email: 'rvance@vancerefrigeration.com',
    phone: '0408 777 666',
    propertyAddress: '78 Progress Rd, Wacol QLD 4076',
    productOfInterest: 'Whole House Filter',
    source: 'Referral',
    status: 'In Progress',
    estimatedValue: 4500,
    notes: 'Wants full house system + heavy metal filters due to bore water odor and color. Quoting premium series.',
    createdAt: '2026-07-12'
  },
  {
    id: 'LEAD-003',
    customerName: 'Samantha Doyle',
    email: 'sam.doyle@gmail.com',
    phone: '0432 109 876',
    propertyAddress: '15 High St, Indooroopilly QLD 4068',
    productOfInterest: 'OXY RICH RO',
    source: 'Instagram Ads',
    status: 'Quoted',
    estimatedValue: 1850,
    notes: 'Quote QTE-2026-04 sent. Customer comparing with competitors. Follow up scheduled.',
    createdAt: '2026-07-10'
  },
  {
    id: 'LEAD-004',
    customerName: 'Zoe Sterling',
    email: 'zoe@sterlinginvestments.com',
    phone: '0404 111 222',
    propertyAddress: '24 Park Ave, New Farm QLD 4005',
    productOfInterest: 'Alkaline RO System',
    source: 'Website Form',
    status: 'Won',
    estimatedValue: 1950,
    notes: 'System ordered. Job created JOB-1004. Paid 50% deposit.',
    createdAt: '2026-07-08'
  }
];

export const INITIAL_TECHNICIANS: Technician[] = [
  {
    id: 'TECH-001',
    name: 'Liam Peterson',
    email: 'liam.p@hydroflow.com.au',
    phone: '0402 123 456',
    abn: '51 823 445 102',
    licensing: 'Plumbing Lic #QLD-PL-998822, Gasfitting Lic #GF-3344',
    hourlyRate: 85,
    rating: 4.9,
    skills: ['OXY RICH RO', 'Whole House Filter', 'Complex Plumbing', 'Commercial UV'],
    status: 'Active'
  },
  {
    id: 'TECH-002',
    name: 'Ethan Mitchell',
    email: 'ethan.m@hydroflow.com.au',
    phone: '0402 987 654',
    abn: '28 119 220 334',
    licensing: 'Electrical Lic #QLD-EL-443322, Plumbing Lic #PL-2244',
    hourlyRate: 90,
    rating: 4.7,
    skills: ['Alkaline RO System', 'UV Sterilizer', 'Water Softener', 'Pump Calibration'],
    status: 'Active'
  },
  {
    id: 'TECH-003',
    name: 'Marcus Vance',
    email: 'marcus.v@contractor.com.au',
    phone: '0405 555 444',
    abn: '90 334 112 009',
    licensing: 'Licensed Plumbing Contractor QLD #882211',
    hourlyRate: 110,
    rating: 4.8,
    skills: ['Industrial Reverse Osmosis', 'UV Sterilizer', 'Water Main Connections'],
    status: 'Active'
  },
  {
    id: 'TECH-004',
    name: 'Bruce Wayne',
    email: 'bwayne@wayneenterprises.com',
    phone: '0400 000 000',
    abn: '12 345 678 910',
    licensing: 'Advanced Water Treatment Certification #WTC-001',
    hourlyRate: 150,
    rating: 5.0,
    skills: ['Whole House Filter', 'Alkaline RO System'],
    status: 'On Leave'
  }
];

// Current local date in context is 2026-07-15.
// Let's design a 3-day window: July 14 (Yesterday), July 15 (Today), July 16 (Tomorrow).
export const INITIAL_JOBS: Job[] = [
  {
    id: 'JOB-1001',
    jobNo: 'JOB-260714-1',
    customerId: 'CUST-001',
    customerName: 'Sarah Jenkins',
    propertyAddress: '14 Alverstone Street, Toowong QLD 4066',
    technicianId: 'TECH-001',
    technicianName: 'Liam Peterson',
    jobType: 'Routine Service',
    scheduledDate: '2026-07-14',
    timeSlot: 'Morning (8AM-12PM)',
    status: 'Completed',
    price: 195,
    warrantyPeriodMonths: 6,
    checklist: {
      preInstallInspection: true,
      pressureTestPsi: 55,
      membraneSealed: true,
      flushExecuted: true,
      leakCheckPassed: true,
      customerSigned: true
    },
    notes: 'Routine 6-month filter replacement on OXY RICH RO. Added sediment pre-filter and carbon block. Sanitized holding tank. System checked and operating nominally.',
    createdAt: '2026-07-10'
  },
  {
    id: 'JOB-1002',
    jobNo: 'JOB-260715-1',
    customerId: 'CUST-002',
    customerName: 'David Miller',
    propertyAddress: 'Level 2, 45 Queen Street, Brisbane City QLD 4000',
    technicianId: 'TECH-001',
    technicianName: 'Liam Peterson',
    jobType: 'Installation',
    scheduledDate: '2026-07-15', // TODAY
    timeSlot: 'Morning (8AM-12PM)',
    status: 'In Progress',
    price: 1250,
    warrantyPeriodMonths: 12,
    checklist: {
      preInstallInspection: true,
      pressureTestPsi: 62,
      membraneSealed: true,
      flushExecuted: false,
      leakCheckPassed: false,
      customerSigned: false
    },
    notes: 'Installing commercial grade high flow rate dual UV Sterilizer. High pressure observed. Adding water pressure reduction valve.',
    createdAt: '2026-07-11'
  },
  {
    id: 'JOB-1003',
    jobNo: 'JOB-260715-2',
    customerId: 'CUST-003',
    customerName: 'Amanda Ross',
    propertyAddress: '56 Koala Crescent, Carindale QLD 4152',
    technicianId: 'TECH-002',
    technicianName: 'Ethan Mitchell',
    jobType: 'Repair',
    scheduledDate: '2026-07-15', // TODAY
    timeSlot: 'Afternoon (12PM-4PM)',
    status: 'Dispatched',
    price: 320,
    warrantyPeriodMonths: 3,
    checklist: {
      preInstallInspection: false,
      pressureTestPsi: 0,
      membraneSealed: false,
      flushExecuted: false,
      leakCheckPassed: false,
      customerSigned: false
    },
    notes: 'Reported minor leak under custom Alkaline RO faucet. Tech dispatched with replacement O-rings and faucet housing.',
    createdAt: '2026-07-13'
  },
  {
    id: 'JOB-1004',
    jobNo: 'JOB-260716-1',
    customerId: 'CUST-004',
    customerName: 'Zoe Sterling',
    propertyAddress: '24 Park Ave, New Farm QLD 4005',
    technicianId: 'TECH-003',
    technicianName: 'Marcus Vance',
    jobType: 'Installation',
    scheduledDate: '2026-07-16', // TOMORROW
    timeSlot: 'Afternoon (12PM-4PM)',
    status: 'Pending',
    price: 1950,
    warrantyPeriodMonths: 24,
    checklist: {
      preInstallInspection: false,
      pressureTestPsi: 0,
      membraneSealed: false,
      flushExecuted: false,
      leakCheckPassed: false,
      customerSigned: false
    },
    notes: 'Complete installation of premium Alkaline RO filtration + custom mineral reintroduction cartridge.',
    createdAt: '2026-07-14'
  }
];

export const INITIAL_WARRANTIES: Warranty[] = [
  {
    id: 'WARN-001',
    jobId: 'JOB-1001',
    jobNo: 'JOB-260714-1',
    customerName: 'Sarah Jenkins',
    productName: 'OXY RICH RO (Filter Pack)',
    serialNumber: 'SN-OXY-2025-9948',
    startDate: '2026-07-14',
    expiryDate: '2027-01-14',
    status: 'Active'
  },
  {
    id: 'WARN-002',
    jobId: 'JOB-1002',
    jobNo: 'JOB-260715-1',
    customerName: 'David Miller',
    productName: 'Commercial Dual UV Sterilizer',
    serialNumber: 'SN-UV-902-887',
    startDate: '2026-07-15',
    expiryDate: '2027-07-15',
    status: 'Active'
  }
];

// Context local date is 2026-07-15.
// The operations requirement mentions: "Subscription/Membership Renewals (with 1-month pre-expiry trigger logic)"
// This trigger logic checks subscriptions whose renewal date is within 30 days of today.
// In 2026-07-15, any renewal date between 2026-07-16 and 2026-08-15 should trigger this!
export const INITIAL_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'SUB-001',
    customerId: 'CUST-001',
    customerName: 'Sarah Jenkins',
    planName: 'PureFlow Premium',
    priceMonthly: 39.00,
    startDate: '2025-08-10',
    nextRenewalDate: '2026-08-10', // Triggers "Within 1 Month Pre-Expiry"! (July 15 to Aug 10 is 26 days)
    status: 'Active'
  },
  {
    id: 'SUB-002',
    customerId: 'CUST-002',
    customerName: 'David Miller',
    planName: 'Commercial Pure Ultra',
    priceMonthly: 129.00,
    startDate: '2025-07-20',
    nextRenewalDate: '2026-07-20', // Triggers "Within 1 Month Pre-Expiry"! (Only 5 days away!)
    status: 'Active'
  },
  {
    id: 'SUB-003',
    customerId: 'CUST-003',
    customerName: 'Amanda Ross',
    planName: 'RO Maintenance Plus',
    priceMonthly: 29.00,
    startDate: '2025-09-01',
    nextRenewalDate: '2026-09-01', // Safe, > 1 month (approx 47 days away)
    status: 'Active'
  },
  {
    id: 'SUB-004',
    customerId: 'CUST-004',
    customerName: 'George Henderson',
    planName: 'PureFlow Premium',
    priceMonthly: 39.00,
    startDate: '2025-02-15',
    nextRenewalDate: '2026-02-15', // Expired
    status: 'Expired'
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'INV-001',
    sku: 'FILT-SED-10',
    name: '5 Micron Sediment Pre-Filter (10")',
    barcode: '9311029304812',
    qrCode: 'SKU:FILT-SED-10|SERIAL:NONE',
    category: 'Filters',
    stockLevel: 140,
    reorderLevel: 30,
    uom: 'pcs',
    unitCost: 4.50,
    retailPrice: 15.00,
    supplierId: 'SUPP-001',
    supplierName: 'Aussie Water Wholesale'
  },
  {
    id: 'INV-002',
    sku: 'FILT-CARB-10',
    name: 'Activated Carbon Block Filter (10")',
    barcode: '9311029304829',
    qrCode: 'SKU:FILT-CARB-10|SERIAL:NONE',
    category: 'Filters',
    stockLevel: 18, // LOW STOCK TRIGGER (reorder level is 25!)
    reorderLevel: 25,
    uom: 'pcs',
    unitCost: 8.20,
    retailPrice: 24.50,
    supplierId: 'SUPP-001',
    supplierName: 'Aussie Water Wholesale'
  },
  {
    id: 'INV-003',
    sku: 'MEM-RO-OXY',
    name: 'OXY RICH Reverse Osmosis Membrane (75 GPD)',
    barcode: '9311029305017',
    qrCode: 'SKU:MEM-RO-OXY|SERIAL:SN-RO-OXY-44221',
    serialNumber: 'SN-RO-OXY-44221',
    category: 'Membranes',
    stockLevel: 6, // LOW STOCK TRIGGER (reorder level is 10)
    reorderLevel: 10,
    uom: 'pcs',
    unitCost: 45.00,
    retailPrice: 120.00,
    supplierId: 'SUPP-002',
    supplierName: 'Global Pure Tech Ltd'
  },
  {
    id: 'INV-004',
    sku: 'UV-LAMP-24',
    name: '24W Commercial UV Replacement Lamp',
    barcode: '9311029307769',
    qrCode: 'SKU:UV-LAMP-24|SERIAL:SN-UVL-00334',
    serialNumber: 'SN-UVL-00334',
    category: 'UV Lamps',
    stockLevel: 35,
    reorderLevel: 15,
    uom: 'pcs',
    unitCost: 32.00,
    retailPrice: 79.00,
    supplierId: 'SUPP-002',
    supplierName: 'Global Pure Tech Ltd'
  },
  {
    id: 'INV-005',
    sku: 'SYS-OXY-RO',
    name: 'OXY RICH RO Complete Alkaline System',
    barcode: '9311029308896',
    qrCode: 'SKU:SYS-OXY-RO|SERIAL:SN-SYS-OXY-2026-001',
    serialNumber: 'SN-SYS-OXY-2026-001',
    category: 'Systems',
    stockLevel: 4, // LOW STOCK TRIGGER (reorder level is 5)
    reorderLevel: 5,
    uom: 'pcs',
    unitCost: 380.00,
    retailPrice: 890.00,
    supplierId: 'SUPP-002',
    supplierName: 'Global Pure Tech Ltd'
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'SUPP-001',
    name: 'Aussie Water Wholesale',
    contactName: 'Neville Chamberlain',
    phone: '02 9822 4433',
    email: 'sales@aussiewaterwholesale.com.au',
    paymentTerms: 'Net 30',
    abn: '44 102 334 556'
  },
  {
    id: 'SUPP-002',
    name: 'Global Pure Tech Ltd',
    contactName: 'Kenji Sato',
    phone: '03 5543 9900',
    email: 'k.sato@globalpuretech.com',
    paymentTerms: 'Net 15',
    abn: '18 998 007 665'
  }
];

export const INITIAL_QUOTES: Quote[] = [
  {
    id: 'QTE-001',
    quoteNo: 'QTE-2026-01',
    customerId: 'CUST-001',
    customerName: 'Sarah Jenkins',
    items: [
      { description: 'OXY RICH RO System Installation & Fitting', qty: 1, unitPrice: 890, total: 890 },
      { description: 'Additional 10" Sed + Carbon replacement kit', qty: 2, unitPrice: 39.50, total: 79 }
    ],
    subtotal: 969,
    taxRate: 0.10, // 10% GST
    taxAmount: 96.9,
    totalAmount: 1065.90,
    status: 'Converted',
    validUntil: '2026-07-30',
    createdAt: '2026-06-28'
  },
  {
    id: 'QTE-002',
    quoteNo: 'QTE-2026-02',
    customerId: 'CUST-003',
    customerName: 'Amanda Ross',
    leadId: 'LEAD-003',
    items: [
      { description: 'Alkaline RO Water System Upgrade', qty: 1, unitPrice: 950, total: 950 },
      { description: 'Pressure Reduction Safety Valve (60 PSI limit)', qty: 1, unitPrice: 85, total: 85 },
      { description: 'Expert Technician Installation Labor', qty: 1, unitPrice: 170, total: 170 }
    ],
    subtotal: 1205,
    taxRate: 0.10,
    taxAmount: 120.5,
    totalAmount: 1325.50,
    status: 'Sent',
    validUntil: '2026-08-15',
    createdAt: '2026-07-10'
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: 'INV-2001',
    invoiceNo: 'INV-260710-1',
    customerId: 'CUST-001',
    customerName: 'Sarah Jenkins',
    quoteId: 'QTE-001',
    quoteNo: 'QTE-2026-01',
    items: [
      { description: 'OXY RICH RO System Installation & Fitting', qty: 1, unitPrice: 890, total: 890 },
      { description: 'Additional 10" Sed + Carbon replacement kit', qty: 2, unitPrice: 39.50, total: 79 }
    ],
    subtotal: 969,
    taxAmount: 96.9,
    totalAmount: 1065.90,
    amountPaid: 1065.90,
    status: 'Fully Paid',
    dueDate: '2026-07-24',
    createdAt: '2026-07-10'
  },
  {
    id: 'INV-2002',
    invoiceNo: 'INV-260715-1',
    customerId: 'CUST-002',
    customerName: 'David Miller',
    items: [
      { description: 'Commercial UV Sterilizer System Custom Fitout', qty: 1, unitPrice: 1250, total: 1250 },
      { description: 'Water pressure reduction valve', qty: 1, unitPrice: 120, total: 120 }
    ],
    subtotal: 1370,
    taxAmount: 137,
    totalAmount: 1507.00,
    amountPaid: 500.00, // Partially paid!
    status: 'Partially Paid',
    dueDate: '2026-07-30',
    createdAt: '2026-07-15'
  }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'PAY-001',
    paymentNo: 'PAY-260710-1',
    invoiceId: 'INV-2001',
    invoiceNo: 'INV-260710-1',
    customerName: 'Sarah Jenkins',
    amount: 1065.90,
    paymentMethod: 'Credit Card',
    type: 'Payment',
    notes: 'Paid via online Stripe portal. Reference txn_8832910a3.',
    createdAt: '2026-07-10'
  },
  {
    id: 'PAY-002',
    paymentNo: 'PAY-260715-1',
    invoiceId: 'INV-2002',
    invoiceNo: 'INV-260715-1',
    customerName: 'David Miller',
    amount: 500.00,
    paymentMethod: 'EFT Bank Transfer',
    type: 'Partial',
    notes: 'Initial deposit paid for installation clearance.',
    createdAt: '2026-07-15'
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'EXP-001',
    expenseNo: 'EXP-260714-1',
    category: 'Technician Fuel',
    amount: 68.50,
    technicianId: 'TECH-001',
    technicianName: 'Liam Peterson',
    merchant: 'Caltex Milton',
    notes: 'Fuel top-up for field van #3.',
    status: 'Approved',
    createdAt: '2026-07-14'
  },
  {
    id: 'EXP-002',
    expenseNo: 'EXP-260715-1',
    category: 'Contractor Payout',
    amount: 330.00,
    technicianId: 'TECH-003',
    technicianName: 'Marcus Vance',
    merchant: 'Marcus Vance Contractor Plumbing',
    notes: 'Payout for commercial install assistance under JOB-1004 contract.',
    status: 'Pending',
    createdAt: '2026-07-15'
  }
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TCK-001',
    ticketNo: 'TCK-10022',
    customerName: 'Sarah Jenkins',
    subject: 'Pressure gauge vibrating loudly after service',
    category: 'System Malfunction',
    priority: 'Medium',
    status: 'Open',
    createdAt: '2026-07-14'
  },
  {
    id: 'TCK-002',
    ticketNo: 'TCK-10023',
    customerName: 'David Miller',
    subject: 'Scheduled filter checklist validation error',
    category: 'Filter Change Required',
    priority: 'High',
    status: 'In Progress',
    createdAt: '2026-07-15'
  }
];

export const KNOWLEDGE_BASE: KnowledgeArticle[] = [
  {
    id: 'KB-001',
    title: 'How to flush OXY RICH RO system after membrane replacement',
    category: 'Troubleshooting',
    summary: 'Step-by-step instructions for technicians to purge carbon fines and optimize pressure on OXY RICH systems.',
    content: '1. Close blue water tank valve. 2. Turn on RO faucet and wait for direct flow to start. 3. Let run for 15-20 minutes. 4. Open blue tank valve and inspect holding tank pressure.',
    tags: ['RO', 'OXY RICH', 'Flushing']
  },
  {
    id: 'KB-002',
    title: 'Recommended PSI ranges for whole house pre-filters',
    category: 'Installation standards',
    summary: 'Standard water pressure guides to prevent housing cracks and dynamic water leaks.',
    content: 'Optimal pressure is 50-60 PSI. If dynamic reading exceeds 70 PSI, you must install an Aussie Water approved pressure reduction valve upstream of the 10" or 20" housing assembly.',
    tags: ['Pressure', 'Limiters', 'Safety']
  }
];

export const FAQS = [
  { q: 'How often should RO membranes be replaced?', a: 'Typically every 24 months, while sediment and carbon blocks require 6-12 monthly servicing depending on water hardness.' },
  { q: 'What licensing is required for Whole House installs?', a: 'Under QLD law, installation into primary water mains requires a fully licensed Plumbing Contractor with appropriate backflow prevention endorsements.' }
];

export const SYSTEM_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ANN-001',
    title: 'Mandatory Plumbing License Uploads in Settings',
    content: 'All subcontractors and staff plumbers must verify their QLD QBCC license and upload their renewed licensing certs before July 30th to remain active on the dispatch grid.',
    audience: 'Technicians',
    createdAt: '2026-07-10'
  },
  {
    id: 'ANN-002',
    title: 'HydroFlow Australia Customer Portal Launch',
    content: 'The client-facing secure portal is live. Invoices now feature QR codes pointing direct to credit card checkout fields.',
    audience: 'All',
    createdAt: '2026-07-14'
  }
];

export const MARKETING_CAMPAIGNS: MarketingCampaign[] = [
  {
    id: 'CAMP-001',
    name: 'Winter RO Shield Promo',
    channel: 'SMS',
    audience: 'Inactive Customers',
    sentCount: 120,
    openRate: 98.4,
    conversionRate: 12.5,
    status: 'Sent',
    createdAt: '2026-06-12'
  },
  {
    id: 'CAMP-002',
    name: 'Alkaline Re-hydration Drive',
    channel: 'Email',
    audience: 'Leads (In Progress)',
    sentCount: 45,
    status: 'Active',
    createdAt: '2026-07-05'
  },
  {
    id: 'CAMP-003',
    name: 'OXY RICH RO Filter Anniversary Care',
    channel: 'WhatsApp',
    audience: 'Completed RO Jobs > 1yr',
    sentCount: 0,
    status: 'Scheduled',
    createdAt: '2026-07-15'
  }
];

export const REFERRAL_TRACKERS: ReferralTracker[] = [
  {
    id: 'REF-001',
    referrerName: 'Sarah Jenkins',
    refereeName: 'Timothy Vance',
    rewardType: '$50 Filter Voucher',
    status: 'Approved',
    createdAt: '2026-07-10'
  },
  {
    id: 'REF-002',
    referrerName: 'Amanda Ross',
    refereeName: 'Courtney Ross-Tailor',
    rewardType: 'Free 12mo Sediment Kit',
    status: 'Pending',
    createdAt: '2026-07-12'
  }
];

export const INITIAL_TAXONOMY: Taxonomy = {
  categories: ['Filters', 'Membranes', 'UV Lamps', 'Systems', 'Accessories', 'Faucets'],
  locations: ['Brisbane North', 'Brisbane South', 'Ipswich', 'Moreton Bay', 'Gold Coast', 'Sunshine Coast'],
  states: ['QLD', 'NSW', 'VIC', 'ACT', 'TAS', 'SA', 'WA', 'NT'],
  uoms: ['pcs', 'pack', 'liters', 'meters', 'hours'],
  paymentTerms: ['Net 7', 'Net 15', 'Net 30', 'COD (Cash on Delivery)'],
  statuses: ['Active', 'On Hold', 'Completed', 'Cancelled', 'Quoted', 'Pending Dispatch'],
  taxRates: [
    { name: 'GST (10%)', rate: 0.10 },
    { name: 'Duty Free (0%)', rate: 0.00 },
    { name: 'Special Tax (15%)', rate: 0.15 }
  ]
};

export const INITIAL_TEMPLATE_ENGINES = [
  {
    id: 'TMP-001',
    name: 'Job Booked Confirmation',
    channel: 'SMS',
    subject: '',
    body: 'Hi {customer_name}, your water filtration service is booked for {scheduled_date} during the {time_slot} window. Tech {technician_name} will text 30 mins prior. HydroFlow Team.'
  },
  {
    id: 'TMP-002',
    name: 'Invoice Issued Overdue Notification',
    channel: 'Email',
    subject: 'Overdue Notice: Invoice {invoice_no} for Water Filtration Service',
    body: 'Dear {customer_name},\n\nThis is a friendly reminder that invoice {invoice_no} totaling ${total_amount} was due on {due_date}.\n\nPlease pay online here: {payment_link}\n\nWarm regards,\nHydroFlow Accounts.'
  },
  {
    id: 'TMP-003',
    name: 'OXY RICH RO Service Recommendation',
    channel: 'WhatsApp',
    subject: '',
    body: 'Hello {customer_name}! Our telemetry/records show your RO system has been producing pristine pure water for 12 months. It is time for your annual pre-filter and membrane sanity check! Let us know if we can dispatch Liam tomorrow at 9AM.'
  }
];
