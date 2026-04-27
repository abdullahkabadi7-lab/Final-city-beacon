import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText, ShieldCheck, HelpCircle, Mail } from 'lucide-react';

const TermsAndConditionsPage = () => {
  const effectiveDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <Card className="border-none shadow-none bg-transparent">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <CardTitle className="text-4xl font-extrabold tracking-tight">Terms and Conditions</CardTitle>
          <p className="text-muted-foreground font-medium italic">Effective Date: {effectiveDate}</p>
        </CardHeader>
        <CardContent className="mt-8">
          <ScrollArea className="h-[60vh] rounded-xl border p-8 bg-card shadow-sm">
            <div className="space-y-10 prose prose-slate max-w-none">
              <section className="text-center pb-6 border-b">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Welcome to the <strong>Urban Traffic Issue Reporting System</strong>. By accessing or using this platform, you agree to comply with the following terms and conditions.
                </p>
              </section>

              <div className="grid gap-12">
                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">1</span>
                    Use of the Platform
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    This platform allows users to report traffic issues and infrastructure problems. You agree to use the platform only for lawful purposes and in a responsible manner.
                  </p>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">2</span>
                    User Responsibilities
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                    <li>Provide accurate and truthful information while reporting issues</li>
                    <li>Avoid submitting fake, duplicate, or misleading reports</li>
                    <li>Do not upload inappropriate, offensive, or illegal content</li>
                    <li>Respect other users and authorities</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">3</span>
                    Reporting & Verification
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                    <li>All submitted reports are subject to review by authorities</li>
                    <li>Reports may be approved, rejected, or marked as duplicate</li>
                    <li>Resolution status is determined by authorized personnel</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">4</span>
                    Points & Leaderboard
                  </h2>
                  <div className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      Users may earn points based on valid and verified contributions. Points are awarded only after approval or resolution of issues.
                    </p>
                    <div className="p-4 bg-destructive/5 border border-destructive/10 rounded-lg">
                      <p className="font-semibold text-destructive mb-2 flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4" /> Any attempt to manipulate the system:
                      </p>
                      <ul className="list-disc pl-6 space-y-1 text-destructive/80 text-sm">
                        <li>Deduction of points</li>
                        <li>Temporary or permanent account suspension</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">5</span>
                    Content Ownership
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By submitting reports, images, or data, you grant the platform permission to use, display, and store the content. You must ensure that uploaded content does not violate any third-party rights.
                  </p>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">6</span>
                    Privacy
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                    <li>User data will be handled securely and will not be shared without consent, except as required by law</li>
                    <li>Location data may be used to improve reporting accuracy</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">7</span>
                    Limitation of Liability
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                    <li>The platform acts as a reporting medium and does not guarantee resolution of issues</li>
                    <li>We are not responsible for delays, inaccuracies, or actions taken by authorities</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">8</span>
                    Modifications
                  </h2>
                  <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                    <li>These terms may be updated at any time without prior notice</li>
                    <li>Continued use of the platform means acceptance of updated terms</li>
                  </ul>
                </section>

                <section>
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">9</span>
                    Termination
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right to suspend or terminate accounts that violate these terms.
                  </p>
                </section>

                <section className="pt-6 border-t">
                  <h2 className="flex items-center gap-3 text-2xl font-bold text-foreground mb-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm">10</span>
                    Contact
                  </h2>
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 w-fit">
                    <Mail className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-semibold">Support Contact</p>
                      <p className="text-sm text-muted-foreground">support@citypulse.com</p>
                    </div>
                  </div>
                </section>
              </div>

              <div className="pt-12 text-center italic text-muted-foreground border-t">
                <p>By using this platform, you acknowledge that you have read and agree to these Terms and Conditions.</p>
              </div>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermsAndConditionsPage;
