"use client";

import { Globe, Database, Cpu, Zap } from "lucide-react";

const optimizationFeatures = [
  {
    icon: Globe,
    title: "CDN Intelligence",
    description:
      "Multi-CDN orchestration with real-time performance routing. Automatic cache rule optimization based on content type, geographic access patterns, and origin load.",
    metrics: [
      { label: "CDNs supported", value: "8+" },
      { label: "Cache hit rate", value: "98%" },
    ],
  },
  {
    icon: Database,
    title: "Database Query Optimization",
    description:
      "Query plan analysis with index recommendations. Slow query identification and automated EXPLAIN analysis. Support for PostgreSQL, MySQL, MongoDB, and Redis.",
    metrics: [
      { label: "Databases", value: "4" },
      { label: "Avg. speedup", value: "3.2x" },
    ],
  },
  {
    icon: Cpu,
    title: "Resource Right-Sizing",
    description:
      "CPU, memory, and storage recommendations based on utilization patterns. Integration with AWS, GCP, and Azure cost APIs for ROI projections.",
    metrics: [
      { label: "Cloud providers", value: "3" },
      { label: "Avg. savings", value: "35%" },
    ],
  },
  {
    icon: Zap,
    title: "Edge Computing Deployment",
    description:
      "Deploy serverless functions to edge locations for latency-critical operations. Automatic scaling with cold-start mitigation.",
    metrics: [
      { label: "Edge locations", value: "47" },
      { label: "Cold start", value: "<5ms" },
    ],
  },
];

export function PerformanceOptimization() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
            <Zap className="h-3.5 w-3.5" />
            <span>Optimization Suite</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Performance <span className="text-gradient">Optimization</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Automated performance improvements across your entire infrastructure stack.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {optimizationFeatures.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-primary/30 backdrop-blur-sm overflow-hidden transition-all hover:border-accent/30 hover:bg-primary/50"
            >
              {/* Top accent line */}
              <div className="h-1 bg-gradient-to-r from-accent via-accent-light to-accent-dark opacity-50 group-hover:opacity-100 transition-opacity" />

              <div className="p-8">
                {/* Icon */}
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-muted leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border/50">
                  {feature.metrics.map((metric, i) => (
                    <div key={i}>
                      <div className="font-display text-2xl font-bold text-accent">
                        {metric.value}
                      </div>
                      <div className="text-xs text-muted font-mono uppercase tracking-wider">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
