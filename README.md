# ClaimPro - Insurance Claim Processing System

**Task ID:** WD-INS-002  
**Student Code:** DAS-INS-002  
**Company:** Data Alcott Systems (`www.dataalcott.com`)  
**Internship:** Free Web Development Internship Online  
**Task Link:** https://www.freeinternships.in/blog/

## Overview
ClaimPro is a frontend-only Insurance Claim Processing System built with HTML5, CSS3, and Vanilla JavaScript. It manages the complete claim lifecycle from multi-step filing to document verification, review/approval, settlement processing, and reporting—persisted in `localStorage` with no backend database required.

## Features Implemented
- **Dashboard**: Real-time KPIs (Total Claims, Pending/Review, Approval Rate, Total Settled), Chart.js analytics (Claims by Status & Amount by Type), and Recent Claims table.
- **Multi-Step Claim Filing**: 3-step wizard (Policy & Claimant → Incident Details → Documents & Summary) with validation.
- **Claim List**: Live search and filtering by status, claim type, and filed date.
- **Claim Detail View**: Full claim metadata, attached documents, processing timeline/history, and interactive notes/comments.
- **Claim Review & Approval**: Dedicated review queue with verification checklist, decision (`Approved`, `Pending`, `Rejected`), and reviewer comments.
- **Settlement Processing**: Payout tracking for approved claims with settlement amount, payment date, status, and notes.
- **Document Management**: Upload, list, and preview claim-linked documents.
- **Reports & Export**: Summary metrics, printable/PDF report (`window.print()`), and CSV export.
- **Authentication & UX**: Simulated Login/Register with Quick Demo Login, Dark Mode toggle, simulated notifications, and responsive mobile drawer navigation.

## Setup & Usage
1. Clone or download the repository.
2. Open `index.html` in any modern web browser (no build step or server required).
3. Click **Quick Demo Login** (or register a new account) to explore the application.
