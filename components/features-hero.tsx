"use client";

import { Globe, Code, Layers, ArrowRight } from "lucide-react";
import Link from "next/link";

export function FeaturesHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid-dense opacity-40" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div>
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
              <Code className="h-3.5 w-3.5" />
              <span>Technical Specifications</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Technical <span className="text-gradient">Architecture</span>
            </h1>

            {/* Subheadline */}
            <p className="text-xl sm:text-2xl text-muted leading-relaxed mb-4">
              Built for scale. Designed for reliability.
            </p>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted leading-relaxed mb-8 max-w-xl">
              krinAI operates a distributed agent architecture deployed across{" "}
              <span className="text-foreground font-semibold">47 edge locations</span> worldwide. 
              Each agent performs localized health checks and optimization routines, with centralized 
              orchestration through our control plane.
            </p>

            {/* API-first badge */}
            <div className="flex flex-wrap gap-3 mb-8">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm">
                <span className="text-muted">API-first design</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-mono text-accent">
                Terraform
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-mono text-accent">
                Kubernetes
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-4 py-2 text-sm font-mono text-accent">
                REST/GraphQL
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://docs.krinai.io/api"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-primary transition-all hover:bg-accent-light"
              >
                <span>API Documentation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="https://registry.terraform.io/providers/krinai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary/50 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:bg-secondary hover:border-accent/30"
              >
                <Layers className="h-4 w-4" />
                <span>Terraform Provider</span>
              </Link>
            </div>
          </div>

          {/* Right - Architecture diagram */}
          <div className="relative">
            <div className="relative rounded-2xl border border-border bg-primary/50 backdrop-blur-sm p-8 overflow-hidden">
              {/* Glow effect */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
              
              {/* Architecture visualization */}
              <div className="relative space-y-6">
                {/* Control Plane */}
                <div className="rounded-xl border-2 border-accent/50 bg-accent/10 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-3 w-3 rounded-full bg-accent animate-pulse" />
                    <span className="font-mono text-sm text-accent font-semibold">CONTROL PLANE</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-8 rounded bg-secondary/50 border border-border" />
                    <div className="h-8 rounded bg-secondary/50 border border-border" />
                    <div className="h-8 rounded bg-secondary/50 border border-border" />
                  </div>
                </div>

                {/* Connection lines */}
                <div className="flex justify-center">
                  <div className="w-px h-8 bg-gradient-to-b from-accent/50 to-transparent" />
                </div>

                {/* Edge locations */}
                <div className="grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg border border-border bg-secondary/30 flex items-center justify-center group hover:border-accent/50 transition-colors"
                    >
                      <Globe className="h-4 w-4 text-muted group-hover:text-accent transition-colors" />
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="font-display text-2xl font-bold text-accent">47</div>
                    <div className="text-xs text-muted font-mono">EDGE LOCATIONS</div>
                  </div>
                  <div className="text-center">
                    <div className="font-display text-2xl font-bold text-foreground">99.99%</div>
                    <div className="text-xs text-muted font-mono">UPTIME SLA</div>
                  </div>
                  <div className="text-center">
                    <div className="font-display text-2xl font-bold text-foreground">&lt;50ms</div>
                    <div className="text-xs text-muted font-mono">P95 LATENCY</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
