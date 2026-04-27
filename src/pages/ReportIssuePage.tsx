import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useIssueStore } from '@/store/issueStore';
import { useAuthStore } from '@/store/authStore';
import { categoryLabels, IssueCategory } from '@/data/mockData';
import { MapPin, Upload, X, AlertTriangle, Locate, AlertCircle, Clock, CheckCircle, UserCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Fix leaflet icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

function LocationPicker({ position, setPosition }: { position: [number, number] | null; setPosition: (pos: [number, number]) => void }) {
  useMapEvents({
    click(e) {
      setPosition([e.latlng.lat, e.latlng.lng]);
    },
  });
  return position ? <Marker position={position} /> : null;
}

export default function ReportIssuePage() {
  const navigate = useNavigate();
  const addIssue = useIssueStore((s) => s.addIssue);
  const { user, isAuthenticated } = useAuthStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<IssueCategory | ''>('');
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [locating, setLocating] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isImageValid, setIsImageValid] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [validationDone, setValidationDone] = useState(false);

  // User details state for popup
  const [isDetailsDialogOpen, setIsDetailsDialogOpen] = useState(false);
  const [userName, setUserName] = useState(user?.name || '');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Update name and email if user profile changes
  useEffect(() => {
    if (user) {
      setUserName(user.name);
      setUserEmail(user.email);
    }
  }, [user]);

  const performAIValidation = useCallback(async (currentImages: File[], currentCategory: string) => {
    if (currentImages.length === 0 || !currentCategory) {
      setIsImageValid(false);
      setValidationDone(false);
      setAiError(null);
      return;
    }

    setIsValidating(true);
    setAiError(null);
    setValidationDone(false);
    setIsImageValid(false);

    const validationUrl = "https://abdull8.app.n8n.cloud/webhook/f8c73df3-367c-44a1-ac33-c595e7c99050";

    try {
      const formData = new FormData();
      formData.append('category', currentCategory);
      // Only validate the first image for now to save tokens/time
      formData.append('image', currentImages[0]);

      const response = await fetch(validationUrl, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      // Handle different possible response formats (boolean or {valid: boolean})
      const isValid = typeof data === 'boolean' ? data : data.valid;
      
      if (isValid === true) {
        setIsImageValid(true);
        setValidationDone(true);
        setAiError(null);
        toast.success('AI Validation: Valid image for ' + currentCategory);
      } else {
        setIsImageValid(false);
        setValidationDone(true);
        setAiError(data.error || "❌ Invalid image");
        if (data.error) {
          toast.error(data.error);
        } else {
          toast.error('AI Validation: Image does not match category');
        }
      }
    } catch (error: any) {
      console.error("AI Validation Error:", error);
      setIsImageValid(false);
      setValidationDone(true);
      // Check if it's a connection error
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
  }, []);

  // Debounced validation effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (images.length > 0 && category) {
        performAIValidation(images, category);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [images, category, performAIValidation]);

  const onDrop = useCallback((files: File[]) => {
    setImages((prev) => [...prev, ...files].slice(0, 5));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 5,
  });

  const autoLocate = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
        setLocating(false);
        toast.success('Location detected!');
      },
      () => {
        setLocating(false);
        toast.error('Could not detect location. Please click on the map.');
      }
    );
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    // Validation is triggered by the useEffect that watches category and images
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !category || !position) {
      toast.error('Please fill all required fields and select a location.');
      return;
    }

    if (!isImageValid) {
      toast.error('Cannot submit: AI validation failed or not completed.');
      return;
    }

    // Check if user is already logged in
    if (isAuthenticated) {
      // If logged in, submit directly without popup
      handleFinalSubmit();
    } else {
      // If not logged in, show popup for details/auth redirect
      setIsDetailsDialogOpen(true);
    }
  };

  const handleFinalSubmit = async () => {
    // If not authenticated, we require name and email in the popup
    if (!isAuthenticated && (!userName || !userEmail)) {
      toast.error('Please fill all user details.');
      return;
    }

    setIsSubmitting(true);
    const webhookUrl = "https://abd88.app.n8n.cloud/webhook-test/validate-issue";

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('latitude', String(position![0]));
      formData.append('longitude', String(position![1]));
      formData.append('status', 'open');
      formData.append('created_by', userName || 'Anonymous');
      formData.append('user_email', userEmail || 'anonymous@example.com');

      if (images && images.length > 0) {
        images.forEach((file, i) => {
          formData.append(`image_${i}`, file);
        });
      }

      // Send to webhook
      fetch(webhookUrl, {
        method: 'POST',
        body: formData,
      }).catch(err => console.error("Webhook submission error:", err));

      addIssue({
        title,
        description,
        category: category as IssueCategory,
        images: [],
        latitude: position![0],
        longitude: position![1],
        status: 'open',
        is_premium: false,
        created_by: userName || 'Anonymous',
        user_email: userEmail || 'anonymous@example.com',
      });
      
      setIsDetailsDialogOpen(false);
      toast.success('Issue reported successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An error occurred during submission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-warning" />
          Report an Issue
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Help improve your city by reporting infrastructure problems</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-card rounded-lg border p-6 space-y-4">
          <div>
            <Label htmlFor="title">Issue Title *</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Large pothole on Main Street" className="mt-1" />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={handleCategoryChange}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(categoryLabels).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail..."
              rows={4}
              className="mt-1"
            />
          </div>
        </div>

        {/* Location */}
        <div className="bg-card rounded-lg border p-6 space-y-3">
          <div className="flex items-center justify-between">
            <Label className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> Location *
            </Label>
            <Button type="button" variant="outline" size="sm" onClick={autoLocate} disabled={locating} className="gap-2">
              <Locate className="w-4 h-4" />
              {locating ? 'Detecting...' : 'Auto-detect'}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Click on the map or use auto-detect to set the issue location</p>
          <div className="rounded-lg overflow-hidden border" style={{ height: '300px' }}>
            <MapContainer center={position || [19.076, 72.8777]} zoom={13} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <LocationPicker position={position} setPosition={setPosition} />
            </MapContainer>
          </div>
          {position && (
            <p className="text-xs text-muted-foreground">📍 {position[0].toFixed(5)}, {position[1].toFixed(5)}</p>
          )}
        </div>

        {/* Images */}
        <div className="bg-card rounded-lg border p-6 space-y-3">
          <Label className="flex items-center gap-2">
            <Upload className="w-4 h-4" /> Photos (optional, max 5)
          </Label>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              {isValidating ? 'Checking image...' : isDragActive ? 'Drop images here...' : 'Drag & drop images, or click to select'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">Maximum 5 images, up to 5MB each</p>
          </div>
          {isValidating && (
            <div className="mt-2 text-sm text-primary font-medium animate-pulse flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Checking image...
            </div>
          )}
          {aiError && (
            <div className="mt-2 text-sm text-destructive font-semibold flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {aiError}
            </div>
          )}
          {validationDone && isImageValid && !isValidating && (
             <div className="mt-2 text-sm text-success font-semibold flex items-center gap-1">
               <CheckCircle className="w-4 h-4" />
               ✅ Valid image
             </div>
          )}

          {images.length > 0 && (
            <div className="grid grid-cols-5 gap-2 mt-4">
              {images.map((file, idx) => (
                <div key={idx} className="relative aspect-square rounded-md overflow-hidden border">
                  <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      const newImages = images.filter((_, i) => i !== idx);
                      setImages(newImages);
                      validateImagesWithAI(newImages);
                    }}
                    className="absolute top-1 right-1 p-1 bg-background/80 rounded-full hover:bg-background"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={isValidating || !isImageValid || !validationDone}>
          Submit Report
        </Button>
      </form>

      {/* User Details Dialog */}
      <Dialog open={isDetailsDialogOpen} onOpenChange={setIsDetailsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserCircle className="w-5 h-5 text-primary" />
              Final Step: Sign in to Report
            </DialogTitle>
            <DialogDescription>
              Please sign in to your account or provide your contact information to finish submitting the report and earn points!
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Button onClick={() => navigate('/login')} className="w-full">
                Login / Sign up
              </Button>
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or continue as guest</span>
                </div>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="john@example.com"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailsDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleFinalSubmit} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit as Guest'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
