# Requirements Document

## 1. Application Overview

- **Application Name:** ClientIQ — AI-Powered Client Discovery Form
- **Description:** A smart, AI-driven client intake and discovery platform that collects client information through a dynamic, adaptive questionnaire. The system uses a predefined question bank combined with AI-generated follow-up questions to deeply understand each client's needs. All responses are stored per submission in a backend database and accessible via an admin dashboard, with automated email notifications sent to the product owner upon each submission. A final AI-generated PRD summary is produced at the end of each session. AI features are powered via the configured API key. The application integrates the ui-ux-pro-max global skill and frontend website skill, and is presented in a minimalist visual style.

---

## 2. Users & Use Cases

### Target Users
- **Clients:** Prospective clients seeking web solutions who fill out the discovery form.
- **Admin (Product Owner):** The single administrator who reviews submissions and generated PRDs via the dashboard.

### Core Use Cases
- A client lands on the form, provides their name and email, then proceeds through an adaptive AI-driven questionnaire.
- The client can skip questions deemed unnecessary.
- The client can submit the form at any point after completing Step 1 (name and email), regardless of how many questions have been answered or skipped — as long as they explicitly choose to submit.
- The client can save progress and return later to complete the form.
- Upon submission, the admin receives a full email notification with all answers.
- The admin logs into the dashboard to view all submissions and AI-generated PRD summaries.

---

## 3. Page Structure & Core Features

### Page Hierarchy

```
ClientIQ
├── Client-Facing
│   ├── Landing / Form Entry Page
│   ├── Dynamic Discovery Form (multi-step)
│   │   ├── Step 1: Identity Collection
│   │   ├── Step 2–N: AI-Adaptive Question Phases
│   │   │   ├── Phase 1 — Business & Vision (Sections 1–3)
│   │   │   ├── Phase 2 — Deep Dive (Sections 4–10)
│   │   │   └── Phase 3 — Scoping & Proposal (Sections 11–15 + Bonus)
│   │   └── Final Step: Review & Submit
│   └── Confirmation Page
└── Admin-Facing
    ├── Admin Login Page
    └── Dashboard
        ├── Submissions List
        └── Submission Detail + AI-Generated PRD
```

---

### 3.1 Landing / Form Entry Page

- Displays a brief introduction to the discovery process.
- Prominent call-to-action button: Start Discovery.
- No client-side authentication or signup required — fully open/public.
- If a client has a saved session (via a unique resume link sent to their email), they can resume from where they left off.
- **Minimalist design:** Clean, uncluttered layout with generous whitespace, a restrained color palette (neutral tones with a single accent color), and minimal decorative elements. Typography is clear and purposeful.
- **Global skill integration:** The ui-ux-pro-max global skill and frontend website skill are installed and applied across all client-facing and admin-facing pages to ensure consistent, high-quality UI/UX standards throughout the application.

---

### 3.2 Dynamic Discovery Form (Multi-Step)

#### Step 1 — Identity Collection
- Required fields:
  - Full Name
  - Email Address
- On submission of Step 1, a unique session ID is generated and a save & resume link is sent to the client's email automatically.
- No password or account creation required.

#### Step 2–N — AI-Adaptive Question Phases

The form is divided into three sequential phases, each unlocking after the previous is sufficiently completed:

**Phase 1 — Business & Vision (High-Level)**
Draws from Question Bank Sections 1–3:
- Business name and core offering
- Problem being solved
- Target users
- Value proposition
- Differentiators from competitors
- Short-term and long-term goals
- New product or upgrade
- Success definition in 3–6 months
- Product type needed (Website / Web App / Software)
- Core features wanted
- Must-have vs nice-to-have features
- Actions users should perform
- Reference products or competitors
- Primary user types
- Main user journey
- Key screens/pages needed
- First landing experience
- Frictionless actions
- Onboarding flows needed

**Phase 2 — Deep Dive**
Draws from Question Bank Sections 4–10:
- Brand guide (colors, fonts, logo)
- Design style preference
- Visual reference websites
- Design priority (conversion / aesthetics / speed)
- Dark mode / light mode
- Authentication requirements
- Core system functionality
- Data inputs and outputs
- Dashboard requirements
- Notification preferences
- Third-party integrations
- Monetization model
- Payment providers
- Data storage requirements
- Sensitive data / compliance
- Expected user volume
- Real-time features
- Technical preferences
- Mobile responsiveness
- Offline functionality

**Phase 3 — Scoping & Proposal**
Draws from Question Bank Sections 11–15 + Bonus:
- Timeline and hard deadlines
- Budget range
- MVP vs full product
- Maintenance and support needs
- Content management ownership
- Admin controls needed
- Training requirements
- Marketing and SEO needs
- Launch strategy
- Deliverables clarification
- Strategic bonus questions:
  - What happens to the business if built perfectly?
  - Biggest risk to the project?
  - Features that would make it 10x better?
  - What should NOT be built?

