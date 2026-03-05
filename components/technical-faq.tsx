"use client";

import { useState } from "react";
import { ChevronDown, Shield, Server, Gauge, Building } from "lucide-react";
import { cn } from "@/lib/utils";

const faqItems = [
  {
    icon: Server,
    question: "What's the agent deployment model?",
    answer:
      "Lightweight agents (< 50MB memory footprint) deployed as containers, serverless functions, or native binaries. No inbound connectivity required—all communication is outbound over TLS 1.3.",
  },
  {
    icon: Shield,
    question: "How does krinAI handle sensitive data?",
    answer:
      "Zero-knowledge architecture for credential storage using HSM-backed encryption. SOC 2 Type II and ISO 27001 certified. Data residency options for EU, US, and APAC regions.",
  },
  {
    icon: Gauge,
    question: "What's the API rate limit?",
    answer:
      "Standard tier: 1,000 requests/minute. Enterprise: configurable with dedicated rate pools. GraphQL complexity limits apply to prevent abuse.",
  },
  {
    icon: Building,
    question: "Can I run krinAI on-premises?",
    answer:
      "Enterprise customers can deploy the full control plane in their own VPC or on-premises infrastructure. Air-gapped deployment available for highly regulated environments.",
  },
];

export function TechnicalFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

      <div className="relative mx-auto max-w-4xl px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm text-accent font-mono">
            <span>FAQ</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Technical <span className="text-gradient">FAQ</span>
          </h2>
          <p className="text-lg text-muted leading-relaxed">
            Common questions about krinAI's architecture and deployment.
          </p>
        </div>

        {/* FAQ accordion */}
        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className={cn(
                "rounded-2xl border transition-all overflow-hidden",
                openIndex === index
                  ? "border-accent/30 bg-primary/50"
                  : "border-border bg-secondary/30 hover:border-border/80"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-start gap-4 p-6 text-left"
              >
                {/* Icon */}
                <div
                  className={cn(
                    "flex-shrink-0 h-10 w-10 rounded-lg flex items-center justify-center border transition-colors",
                    openIndex === index
                      ? "bg-accent/10 border-accent/20"
                      : "bg-secondary/50 border-border"
                  )}
                >
                  <item.icon
                    className={cn(
                      "h-5 w-5 transition-colors",
                      openIndex === index ? "text-accent" : "text-muted"
                    )}
                  />
                </div>

                {/* Question */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-semibold text-foreground pr-8">
                    {item.question}
                  </h3>
                </div>

                {/* Chevron */}
                <ChevronDown
                  className={cn(
                    "flex-shrink-0 h-5 w-5 text-muted transition-transform",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>

              {/* Answer */}
              <div
                className={cn(
                  "overflow-hidden transition-all",
                  openIndex === index ? "max-h-96" : "max-h-0"
                )}
              >
                <div className="px-6 pb-6 pl-20">
                  <p className="text-muted leading-relaxed">{item.answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
