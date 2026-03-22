import { supabase } from './supabase';
import type {
  Session,
  Submission,
  Answer,
  FormAnswer,
  AIQuestionRequest,
  AIQuestionResponse,
  PRDGenerationRequest,
  EmailNotificationRequest,
} from '@/types';

// Session API
export async function createSession(clientName: string, clientEmail: string) {
  const { data, error } = await supabase
    .from('sessions')
    .insert({
      client_name: clientName,
      client_email: clientEmail,
      current_phase: 1,
      current_question_index: 0,
      status: 'in_progress',
    })
    .select()
    .maybeSingle();

  if (error) throw error;
  return data as Session;
}

export async function getSessionByResumeToken(resumeToken: string) {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('resume_token', resumeToken)
    .maybeSingle();

  if (error) throw error;
  return data as Session | null;
}

export async function getSessionById(sessionId: string) {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .eq('id', sessionId)
    .maybeSingle();

  if (error) throw error;
  return data as Session | null;
}

export async function updateSession(
  sessionId: string,
  updates: Partial<Session>
) {
  const { data, error } = await supabase
    .from('sessions')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', sessionId)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data as Session;
}

export async function markSessionCompleted(sessionId: string) {
  return updateSession(sessionId, { status: 'completed' });
}

// Answer API
export async function saveAnswer(
  sessionId: string,
  questionId: string,
  questionText: string,
  answerText: string | null,
  isSkipped: boolean,
  isAiGenerated: boolean = false,
  parentQuestionId: string | null = null
) {
  const { data, error } = await supabase
    .from('answers')
    .insert({
      session_id: sessionId,
      question_id: questionId,
      question_text: questionText,
      answer_text: answerText || null,
      is_skipped: isSkipped,
      is_ai_generated: isAiGenerated,
      parent_question_id: parentQuestionId,
    })
    .select()
    .maybeSingle();

  if (error) throw error;
  return data as Answer;
}

export async function getAnswersBySessionId(sessionId: string) {
  const { data, error } = await supabase
    .from('answers')
    .select('*')
    .eq('session_id', sessionId)
    .order('answered_at', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? (data as Answer[]) : [];
}

export async function getAnswersBySubmissionId(submissionId: string) {
  const { data, error } = await supabase
    .from('answers')
    .select('*')
    .eq('submission_id', submissionId)
    .order('answered_at', { ascending: true });

  if (error) throw error;
  return Array.isArray(data) ? (data as Answer[]) : [];
}

export async function updateAnswerSubmissionId(
  sessionId: string,
  submissionId: string
) {
  const { error } = await supabase
    .from('answers')
    .update({ submission_id: submissionId })
    .eq('session_id', sessionId);

  if (error) throw error;
}

// Submission API
export async function createSubmission(
  sessionId: string,
  clientName: string,
  clientEmail: string,
  status: 'completed' | 'partial' = 'completed'
) {
  const { data, error } = await supabase
    .from('submissions')
    .insert({
      session_id: sessionId,
      client_name: clientName,
      client_email: clientEmail,
      status,
    })
    .select()
    .maybeSingle();

  if (error) throw error;
  return data as Submission;
}

export async function updateSubmissionPRD(submissionId: string, prd: string) {
  const { data, error } = await supabase
    .from('submissions')
    .update({
      ai_prd: prd,
      prd_generated_at: new Date().toISOString(),
    })
    .eq('id', submissionId)
    .select()
    .maybeSingle();

  if (error) throw error;
  return data as Submission;
}

export async function getAllSubmissions(page: number = 1, pageSize: number = 20) {
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data, error, count } = await supabase
    .from('submissions')
    .select('*', { count: 'exact' })
    .order('submitted_at', { ascending: false })
    .range(from, to);

  if (error) throw error;
  return {
    submissions: Array.isArray(data) ? (data as Submission[]) : [],
    total: count || 0,
  };
}

export async function getSubmissionById(submissionId: string) {
  const { data, error } = await supabase
    .from('submissions')
    .select('*')
    .eq('id', submissionId)
    .maybeSingle();

  if (error) throw error;
  return data as Submission | null;
}

// AI Integration via Edge Functions
export async function getAIFollowUpQuestion(
  request: AIQuestionRequest
): Promise<AIQuestionResponse> {
  const { data, error } = await supabase.functions.invoke<AIQuestionResponse>(
    'ai-question-generator',
    {
      body: request,
      method: 'POST',
    }
  );

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Edge function error in ai-question-generator:', errorMsg || error?.message);
    throw new Error(errorMsg || error?.message || 'Failed to generate AI question');
  }

  return data as AIQuestionResponse;
}

export async function generatePRD(
  request: PRDGenerationRequest
): Promise<string> {
  const { data, error } = await supabase.functions.invoke<{ prd: string }>(
    'prd-generator',
    {
      body: request,
      method: 'POST',
    }
  );

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Edge function error in prd-generator:', errorMsg || error?.message);
    throw new Error(errorMsg || error?.message || 'Failed to generate PRD');
  }

  return data?.prd || '';
}

export async function sendEmailNotification(
  request: EmailNotificationRequest
): Promise<void> {
  const { error } = await supabase.functions.invoke(
    'email-notification',
    {
      body: request,
      method: 'POST',
    }
  );

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Edge function error in email-notification:', errorMsg || error?.message);
    // Don't throw - email failure shouldn't block submission
    console.warn('Email notification failed, but submission was saved');
  }
}

export async function sendResumeLink(
  clientEmail: string,
  clientName: string,
  resumeToken: string
): Promise<void> {
  const { error } = await supabase.functions.invoke(
    'send-resume-link',
    {
      body: { clientEmail, clientName, resumeToken },
      method: 'POST',
    }
  );

  if (error) {
    const errorMsg = await error?.context?.text();
    console.error('Edge function error in send-resume-link:', errorMsg || error?.message);
    throw new Error(errorMsg || error?.message || 'Failed to send resume link');
  }
}
