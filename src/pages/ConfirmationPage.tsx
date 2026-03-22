import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function ConfirmationPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-2xl font-semibold tracking-tight">ClientIQ</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-xl w-full space-y-8 text-center">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-4xl">✓</span>
            </div>
          </div>

          {/* Message */}
          <div className="space-y-4">
            <h2 className="text-3xl font-light tracking-tight">
              Thank You for Your Submission
            </h2>
            <p className="text-lg text-muted-foreground font-light leading-relaxed">
              Your discovery form has been successfully submitted. Our team has received your
              information and will be in touch with you shortly.
            </p>
          </div>

          {/* Additional Info */}
          <div className="pt-8 space-y-4">
            <p className="text-sm text-muted-foreground">
              You should receive a confirmation email at the address you provided.
            </p>
            <Button
              variant="outline"
              onClick={() => navigate('/')}
            >
              Return to Home
            </Button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-6 py-6 text-center text-sm text-muted-foreground">
          © 2026 ClientIQ
        </div>
      </footer>
    </div>
  );
}
