import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Save, FileText, ArrowRight, Check } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Sparkles,
      title: 'Adaptive Questions',
      description: 'AI-driven follow-ups based on your answers',
    },
    {
      icon: Save,
      title: 'Save & Resume',
      description: 'Continue where you left off anytime',
    },
    {
      icon: FileText,
      title: 'AI-Generated PRD',
      description: 'Receive a detailed project requirements document',
    },
  ];

  const benefits = [
    'No account required',
    'Skip irrelevant questions',
    'Submit at any time',
    'Secure and private',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background gradient-mesh">
      {/* Header */}
      <header className="border-b border-border/40 glass sticky top-0 z-50">
        <div className="container mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold tracking-tight">ClientIQ</h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/login')}
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              Admin Login
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-20 md:py-32 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl float" />
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl float" style={{ animationDelay: '2s' }} />
          
          <div className="container mx-auto max-w-5xl relative z-10">
            <div className="text-center space-y-8 fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass shadow-soft text-sm text-muted-foreground">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>AI-Powered Discovery Platform</span>
              </div>
              
              <h2 className="text-5xl md:text-7xl font-light tracking-tight leading-tight">
                Understand Your
                <br />
                <span className="gradient-text">Project Needs</span>
              </h2>
              
              <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
                A smart, adaptive questionnaire designed to deeply understand your vision.
                Answer at your own pace, save your progress, and receive a comprehensive project brief.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => navigate('/form')}
                  className="px-8 py-6 text-lg group btn-realistic shadow-elevated"
                >
                  Start Discovery
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <p className="text-sm text-muted-foreground font-light">
                  15-20 minutes · No signup required
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-20 relative">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="space-y-4 p-6 rounded-xl card-realistic hover-lift fade-in texture"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shadow-soft">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-medium">{feature.title}</h3>
                  <p className="text-muted-foreground font-light leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="px-6 py-20 relative">
          <div className="container mx-auto max-w-5xl">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-light tracking-tight">
                  Designed for
                  <br />
                  Your Convenience
                </h3>
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  We understand that every project is unique. Our platform adapts to your needs,
                  allowing you to provide as much or as little information as you want.
                </p>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 shadow-soft">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="space-y-4">
                <div className="p-6 rounded-xl glass shadow-soft space-y-3 hover-lift texture">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium shadow-soft">
                      1
                    </div>
                    <span className="font-medium">Share Your Vision</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-light pl-11">
                    Answer questions about your business, goals, and requirements
                  </p>
                </div>
                
                <div className="p-6 rounded-xl glass shadow-soft space-y-3 hover-lift texture">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium shadow-soft">
                      2
                    </div>
                    <span className="font-medium">AI Adapts to You</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-light pl-11">
                    Get personalized follow-up questions based on your responses
                  </p>
                </div>
                
                <div className="p-6 rounded-xl glass shadow-soft space-y-3 hover-lift texture">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-medium shadow-soft">
                      3
                    </div>
                    <span className="font-medium">Receive Your PRD</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-light pl-11">
                    Get a comprehensive project requirements document instantly
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-20 relative">
          <div className="container mx-auto max-w-3xl">
            <div className="p-12 rounded-2xl glass shadow-elevated text-center space-y-8 texture">
              <h3 className="text-3xl md:text-4xl font-light tracking-tight">
                Ready to Get Started?
              </h3>
              <p className="text-lg text-muted-foreground font-light">
                Begin your discovery journey today. No commitment, no signup required.
              </p>
              <Button
                size="lg"
                onClick={() => navigate('/form')}
                className="px-8 py-6 text-lg group btn-realistic shadow-elevated"
              >
                Start Discovery
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 glass">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2026 ClientIQ. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Privacy
              </button>
              <button className="text-sm text-muted-foreground hover:text-foreground transition-smooth">
                Terms
              </button>
              <button
                onClick={() => navigate('/login')}
                className="text-sm text-muted-foreground hover:text-foreground transition-smooth"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
