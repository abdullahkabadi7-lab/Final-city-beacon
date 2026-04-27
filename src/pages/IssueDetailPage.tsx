import { useParams, Link } from 'react-router-dom';
import { useIssueStore } from '@/store/issueStore';
import { StatusBadge } from '@/components/StatusBadge';
import { MapView } from '@/components/MapView';
import { categoryLabels, categoryIcons, mockTimeline } from '@/data/mockData';
import { ArrowLeft, ThumbsUp, Clock, MapPin, User, Calendar, Flag, ChevronRight, CheckCircle, Upload, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDistanceToNow, format } from 'date-fns';
import { useState, useCallback, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function IssueDetailPage() {
  const { id } = useParams();
  const issues = useIssueStore((s) => s.issues);
  const upvoteIssue = useIssueStore((s) => s.upvoteIssue);
  const resolveIssue = useIssueStore((s) => s.resolveIssue);
  const issue = issues.find((i) => i.id === id);

  const [isResolveDialogOpen, setIsResolveDialogOpen] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState("");
  const [files, setFiles] = useState<FileList | File[] | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isProofValid, setIsProofValid] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [validationDone, setValidationDone] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const performResolveValidation = useCallback(async (selectedFiles: FileList | File[]) => {
    if (selectedFiles.length === 0) {
      setIsProofValid(false);
      setValidationDone(false);
      setAiError(null);
      return;
    }

    setIsValidating(true);
    setAiError(null);
    setValidationDone(false);
    setIsProofValid(false);

    const validationUrl = "http://localhost:3001/validate-image";

    try {
      const formData = new FormData();
      formData.append('category', issue.category);
      formData.append('mode', 'resolve');
      // Use the first file for validation
      formData.append('image', selectedFiles[0]);

      const response = await fetch(validationUrl, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Validation failed');
      }
      
      if (data.valid) {
        setIsProofValid(true);
        setValidationDone(true);
        setAiError(null);
        toast.success('AI Validation: Proof verified');
      } else {
        setIsProofValid(false);
        setValidationDone(true);
        setAiError(data.error || "❌ Invalid image");
        if (data.error) {
          toast.error(data.error);
        } else {
          toast.error('AI Validation: Image does not show the issue is fixed');
        }
      }
    } catch (error: any) {
      console.error("AI Validation Error:", error);
      setIsProofValid(false);
      setValidationDone(true);
      if (error.message.includes('Failed to fetch')) {
        setAiError("❌ AI Service Offline. Please ensure backend is running.");
        toast.error("AI Service Offline. Start the backend server.");
      } else {
        setAiError("❌ AI Service Error");
        toast.error(error.message || 'AI Service is currently unavailable');
      }
    } finally {
      setIsValidating(false);
    }
  }, [id, issue]);

  // Debounced validation for resolution files
  useEffect(() => {
    if (files && files.length > 0) {
      const timer = setTimeout(() => {
        performResolveValidation(files);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [files, performResolveValidation]);

  if (!issue) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Issue Not Found</h1>
        <Link to="/dashboard"><Button variant="outline">Back to Dashboard</Button></Link>
      </div>
    );
  }

  const handleResolve = async () => {
    if (!resolutionNotes.trim()) {
      toast.error("Please provide resolution notes");
      return;
    }

    if (!isProofValid) {
      toast.error("Invalid image: AI Agent could not verify the resolution proof.");
      return;
    }

    const webhookUrl = "https://abd88.app.n8n.cloud/webhook-test/validate-issue";
    
    try {
      // Create form data for the POST request
      const formData = new FormData();
      formData.append('issue_id', issue.id);
      formData.append('title', issue.title);
      formData.append('resolution_notes', resolutionNotes);
      formData.append('resolved_by', 'Anonymous Citizen');
      
      if (files) {
        if (files instanceof FileList) {
          for (let i = 0; i < files.length; i++) {
            formData.append(`file_${i}`, files[i]);
          }
        } else if (Array.isArray(files)) {
          files.forEach((file, i) => {
            formData.append(`file_${i}`, file);
          });
        }
      }

      // Send to webhook
      fetch(webhookUrl, {
        method: 'POST',
        body: formData,
        // n8n webhooks usually handle multipart/form-data automatically
      }).catch(err => console.error("Webhook submission error:", err));

      // Proceed with local update
      resolveIssue(issue.id, resolutionNotes);
      setIsResolveDialogOpen(false);
      toast.success("Issue marked as probably resolved and data sent to webhook!");
      setResolutionNotes("");
      setFiles(null);
    } catch (error) {
      console.error("Resolution error:", error);
      toast.error("An error occurred during resolution.");
    }
  };

  const timeline = mockTimeline.filter((t) => t.issue_id === issue.id);

  const canResolve = ['open', 'in_review', 'in_progress'].includes(issue.status);

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-lg border p-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{categoryIcons[issue.category]}</span>
                <span className="text-sm text-muted-foreground font-medium">{categoryLabels[issue.category]}</span>
              </div>
              <StatusBadge status={issue.status} />
            </div>
            <h1 className="text-xl font-bold mb-3">{issue.title}</h1>
            <p className="text-muted-foreground text-sm leading-relaxed">{issue.description}</p>

            <div className="flex items-center gap-4 mt-6 pt-4 border-t">
              <Button variant="outline" size="sm" className="gap-2" onClick={() => upvoteIssue(issue.id)}>
                <ThumbsUp className="w-4 h-4" />
                Upvote ({issue.upvotes_count})
              </Button>
              {issue.is_premium && (
                <span className="text-xs px-2 py-1 rounded-full bg-warning/10 text-warning font-medium">⭐ Premium Report</span>
              )}
            </div>
          </div>

          {/* Map */}
          <MapView issues={[issue]} height="300px" center={[issue.latitude, issue.longitude]} zoom={15} />

          {/* Timeline */}
          <div className="bg-card rounded-lg border p-6">
            <h2 className="font-semibold mb-4">Activity Timeline</h2>
            {timeline.length > 0 ? (
              <div className="space-y-4">
                {timeline.map((event, i) => (
                  <div key={event.id} className="flex gap-3 animate-slide-in" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary mt-1" />
                      {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium">{event.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {event.user} · {formatDistanceToNow(new Date(event.created_at), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No activity yet.</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          <div className="bg-card rounded-lg border p-4 space-y-3">
            <h3 className="font-semibold text-sm">Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <User className="w-4 h-4" />
                <span>{issue.created_by}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(issue.created_at), 'MMM d, yyyy h:mm a')}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{issue.latitude.toFixed(4)}, {issue.longitude.toFixed(4)}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Flag className="w-4 h-4" />
                <span>Priority: {issue.priority_score}/100</span>
              </div>
            </div>
          </div>

          {issue.assigned_to && (
            <div className="bg-card rounded-lg border p-4">
              <h3 className="font-semibold text-sm mb-2">Assigned To</h3>
              <p className="text-sm text-muted-foreground">{issue.assigned_to}</p>
            </div>
          )}

          {issue.resolution_notes && (
            <div className="bg-success/5 rounded-lg border border-success/20 p-4">
              <h3 className="font-semibold text-sm text-success mb-2">Resolution Notes</h3>
              <p className="text-sm text-muted-foreground">{issue.resolution_notes}</p>
            </div>
          )}

          <div className="bg-card rounded-lg border p-4">
            <h3 className="font-semibold text-sm mb-2">Priority Score</h3>
            <div className="w-full bg-muted rounded-full h-3">
              <div
                className="h-3 rounded-full bg-gradient-to-r from-warning to-destructive transition-all duration-500"
                style={{ width: `${issue.priority_score}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">{issue.priority_score}/100 — based on upvotes & severity</p>

            {canResolve && (
              <div className="mt-6 pt-4 border-t">
                <Dialog open={isResolveDialogOpen} onOpenChange={setIsResolveDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="w-full gap-2 bg-success hover:bg-success/90 text-white">
                      <CheckCircle className="w-4 h-4" />
                      Resolve Issue
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Resolve Issue</DialogTitle>
                      <DialogDescription>
                        Provide proof of resolution and details to close this issue.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="notes">Resolution Details</Label>
                        <Textarea
                          id="notes"
                          placeholder="Describe how the issue was resolved..."
                          value={resolutionNotes}
                          onChange={(e) => setResolutionNotes(e.target.value)}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="files">Upload Proof (Images/Docs)</Label>
                        <div 
                          className="flex items-center justify-center w-full"
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDragging(false);
                            const droppedFiles = Array.from(e.dataTransfer.files);
                            if (droppedFiles.length > 0) {
                              setFiles(droppedFiles);
                            }
                          }}
                        >
                          <label
                            htmlFor="files"
                            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
                              isDragging 
                                ? 'border-primary bg-primary/5' 
                                : 'bg-muted/50 hover:bg-muted border-muted-foreground/20'
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className={`w-8 h-8 mb-3 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                              <p className="mb-2 text-sm text-muted-foreground">
                                <span className="font-semibold">Click to upload</span> or drag and drop
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {files ? `${files.length} file(s) selected` : "PNG, JPG or PDF (MAX. 5MB)"}
                              </p>
                            </div>
                            <input
                              id="files"
                              type="file"
                              className="hidden"
                              multiple
                              onChange={(e) => {
                                const selectedFiles = e.target.files;
                                setFiles(selectedFiles);
                              }}
                            />
                          </label>
                        </div>
                        {isValidating && (
                          <div className="mt-2 text-sm text-primary font-medium animate-pulse flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            Checking image...
                          </div>
                        )}
                        {aiError && files && files.length > 0 && (
                          <div className="mt-2 text-sm text-destructive font-semibold flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {aiError}
                          </div>
                        )}
                        {validationDone && files && files.length > 0 && isProofValid && !isValidating && (
                          <div className="mt-2 text-sm text-success font-semibold flex items-center gap-1">
                            <CheckCircle className="w-4 h-4" />
                            ✅ Valid image
                          </div>
                        )}
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsResolveDialogOpen(false)} disabled={isValidating}>Cancel</Button>
                      <Button onClick={handleResolve} disabled={isValidating || !isProofValid || !validationDone}>
                        Submit Resolution
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
