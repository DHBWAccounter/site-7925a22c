"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Features", href: "/features" },
  { name: "Documentation", href: "https://docs.krinai.io", external: true },
  { name: "Status", href: "https://status.krinai.io", external: true },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-dark">
            <Zap className="h-5 w-5 text-primary" strokeWidth={2.5} />
            <div className="absolute inset-0 rounded-lg bg-accent/20 blur-lg transition-opacity group-hover:opacity-100 opacity-0" />
          </div>
          <span className="font-display text-xl font-semibold tracking-tight">
            krin<span className="text-accent">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {navigation.map((item) => (
            item.external ? (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-foreground transition-colors text-sm font-medium"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="text-muted hover:text-foreground transition-colors text-sm font-medium"
              >
                {item.name}
              </Link>
            )
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden md:flex md:items-center md:gap-4">
          <Link
            href="#deploy"
            className="group relative inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-accent-light"
          >
            <span className="relative z-10">Start Free Trial</span>
            <div className="absolute inset-0 rounded-lg bg-accent/50 blur opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden text-muted hover:text-foreground transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl transition-all",
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        )}
      >
        <div className="space-y-1 px-6 py-4">
          {navigation.map((item) => (
            item.external ? (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-2 text-muted hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ) : (
              <Link
                key={item.name}
                href={item.href}
                className="block py-2 text-muted hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            )
          ))}
          <Link
            href="#deploy"
            className="mt-4 block w-full rounded-lg bg-accent px-5 py-2.5 text-center text-sm font-semibold text-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </header>
  );
}
