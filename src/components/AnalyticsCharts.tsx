import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { chartData, categoryLabels } from '@/data/mockData';
import { useIssueStore } from '@/store/issueStore';

export function CategoryChart() {
  const issues = useIssueStore((state) => state.issues);
  
  const categoryData = Object.entries(categoryLabels).map(([key, label]) => ({
    name: label,
    count: issues.filter(i => i.category === key).length,
    fill: chartData.byCategory.find(c => c.name === label)?.fill || 'hsl(var(--primary))'
  })).sort((a, b) => b.count - a.count);

  return (
    <div className="bg-card rounded-lg border p-4">
      <h3 className="font-semibold text-sm mb-4">Issues by Category</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={80} />
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {categoryData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TrendChart() {
  // Keeping this mock as it's historical data, but could be made dynamic with more effort
  return (
    <div className="bg-card rounded-lg border p-4">
      <h3 className="font-semibold text-sm mb-4">Monthly Trends</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData.byMonth}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="reported" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} name="Reported" />
          <Bar dataKey="resolved" fill="hsl(var(--success))" radius={[4, 4, 0, 0]} name="Resolved" />
          <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StatusPieChart() {
  const issues = useIssueStore((state) => state.issues);
  
  const statusData = [
    { name: 'Open', value: issues.filter(i => i.status === 'open').length, fill: 'hsl(var(--status-open))' },
    { name: 'In Review', value: issues.filter(i => i.status === 'in_review').length, fill: 'hsl(var(--status-review))' },
    { name: 'In Progress', value: issues.filter(i => i.status === 'in_progress').length, fill: 'hsl(var(--status-progress))' },
    { name: 'Resolved', value: issues.filter(i => i.status === 'resolved' || i.status === 'probably_resolved').length, fill: 'hsl(var(--status-resolved))' },
  ].filter(s => s.value > 0);

  return (
    <div className="bg-card rounded-lg border p-4">
      <h3 className="font-semibold text-sm mb-4">Status Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={statusData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {statusData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend iconSize={10} wrapperStyle={{ fontSize: '12px' }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
