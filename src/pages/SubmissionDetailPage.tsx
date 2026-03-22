import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getSubmissionById, getAnswersBySubmissionId } from '@/db/api';
import type { Submission, Answer } from '@/types';
import { toast } from 'sonner';

export default function SubmissionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState<Submission | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadSubmission(id);
    }
  }, [id]);

  const loadSubmission = async (submissionId: string) => {
    try {
      setLoading(true);
      const [submissionData, answersData] = await Promise.all([
        getSubmissionById(submissionId),
        getAnswersBySubmissionId(submissionId),
      ]);

      if (!submissionData) {
        toast.error('Submission not found');
        navigate('/admin');
        return;
      }

      setSubmission(submissionData);
      setAnswers(answersData);
    } catch (error) {
      console.error('Error loading submission:', error);
      toast.error('Failed to load submission');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Group answers by phase
  const phase1Answers = answers.filter((a) => a.question_id.startsWith('phase1'));
  const phase2Answers = answers.filter((a) => a.question_id.startsWith('phase2'));
  const phase3Answers = answers.filter((a) => a.question_id.startsWith('phase3'));

  const renderAnswerGroup = (title: string, groupAnswers: Answer[]) => (
    <div className="space-y-6">
      <h3 className="text-lg font-medium">{title}</h3>
      <div className="space-y-6">
        {groupAnswers.map((answer) => (
          <div key={answer.id} className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-medium text-muted-foreground flex-1">
                {answer.question_text}
              </p>
              <div className="flex gap-2">
                {answer.is_ai_generated && (
                  <Badge variant="outline" className="text-xs">
                    ✨ AI
                  </Badge>
                )}
                {answer.is_skipped && (
                  <Badge variant="secondary" className="text-xs">
                    Skipped
                  </Badge>
                )}
              </div>
            </div>
            <p className="text-base pl-4 border-l-2 border-border">
              {answer.is_skipped ? (
                <span className="text-muted-foreground italic">Skipped</span>
              ) : (
                answer.answer_text
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!submission) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => navigate('/admin')}>
                ← Back
              </Button>
              <div>
                <h1 className="text-xl font-semibold tracking-tight">
                  Submission Details
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {submission.client_name} · {submission.client_email}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-6 py-8">
        <div className="container mx-auto max-w-5xl space-y-8">
          {/* Submission Info */}
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl font-light">
                    {submission.client_name}
                  </CardTitle>
                  <CardDescription className="font-light mt-2">
                    {submission.client_email}
                  </CardDescription>
                </div>
                <Badge variant={submission.status === 'completed' ? 'default' : 'secondary'}>
                  {submission.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Submitted: </span>
                  <span>{formatDate(submission.submitted_at)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Total Answers: </span>
                  <span>{answers.length}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Answered: </span>
                  <span>{answers.filter((a) => !a.is_skipped).length}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Skipped: </span>
                  <span>{answers.filter((a) => a.is_skipped).length}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Answers and PRD */}
          <Tabs defaultValue="answers" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="answers">All Answers</TabsTrigger>
              <TabsTrigger value="prd">
                AI-Generated PRD
                {!submission.ai_prd && (
                  <Badge variant="secondary" className="ml-2 text-xs">
                    Pending
                  </Badge>
                )}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="answers" className="space-y-6 mt-6">
              <Card>
                <CardContent className="pt-6 space-y-8">
                  {phase1Answers.length > 0 && (
                    <>
                      {renderAnswerGroup('Phase 1 — Business & Vision', phase1Answers)}
                      <Separator />
                    </>
                  )}
                  {phase2Answers.length > 0 && (
                    <>
                      {renderAnswerGroup('Phase 2 — Deep Dive', phase2Answers)}
                      <Separator />
                    </>
                  )}
                  {phase3Answers.length > 0 && (
                    <>
                      {renderAnswerGroup('Phase 3 — Scoping & Proposal', phase3Answers)}
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="prd" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl font-light">
                    AI-Generated Project Requirements Document
                  </CardTitle>
                  {submission.prd_generated_at && (
                    <CardDescription className="font-light">
                      Generated on {formatDate(submission.prd_generated_at)}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent>
                  {submission.ai_prd ? (
                    <div className="prose prose-sm max-w-none">
                      <pre className="whitespace-pre-wrap font-light text-sm leading-relaxed">
                        {submission.ai_prd}
                      </pre>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      <p>PRD generation is pending or failed</p>
                      <p className="text-sm mt-2">
                        The AI-generated PRD will appear here once processing is complete
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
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
