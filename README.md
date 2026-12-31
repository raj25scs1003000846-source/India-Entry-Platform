# India Entry Platform

Frontend web application for **India Entry Platform** — *Connecting Global Businesses to India*.

Helps small and mid-sized foreign companies (focus corridors: **Japan**, **United States**, **Singapore**, and **Mauritius**) explore India-entry requirements, compare business structures, check document readiness, and discover independent Chartered Accountants (CAs) and Company Secretaries (CSs) through the **“Yaha CA Aayega”** marketplace interface.

## Tech Stack

- React 19 + TypeScript
- Vite 7
- Tailwind CSS v4
- React Router DOM v7
- Framer Motion
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Key Features

- **Interactive 8-Scene Editorial Introduction** (`src/components/intro/`):
  - User-controlled scroll/swipe/keyboard navigation (no autoplay)
  - Opening geometric gold India map with non-overlapping city leader labels
  - Five distinct city spreads (`Mumbai`, `Delhi NCR`, `Bengaluru`, `Hyderabad`, `Chennai`) with standalone transparent architectural ink illustrations
  - Connected S-curve seven-stage journey path (`01` → `07` → `LIVE →`)
  - Smooth transition into the unchanged main website
- **12 Responsive Application Pages**: Home (Taj Mahal dawn hero), How It Works, Services, Find a Professional (marketplace with live filters & modals), Join as a Professional, India Entry Diagnostic (4-step wizard + Document Readiness Checklist), Resources / Knowledge Centre, About Us, Contact Us, Privacy Policy, Terms & Conditions, and Disclaimer.

## Notice

This repository contains a **frontend-first implementation** using local sample data and clearly labelled provisional regulatory content. Diagnostic outputs, checklists, and draft legal pages do not constitute formal legal, tax, or FEMA advice and require backend integration and qualified professional verification prior to production use.
