"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: "99.99%", label: "Average Uptime Achieved", suffix: "" },
  { value: "4.2M+", label: "Requests Processed Daily", suffix: "" },
  { value: "47%", label: "Average Performance Gain", suffix: "" },
  { value: "<3min", label: "Mean Time to Detection", suffix: "" },
];

export function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-dense opacity-50" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-transparent to-accent/10 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Platform <span className="text-gradient">Metrics</span>
          </h2>
          <p className="text-lg text-muted">
            Real numbers from production deployments
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`relative group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative rounded-2xl border border-border/50 bg-primary/30 backdrop-blur-sm p-8 text-center overflow-hidden">
                {/* Hover glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Animated border */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-r from-accent via-transparent to-accent animate-pulse-glow" />
                </div>

                <div className="relative z-10">
                  <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground stat-number mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted font-medium">
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-muted text-sm">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span>All systems operational</span>
          </div>
          <div className="text-border">|</div>
          <div>SOC 2 Type II Certified</div>
          <div className="text-border">|</div>
          <div>GDPR Compliant</div>
          <div className="text-border">|</div>
          <div>HIPAA Ready</div>
        </div>
      </div>
    </section>
  );
}
