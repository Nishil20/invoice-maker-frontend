# 💼 Invoice Maker — Frontend MVP (Next.js + Tailwind + jsPDF) — SIMPLE ANALYTICS

## 🧩 Project Summary
A **frontend-only** web application built with **Next.js (App Router)**, **TailwindCSS**, and **jsPDF**.  
Users can create invoices in-browser (LocalStorage), export/print/share PDFs, and view a **simple analytics dashboard** implemented without external chart libraries.

This is the **MVP (frontend-only)** focused on being lightweight and easy to extend.

---

## 🎯 Objectives

### Core Goals
1. **Invoice Creation**
   - Create invoices with customer details, dynamic line items, tax, discount, notes.
   - Live calculation of Subtotal, Tax, Discount, and Total.

2. **PDF Export / Print / Share**
   - **Download PDF** using **jsPDF** (programmatically building the PDF).
   - **Print** via `window.print()`.
   - **Share** via Web Share API if available.

3. **Simple Analytics Dashboard**
   - Numeric summary cards:
     - Total invoices
     - Total revenue
     - Average invoice amount
     - Top 5 customers (table)
   - **Small CSS bar chart** that visualizes monthly totals using plain HTML/CSS (no chart libraries).

4. **Local Persistence**
   - Save invoices to **LocalStorage** (key: `invoices`).
   - Option to clear all invoices.

---

## 🧠 Architecture Overview

| Layer | Tech | Notes |
|-------|------|-------|
| Framework | **Next.js (App Router)** | Routes: `/create`, `/invoices`, `/invoices/[id]`, `/analytics` |
| Styling | **TailwindCSS** | Responsive UI |
| State | React state / Context | Lightweight |
| Storage | LocalStorage | JSON under `"invoices"` |
| PDF | **jsPDF** | Programmatic PDF generation (no html2canvas) |
| Charts | **Plain HTML/CSS** | Small, dependency-free bar chart |
| Date | **dayjs** | Formatting and date utils |
| Utilities | **uuid** | Unique IDs |

---

## 🧱 Core Components

### `InvoiceForm`
- Fields: Customer name/email/address, invoice number (auto), date, due date, items (description, qty, unit_price), tax %, discount, notes.
- Buttons: Add Item, Save Invoice, Print, Download PDF.
- Live totals.

### `InvoiceList`
- Displays all saved invoices (Invoice #, Customer, Date, Total).
- Actions: View / Delete.

### `InvoicePreview`
- Printable, A4-friendly layout in HTML for viewing.
- Buttons: Print, Download PDF (jsPDF), Share.

### `AnalyticsPage`
- Numeric cards showing totals and averages.
- Table: Top 5 customers (by billed amount).
- Small CSS bar chart for monthly totals (12 bars for Jan–Dec).

### `Navbar / Layout`
- Navigation: Create, Invoices, Analytics.

---

## 🧮 Data Schema (LocalStorage JSON)

```json
{
  "id": "uuid",
  "invoice_number": "INV-20251029-0001",
  "customer_name": "Acme Corp",
  "customer_email": "billing@acme.com",
  "customer_address": "123 Main St, Mumbai",
  "date": "2025-10-29",
  "due_date": "2025-11-05",
  "tax_percent": 18,
  "discount_amount": 100,
  "subtotal": 5000,
  "total": 5800,
  "notes": "Thanks for your business.",
  "items": [
    { "description": "Web design", "qty": 10, "unit_price": 500 },
    { "description": "Hosting", "qty": 1, "unit_price": 1000 }
  ]
}