#### Early Submission (Submit Anytime)
- After completing Step 1 (name and email), the client may submit the form at any point during the question phases without being required to answer or complete all questions.
- A persistent Submit Now button (or equivalent clearly labeled action) is visible throughout the question phases, allowing the client to finalize their submission at any time.
- All answered questions up to the point of submission are recorded in the database.
- All unanswered questions at the point of early submission are automatically logged as skipped in the submission record.
- The submission is recorded with a Partial completion status in the database.
- The standard post-submission flow applies: confirmation page is shown, admin email notification is sent, and the AI PRD generation is triggered based on available answers.

#### AI Behavior Within the Form
- All AI features (follow-up question generation, PRD generation) are powered using the API key: sk-orbit-3efa1f78e0d2da3bc9b63983824d2e5das.
- After each answer, the AI evaluates the response and decides whether to:
  - Ask the next predefined question from the bank.
  - Generate a contextual follow-up question based on the answer given.
  - Skip to the next relevant question if the answer makes certain questions redundant.
- The AI tailors question phrasing and order dynamically based on the client's previous answers.
- Each question is presented one at a time (or in small logical clusters) to avoid overwhelming the client.
- A short layout/summary of how the client prefers questions to be asked is generated at the start of Phase 1 (e.g., conversational tone vs. structured list) and maintained throughout.

#### Skip Functionality
- Every question (except Name and Email) has a visible Skip option.
- Skipped questions are logged as skipped in the submission record stored in the database.
- The AI may revisit a skipped question later if a subsequent answer makes it relevant again, with a gentle prompt.

#### Save & Resume
- At any point, the client can click Save & Continue Later.
- The system saves the current session state (all answers, current question index, phase) to the database and sends a unique resume link to the client's email.
- The resume link restores the exact question and all previous answers by retrieving the saved state from the database.
- Sessions expire after 30 days of inactivity.

#### Progress Indicator
- A visible progress bar or phase indicator shows the client which phase they are in and approximate completion percentage.
- Styled in a minimalist manner: thin, understated progress bar with clear phase labels.

---

### 3.3 Final Step — Review & Submit

- Displays a summary of all answers provided, grouped by phase.
- Client can edit any answer before final submission.
- A Submit button finalizes the session.
- Upon submission:
  - The complete submission record (all answers, skipped flags, AI-generated follow-up Q&As, session metadata) is persisted to the database.
  - A confirmation message is shown on screen.
  - The client is redirected to the Confirmation Page.
  - The admin receives a full email notification (see Section 4).
  - The AI generates a PRD summary for the submission and stores it in the database linked to the submission record.

---

### 3.4 Confirmation Page

- Displays a thank-you message.
- Informs the client that their submission has been received and the admin will be in touch.
- No further action required from the client.

---

### 3.5 Admin Login Page

- Single admin account (no multi-user roles in this version).
- Email and password login.
- No social login required.
- Secure session management.
- Minimalist login layout: centered card, minimal fields, no decorative imagery.

---

### 3.6 Admin Dashboard — Submissions List

- Retrieves and displays a paginated list of all submissions from the database.
- Each row shows:
  - Client name
  - Client email
  - Submission date and time
  - Completion status (Completed / Partial / Saved/Pending / Expired)
- Clicking a row opens the Submission Detail view.
- Minimalist table design: clean rows, subtle dividers, no heavy borders or decorative chrome.

---

### 3.7 Admin Dashboard — Submission Detail + AI-Generated PRD

- Retrieves and displays all answers grouped by phase and question from the database.
- Skipped questions are clearly marked.
- AI-generated follow-up questions and their answers are included inline.
- Below the full answer record, a dedicated section displays the **AI-Generated PRD Summary**, which includes:
  - Project overview
  - Identified core features
  - Suggested must-haves vs nice-to-haves
  - Inferred user types and journeys
  - Recommended next steps
- The PRD is auto-generated immediately upon submission and stored in the database; it is retrieved and rendered in this view.

---

## 4. Business Rules & Logic

1. **No client authentication:** The form is fully public. Clients are identified by their email address and unique session ID only.
2. **AI API key:** All AI-powered features use the API key sk-orbit-3efa1f78e0d2da3bc9b63983824d2e5das. This key is configured server-side and must not be exposed to the client.
3. **Global skill integration:** The ui-ux-pro-max global skill and frontend website skill are installed and applied globally across the entire application. These skills govern the overall UI/UX quality standard and frontend presentation layer.
4. **Minimalist design system:** All pages adhere to a minimalist visual language — neutral color palette, single accent color, generous whitespace, clean typography, and no unnecessary decorative elements. This applies to both client-facing and admin-facing interfaces.
5. **Database storage:** All application data is persisted in a backend database, including:
  - Client sessions (session ID, client name, email, creation timestamp, last activity timestamp, status)
  - Question responses (session ID, question ID/reference, question text, answer text, skipped flag, source — predefined or AI-generated, phase, timestamp)
  - AI-generated follow-up questions and their answers (linked to parent question and session)
  - Submission records (session ID, submission timestamp, completion status)
  - AI-generated PRD summaries (linked to submission record, content, generation status, generation timestamp)
  - Admin account credentials (hashed password, email)
