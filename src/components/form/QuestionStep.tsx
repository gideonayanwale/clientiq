import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { QuestionBankItem } from '@/types';

interface QuestionStepProps {
  question: QuestionBankItem;
  isAIQuestion: boolean;
  isLoadingAI: boolean;
  onAnswer: (
    questionId: string,
    questionText: string,
    answerText: string | null,
    isSkipped: boolean,
    parentQuestionId?: string
  ) => void;
  phaseNumber: number;
  totalPhases: number;
}

export default function QuestionStep({
  question,
  isAIQuestion,
  isLoadingAI,
  onAnswer,
  phaseNumber,
  totalPhases,
}: QuestionStepProps) {
  const [answer, setAnswer] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAIQuestion) {
      // For AI questions, we need to pass parent question ID
      const parentId = question.id.split('_ai_')[0]; // Extract parent from AI question ID
      onAnswer(question.id, question.text, answer || null, false, parentId);
    } else {
      onAnswer(question.id, question.text, answer || null, false);
    }
    setAnswer('');
  };

  const handleSkip = () => {
    if (isAIQuestion) {
      const parentId = question.id.split('_ai_')[0];
      onAnswer(question.id, question.text, null, true, parentId);
    } else {
      onAnswer(question.id, question.text, null, true);
    }
    setAnswer('');
  };

  const renderInput = () => {
    switch (question.type) {
      case 'text':
        return (
          <Input
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer..."
            className="text-base"
          />
        );

      case 'textarea':
        return (
          <Textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer..."
            rows={6}
            className="text-base resize-none"
          />
        );

      case 'radio':
        return (
          <RadioGroup value={answer} onValueChange={setAnswer}>
            <div className="space-y-3">
              {question.options?.map((option: string) => (
                <div key={option} className="flex items-center space-x-3">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="font-normal cursor-pointer">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Phase Indicator */}
      <div className="text-center space-y-2">
        <div className="text-sm text-muted-foreground font-light">
          Phase {phaseNumber} of {totalPhases}
        </div>
        {isAIQuestion && (
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">
            <span>✨</span>
            <span>AI Follow-up Question</span>
          </div>
        )}
      </div>

      {/* Question Card */}
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-light leading-relaxed">
            {question.text}
          </CardTitle>
          {isAIQuestion && (
            <CardDescription className="font-light">
              Based on your previous answer, we'd like to know more
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {renderInput()}

            <div className="flex gap-3">
              <Button
                type="submit"
                className="flex-1"
                disabled={!answer && question.type !== 'radio'}
              >
                Continue
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleSkip}
                className="flex-1"
              >
                Skip
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Loading AI indicator */}
      {isLoadingAI && (
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
            <span>Analyzing your answer...</span>
          </div>
        </div>
      )}
    </div>
  );
}
