"use client";

import Link from "next/link";
import { ArrowRight, Clock, CheckCircle2 } from "lucide-react";

export function CTA() {
  return (
    <section id="deploy" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary-light/20 to-primary" />
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Animated glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/20 rounded-full blur-3xl animate-pulse" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent">
          <Clock className="h-3.5 w-3.5" />
          <span>Setup in under 5 minutes</span>
        </div>

        {/* Headline */}
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
          Deploy <span className="text-gradient">krinAI</span> in Minutes
        </h2>

        {/* Description */}
        <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted leading-relaxed mb-8">
          Start with a <span className="text-foreground font-semibold">14-day free trial</span>. No credit card required. Full platform access.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="#"
            className="group relative inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-4 text-base font-semibold text-primary transition-all hover:bg-accent-light"
          >
            <span className="relative z-10">Start Free Trial</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            <div className="absolute inset-0 rounded-lg bg-accent/50 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
          <Link
            href="https://docs.krinai.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-primary/50 px-8 py-4 text-base font-semibold text-foreground transition-all hover:bg-primary-light hover:border-accent/30"
          >
            View Documentation
          </Link>
        </div>

        {/* Benefits list */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span>Guided setup wizard</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span>Detailed documentation</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted">
            <CheckCircle2 className="h-4 w-4 text-accent" />
            <span>Enterprise support</span>
          </div>
        </div>

        {/* Enterprise note */}
        <div className="mt-12 rounded-xl border border-border/50 bg-primary/30 backdrop-blur-sm p-6 max-w-2xl mx-auto">
          <p className="text-sm text-muted">
            <span className="text-foreground font-semibold">Enterprise onboarding:</span> Dedicated support engineers available for custom integrations, training sessions, and 24/7 priority support.
          </p>
        </div>
      </div>
    </section>
  );
}
