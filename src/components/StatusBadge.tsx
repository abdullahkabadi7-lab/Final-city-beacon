import { IssueStatus, statusLabels } from '@/data/mockData';

const statusClassMap: Record<IssueStatus, string> = {
  open: 'status-open',
  in_review: 'status-review',
  in_progress: 'status-progress',
  resolved: 'status-resolved',
  rejected: 'status-rejected',
  probably_resolved: 'status-probably-resolved',
};

export function StatusBadge({ status }: { status: IssueStatus }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusClassMap[status]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </span>
  );
}
