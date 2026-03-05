"use client";

import Link from "next/link";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";

export function FeaturesCTA() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-accent/5 to-primary" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Animated glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-accent/10 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
          <Calendar className="h-3.5 w-3.5" />
          <span>Schedule a Demo</span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Ready to <span className="text-gradient">Automate</span>?
        </h2>

        {/* Description */}
        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted leading-relaxed mb-8">
          Schedule a technical deep-dive with our solutions engineering team. We'll review your 
          architecture, identify optimization opportunities, and build a custom deployment plan.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="#"
            className="group relative inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 text-base font-semibold text-primary transition-all hover:bg-accent-light"
          >
            <span className="relative z-10">Schedule Technical Demo</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 rounded-lg bg-accent/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link
            href="https://github.com/krinai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-primary/50 px-8 py-4 text-base font-semibold text-foreground transition-all hover:bg-primary-light hover:border-accent/30"
          >
            View on GitHub
          </Link>
        </div>

        {/* Enterprise benefits */}
        <div className="rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm p-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-foreground font-semibold">Enterprise trials</span>
            <span className="text-muted">include:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center justify-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>Dedicated support</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>Custom integrations</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-sm text-muted">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              <span>SLA guarantees</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
