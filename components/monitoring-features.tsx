"use client";

import { Activity, Brain, GitBranch, BarChart3 } from "lucide-react";

const monitoringFeatures = [
  {
    icon: Activity,
    title: "Multi-Protocol Health Checks",
    description:
      "Native support for HTTP(S), TCP, ICMP, DNS, WebSocket, and gRPC endpoints. Configurable check intervals from 10 seconds to 5 minutes with intelligent backoff during incident investigation.",
    specs: ["HTTP(S)", "TCP", "ICMP", "DNS", "WebSocket", "gRPC"],
  },
  {
    icon: Brain,
    title: "Anomaly Detection Pipeline",
    description:
      "Time-series analysis using proprietary ML models trained on 2.8B+ historical data points. Detects subtle degradation patterns invisible to threshold-based alerting. Configurable sensitivity levels with false-positive rates below 0.3%.",
    specs: ["2.8B+ data points", "<0.3% false positives", "ML-powered"],
  },
  {
    icon: GitBranch,
    title: "Distributed Tracing Integration",
    description:
      "Native OpenTelemetry support with automatic span correlation. Trace requests across your entire stack with automatic service map generation and latency percentile analysis.",
    specs: ["OpenTelemetry", "Auto-correlation", "Service maps"],
  },
  {
    icon: BarChart3,
    title: "Custom Metric Ingestion",
    description:
      "Prometheus and StatsD-compatible metric ingestion. Define composite SLIs and SLOs with automatic burn rate calculations and error budget tracking.",
    specs: ["Prometheus", "StatsD", "SLI/SLO tracking"],
  },
];

export function MonitoringFeatures() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
            <Activity className="h-3.5 w-3.5" />
            <span>Monitoring System</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Intelligent <span className="text-gradient">Monitoring</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Comprehensive observability with AI-powered anomaly detection and distributed tracing.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {monitoringFeatures.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-primary/30 backdrop-blur-sm p-8 transition-all hover:border-accent/30 hover:bg-primary/50"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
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

                {/* Specs */}
                <div className="flex flex-wrap gap-2">
                  {feature.specs.map((spec, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-secondary/50 border border-border px-3 py-1 text-xs font-mono text-muted"
                    >
                      {spec}
                    </span>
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
