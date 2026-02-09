# Project Spec

> This file is the single source of truth for the current project.
> Write this BEFORE implementation begins. Start a fresh session for building.

## 1. Overview

**Project:** FleetService Pro
**Goal:** Build an SEO-optimized lead generation website for a heavy-duty truck repair and fleet management company serving the Midwest US. The site captures qualified leads through organic search traffic via service pages, location-based landing pages, and strategically placed lead capture forms, storing prospect data in Supabase for follow-up.
**Target user:** Fleet managers, operations managers, and business owners who need heavy-duty truck repair, fleet maintenance, equipment upfitting, or mobile/on-site service in the Midwest region.

## 2. Requirements

### Functional Requirements

#### Lead Capture
- [ ] FR-1: Lead capture form collecting name, email, phone, company name, service needed, and brief description
- [ ] FR-2: Form submissions stored in Supabase `leads` table with timestamp and source page tracking
- [ ] FR-3: Automated email notification sent to business owner on each new lead submission
- [ ] FR-4: Form validation with clear error messages; honeypot field for spam prevention
- [ ] FR-5: Thank-you confirmation page/modal after successful submission

#### Service Pages
- [ ] FR-6: Dedicated page for Truck Repair & Diagnostics (engine, brake, electrical, transmission)
- [ ] FR-7: Dedicated page for Fleet Maintenance Programs (preventive maintenance, scheduled service, inspections)
- [ ] FR-8: Dedicated page for Equipment Upfitting & Customization (body upfitting, lift gates, toolboxes, custom builds)
- [ ] FR-9: Dedicated page for Mobile / On-Site Service (roadside assistance, on-site maintenance, emergency repair)
- [ ] FR-10: Each service page includes a CTA and embedded lead capture form

