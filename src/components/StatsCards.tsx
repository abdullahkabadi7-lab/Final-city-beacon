import { AlertTriangle, CheckCircle2, Clock, TrendingUp, BarChart3, Zap, LucideIcon } from 'lucide-react';
import { useIssueStore } from '@/store/issueStore';

interface StatItem {
  label: string;
  value: string | number;
  icon: LucideIcon;
  color: string;
}

export function StatsCards() {
  const issues = useIssueStore((state) => state.issues);
  
  const totalReports = issues.length;
  const resolved = issues.filter(i => i.status === 'resolved' || i.status === 'probably_resolved').length;
  const active = issues.filter(issue => ['open', 'in_review', 'in_progress'].includes(issue.status)).length;
  
  // Calculate some mock-but-reactive stats based on the base numbers
  const resolutionRate = totalReports > 0 ? Math.round((resolved / totalReports) * 100) : 0;
  
  const stats: StatItem[] = [
    { label: 'Total Reports', value: totalReports.toLocaleString(), icon: BarChart3, color: 'text-primary' },
    { label: 'Resolved', value: resolved.toLocaleString(), icon: CheckCircle2, color: 'text-success' },
    { label: 'Active Issues', value: active.toLocaleString(), icon: AlertTriangle, color: 'text-warning' },
    { label: 'Avg Resolution', value: `3.2 days`, icon: Clock, color: 'text-info' },
    { label: 'Resolution Rate', value: `${resolutionRate}%`, icon: TrendingUp, color: 'text-success' },
    { label: 'This Week', value: Math.max(12, Math.floor(totalReports / 10)).toString(), icon: Zap, color: 'text-secondary' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="bg-card rounded-lg border p-4 hover:shadow-md transition-shadow duration-200 animate-fade-in"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="flex items-center gap-2 mb-2">
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
            <span className="text-xs text-muted-foreground font-medium">{stat.label}</span>
          </div>
          <p className="text-xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
