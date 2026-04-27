import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Issue, IssueStatus, IssueCategory, mockIssues, User, mockUsers } from '@/data/mockData';

interface IssueFilters {
  status: IssueStatus | 'all';
  category: IssueCategory | 'all';
  search: string;
}

interface IssueStore {
  issues: Issue[];
  users: User[];
  filters: IssueFilters;
  selectedIssue: Issue | null;
  setFilters: (filters: Partial<IssueFilters>) => void;
  setSelectedIssue: (issue: Issue | null) => void;
  upvoteIssue: (id: string) => void;
  addIssue: (issue: Omit<Issue, 'id' | 'created_at' | 'updated_at' | 'upvotes_count' | 'priority_score' | 'user_phone'>) => void;
  addPoints: (userId: string, points: number) => void;
  resolveIssue: (id: string, notes: string) => void;
  resetStore: () => void;
}

export const useIssueStore = create<IssueStore>()(
  persist(
    (set, get) => ({
      issues: mockIssues,
      users: mockUsers,
      filters: { status: 'all', category: 'all', search: '' },
      selectedIssue: null,

      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      setSelectedIssue: (issue) => set({ selectedIssue: issue }),

      resolveIssue: (id, notes) => set((state) => {
        const issue = state.issues.find(i => i.id === id);
        if (!issue) return state;

        // +50 points for resolution
        const updatedUsers = state.users.map(u => 
          u.name === issue.created_by ? { ...u, score: u.score + 50 } : u
        );

        return {
          users: updatedUsers,
          issues: state.issues.map((i) =>
            i.id === id ? { 
              ...i, 
              status: 'probably_resolved', 
              resolved_at: new Date().toISOString(), 
              resolution_notes: notes 
            } : i
          ),
        };
      }),

      upvoteIssue: (id) => set((state) => {
        const issue = state.issues.find(i => i.id === id);
        if (!issue) return state;

        // +2 points per upvote for the creator
        const updatedUsers = state.users.map(u => 
          u.name === issue.created_by ? { ...u, score: u.score + 2 } : u
        );

        return {
          users: updatedUsers,
          issues: state.issues.map((i) =>
            i.id === id ? { ...i, upvotes_count: i.upvotes_count + 1, priority_score: Math.min(100, i.priority_score + 1) } : i
          ),
        };
      }),

      addIssue: (issue) => set((state) => {
        const newIssue = {
          ...issue,
          id: String(state.issues.length + 1 + Math.random()),
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          upvotes_count: 0,
          priority_score: 50,
        };

        // Points logic based on Leaderboard rules:
        // +10: Report an Issue
        // +5: Accurate Report Bonus (Simplified: always give for now)
        // +10: First Reporter Bonus (Simplified: always give for now)
        // +5: Daily Activity (Simplified: always give for now)
        const pointsToAdd = 10 + 5 + 10 + 5; 
        
        let updatedUsers = [...state.users];
        const userExists = updatedUsers.find(u => u.name === issue.created_by);

        if (!userExists) {
          // Add new user if they don't exist
          const newUser: User = {
            id: `user-${Date.now()}`,
            name: issue.created_by,
            email: issue.user_email,
            score: pointsToAdd
          };
          updatedUsers.push(newUser);
        } else {
          // Update existing user score and details
          updatedUsers = updatedUsers.map(u => 
            u.name === issue.created_by ? { 
              ...u, 
              score: u.score + pointsToAdd,
              email: issue.user_email || u.email
            } : u
          );
        }

        return {
          issues: [newIssue, ...state.issues],
          users: updatedUsers,
        };
      }),

      addPoints: (userId, points) => set((state) => ({
        users: state.users.map(u => u.id === userId ? { ...u, score: u.score + points } : u)
      })),

      resetStore: () => set({
        issues: [],
        users: mockUsers,
        filters: { status: 'all', category: 'all', search: '' },
        selectedIssue: null,
      }),
    }),
    {
      name: 'city-pulse-storage-v2',
    }
  )
);
