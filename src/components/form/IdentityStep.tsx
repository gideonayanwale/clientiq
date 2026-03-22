import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface IdentityStepProps {
  onSubmit: (name: string, email: string) => void;
}

export default function IdentityStep({ onSubmit }: IdentityStepProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(name, email);
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-light tracking-tight">Let's Get Started</h2>
        <p className="text-lg text-muted-foreground font-light">
          First, we need a few details to personalize your experience
        </p>
      </div>

      <Card className="max-w-xl mx-auto">
        <CardHeader>
          <CardTitle className="text-xl font-light">Your Information</CardTitle>
          <CardDescription className="font-light">
            This helps us tailor the questions and send you a resume link
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="John Doe"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="john@example.com"
              />
              <p className="text-xs text-muted-foreground">
                We'll send you a link to resume your progress
              </p>
            </div>

            <Button type="submit" className="w-full">
              Continue to Questions
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