#### Location Landing Pages
- [ ] FR-11: Dynamic location-based landing pages targeting the greater St. Louis metro area (Granite City IL, Collinsville IL, Edwardsville IL, Belleville IL, East St. Louis IL, O'Fallon IL, Alton IL, St. Louis MO, St. Charles MO, Fenton MO, Maryland Heights MO, Florissant MO)
- [ ] FR-12: Each location page customized with city/region name, local content, relevant services, and a lead form
- [ ] FR-13: Location pages follow a consistent template for scalability (add new cities easily)

#### Blog / Resources
- [ ] FR-14: Blog listing page with paginated posts sorted by publish date
- [ ] FR-15: Individual blog post pages with rich text content, images, and related posts
- [ ] FR-16: Blog content managed via MDX files in the repository (no CMS needed initially)
- [ ] FR-17: Blog categories/tags for organizing content (fleet tips, industry news, maintenance guides)

#### About & Testimonials
- [ ] FR-18: About page with company story, mission, and team overview
- [ ] FR-19: Testimonials section with customer reviews (name, company, quote, optional photo)
- [ ] FR-20: Testimonials data stored in a JSON/MDX file or Supabase table

#### Admin Dashboard
- [ ] FR-21: Protected admin route (`/admin`) with Supabase Auth (email/password login)
- [ ] FR-22: Lead management table with search, filter by service type, filter by location, and sort by date
- [ ] FR-23: Lead detail view showing full submission data and source page
- [ ] FR-24: Ability to mark leads as contacted, qualified, converted, or archived
- [ ] FR-25: Dashboard summary showing total leads, leads this week, leads by service, leads by location

#### Navigation & Layout
- [ ] FR-26: Responsive header with logo, service dropdown menu, locations, blog, about, and contact CTA
- [ ] FR-27: Footer with contact info, service links, location links, and social media links
- [ ] FR-28: Mobile-friendly hamburger menu navigation
- [ ] FR-29: Sticky header with phone number CTA visible on all pages

### Non-Functional Requirements
- [ ] Performance: Lighthouse score > 90 on all pages; LCP under 2.5s; use Next.js static generation (SSG) for service and location pages
- [ ] SEO: Unique meta titles/descriptions per page; structured data (LocalBusiness, Service schema); XML sitemap; robots.txt; Open Graph tags
- [ ] Security: All form inputs sanitized; admin routes protected with auth; environment variables for API keys; CSRF protection on forms
- [ ] Accessibility: WCAG 2.1 AA compliance; semantic HTML; keyboard navigation; proper ARIA labels; color contrast ratios met
- [ ] Scalability: Location pages use a data-driven template so new cities can be added by editing a config file, not creating new page files

## 3. Architecture

### System Design

```
┌─────────────────────────────────────────────────────┐
│                    Next.js 15 App                    │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐  │
│  │  Public   │  │  Blog    │  │  Admin Dashboard  │  │
│  │  Pages    │  │  (MDX)   │  │  (Protected)      │  │
│  │  (SSG)    │  │  (SSG)   │  │  (Client-side)    │  │
│  └─────┬────┘  └────┬─────┘  └────────┬──────────┘  │
│        │             │                  │             │
│  ┌─────▼─────────────▼──────────────────▼──────────┐ │
│  │              API Routes (/api)                   │ │
│  │  POST /api/leads    GET /api/admin/leads         │ │
│  │  POST /api/contact  PATCH /api/admin/leads/[id]  │ │
│  └─────────────────────┬───────────────────────────┘ │
└────────────────────────┼─────────────────────────────┘
                         │
              ┌──────────▼──────────┐
              │      Supabase       │
              │  ┌───────────────┐  │
              │  │  leads table  │  │
              │  │  auth.users   │  │
              │  └───────────────┘  │
              │  ┌───────────────┐  │
              │  │  Email (SMTP) │  │
              │  └───────────────┘  │
              └─────────────────────┘
```

- **Public pages** (home, services, locations, about) are statically generated at build time for maximum performance and SEO
- **Blog posts** are authored as MDX files and statically generated
- **Lead forms** submit to Next.js API routes, which write to Supabase and trigger email notifications
- **Admin dashboard** is a client-side rendered protected area using Supabase Auth

### Data Model

#### `leads` table
| Column | Type | Description |
|--------|------|-------------|
| id | uuid (PK) | Auto-generated unique ID |
| name | text | Contact name |
| email | text | Contact email |
| phone | text | Contact phone number |
| company_name | text | Company or fleet name |
| service_needed | text | Selected service category |
| description | text | Free-text description of need |
| source_page | text | URL path of the page the form was submitted from |
| status | text | Lead status: `new`, `contacted`, `qualified`, `converted`, `archived` |
| created_at | timestamptz | Submission timestamp |
| updated_at | timestamptz | Last status update timestamp |

#### `auth.users` (Supabase Auth built-in)
- Admin users created manually in Supabase dashboard
- Email/password authentication

### API Endpoints
| Method | Path | Description | Auth |
|--------|------|-------------|------|
| POST | /api/leads | Submit a new lead from a form | Public |
| GET | /api/admin/leads | List leads with filters and pagination | Admin |
| GET | /api/admin/leads/[id] | Get a single lead's details | Admin |
| PATCH | /api/admin/leads/[id] | Update lead status | Admin |
| GET | /api/admin/stats | Dashboard summary statistics | Admin |

## 4. UI/UX

### Key Screens

1. **Homepage** - Hero section with value proposition and primary CTA, service category cards, trust indicators (years in business, fleet count served), featured testimonials, location map/list, and lead capture form
2. **Service Page (x4)** - Service hero with description, detailed service list with icons, benefits section, related testimonials, and embedded lead form with service pre-selected
3. **Location Landing Page (x12)** - City-specific hero with local messaging for greater St. Louis metro cities, services available at that location, local testimonials if available, Google Maps embed, and lead form with location pre-filled
4. **Blog Listing** - Grid of blog post cards with featured image, title, excerpt, date, and category filter
5. **Blog Post** - Full article with table of contents, related posts sidebar, and CTA to contact
6. **About Page** - Company story, team section, values/mission, trust badges, and testimonials carousel
7. **Admin Dashboard** - Lead table with filters, status management, and summary stats cards
8. **Admin Login** - Simple email/password login form for admin access

### User Flow

#### Lead Capture Flow
1. User searches Google for "heavy duty truck repair [city]" (e.g., "heavy duty truck repair Granite City IL")
2. User lands on SEO-optimized location or service page
3. User reads service details and reviews trust signals (testimonials, experience)
4. User fills out lead capture form (name, email, phone, company, service, description)
5. System validates input, stores lead in Supabase, sends email notification
6. User sees thank-you confirmation with expected response time
7. Business owner receives email alert and views lead in admin dashboard
8. Business owner updates lead status as they follow up

#### Admin Flow
1. Admin navigates to `/admin` and logs in with email/password
2. Admin sees dashboard with lead summary stats (new leads, this week, by service)
3. Admin filters leads by status, service type, or location
4. Admin clicks a lead to view full details
5. Admin updates lead status (contacted → qualified → converted)

## 5. Edge Cases and Concerns

- [ ] What happens when a form is submitted with a duplicate email + same service? Allow it — different requests may have different needs
- [ ] How do we handle spam submissions? Honeypot hidden field + rate limiting on the API route (max 5 submissions per IP per hour)
- [ ] What if the email notification fails? Log the error but still save the lead; admin dashboard is the primary lead management tool
- [ ] What if Supabase is unreachable during form submission? Show a user-friendly error with a fallback phone number to call
- [ ] How do we handle location pages for cities we don't have testimonials for? Show generic company-wide testimonials as fallback
- [ ] What if an admin forgets their password? Use Supabase Auth built-in password reset flow
- [ ] How do we prevent the admin dashboard from being discovered? Route is not linked publicly; protected by auth; consider adding rate limiting on login attempts

## 6. Implementation Plan

### Phase 1: Foundation
- [ ] Initialize Next.js 15 project with TypeScript, Tailwind CSS, and App Router
- [ ] Set up Supabase project, create `leads` table with RLS policies
- [ ] Configure environment variables (`.env.local`, update `.env.example`)
- [ ] Set up project folder structure (`src/app`, `src/components`, `src/lib`, `src/data`)
- [ ] Create shared layout: header, footer, responsive navigation
- [ ] Set up Tailwind theme with brand colors, typography, and spacing

### Phase 2: Public Pages
- [ ] Build homepage with hero, service cards, testimonials, and lead form
- [ ] Build 4 service pages from a shared template component
- [ ] Build location landing page template with dynamic routing (`/locations/[city]`)
- [ ] Create location data config file for greater St. Louis metro cities (12 locations across IL and MO)
- [ ] Build About page with company info and testimonials
- [ ] Implement lead capture form component with validation and submission

### Phase 3: Lead System
- [ ] Build `POST /api/leads` endpoint with validation, sanitization, and Supabase insert
- [ ] Add honeypot spam prevention and rate limiting
- [ ] Set up email notification on new lead (Supabase Edge Function or SMTP via API route)
- [ ] Build thank-you confirmation modal/page
- [ ] Add `source_page` tracking to form submissions

### Phase 4: Blog
- [ ] Set up MDX processing for blog posts (`contentlayer` or `next-mdx-remote`)
- [ ] Create blog listing page with pagination and category filtering
- [ ] Create blog post template with table of contents and related posts
- [ ] Write 2-3 seed blog posts for launch

### Phase 5: Admin Dashboard
- [ ] Set up Supabase Auth for admin login
- [ ] Build admin login page at `/admin`
- [ ] Build lead management table with search, filters, and sorting
- [ ] Build lead detail view with status update functionality
- [ ] Build dashboard stats summary (total leads, by service, by location, by week)
- [ ] Protect all `/admin` routes and `/api/admin/*` endpoints with auth middleware

### Phase 6: SEO & Polish
- [ ] Add unique meta titles and descriptions to all pages
- [ ] Implement structured data (LocalBusiness, Service, BlogPosting schemas)
- [ ] Generate XML sitemap and robots.txt
- [ ] Add Open Graph and Twitter Card meta tags
- [ ] Optimize images (next/image, WebP, lazy loading)
- [ ] Run Lighthouse audits and fix any issues
- [ ] Cross-browser and mobile responsive testing
- [ ] Accessibility audit (keyboard nav, screen reader, color contrast)

## 7. Open Questions

- [ ] What email service/SMTP provider should be used for lead notifications? (Resend, SendGrid, Supabase built-in?)
- [ ] Should the blog eventually move to a headless CMS, or is MDX sufficient long-term?
- [ ] Are there specific brand colors, logos, or design assets to incorporate?
- [ ] What is the business phone number and address for the site contact info and structured data?
- [ ] Should location pages include Google Reviews integration or manual testimonials only?
- [ ] Is there a preferred hosting/deployment platform? (Vercel recommended for Next.js)
- [ ] Should the admin dashboard support multiple user roles (e.g., admin vs. sales rep)?
