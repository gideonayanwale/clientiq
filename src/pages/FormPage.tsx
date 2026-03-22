import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import IdentityStep from '@/components/form/IdentityStep';
import QuestionStep from '@/components/form/QuestionStep';
import ReviewStep from '@/components/form/ReviewStep';
import {
  createSession,
  getSessionByResumeToken,
  updateSession,
  saveAnswer,
  getAnswersBySessionId,
  createSubmission,
  updateSubmissionPRD,
  updateAnswerSubmissionId,
  markSessionCompleted,
  generatePRD,
  sendEmailNotification,
  getAIFollowUpQuestion,
} from '@/db/api';
import { questionBank, getQuestionsByPhase } from '@/data/questionBank';
import type { Session, FormAnswer, QuestionBankItem } from '@/types';

export default function FormPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resumeToken = searchParams.get('token');

  // Form state
  const [currentStep, setCurrentStep] = useState<'identity' | 'questions' | 'review'>('identity');
  const [session, setSession] = useState<Session | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  
  // Question flow state
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [phaseQuestions, setPhaseQuestions] = useState<QuestionBankItem[]>([]);
  const [aiQuestions, setAiQuestions] = useState<QuestionBankItem[]>([]);
  const [allAnswers, setAllAnswers] = useState<FormAnswer[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load session if resume token exists
  useEffect(() => {
    if (resumeToken) {
      loadSession(resumeToken);
    }
  }, [resumeToken]);

  // Load phase questions when phase changes
  useEffect(() => {
    const questions = getQuestionsByPhase(currentPhase);
    setPhaseQuestions(questions);
  }, [currentPhase]);

  const loadSession = async (token: string) => {
    try {
      const sessionData = await getSessionByResumeToken(token);
      if (!sessionData) {
        toast.error('Session not found or expired');
        navigate('/');
        return;
      }

      if (sessionData.status === 'expired') {
        toast.error('This session has expired. Please start a new one.');
        navigate('/');
        return;
      }

      if (sessionData.status === 'completed') {
        toast.info('This session is already completed');
        navigate('/confirmation');
        return;
      }

      // Load session data
      setSession(sessionData);
      setClientName(sessionData.client_name);
      setClientEmail(sessionData.client_email);
      setCurrentPhase(sessionData.current_phase);
      setCurrentQuestionIndex(sessionData.current_question_index);
      setCurrentStep('questions');

      // Load existing answers
      const answers = await getAnswersBySessionId(sessionData.id);
      const formAnswers: FormAnswer[] = answers.map((a) => ({
        questionId: a.question_id,
        questionText: a.question_text,
        answerText: a.answer_text,
        isSkipped: a.is_skipped,
        isAiGenerated: a.is_ai_generated,
        parentQuestionId: a.parent_question_id,
      }));
      setAllAnswers(formAnswers);

      toast.success('Session resumed successfully');
    } catch (error) {
      console.error('Error loading session:', error);
      toast.error('Failed to load session');
      navigate('/');
    }
  };

  const handleIdentitySubmit = async (name: string, email: string) => {
    try {
      const newSession = await createSession(name, email);
      setSession(newSession);
      setClientName(name);
      setClientEmail(email);
      setCurrentStep('questions');
      toast.success('Let\'s begin the discovery process');
    } catch (error) {
      console.error('Error creating session:', error);
      toast.error('Failed to start session');
    }
  };

  const handleAnswer = async (
    questionId: string,
    questionText: string,
    answerText: string | null,
    isSkipped: boolean
  ) => {
    if (!session) return;

    try {
      // Save answer to database
      await saveAnswer(
        session.id,
        questionId,
        questionText,
        answerText,
        isSkipped,
        false,
        null
      );

      // Add to local state
      const newAnswer: FormAnswer = {
        questionId,
        questionText,
        answerText,
        isSkipped,
        isAiGenerated: false,
      };
      const updatedAnswers = [...allAnswers, newAnswer];
      setAllAnswers(updatedAnswers);

      // Check if we should get AI follow-up
      if (!isSkipped && answerText) {
        setIsLoadingAI(true);
        try {
          const aiResponse = await getAIFollowUpQuestion({
            sessionId: session.id,
            currentPhase,
            previousAnswers: updatedAnswers,
            lastAnswer: newAnswer,
          });

          if (aiResponse.hasFollowUp && aiResponse.followUpQuestion) {
            // Add AI question to the queue
            const aiQuestion: QuestionBankItem = {
              id: aiResponse.followUpQuestion.id,
              phase: currentPhase,
              section: 999, // Special section for AI questions
              text: aiResponse.followUpQuestion.text,
              type: aiResponse.followUpQuestion.type,
            };
            setAiQuestions((prev) => [...prev, aiQuestion]);
          }
        } catch (error) {
          console.error('AI follow-up error:', error);
          // Continue without AI follow-up
        } finally {
          setIsLoadingAI(false);
        }
      }

      // Move to next question
      moveToNextQuestion();
    } catch (error) {
      console.error('Error saving answer:', error);
      toast.error('Failed to save answer');
    }
  };

  const moveToNextQuestion = () => {
    // Check if there are AI questions to show first
    if (aiQuestions.length > 0) {
      return; // AI question will be shown
    }

    const nextIndex = currentQuestionIndex + 1;
    const totalQuestionsInPhase = phaseQuestions.length;

    if (nextIndex >= totalQuestionsInPhase) {
      // Phase complete, move to next phase or review
      if (currentPhase < 3) {
        setCurrentPhase(currentPhase + 1);
        setCurrentQuestionIndex(0);
        toast.success(`Phase ${currentPhase} complete! Moving to Phase ${currentPhase + 1}`);
      } else {
        // All phases complete, go to review
        setCurrentStep('review');
      }
    } else {
      setCurrentQuestionIndex(nextIndex);
    }

    // Update session progress
    if (session) {
      updateSession(session.id, {
        current_phase: currentPhase,
        current_question_index: nextIndex,
      });
    }
  };

  const handleAIAnswer = async (
    questionId: string,
    questionText: string,
    answerText: string | null,
    isSkipped: boolean,
    parentQuestionId?: string
  ) => {
    if (!session || !parentQuestionId) return;

    try {
      // Save AI answer
      await saveAnswer(
        session.id,
        questionId,
        questionText,
        answerText,
        isSkipped,
        true,
        parentQuestionId
      );

      // Add to local state
      const newAnswer: FormAnswer = {
        questionId,
        questionText,
        answerText,
        isSkipped,
        isAiGenerated: true,
        parentQuestionId,
      };
      setAllAnswers([...allAnswers, newAnswer]);

      // Remove this AI question from queue
      setAiQuestions((prev) => prev.slice(1));

      // If no more AI questions, move to next predefined question
      if (aiQuestions.length === 1) {
        moveToNextQuestion();
      }
    } catch (error) {
      console.error('Error saving AI answer:', error);
      toast.error('Failed to save answer');
    }
  };

  const handleSaveAndResume = async () => {
    if (!session) return;

    try {
      await updateSession(session.id, {
        current_phase: currentPhase,
        current_question_index: currentQuestionIndex,
      });

      // Show resume link
      const resumeUrl = `${window.location.origin}/form?token=${session.resume_token}`;
      toast.success('Progress saved! Resume link copied to clipboard.');
      navigator.clipboard.writeText(resumeUrl);
      
      // In production, this would trigger an email with the resume link
      console.log('Resume link:', resumeUrl);
    } catch (error) {
      console.error('Error saving progress:', error);
      toast.error('Failed to save progress');
    }
  };

  const handleSubmit = async () => {
    if (!session) return;

    setIsSubmitting(true);
    try {
      // Create submission
      const submission = await createSubmission(
        session.id,
        clientName,
        clientEmail,
        'completed'
      );

      // Update answers with submission ID
      await updateAnswerSubmissionId(session.id, submission.id);

      // Mark session as completed
      await markSessionCompleted(session.id);

      // Generate PRD
      toast.info('Generating your project requirements document...');
      const prd = await generatePRD({
        submissionId: submission.id,
        clientName,
        clientEmail,
        allAnswers,
      });

      // Update submission with PRD
      await updateSubmissionPRD(submission.id, prd);

      // Send email notification (non-blocking)
      sendEmailNotification({
        submissionId: submission.id,
        clientName,
        clientEmail,
        allAnswers,
        prd,
        adminEmail: 'admin@clientiq.com', // This would come from config
      }).catch((error) => {
        console.error('Email notification failed:', error);
      });

      toast.success('Submission complete!');
      navigate('/confirmation');
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Failed to submit form');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate progress
  const totalQuestions = questionBank.length;
  const answeredQuestions = allAnswers.length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  // Get current question
  const getCurrentQuestion = (): QuestionBankItem | null => {
    if (aiQuestions.length > 0) {
      return aiQuestions[0];
    }
    if (currentQuestionIndex < phaseQuestions.length) {
      return phaseQuestions[currentQuestionIndex];
    }
    return null;
  };

  const currentQuestion = getCurrentQuestion();
  const isAIQuestion = aiQuestions.length > 0;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold tracking-tight">ClientIQ</h1>
            {currentStep === 'questions' && (
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">
                  Phase {currentPhase} of 3
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSaveAndResume}
                  disabled={isSubmitting}
                >
                  Save & Resume Later
                </Button>
              </div>
            )}
          </div>
          {currentStep === 'questions' && (
            <div className="mt-4">
              <Progress value={progress} className="h-1" />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-12">
        <div className="container mx-auto max-w-3xl">
          {currentStep === 'identity' && (
            <IdentityStep onSubmit={handleIdentitySubmit} />
          )}

          {currentStep === 'questions' && currentQuestion && (
            <QuestionStep
              question={currentQuestion}
              isAIQuestion={isAIQuestion}
              isLoadingAI={isLoadingAI}
              onAnswer={isAIQuestion ? handleAIAnswer : handleAnswer}
              phaseNumber={currentPhase}
              totalPhases={3}
            />
          )}

          {currentStep === 'review' && (
            <ReviewStep
              answers={allAnswers}
              clientName={clientName}
              clientEmail={clientEmail}
              onSubmit={handleSubmit}
              onEdit={() => setCurrentStep('questions')}
              isSubmitting={isSubmitting}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-6 py-4 text-center text-sm text-muted-foreground">
          © 2026 ClientIQ
        </div>
      </footer>
    </div>
  );
}
