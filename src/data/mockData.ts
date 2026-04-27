export type IssueStatus = 'open' | 'in_review' | 'in_progress' | 'resolved' | 'rejected' | 'probably_resolved';
export type IssueCategory = 'pothole' | 'traffic_signal' | 'road_damage' | 'flooding' | 'streetlight' | 'signage' | 'congestion' | 'other';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: IssueCategory;
  images: string[];
  latitude: number;
  longitude: number;
  status: IssueStatus;
  priority_score: number;
  upvotes_count: number;
  is_premium: boolean;
  created_by: string;
  user_email?: string;
  user_phone?: string;
  created_at: string;
  updated_at: string;
  resolved_at?: string;
  assigned_to?: string;
  resolution_notes?: string;
}

export interface TimelineEvent {
  id: string;
  issue_id: string;
  type: 'created' | 'status_change' | 'comment' | 'assigned' | 'upvoted';
  description: string;
  created_at: string;
  user: string;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  score: number;
  avatar?: string;
}

export const mockUsers: User[] = [
  { id: 'user1', name: 'Citizen 1', score: 0 },
  { id: 'user2', name: 'Citizen 2', score: 0 },
  { id: 'user3', name: 'Citizen 3', score: 0 },
  { id: 'user4', name: 'Citizen 4', score: 0 },
  { id: 'user5', name: 'Citizen 5', score: 0 },
  { id: 'user6', name: 'Citizen 6', score: 0 },
  { id: 'user7', name: 'Citizen 7', score: 0 },
];

export const categoryLabels: Record<IssueCategory, string> = {
  pothole: 'Pothole',
  traffic_signal: 'Traffic Signal',
  road_damage: 'Road Damage',
  flooding: 'Flooding',
  streetlight: 'Streetlight',
  signage: 'Signage',
  congestion: 'Congestion',
  other: 'Other',
};

export const statusLabels: Record<IssueStatus, string> = {
  open: 'Open',
  in_review: 'In Review',
  in_progress: 'In Progress',
  resolved: 'Resolved',
  rejected: 'Rejected',
  probably_resolved: 'Probably Resolved',
};

export const categoryIcons: Record<IssueCategory, string> = {
  pothole: '🕳️',
  traffic_signal: '🚦',
  road_damage: '🛣️',
  flooding: '🌊',
  streetlight: '💡',
  signage: '🪧',
  congestion: '🚗',
  other: '📌',
};

// Seed data centered around Mumbai
export const mockIssues: Issue[] = [];

export const mockTimeline: TimelineEvent[] = [];

export const statsData = {
  totalIssues: 0,
  resolvedIssues: 0,
  activeIssues: 0,
  avgResolutionDays: 0,
  resolutionRate: 0,
  thisWeek: 0,
};

export const chartData = {
  byCategory: [
    { name: 'Pothole', count: 0, fill: 'hsl(var(--destructive))' },
    { name: 'Traffic Signal', count: 0, fill: 'hsl(var(--warning))' },
    { name: 'Flooding', count: 0, fill: 'hsl(var(--info))' },
    { name: 'Road Damage', count: 0, fill: 'hsl(var(--primary))' },
    { name: 'Streetlight', count: 0, fill: 'hsl(var(--success))' },
    { name: 'Signage', count: 0, fill: 'hsl(var(--muted-foreground))' },
    { name: 'Congestion', count: 0, fill: 'hsl(var(--secondary))' },
  ],
  byMonth: [
    { month: 'Nov', reported: 0, resolved: 0 },
    { month: 'Dec', reported: 0, resolved: 0 },
    { month: 'Jan', reported: 0, resolved: 0 },
    { month: 'Feb', reported: 0, resolved: 0 },
    { month: 'Mar', reported: 0, resolved: 0 },
    { month: 'Apr', reported: 0, resolved: 0 },
  ],
  byStatus: [
    { name: 'Open', value: 0, fill: 'hsl(var(--status-open))' },
    { name: 'In Review', value: 0, fill: 'hsl(var(--status-review))' },
    { name: 'In Progress', value: 0, fill: 'hsl(var(--status-progress))' },
    { name: 'Resolved', value: 0, fill: 'hsl(var(--status-resolved))' },
  ],
};
