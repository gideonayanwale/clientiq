// Database types for ClientIQ

export type UserRole = 'user' | 'admin';
export type SessionStatus = 'in_progress' | 'completed' | 'expired';
export type SubmissionStatus = 'completed' | 'partial';

export interface Profile {
  id: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface Session {
  id: string;
  client_name: string;
  client_email: string;
  current_phase: number;
  current_question_index: number;
  status: SessionStatus;
  resume_token: string;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface Submission {
  id: string;
  session_id: string;
  client_name: string;
  client_email: string;
  status: SubmissionStatus;
  ai_prd: string | null;
  prd_generated_at: string | null;
  submitted_at: string;
  created_at: string;
}

export interface Answer {
  id: string;
  session_id: string;
  submission_id: string | null;
  question_id: string;
  question_text: string;
  answer_text: string | null;
  is_skipped: boolean;
  is_ai_generated: boolean;
  parent_question_id: string | null;
  answered_at: string;
  created_at: string;
}

// Form-related types
export interface QuestionBankItem {
  id: string;
  phase: number;
  section: number;
  text: string;
  type: 'text' | 'textarea' | 'select' | 'radio';
  options?: string[];
  required?: boolean;
}

export interface FormAnswer {
  questionId: string;
  questionText: string;
  answerText: string | null;
  isSkipped: boolean;
  isAiGenerated: boolean;
  parentQuestionId?: string | null;
}

export interface AIQuestionRequest {
  sessionId: string;
  currentPhase: number;
  previousAnswers: FormAnswer[];
  lastAnswer: FormAnswer;
}

export interface AIQuestionResponse {
  hasFollowUp: boolean;
  followUpQuestion?: {
    id: string;
    text: string;
    type: 'text' | 'textarea';
  };
  shouldSkipToNext: boolean;
  nextQuestionId?: string;
}

export interface PRDGenerationRequest {
  submissionId: string;
  clientName: string;
  clientEmail: string;
  allAnswers: FormAnswer[];
}

export interface PRDGenerationResponse {
  prd: string;
  generatedAt: string;
}

export interface EmailNotificationRequest {
  submissionId: string;
  clientName: string;
  clientEmail: string;
  allAnswers: FormAnswer[];
  prd: string;
  adminEmail: string;
}
