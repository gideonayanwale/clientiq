import type { QuestionBankItem } from '@/types';

// Comprehensive question bank organized by phases and sections
export const questionBank: QuestionBankItem[] = [
  // PHASE 1 — Business & Vision (Sections 1-3)
  // Section 1: Business Basics
  {
    id: 'phase1_s1_q1',
    phase: 1,
    section: 1,
    text: 'What is your business name?',
    type: 'text',
  },
  {
    id: 'phase1_s1_q2',
    phase: 1,
    section: 1,
    text: 'What is your core offering or service?',
    type: 'textarea',
  },
  {
    id: 'phase1_s1_q3',
    phase: 1,
    section: 1,
    text: 'What problem are you solving for your customers?',
    type: 'textarea',
  },
  {
    id: 'phase1_s1_q4',
    phase: 1,
    section: 1,
    text: 'Who are your target users or customers?',
    type: 'textarea',
  },
  {
    id: 'phase1_s1_q5',
    phase: 1,
    section: 1,
    text: 'What is your unique value proposition?',
    type: 'textarea',
  },
  {
    id: 'phase1_s1_q6',
    phase: 1,
    section: 1,
    text: 'What differentiates you from competitors?',
    type: 'textarea',
  },

  // Section 2: Goals & Vision
  {
    id: 'phase1_s2_q1',
    phase: 1,
    section: 2,
    text: 'What are your short-term goals (3-6 months)?',
    type: 'textarea',
  },
  {
    id: 'phase1_s2_q2',
    phase: 1,
    section: 2,
    text: 'What are your long-term goals (1-2 years)?',
    type: 'textarea',
  },
  {
    id: 'phase1_s2_q3',
    phase: 1,
    section: 2,
    text: 'Is this a new product or an upgrade to an existing one?',
    type: 'radio',
    options: ['New product', 'Upgrade to existing', 'Not sure'],
  },
  {
    id: 'phase1_s2_q4',
    phase: 1,
    section: 2,
    text: 'How do you define success in 3-6 months?',
    type: 'textarea',
  },

  // Section 3: Product Vision
  {
    id: 'phase1_s3_q1',
    phase: 1,
    section: 3,
    text: 'What type of product do you need?',
    type: 'radio',
    options: ['Website', 'Web Application', 'Software Platform', 'Other'],
  },
  {
    id: 'phase1_s3_q2',
    phase: 1,
    section: 3,
    text: 'What are the core features you want?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q3',
    phase: 1,
    section: 3,
    text: 'Which features are must-haves vs nice-to-haves?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q4',
    phase: 1,
    section: 3,
    text: 'What actions should users be able to perform?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q5',
    phase: 1,
    section: 3,
    text: 'Are there any reference products or competitors we should look at?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q6',
    phase: 1,
    section: 3,
    text: 'Who are your primary user types?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q7',
    phase: 1,
    section: 3,
    text: 'What is the main user journey you envision?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q8',
    phase: 1,
    section: 3,
    text: 'What key screens or pages are needed?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q9',
    phase: 1,
    section: 3,
    text: 'What should users see when they first land on your product?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q10',
    phase: 1,
    section: 3,
    text: 'What actions should be frictionless and easy?',
    type: 'textarea',
  },
  {
    id: 'phase1_s3_q11',
    phase: 1,
    section: 3,
    text: 'Do you need onboarding flows for new users?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },

  // PHASE 2 — Deep Dive (Sections 4-10)
  // Section 4: Design & Branding
  {
    id: 'phase2_s4_q1',
    phase: 2,
    section: 4,
    text: 'Do you have a brand guide (colors, fonts, logo)?',
    type: 'radio',
    options: ['Yes, I have a complete brand guide', 'Partial (some elements)', 'No, need help with branding'],
  },
  {
    id: 'phase2_s4_q2',
    phase: 2,
    section: 4,
    text: 'What design style do you prefer?',
    type: 'textarea',
  },
  {
    id: 'phase2_s4_q3',
    phase: 2,
    section: 4,
    text: 'Are there any websites whose design you admire?',
    type: 'textarea',
  },
  {
    id: 'phase2_s4_q4',
    phase: 2,
    section: 4,
    text: 'What is your design priority?',
    type: 'radio',
    options: ['Conversion optimization', 'Aesthetic appeal', 'Speed and performance', 'Balance of all'],
  },
  {
    id: 'phase2_s4_q5',
    phase: 2,
    section: 4,
    text: 'Do you need dark mode, light mode, or both?',
    type: 'radio',
    options: ['Light mode only', 'Dark mode only', 'Both', 'Not sure'],
  },

  // Section 5: Authentication & Users
  {
    id: 'phase2_s5_q1',
    phase: 2,
    section: 5,
    text: 'Do you need user authentication (login/signup)?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },

  // Section 6: Core Functionality
  {
    id: 'phase2_s6_q1',
    phase: 2,
    section: 6,
    text: 'What is the core system functionality?',
    type: 'textarea',
  },
  {
    id: 'phase2_s6_q2',
    phase: 2,
    section: 6,
    text: 'What data will users input?',
    type: 'textarea',
  },
  {
    id: 'phase2_s6_q3',
    phase: 2,
    section: 6,
    text: 'What data will the system output or display?',
    type: 'textarea',
  },
  {
    id: 'phase2_s6_q4',
    phase: 2,
    section: 6,
    text: 'Do you need a dashboard?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    id: 'phase2_s6_q5',
    phase: 2,
    section: 6,
    text: 'What notifications do you need (email, in-app, SMS)?',
    type: 'textarea',
  },

  // Section 7: Integrations
  {
    id: 'phase2_s7_q1',
    phase: 2,
    section: 7,
    text: 'Do you need third-party integrations (payment, CRM, analytics, etc.)?',
    type: 'textarea',
  },

  // Section 8: Monetization
  {
    id: 'phase2_s8_q1',
    phase: 2,
    section: 8,
    text: 'What is your monetization model?',
    type: 'radio',
    options: ['Subscription', 'One-time payment', 'Freemium', 'Advertising', 'No monetization', 'Other'],
  },
  {
    id: 'phase2_s8_q2',
    phase: 2,
    section: 8,
    text: 'Which payment providers do you prefer?',
    type: 'textarea',
  },

  // Section 9: Data & Compliance
  {
    id: 'phase2_s9_q1',
    phase: 2,
    section: 9,
    text: 'What data storage requirements do you have?',
    type: 'textarea',
  },
  {
    id: 'phase2_s9_q2',
    phase: 2,
    section: 9,
    text: 'Do you handle sensitive data or require compliance (GDPR, HIPAA, etc.)?',
    type: 'textarea',
  },
  {
    id: 'phase2_s9_q3',
    phase: 2,
    section: 9,
    text: 'What is your expected user volume?',
    type: 'radio',
    options: ['< 1,000 users', '1,000 - 10,000 users', '10,000 - 100,000 users', '> 100,000 users', 'Not sure'],
  },

  // Section 10: Technical Preferences
  {
    id: 'phase2_s10_q1',
    phase: 2,
    section: 10,
    text: 'Do you need real-time features (chat, live updates, etc.)?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    id: 'phase2_s10_q2',
    phase: 2,
    section: 10,
    text: 'Do you have any technical preferences or constraints?',
    type: 'textarea',
  },
  {
    id: 'phase2_s10_q3',
    phase: 2,
    section: 10,
    text: 'How important is mobile responsiveness?',
    type: 'radio',
    options: ['Critical', 'Important', 'Nice to have', 'Not needed'],
  },
  {
    id: 'phase2_s10_q4',
    phase: 2,
    section: 10,
    text: 'Do you need offline functionality?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },

  // PHASE 3 — Scoping & Proposal (Sections 11-15 + Bonus)
  // Section 11: Timeline
  {
    id: 'phase3_s11_q1',
    phase: 3,
    section: 11,
    text: 'What is your ideal timeline?',
    type: 'textarea',
  },
  {
    id: 'phase3_s11_q2',
    phase: 3,
    section: 11,
    text: 'Do you have any hard deadlines?',
    type: 'textarea',
  },

  // Section 12: Budget
  {
    id: 'phase3_s12_q1',
    phase: 3,
    section: 12,
    text: 'What is your budget range?',
    type: 'radio',
    options: ['< $5,000', '$5,000 - $15,000', '$15,000 - $50,000', '$50,000+', 'Flexible', 'Not sure'],
  },

  // Section 13: Scope
  {
    id: 'phase3_s13_q1',
    phase: 3,
    section: 13,
    text: 'Are you looking for an MVP or a full product?',
    type: 'radio',
    options: ['MVP (minimum viable product)', 'Full product', 'Not sure'],
  },
  {
    id: 'phase3_s13_q2',
    phase: 3,
    section: 13,
    text: 'Do you need ongoing maintenance and support?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },

  // Section 14: Content & Admin
  {
    id: 'phase3_s14_q1',
    phase: 3,
    section: 14,
    text: 'Who will manage content updates?',
    type: 'radio',
    options: ['Me/My team', 'Development team', 'Shared responsibility', 'Not sure'],
  },
  {
    id: 'phase3_s14_q2',
    phase: 3,
    section: 14,
    text: 'What admin controls do you need?',
    type: 'textarea',
  },
  {
    id: 'phase3_s14_q3',
    phase: 3,
    section: 14,
    text: 'Do you need training on how to use the system?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },

  // Section 15: Marketing & Launch
  {
    id: 'phase3_s15_q1',
    phase: 3,
    section: 15,
    text: 'Do you need marketing or SEO support?',
    type: 'radio',
    options: ['Yes', 'No', 'Not sure'],
  },
  {
    id: 'phase3_s15_q2',
    phase: 3,
    section: 15,
    text: 'What is your launch strategy?',
    type: 'textarea',
  },
  {
    id: 'phase3_s15_q3',
    phase: 3,
    section: 15,
    text: 'What deliverables do you expect?',
    type: 'textarea',
  },

  // Bonus Strategic Questions
  {
    id: 'phase3_bonus_q1',
    phase: 3,
    section: 16,
    text: 'What happens to your business if this product is built perfectly?',
    type: 'textarea',
  },
  {
    id: 'phase3_bonus_q2',
    phase: 3,
    section: 16,
    text: 'What is the biggest risk to this project?',
    type: 'textarea',
  },
  {
    id: 'phase3_bonus_q3',
    phase: 3,
    section: 16,
    text: 'What features would make this product 10x better?',
    type: 'textarea',
  },
  {
    id: 'phase3_bonus_q4',
    phase: 3,
    section: 16,
    text: 'What should NOT be built?',
    type: 'textarea',
  },
];

// Helper functions
export function getQuestionsByPhase(phase: number): QuestionBankItem[] {
  return questionBank.filter((q) => q.phase === phase);
}

export function getQuestionById(id: string): QuestionBankItem | undefined {
  return questionBank.find((q) => q.id === id);
}

export function getTotalQuestionsByPhase(phase: number): number {
  return questionBank.filter((q) => q.phase === phase).length;
}
