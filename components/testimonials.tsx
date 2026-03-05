"use client";

import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "We reduced our on-call incidents by 78% in the first quarter. krinAI's predictive alerts meant we were fixing issues before PagerDuty ever fired.",
    author: "Sarah Chen",
    role: "VP of Engineering",
    company: "Streamline.io",
  },
  {
    quote: "The autonomous maintenance alone pays for the platform. We've eliminated our dependency debt and our security audit took a third of the time.",
    author: "Marcus Webb",
    role: "Infrastructure Lead",
    company: "FinStack",
  },
  {
    quote: "Finally, a tool that speaks our language. The API-first approach meant we had it integrated with our Terraform pipeline in under an hour.",
    author: "Priya Sharma",
    role: "Senior DevOps Engineer",
    company: "CloudNative",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/30 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Trusted by <span className="text-gradient">Engineering Teams</span>
          </h2>
          <p className="text-lg text-muted">
            See what infrastructure leaders are saying about krinAI
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group relative rounded-2xl border border-border/50 bg-primary/30 backdrop-blur-sm p-8 transition-all hover:border-accent/30 hover:bg-primary/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote icon */}
              <div className="mb-6 text-accent/30">
                <Quote className="h-8 w-8" />
              </div>

              {/* Quote text */}
              <blockquote className="text-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-primary font-bold text-lg">
                  {testimonial.author.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted">
                    {testimonial.role}, <span className="text-accent">{testimonial.company}</span>
                  </div>
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Logos section */}
        <div className="mt-16 pt-16 border-t border-border/30">
          <p className="text-center text-sm text-muted mb-8">
            Powering infrastructure for innovative teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            {["Streamline.io", "FinStack", "CloudNative", "DataFlow", "TechCorp"].map((company) => (
              <div key={company} className="font-display text-xl font-bold text-muted">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
