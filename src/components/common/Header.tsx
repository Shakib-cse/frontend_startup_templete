"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);
  const scrollY = useScrollPosition();

  const isScrolled = scrollY > 20;

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Announcement Bar */}
      {!announcementDismissed && siteConfig.announcement && (
        <div className="bg-primary text-primary-foreground text-xs sm:text-sm py-2 px-4 text-center flex items-center justify-center gap-2 relative z-50">
          <Sparkles className="w-4 h-4 animate-pulse shrink-0 hidden sm:inline" />
          <span>{siteConfig.announcement.text}</span>
          <a
            href={siteConfig.announcement.linkUrl}
            className="underline font-semibold hover:opacity-90 flex items-center gap-1"
          >
            {siteConfig.announcement.linkText} <ArrowRight className="w-3 h-3" />
          </a>
          <button
            type="button"
            onClick={() => setAnnouncementDismissed(true)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-primary-foreground/80 hover:text-primary-foreground rounded-full transition-colors cursor-pointer"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Navbar Bar */}
      <div
        className={`w-full relative transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-xl border-b border-border shadow-md py-3"
            : "bg-background py-5 border-b border-border/40"
        }`}
      >
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {siteConfig.mainNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {item.title}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-2"
            >
              Sign In
            </Link>
            <a
              href="#pricing"
              className={buttonVariants({
                className:
                  "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md shadow-primary/20 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 px-5 py-2.5 text-sm",
              })}
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl bg-secondary border border-border text-foreground hover:bg-muted transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </Container>

        {/* Mobile Menu Overlay Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 w-full bg-background border-b border-border shadow-2xl py-6 z-50 animate-in slide-in-from-top-2 duration-200">
            <Container className="flex flex-col gap-4">
              <nav className="flex flex-col gap-2">
                {siteConfig.mainNav.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-semibold text-foreground hover:text-primary transition-colors py-3 border-b border-border/50 flex items-center justify-between"
                  >
                    <span>{item.title}</span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </a>
                ))}
              </nav>

              <div className="flex flex-col gap-3 pt-4">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl border border-border font-medium text-foreground hover:bg-muted transition-colors"
                >
                  Sign In
                </Link>
                <a
                  href="#pricing"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20 flex items-center justify-center gap-2"
                >
                  Get Started Free <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
}