6. **Early submission rule:** A client may submit at any time after completing Step 1. All questions not yet answered at the point of early submission are automatically marked as skipped in the database. The submission status is recorded as Partial. The full post-submission flow (confirmation, admin email, AI PRD generation) is triggered regardless of how many questions were answered.
7. **Email notification on submission:** Every time a client submits the form (whether fully completed or partial/early), an automated email is sent to the admin's registered email address containing:
  - Client name and email
  - All answers in full, grouped by phase
  - A link to the submission detail in the dashboard
  - The AI-generated PRD summary
8. **Save & resume via email link:** The resume link is tied to the session ID stored in the database. Anyone with the link can resume the session — no password required on the client side. The system retrieves the full session state from the database upon resume.
9. **AI question generation rules:**
  - The AI must not ask questions already answered.
  - The AI must not ask questions made irrelevant by prior answers.
  - The AI may generate a maximum of 3 follow-up questions per predefined question before moving on.
  - The AI must maintain a consistent, professional, and conversational tone throughout.
10. **Phase progression:** The form advances to the next phase only after the client has answered or skipped all non-AI-generated questions in the current phase.
11. **PRD generation:** The AI PRD is generated server-side upon final submission using the configured API key, and stored in the database. It is not editable by the client. The admin may view it but cannot edit it in this version.
12. **Session expiry:** Saved (incomplete) sessions inactive for 30 days are marked as Expired in the database. Expired sessions are no longer resumable but remain visible in the dashboard as Expired.
13. **Responsive design:** All client-facing pages and the admin dashboard must be fully responsive across mobile, tablet, and desktop.

---

## 5. Exceptions & Edge Cases

| Scenario | Handling |
|---|---|
| Client submits early after only providing name and email, with all questions skipped | Submission is recorded as Partial in the database; all questions are logged as skipped; admin is notified; AI PRD notes insufficient data |
| Client submits with only name and email, skips everything else | Submission is recorded as Partial in the database; admin is notified; AI PRD notes insufficient data |
| Client uses an already-submitted email | A new session is created and stored in the database; previous submissions are not overwritten |
| Client's resume link has expired (30 days) | The database record is checked; a message informs the client the session has expired and invites them to start a new one |
| Admin email notification fails to send | The submission is still saved in the database; a retry mechanism attempts re-delivery up to 3 times |
| AI fails to generate a follow-up question | The system falls back to the next predefined question in the bank |
| AI PRD generation fails on submission | The submission is saved in the database; the PRD record is marked with a failed status; the PRD section in the dashboard shows a Generating... or Failed — Retry state |
| Client attempts to resume a completed session | The database record status is checked; a message informs them the session is already submitted and shows a read-only summary |
| Admin forgets password | Standard password reset via email |
| Database write failure during session save | The system returns an error to the client and prompts them to retry; no partial or corrupt records are committed |
| AI API call fails due to invalid or expired key | The system logs the error server-side; the client sees a generic error message; the admin is notified of the API failure |

---

## 6. Acceptance Criteria

- The ui-ux-pro-max global skill and frontend website skill are installed and applied globally across all pages.
- All pages follow a consistent minimalist design language: neutral palette, single accent color, generous whitespace, clean typography, and no unnecessary decorative elements.
- A client can complete the full form without creating an account or signing up.
- Name and email are collected at Step 1 before any questions are shown.
- After completing Step 1, a client can submit the form at any point during the question phases without being required to finish all questions.
- A persistent Submit Now option is visible throughout the question phases after Step 1 is completed.
- All unanswered questions at the point of early submission are automatically logged as skipped in the database.
- Early submissions are recorded with a Partial completion status.
- The AI dynamically generates follow-up questions based on each answer, using the configured API key.
- Questions from the predefined bank are presented in the correct phase order.
- Every question (except name and email) can be skipped.
- A client can save progress and receive a resume link via email; the session state is persisted in the database.
- The resume link restores the exact session state by retrieving data from the database.
- Upon final submission (whether early or after full completion), all answers, session metadata, and the AI-generated PRD are stored in the database.
- Upon final submission, the admin receives a complete email with all answers and a PRD summary.
- The admin dashboard retrieves and lists all submissions from the database with name, email, date, and status.
- The admin can open any submission and view all answers plus the AI-generated PRD retrieved from the database.
- The AI-generated PRD is automatically produced and stored upon submission.
- All pages are fully responsive on mobile, tablet, and desktop.
- The admin login is secured and accessible only with valid credentials.
- Skipped questions are clearly marked in the submission record in the database.
- Sessions inactive for 30 days are marked as expired in the database.
- The API key sk-orbit-3efa1f78e0d2da3bc9b63983824d2e5das is configured server-side and used for all AI operations.

---

## 7. Out of Scope (This Version)

- Multi-admin accounts or role-based access control.
- Client-side account creation or login.
- Export of submissions to CSV or PDF from the dashboard.
- Payment or monetization features.
- SMS or push notifications.
- Third-party CRM or marketing tool integrations.
- Public-facing analytics or reporting.
- Offline functionality.
- Admin ability to edit or annotate AI-generated PRDs.
- Automated follow-up emails to clients after submission.