import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import type { FormAnswer } from '@/types';

interface ReviewStepProps {
  answers: FormAnswer[];
  clientName: string;
  clientEmail: string;
  onSubmit: () => void;
  onEdit: () => void;
  isSubmitting: boolean;
}

export default function ReviewStep({
  answers,
  clientName,
  clientEmail,
  onSubmit,
  onEdit,
  isSubmitting,
}: ReviewStepProps) {
  // Group answers by phase
  const phase1Answers = answers.filter((a) => a.questionId.startsWith('phase1'));
  const phase2Answers = answers.filter((a) => a.questionId.startsWith('phase2'));
  const phase3Answers = answers.filter((a) => a.questionId.startsWith('phase3'));

  const renderAnswerGroup = (title: string, groupAnswers: FormAnswer[]) => (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">{title}</h3>
      <div className="space-y-4">
        {groupAnswers.map((answer, index) => (
          <div key={index} className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              {answer.questionText}
              {answer.isAiGenerated && (
                <span className="ml-2 text-xs text-primary">✨ AI Follow-up</span>
              )}
            </p>
            <p className="text-base">
              {answer.isSkipped ? (
                <span className="text-muted-foreground italic">Skipped</span>
              ) : (
                answer.answerText
              )}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-8 fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-light tracking-tight">Review Your Answers</h2>
        <p className="text-lg text-muted-foreground font-light">
          Please review your responses before submitting
        </p>
      </div>

      {/* Client Info */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl font-light">Your Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <div>
            <span className="text-sm text-muted-foreground">Name: </span>
            <span className="text-base">{clientName}</span>
          </div>
          <div>
            <span className="text-sm text-muted-foreground">Email: </span>
            <span className="text-base">{clientEmail}</span>
          </div>
        </CardContent>
      </Card>

      {/* Answers by Phase */}
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl font-light">Your Responses</CardTitle>
          <CardDescription className="font-light">
            Total answers: {answers.filter((a) => !a.isSkipped).length} · Skipped:{' '}
            {answers.filter((a) => a.isSkipped).length}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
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

      {/* Actions */}
      <div className="max-w-4xl mx-auto flex gap-4">
        <Button
          variant="outline"
          onClick={onEdit}
          disabled={isSubmitting}
          className="flex-1"
        >
          Edit Answers
        </Button>
        <Button
          onClick={onSubmit}
          disabled={isSubmitting}
          className="flex-1"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Form'}
        </Button>
      </div>

      {isSubmitting && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Generating your project requirements document...
          </p>
        </div>
      )}
    </div>
  );
}
