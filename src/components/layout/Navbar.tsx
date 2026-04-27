import { Link, useLocation } from 'react-router-dom';
import { MapPin, Menu, X, Plus, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useIssueStore } from '@/store/issueStore';
import { toast } from 'sonner';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/leaderboard', label: 'Leaderboard' },
];

export function Navbar() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const resetStore = useIssueStore((s) => s.resetStore);

  const handleReset = () => {
    if (confirm("Are you sure you want to clear all issues and reset the leaderboard? This cannot be undone.")) {
      resetStore();
      toast.success("All data has been reset to default.");
    }
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <MapPin className="w-5 h-5 text-primary-foreground" />
          </div>
          <span>CityPulse</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                location.pathname === link.to
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              setMobileOpen(false);
              handleReset();
            }} 
            className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive px-4 py-3"
          >
            <RefreshCw className="w-4 h-4" />
            Reset App
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleReset} className="hidden md:flex gap-2 text-muted-foreground hover:text-destructive transition-colors">
            <RefreshCw className="w-4 h-4" />
            Reset App
          </Button>
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        <Link to="/report" className="hidden md:flex">
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Report Issue
          </Button>
        </Link>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t bg-card p-4 space-y-2 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                location.pathname === link.to ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
