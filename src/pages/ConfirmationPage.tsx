import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Mail, ArrowLeft } from 'lucide-react';

export default function ConfirmationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background gradient-mesh">
      {/* Header */}
      <header className="border-b border-border/40 glass">
        <div className="container mx-auto px-6 py-5">
          <h1 className="text-2xl font-semibold tracking-tight">ClientIQ</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-2xl w-full space-y-12 text-center">
          {/* Success Icon */}
          <div className="flex justify-center scale-in">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center shadow-elevated pulse-glow">
                <CheckCircle2 className="w-12 h-12 text-primary" />
              </div>
              <div className="absolute inset-0 rounded-full bg-primary/20 animate-ping" />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-6 fade-in" style={{ animationDelay: '200ms' }}>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight">
              Submission Received!
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed max-w-xl mx-auto">
              Thank you for taking the time to share your project vision with us. 
              We've received your discovery form and are already reviewing your requirements.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 pt-4 fade-in" style={{ animationDelay: '400ms' }}>
            <div className="p-6 rounded-xl glass shadow-soft text-left space-y-3 hover-lift texture">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shadow-soft">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-medium">Check Your Email</h3>
              <p className="text-sm text-muted-foreground font-light">
                A confirmation has been sent to your email address with a copy of your submission.
              </p>
            </div>

            <div className="p-6 rounded-xl glass shadow-soft text-left space-y-3 hover-lift texture">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shadow-soft">
                <CheckCircle2 className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-medium">What's Next?</h3>
              <p className="text-sm text-muted-foreground font-light">
                Our team will review your requirements and reach out within 24-48 hours to discuss next steps.
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-8 fade-in" style={{ animationDelay: '600ms' }}>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="group shadow-soft hover:shadow-elevated transition-smooth"
            >
              <ArrowLeft className="mr-2 w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Return to Home
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 glass">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center text-sm text-muted-foreground">
            © 2026 ClientIQ. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
