"use client";

import { Workflow, RefreshCw, Package, GitCompare } from "lucide-react";

const automationFeatures = [
  {
    icon: Workflow,
    title: "Workflow Orchestration",
    description:
      "Define maintenance workflows using our YAML-based DSL or visual editor. Conditional logic, parallel execution, and approval gates for high-risk operations. Version control integration with GitOps workflows.",
    highlight: "YAML DSL + Visual Editor",
  },
  {
    icon: RefreshCw,
    title: "Auto-Remediation Playbooks",
    description:
      "Pre-built remediation actions for common failure scenarios: service restarts, cache invalidation, certificate renewal, and DNS failover. Custom playbooks via webhook triggers or Lambda-style inline functions.",
    highlight: "Pre-built + Custom Actions",
  },
  {
    icon: Package,
    title: "Dependency Management",
    description:
      "Continuous scanning of npm, pip, Maven, and Go modules. Automated PR generation for security patches with compatibility testing. Configurable update strategies from lockstep to rolling.",
    highlight: "npm • pip • Maven • Go",
  },
  {
    icon: GitCompare,
    title: "Infrastructure as Code Drift Detection",
    description:
      "Compare live state against Terraform, CloudFormation, and Pulumi configurations. Automatic drift alerts with suggested remediation plans.",
    highlight: "Terraform • CloudFormation • Pulumi",
  },
];

export function AutomationEngine() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="max-w-3xl mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
            <Workflow className="h-3.5 w-3.5" />
            <span>Automation Engine</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Intelligent <span className="text-gradient">Automation</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Define workflows, automate remediation, and maintain infrastructure consistency at scale.
          </p>
        </div>

        {/* Features list */}
        <div className="space-y-6">
          {automationFeatures.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-border bg-secondary/30 backdrop-blur-sm overflow-hidden transition-all hover:border-accent/30 hover:bg-secondary/50"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Left side - Icon and highlight */}
                <div className="lg:w-64 p-8 border-b lg:border-b-0 lg:border-r border-border/50 bg-primary/30 flex flex-col justify-center">
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                    <feature.icon className="h-7 w-7 text-accent" />
                  </div>
                  <div className="font-mono text-sm text-accent font-semibold">
                    {feature.highlight}
                  </div>
                </div>

                {/* Right side - Content */}
                <div className="flex-1 p-8">
                  <h3 className="font-display text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
