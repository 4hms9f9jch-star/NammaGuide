# NammaGuide (நம்ம வழிகாட்டி) — Tamil Nadu Government Schemes & Citizen Guide

A responsive, bilingual-friendly civic-tech web application that helps citizens across Tamil Nadu discover State and Central Government welfare schemes, check eligibility privately, and prepare required documents before applying.

## Key Features
- **Centralized Scheme Database (`schemes-data.js`):** Structured JSON-style dataset powering all pages dynamically without duplicated hardcoded content.
- **Searchable & Filterable Directory (`schemes.html`):** Instant keyword search and category filtering across Education, Women & Social Welfare, Healthcare, Agriculture, and MSME Entrepreneurship.
- **Dynamic Scheme Details (`scheme-details.html`):** URL-parameter routing (`?id=...`) displaying department details, eligibility rules, benefits, document checklists, and verified `.gov.in` / `.tn.gov.in` links.
- **Privacy-First Eligibility Checker (`eligibility.html`):** Client-side profile matching with zero collection of sensitive personal identifiers, OTPs, or login credentials.
- **Persistent Document Checklist (`checklist.html`):** Interactive document readiness tracker using `localStorage` with a live progress bar and print/PDF export support.
- **Official Portals & Anti-Scam Guide (`updates.html`):** Direct links to verified Tamil Nadu e-District, SSP, KMUT, and CMCHISTN portals alongside citizen safety guidelines.

## Tech Stack
- **Frontend:** Semantic HTML5, Modern CSS3 (CSS Grid, Flexbox, Custom Properties, Print Media Queries)
- **Logic & State:** Vanilla JavaScript (ES6+), URLSearchParams routing, `localStorage` state persistence
- **Design System:** Royal Heritage × Modern Tamil Nadu theme with bilingual Tamil (`Noto Sans Tamil`) and English (`DM Sans`) typography

## Project Structure
```text
NammaGuide/
├── index.html            # Landing page, hero search, category cards & featured schemes
├── schemes.html          # Searchable and filterable schemes directory
├── scheme-details.html   # Dynamic single-scheme detail view
├── eligibility.html      # Client-side citizen eligibility matcher
├── checklist.html        # Interactive document readiness checklist
├── updates.html          # Verified government portals & anti-scam guidance
├── schemes-data.js       # Central structured schemes dataset
├── images/               # Local scheme photography assets
└── README.md             # Project documentation
