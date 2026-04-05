# AI Writing Assistant SaaS - Product Requirements Document

## Original Problem Statement
Create a landing page for an AI writing assistant SaaS showcasing a live demo, pricing tiers, competitor comparison, chatbot, testimonials, and bright user-friendly layout.

## User Choices
- Mock AI demo (will integrate real AI later)
- All writing features: general content, professional, and creative writing
- 4 pricing tiers: Free + Starter + Pro + Enterprise
- Use placeholder examples for competitors and testimonials

## Architecture & Tech Stack
- **Frontend**: React 19, Tailwind CSS, Shadcn UI components
- **Backend**: FastAPI, Python (not yet integrated)
- **Database**: MongoDB (not yet integrated)
- **Design System**: Warm-AI design guidelines

## What's Been Implemented (Dec 5, 2024)

### ✅ Frontend (MVP with Mock Data)
1. **Header Component**
   - Fixed navigation with blur backdrop
   - Mobile-responsive menu
   - Smooth scroll to sections

2. **Hero Section**
   - Gradient background (warm-ai theme)
   - Announcement badge
   - Two CTA buttons (Start Free, Watch Demo)
   - Trust indicators (50K+ users, 10M+ words, 4.9/5 rating)

3. **Features Section**
   - 6 feature cards with icons
   - Content Writing, Professional Writing, Creative Writing
   - Instant Generation, Multi-Language, Unlimited Revisions
   - Hover animations

4. **Live Demo Section**
   - 5 writing type categories (blog, email, social, story, report)
   - Textarea for user prompts
   - Mock AI generation (2-second delay simulation)
   - "Try Example" functionality
   - Copy to clipboard feature
   - MOCK: Uses pre-written responses from mock.js

5. **Pricing Section**
   - 4 pricing tiers with accent-colored cards
   - Free (grey), Starter (blue), Pro (purple - most popular), Enterprise (orange)
   - Feature lists with checkmarks
   - CTA buttons for each tier

6. **Competitor Comparison Table**
   - Feature comparison matrix
   - WriteAI vs Jasper, Copy.ai, Writesonic
   - Responsive table with horizontal scroll on mobile

7. **Testimonials Section**
   - 6 testimonials with avatars
   - Carousel navigation (3 per page)
   - Star ratings
   - Prev/Next buttons

8. **Chatbot Component**
   - Floating chat button (bottom-right)
   - Keyword-based responses
   - Topics: pricing, features, how-to, trial, support, refund, API, team, etc.
   - MOCK: Uses keyword matching from mock.js

9. **Footer**
   - Company info and social links
   - Product, Company, Support link sections
   - Newsletter signup
   - Copyright and policy links

### 📊 Mock Data Structure
All data stored in `/app/frontend/src/mock.js`:
- Hero content
- 6 features
- 5 writing categories
- Demo responses (blog, email, social, story, report)
- 4 pricing tiers with full feature lists
- Competitor comparison data
- 6 testimonials
- Chatbot responses (11 keyword groups + default)

## Core Requirements (Static)

### Functional Requirements
1. ✅ Landing page with hero section
2. ✅ Features showcase (6 features)
3. ✅ Live demo interface (MOCKED)
4. ✅ Pricing tiers (4 tiers)
5. ✅ Competitor comparison table
6. ✅ Testimonials with carousel
7. ✅ Interactive chatbot (MOCKED)
8. ✅ Responsive design
9. ⏳ Real AI integration (future)
10. ⏳ User authentication (future)
11. ⏳ Database storage (future)

### Design Requirements
1. ✅ Warm-AI design system
2. ✅ Cream background (#FFF9F2)
3. ✅ SF Mono font for buttons/UI
4. ✅ Pill-shaped buttons (border-radius: 2rem)
5. ✅ Glass morphism effects
6. ✅ Purple/blue/orange accent colors
7. ✅ Smooth animations and transitions
8. ✅ Mobile-responsive layout

## Prioritized Backlog

### P0 - Critical (Next Phase)
1. Backend API setup for AI generation
2. LLM integration (OpenAI GPT-5/Claude/Gemini)
3. User authentication (signup/login)
4. Database models for users and generated content

### P1 - High Priority
1. Save generated content to user account
2. API rate limiting
3. User dashboard
4. Payment integration (Stripe)
5. Usage tracking per plan

### P2 - Nice to Have
1. Social sharing for generated content
2. Custom brand voice training
3. Team collaboration features
4. Chrome extension
5. API access for developers
6. Analytics dashboard

## Next Tasks
1. Integrate real LLM API (requires API key from user)
2. Build backend authentication system
3. Create MongoDB schemas for users/content
4. Connect frontend demo to backend API
5. Implement payment processing
6. Add user dashboard

## Technical Debt
- None (fresh implementation)

## Notes
- All interactive features work with browser-only state
- Mock responses provide realistic preview of final product
- Design follows agency-quality standards ($20K+ tier)
- Ready for backend integration - just remove mock.js and connect APIs
