import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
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
        <div className="max-w-2xl w-full space-y-12 text-center">
          {/* Hero Section */}
          <div className="space-y-6">
            <h2 className="text-5xl font-light tracking-tight leading-tight">
              AI-Powered Client Discovery
            </h2>
            <p className="text-xl text-muted-foreground font-light leading-relaxed">
              A smart, adaptive questionnaire designed to deeply understand your project needs.
              Answer at your own pace, save your progress, and receive a comprehensive project brief.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 pt-8">
            <div className="space-y-3">
              <div className="text-4xl">💡</div>
              <h3 className="text-lg font-medium">Adaptive Questions</h3>
              <p className="text-sm text-muted-foreground font-light">
                AI-driven follow-ups based on your answers
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl">💾</div>
              <h3 className="text-lg font-medium">Save & Resume</h3>
              <p className="text-sm text-muted-foreground font-light">
                Continue where you left off anytime
              </p>
            </div>
            <div className="space-y-3">
              <div className="text-4xl">📋</div>
              <h3 className="text-lg font-medium">AI-Generated PRD</h3>
              <p className="text-sm text-muted-foreground font-light">
                Receive a detailed project requirements document
              </p>
            </div>
          </div>

          {/* CTA */}
          <div className="pt-8">
            <Button
              size="lg"
              onClick={() => navigate('/form')}
              className="px-12 py-6 text-lg"
            >
              Start Discovery
            </Button>
          </div>

          {/* Additional Info */}
          <p className="text-sm text-muted-foreground font-light pt-4">
            Takes approximately 15-20 minutes · No account required
          </p>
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
