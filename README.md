# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-afxrlpxk8dtt

# ClientIQ — AI-Powered Client Discovery Form

A smart, AI-driven client intake and discovery platform that collects client information through a dynamic, adaptive questionnaire. The system uses a predefined question bank combined with AI-generated follow-up questions to deeply understand each client's needs.

## Features

### Client-Facing
- **Landing Page**: Clean, minimal introduction to the discovery process
- **Multi-Phase Adaptive Form**:
  - Phase 1: Business & Vision (21 questions)
  - Phase 2: Deep Dive (25 questions)
  - Phase 3: Scoping & Proposal (18 questions)
- **AI-Driven Follow-ups**: Contextual questions based on client answers
- **Skip Functionality**: Every question can be skipped
- **Save & Resume**: Unique session links sent via email
- **Progress Tracking**: Visual progress indicator
- **Review & Submit**: Final review before submission
- **Confirmation Page**: Thank you message after submission

### Admin Dashboard
- **Secure Login**: First registered user becomes admin
- **Submissions List**: View all client submissions with status
- **Submission Details**: Complete answers grouped by phase
- **AI-Generated PRD**: Comprehensive project requirements document
- **Statistics**: Total, completed, and partial submissions

### AI Integration
- **Question Generation**: GPT-4 powered follow-up questions
- **PRD Generation**: Automated project requirements document
- **Email Notifications**: Admin receives full submission details

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **UI**: shadcn/ui + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + Edge Functions)
- **AI**: OpenAI GPT-4o / GPT-4o-mini
- **Design**: Minimal aesthetic with Montserrat font

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ installed
- Supabase account
- OpenAI API key

### 2. Environment Variables
The following environment variables are already configured:
- `VITE_SUPABASE_URL`: Supabase project URL
- `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key

### 3. Configure OpenAI API Key
You need to add your OpenAI API key to Supabase secrets:

1. Get your API key from https://platform.openai.com/api-keys
2. The secret `OPENAI_API_KEY` has been registered and needs to be filled in the Supabase dashboard

### 4. Install Dependencies
```bash
npm install
```

### 5. Run Development Server
```bash
npm run dev
```

## Usage Guide

### For Clients
1. Visit the landing page
2. Click "Start Discovery"
3. Enter your name and email
4. Answer questions across 3 phases
5. Skip questions if not applicable
6. Save progress anytime (resume link sent to email)
7. Review all answers
8. Submit the form
9. Receive confirmation

### For Admins
1. Visit `/login`
2. Sign up (first user becomes admin)
3. View all submissions in the dashboard
4. Click on any submission to see:
   - All answers grouped by phase
   - AI-generated PRD
   - Client information
   - Submission statistics

## Database Schema

### Tables
- **profiles**: Admin users with roles
- **sessions**: Client form sessions (save/resume)
- **submissions**: Completed form submissions
- **answers**: Individual question answers

### Key Features
- Row Level Security (RLS) enabled
- Public access for client form
- Admin-only access for dashboard
- 30-day session expiry
- Automatic admin assignment (first user)

## Edge Functions

### ai-question-generator
Analyzes client answers and generates contextual follow-up questions using GPT-4o-mini.

### prd-generator
Creates comprehensive project requirements documents using GPT-4o based on all client answers.

### email-notification
Sends email notifications to admin with submission details and PRD (ready for production email service integration).

### send-resume-link
Sends resume links to clients for save/continue functionality (ready for production email service integration).

## Design System

### Colors
- **Primary**: Deep blue (#3B82F6) for key actions
- **Background**: Pure white (#FFFFFF)
- **Foreground**: Dark gray (#111827)
- **Muted**: Light gray (#6B7280)
- **Border**: Very light gray (#E5E7EB)

### Typography
- **Font**: Montserrat (variable weight)
- **Hierarchy**: Clear size and weight distinctions
- **Spacing**: Ample whitespace for readability

### Principles
- Minimal and airy
- No shadows or decorative colors
- 1px borders only
- Linear animations
- Focus on content and readability

## Question Bank

The system includes 80+ predefined questions organized into:
- **Section 1-3**: Business basics, goals, product vision
- **Section 4-10**: Design, auth, functionality, integrations, monetization, data, technical
- **Section 11-16**: Timeline, budget, scope, content, marketing, strategic questions

## Production Considerations

### Email Service Integration
The email Edge Functions are ready for production email service integration. To enable:

1. Choose an email service (Resend, SendGrid, etc.)
2. Add API key to Supabase secrets
3. Update Edge Functions with service-specific API calls
4. Test email delivery

### Session Management
- Sessions expire after 30 days
- Expired sessions are marked but not deleted
- Resume tokens are unique and secure

### AI Rate Limiting
- Consider implementing rate limiting for AI calls
- Monitor OpenAI API usage and costs
- Implement fallback for AI failures

### Security
- Admin authentication required for dashboard
- Public form access (no client auth)
- RLS policies protect sensitive data
- Resume tokens are cryptographically secure

## License

© 2026 ClientIQ
