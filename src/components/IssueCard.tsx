import { Link } from 'react-router-dom';
import { ThumbsUp, MapPin, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { Issue, categoryLabels, categoryIcons } from '@/data/mockData';
import { StatusBadge } from './StatusBadge';
import { useIssueStore } from '@/store/issueStore';
import { formatDistanceToNow } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { toast } from 'sonner';

export function IssueCard({ issue }: { issue: Issue }) {
  const upvoteIssue = useIssueStore((s) => s.upvoteIssue);
  const resolveIssue = useIssueStore((s) => s.resolveIssue);
  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);
  const [resolvedPhoto, setResolvedPhoto] = useState<File | null>(null);

  const handleResolveIssue = () => {
    if (!resolvedPhoto) {
      toast.error("Please attach a photo to confirm resolution.");
      return;
    }
    const resolvedByUserId = 'user1';
    resolveIssue(issue.id, resolvedByUserId, 'pending');
    toast.success(`Issue "${issue.title}" marked as pending resolution by ${resolvedByUserId}! Awaiting review.`);
    setIsResolveDialogOpen(false);
    setResolvedPhoto(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files ? e.target.files[0] : null;
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file.");
        e.target.value = '';
        setResolvedPhoto(null);
        return;
      }
      setResolvedPhoto(file);
    } else {
      setResolvedPhoto(null);
    }
  };

  return (
    <div className="group bg-card rounded-lg border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{categoryIcons[issue.category]}</span>
            <span className="text-xs font-medium text-muted-foreground">{categoryLabels[issue.category]}</span>
          </div>
          <StatusBadge status={issue.status} />
        </div>

        <Link to={`/issue/${issue.id}`} className="block">
          <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2">
            {issue.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{issue.description}</p>
        </Link>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDistanceToNow(new Date(issue.created_at), { addSuffix: true })}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {issue.latitude.toFixed(3)}, {issue.longitude.toFixed(3)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link to={`/issue/${issue.id}`} className="text-primary">
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
