import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Shield, Zap, Users, BarChart3, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { statsData } from '@/data/mockData';

const features = [
  { icon: MapPin, title: 'Pin Issues on Map', description: 'Report traffic issues with precise GPS location and see them on an interactive city map.' },
  { icon: Zap, title: 'Real-time Updates', description: 'Track issue resolution in real-time with status updates and notifications.' },
  { icon: Shield, title: 'Smart Detection', description: 'AI-powered duplicate detection prevents redundant reports within 200m radius.' },
  { icon: Users, title: 'Community Driven', description: 'Upvote issues to increase priority. The more support, the faster the fix.' },
  { icon: BarChart3, title: 'Analytics Dashboard', description: 'Transparent data on city infrastructure health with interactive charts.' },
  { icon: CheckCircle2, title: 'Resolution Tracking', description: 'Full timeline from report to resolution with assigned teams and notes.' },
];

const steps = [
  { step: '01', title: 'Spot an Issue', description: 'See a pothole, broken signal, or flooding? Open CityPulse.' },
  { step: '02', title: 'Report It', description: 'Drop a pin, add photos, and describe the problem in seconds.' },
  { step: '03', title: 'Track Progress', description: 'Watch as authorities review, assign, and resolve your report.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-background" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
              {statsData.activeIssues} active issues being tracked
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight animate-fade-in" style={{ animationDelay: '100ms' }}>
              Your City's Infrastructure,{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Made Transparent
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto animate-fade-in" style={{ animationDelay: '200ms' }}>
              Report traffic issues, track resolutions, and hold authorities accountable. 
              Real-time civic engagement for smarter cities.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in" style={{ animationDelay: '300ms' }}>
              <Link to="/report">
                <Button size="lg" className="gap-2 px-8">
                  <AlertTriangle className="w-5 h-5" />
                  Report an Issue
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="gap-2 px-8">
                  View Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {[
              { label: 'Issues Reported', value: statsData.totalIssues.toLocaleString() },
              { label: 'Resolved', value: statsData.resolvedIssues.toLocaleString() },
              { label: 'Resolution Rate', value: `${statsData.resolutionRate}%` },
              { label: 'Avg Time', value: `${statsData.avgResolutionDays} days` },
            ].map((s, i) => (
              <div key={s.label} className="text-center animate-count-up" style={{ animationDelay: `${400 + i * 100}ms` }}>
                <p className="text-2xl md:text-3xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">How It Works</h2>
            <p className="text-muted-foreground mt-2">Three simple steps to improve your city</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <div key={step.step} className="text-center animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary font-bold text-xl flex items-center justify-center mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold">Built for Smart Cities</h2>
            <p className="text-muted-foreground mt-2">Powerful features for citizens and authorities</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="bg-card rounded-lg border p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to Make a Difference?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
            Join thousands of citizens actively improving their city's infrastructure.
          </p>
          <Link to="/report">
            <Button size="lg" variant="secondary" className="gap-2 px-8">
              Report Your First Issue
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2 font-bold text-xl text-foreground">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-primary-foreground" />
                </div>
                CityPulse
              </div>
              <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
                Empowering citizens to build smarter, safer, and more transparent cities through real-time infrastructure reporting.
              </p>
            </div>
            
            <div className="flex flex-col items-center md:items-end gap-6">
              <div className="flex items-center gap-8">
                <Link to="/terms" className="text-sm font-medium hover:text-primary transition-colors">Terms and Conditions</Link>
              </div>
              <div className="flex flex-col items-center md:items-end gap-2">
                <p className="text-xs text-muted-foreground">© 2026 CityPulse. Building smarter cities together.</p>
                <div className="flex items-center gap-4">
                   <Link to="/terms">
                    <Button variant="ghost" size="sm" className="h-8 px-3 text-xs text-muted-foreground hover:text-primary">
                      Terms & Conditions
                    </Button>
                   </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
