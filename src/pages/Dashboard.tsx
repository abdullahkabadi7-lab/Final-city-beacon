import { useState } from 'react';
import { MapView } from '@/components/MapView';
import { StatsCards } from '@/components/StatsCards';
import { FilterBar } from '@/components/FilterBar';
import { IssueCard } from '@/components/IssueCard';
import { CategoryChart, TrendChart, StatusPieChart } from '@/components/AnalyticsCharts';
import { useIssueStore } from '@/store/issueStore';
import { LayoutGrid, Map, BarChart3 } from 'lucide-react';

type Tab = 'map' | 'list' | 'analytics';

export default function Dashboard() {
  const [tab, setTab] = useState<Tab>('map');
  const issues = useIssueStore((s) => s.issues);
  const filters = useIssueStore((s) => s.filters);

  const filteredIssues = issues.filter((issue) => {
    if (filters.status !== 'all' && issue.status !== filters.status) return false;
    if (filters.category !== 'all' && issue.category !== filters.category) return false;
    if (filters.search && !issue.title.toLowerCase().includes(filters.search.toLowerCase()) && !issue.description.toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Public Dashboard</h1>
          <p className="text-sm text-muted-foreground">Real-time view of city infrastructure issues</p>
        </div>
        <div className="flex bg-muted rounded-lg p-1">
          {([
            { id: 'map', icon: Map, label: 'Map' },
            { id: 'list', icon: LayoutGrid, label: 'List' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
          ] as const).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                tab === t.id ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <StatsCards />
      <FilterBar />

      {tab === 'map' && (
        <div className="animate-fade-in">
          <MapView issues={filteredIssues} height="500px" />
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredIssues.slice(0, 6).map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>
        </div>
      )}

      {tab === 'list' && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          {filteredIssues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
          {filteredIssues.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              No issues match your filters.
            </div>
          )}
        </div>
      )}

      {tab === 'analytics' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
          <CategoryChart />
          <TrendChart />
          <StatusPieChart />
        </div>
      )}
    </div>
  );
}
