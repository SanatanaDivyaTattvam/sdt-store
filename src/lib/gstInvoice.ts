'use client';

import { jsPDF } from 'jspdf';

export interface InvoiceOrderItem {
  nameEn: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  hsnCode?: string;
  gstRate?: number;
}

export interface InvoiceOrderData {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  paymentMethod: 'upi' | 'cod';
  paymentStatus: string;
  upiUtr?: string;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  totalPayable: number;
  items: InvoiceOrderItem[];
}

export function downloadGstInvoicePdf(order: InvoiceOrderData) {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const isTelangana = order.state.trim().toLowerCase().includes('telangana');

  // Header Banner
  doc.setFillColor(110, 24, 24);
  doc.rect(0, 0, 595, 84, 'F');
  doc.setTextColor(252, 248, 240);
  doc.setFontSize(20);
  doc.text('SDT Store - Sanatana Divya Tattvam', 40, 38);
  doc.setFontSize(10);
  doc.text('Tax Invoice / Bill of Supply  |  Hyderabad, Andhra Pradesh / Telangana, India', 40, 58);
  doc.text('GSTIN: 36AAACS1234F1Z5  |  sanatanadivyatattvam@gmail.com  |  +91 9505317049', 40, 72);

  // Invoice Metadata
  doc.setTextColor(43, 24, 16);
  doc.setFontSize(11);
  doc.text(`Invoice / Order No: ${order.id}`, 40, 114);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}`, 380, 114);
  doc.text(`Payment: ${order.paymentMethod.toUpperCase()} (${order.paymentStatus})`, 40, 130);
  if (order.upiUtr) {
    doc.text(`UPI UTR: ${order.upiUtr}`, 380, 130);
  }

  // Billing / Shipping Block
  doc.setDrawColor(184, 134, 45);
  doc.rect(40, 148, 515, 76);
  doc.setFontSize(10);
  doc.text('Billed & Shipped To:', 52, 166);
  doc.setFontSize(11);
  doc.text(`${order.customerName}  (${order.phone})`, 52, 182);
  doc.setFontSize(10);
  doc.text(`${order.address}, ${order.city}, ${order.state} - ${order.pincode}`, 52, 198);
  if (order.gstin) {
    doc.text(`Customer GSTIN: ${order.gstin}`, 52, 214);
  }

  // Table Header
  let y = 250;
  doc.setFillColor(246, 237, 224);
  doc.rect(40, y, 515, 24, 'F');
  doc.setFontSize(10);
  doc.text('Item & Variant', 48, y + 16);
  doc.text('HSN', 310, y + 16);
  doc.text('Qty', 375, y + 16);
  doc.text('Rate', 425, y + 16);
  doc.text('Amount', 495, y + 16);

  let totalTaxable = 0;
  let totalGst = 0;

  y += 38;
  order.items.forEach((item) => {
    const label = `${item.nameEn} (${item.variantLabel})`.slice(0, 40);
    const amount = item.unitPrice * item.quantity;
    const rate = item.gstRate ?? 5;
    const taxable = rate === 0 ? amount : amount / (1 + rate / 100);
    totalTaxable += taxable;
    totalGst += amount - taxable;

    doc.text(label, 48, y);
    doc.text(`${item.hsnCode || '33074100'} (${rate}%)`, 295, y);
    doc.text(String(item.quantity), 380, y);
    doc.text(`Rs.${item.unitPrice}`, 425, y);
    doc.text(`Rs.${amount}`, 495, y);
    y += 22;
  });

  // Tax & Totals Breakdown (0% Books, 5% Handloom/Foods, 12%/18% Brassware)
  y += 14;
  doc.line(40, y, 555, y);
  y += 20;

  const taxableValue = Math.round(totalTaxable);
  const halfGst = (totalGst / 2).toFixed(2);

  doc.text(`Subtotal: Rs.${order.subtotal}`, 375, y);
  y += 16;
  if (order.discountAmount > 0) {
    doc.text(`Promo Discount: -Rs.${order.discountAmount}`, 375, y);
    y += 16;
  }
  doc.text(`Shipping: ${order.shippingFee === 0 ? 'FREE' : `Rs.${order.shippingFee}`}`, 375, y);
  y += 16;
  doc.text(`Taxable Value: Rs.${taxableValue}`, 375, y);
  y += 16;
  if (isTelangana) {
    doc.text(`CGST (2.5%): Rs.${halfGst}  |  SGST (2.5%): Rs.${halfGst}`, 330, y);
  } else {
    doc.text(`IGST (5.0% - Interstate): Rs.${totalGst.toFixed(2)}`, 340, y);
  }
  y += 22;

  doc.setFontSize(13);
  doc.setTextColor(110, 24, 24);
  doc.text(`Total Payable: Rs.${order.totalPayable}`, 375, y);

  doc.setFontSize(9);
  doc.setTextColor(110, 74, 46);
  doc.text('Computer-generated Tax Invoice. Sarve Jana Sukhino Bhavantu.', 40, 780);

  doc.save(`SDT-Invoice-${order.id}.pdf`);
}
