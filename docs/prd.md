# Requirements Document

## 1. Application Overview

- **Application Name:** ClientIQ — AI-Powered Client Discovery Form
- **Description:** A smart, AI-driven client intake and discovery platform that collects client information through a dynamic, adaptive questionnaire. The system uses a predefined question bank combined with AI-generated follow-up questions to deeply understand each client's needs. All responses are stored per submission and accessible via an admin dashboard, with automated email notifications sent to the product owner upon each submission. A final AI-generated PRD summary is produced at the end of each session.

---

## 2. Users & Use Cases

### Target Users
- **Clients:** Prospective clients seeking web solutions who fill out the discovery form.
- **Admin (Product Owner):** The single administrator who reviews submissions and generated PRDs via the dashboard.

### Core Use Cases
- A client lands on the form, provides their name and email, then proceeds through an adaptive AI-driven questionnaire.
- The client can skip questions deemed unnecessary.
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
- Prominent call-to-action button: \"Start Discovery.\"
- No client-side authentication or signup required — fully open/public.
- If a client has a saved session (via a unique resume link sent to their email), they can resume from where they left off.

---

### 3.2 Dynamic Discovery Form (Multi-Step)

#### Step 1 — Identity Collection
- Required fields:
  - Full Name
  - Email Address
- On submission of Step 1, a unique session ID is generated and a \"save & resume\" link is sent to the client's email automatically.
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

#### AI Behavior Within the Form
- After each answer, the AI evaluates the response and decides whether to:
  - Ask the next predefined question from the bank.
  - Generate a contextual follow-up question based on the answer given.
  - Skip to the next relevant question if the answer makes certain questions redundant.
- The AI tailors question phrasing and order dynamically based on the client's previous answers.
- Each question is presented one at a time (or in small logical clusters) to avoid overwhelming the client.
- A short layout/summary of how the client prefers questions to be asked is generated at the start of Phase 1 (e.g., conversational tone vs. structured list) and maintained throughout.

#### Skip Functionality
- Every question (except Name and Email) has a visible \"Skip\" option.
- Skipped questions are logged as skipped in the submission record.
- The AI may revisit a skipped question later if a subsequent answer makes it relevant again, with a gentle prompt.

#### Save & Resume
- At any point, the client can click \"Save & Continue Later.\"
- The system saves the current state and sends a unique resume link to the client's email.
- The resume link restores the exact question and all previous answers.
- Sessions expire after 30 days of inactivity.

#### Progress Indicator
- A visible progress bar or phase indicator shows the client which phase they are in and approximate completion percentage.

---

### 3.3 Final Step — Review & Submit

- Displays a summary of all answers provided, grouped by phase.
- Client can edit any answer before final submission.
- A \"Submit\" button finalizes the session.
- Upon submission:
  - A confirmation message is shown on screen.
  - The client is redirected to the Confirmation Page.
  - The admin receives a full email notification (see Section 4).
  - The AI generates a PRD summary for the submission.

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

---

### 3.6 Admin Dashboard — Submissions List

- Displays a paginated list of all submissions.
- Each row shows:
  - Client name
  - Client email
  - Submission date and time
  - Completion status (Completed / Partial / Saved/Pending)
- Clicking a row opens the Submission Detail view.

---

### 3.7 Admin Dashboard — Submission Detail + AI-Generated PRD

- Displays all answers grouped by phase and question.
- Skipped questions are clearly marked.
- AI-generated follow-up questions and their answers are included inline.
- Below the full answer record, a dedicated section displays the **AI-Generated PRD Summary**, which includes:
  - Project overview
  - Identified core features
  - Suggested must-haves vs nice-to-haves
  - Inferred user types and journeys
  - Recommended next steps
- The PRD is auto-generated immediately upon submission using all collected answers.

---

## 4. Business Rules & Logic

1. **No client authentication:** The form is fully public. Clients are identified by their email address and unique session ID only.
2. **Email notification on submission:** Every time a client submits the form, an automated email is sent to the admin's registered email address containing:
   - Client name and email
   - All answers in full, grouped by phase
   - A link to the submission detail in the dashboard
   - The AI-generated PRD summary
3. **Save & resume via email link:** The resume link is tied to the session ID. Anyone with the link can resume the session — no password required on the client side.
4. **AI question generation rules:**
   - The AI must not ask questions already answered.
   - The AI must not ask questions made irrelevant by prior answers.
   - The AI may generate a maximum of 3 follow-up questions per predefined question before moving on.
   - The AI must maintain a consistent, professional, and conversational tone throughout.
5. **Phase progression:** The form advances to the next phase only after the client has answered or skipped all non-AI-generated questions in the current phase.
6. **PRD generation:** The AI PRD is generated server-side upon final submission. It is not editable by the client. The admin may view it but cannot edit it in this version.
7. **Session expiry:** Saved (incomplete) sessions expire after 30 days. Expired sessions are archived and no longer resumable but remain visible in the dashboard as \"Expired.\"
8. **Responsive design:** All client-facing pages and the admin dashboard must be fully responsive across mobile, tablet, and desktop.

---

## 5. Exceptions & Edge Cases

| Scenario | Handling |
|---|---|
| Client submits with only name and email, skips everything else | Submission is recorded as partial; admin is notified; AI PRD notes insufficient data |
| Client uses an already-submitted email | A new session is created; previous submissions are not overwritten |
| Client's resume link has expired (30 days) | A message informs the client the session has expired and invites them to start a new one |
| Admin email notification fails to send | The submission is still saved; a retry mechanism attempts re-delivery up to 3 times |
| AI fails to generate a follow-up question | The system falls back to the next predefined question in the bank |
| AI PRD generation fails on submission | The submission is saved; the PRD section in the dashboard shows a \"Generating...\" or \"Failed — Retry\" state |
| Client attempts to resume a completed session | A message informs them the session is already submitted and shows a read-only summary |
| Admin forgets password | Standard password reset via email |

---

## 6. Acceptance Criteria

- A client can complete the full form without creating an account or signing up.
- Name and email are collected at Step 1 before any questions are shown.
- The AI dynamically generates follow-up questions based on each answer.
- Questions from the predefined bank are presented in the correct phase order.
- Every question (except name and email) can be skipped.
- A client can save progress and receive a resume link via email.
- The resume link restores the exact session state.
- Upon final submission, the admin receives a complete email with all answers and a PRD summary.
- The admin dashboard lists all submissions with name, email, date, and status.
- The admin can open any submission and view all answers plus the AI-generated PRD.
- The AI-generated PRD is automatically produced upon submission.
- All pages are fully responsive on mobile, tablet, and desktop.
- The admin login is secured and accessible only with valid credentials.
- Skipped questions are clearly marked in the submission record.
- Sessions inactive for 30 days are marked as expired.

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