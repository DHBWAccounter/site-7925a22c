"use client";

import { Activity, Wrench, Gauge, Shield } from "lucide-react";

const features = [
  {
    icon: Activity,
    title: "Predictive Uptime Monitoring",
    description: "Multi-region health checks with sub-second latency detection. Our ML models analyze historical patterns to predict potential failures 72 hours in advance, giving you proactive remediation windows before users ever notice an issue.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Wrench,
    title: "Autonomous Maintenance Engine",
    description: "Automated dependency updates, security patch management, and database optimization routines. Define your risk tolerance and deployment windows—krinAI handles the execution with full rollback capabilities and comprehensive audit trails.",
    gradient: "from-violet-500 to-purple-500",
  },
  {
    icon: Gauge,
    title: "Real-Time Performance Optimization",
    description: "Dynamic resource scaling, CDN configuration tuning, and query optimization driven by continuous performance profiling. Average response time improvements of 47% within the first 30 days of deployment.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Shield,
    title: "Security Posture Management",
    description: "Continuous vulnerability scanning, WAF rule optimization, and compliance monitoring for SOC 2, HIPAA, and GDPR. Automated threat response with configurable escalation policies.",
    gradient: "from-orange-500 to-red-500",
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Core <span className="text-gradient">Capabilities</span>
          </h2>
          <p className="text-lg text-muted">
            Enterprise-grade infrastructure management powered by advanced AI algorithms
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border/50 bg-primary/30 backdrop-blur-sm p-8 transition-all hover:border-accent/30 hover:bg-primary/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} bg-opacity-10`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom accent line */}
                <div className={`mt-6 h-0.5 w-12 rounded-full bg-gradient-to-r ${feature.gradient} opacity-50 group-hover:w-20 transition-all duration-300`} />
              </div>
            </div>
          ))}
        </div>

        {/* Integration note */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted">
            Built for teams who'd rather ship features than babysit servers.{" "}
            <span className="text-foreground">Integrates seamlessly</span> with your existing CI/CD pipelines, cloud providers, and monitoring stack.
          </p>
        </div>
      </div>
    </section>
  );
}
