import Link from 'next/link';
import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { PageHero, container } from '@/components/site/ui';
import { CalAuditEmbed } from '@/components/booking/CalAuditEmbed';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export default function AuditPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <PageHero
          eyebrow="Architecture Audit"
          title="Book Your Free"
          accent="Architecture Audit"
        >
          Pick a convenient slot on our engineering calendar for a live project discovery and
          technical scoping session.
        </PageHero>

        <section className="px-2 pt-3 pb-14 sm:px-4 sm:pb-20">
          <div className="rounded-3xl bg-surface">
            <div className={cn(container, 'py-10 sm:py-14')}>
              <Reveal>
                <div className="mb-8 grid gap-4 sm:grid-cols-3">
                  <div className="card-hover flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-card">
                    <Clock className="mt-0.5 size-5 shrink-0 text-brand-strong" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Focused Scoping Call</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Direct session with a senior systems architect.
                      </p>
                    </div>
                  </div>
                  <div className="card-hover flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-card">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-strong" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Bottleneck &amp; ROI Map</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Identify performance leaks, AI opportunities, and timeline.
                      </p>
                    </div>
                  </div>
                  <div className="card-hover flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-card">
                    <ShieldCheck className="mt-0.5 size-5 shrink-0 text-brand-strong" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">Zero Obligation</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Need to message instead?{' '}
                        <Link href="/contact" className="font-medium text-brand-strong underline underline-offset-2">
                          Use the contact form
                        </Link>.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <CalAuditEmbed />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
