"use client";

import { ArrowRight, Shield, Zap, Activity } from "lucide-react";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float animate-delay-300" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/5 px-4 py-1.5 text-sm text-accent animate-fade-in">
            <Activity className="h-3.5 w-3.5" />
            <span>AI-Powered Infrastructure Management</span>
          </div>

          {/* Main headline */}
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            Your Infrastructure,
            <br />
            <span className="text-gradient">Managed by Intelligence</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-muted leading-relaxed mb-8 animate-slide-up animate-delay-100">
            <span className="text-foreground font-semibold">Stop fighting fires. Start preventing them.</span>
            <br />
            krinAI is the autonomous website management platform that monitors, maintains, and optimizes your web infrastructure 24/7.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up animate-delay-200">
            <Link
              href="#deploy"
              className="group relative inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-primary transition-all hover:bg-accent-light"
            >
              Deploy in Minutes
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-primary/50 px-6 py-3 text-base font-semibold text-foreground transition-all hover:bg-primary-light hover:border-accent/30"
            >
              Explore Features
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto animate-slide-up animate-delay-300">
            <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-primary/30 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Shield className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">Predictive Alerts</div>
                <div className="text-xs text-muted">72h advance warning</div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-primary/30 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Zap className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">Auto Maintenance</div>
                <div className="text-xs text-muted">Zero-touch updates</div>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-border/50 bg-primary/30 px-5 py-4 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Activity className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">47% Faster</div>
                <div className="text-xs text-muted">Avg performance gain</div>
              </div>
            </div>
          </div>
        </div>

        {/* Code preview */}
        <div className="mt-20 max-w-3xl mx-auto animate-slide-up animate-delay-400">
          <div className="rounded-xl border border-border bg-primary/50 backdrop-blur-sm overflow-hidden">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/60" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/60" />
                <div className="h-3 w-3 rounded-full bg-green-500/60" />
              </div>
              <span className="ml-2 text-xs text-muted font-mono">terminal</span>
            </div>
            <div className="p-5 font-mono text-sm">
              <div className="text-muted">$ <span className="text-accent">krinai</span> init --project my-website</div>
              <div className="mt-2 text-muted/70">✓ Connected to monitoring stack</div>
              <div className="text-muted/70">✓ Configured autonomous maintenance</div>
              <div className="text-muted/70">✓ Enabled predictive alerts</div>
              <div className="mt-2 text-green-400">→ Your infrastructure is now managed by krinAI</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
