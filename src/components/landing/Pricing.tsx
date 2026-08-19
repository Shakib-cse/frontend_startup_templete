"use client";

import { useState } from "react";
import { pricingTiers } from "@/config/site";
import { Container } from "@/components/common/Container";
import { Check, Sparkles, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 bg-background relative overflow-hidden">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            Simple Transparent Pricing
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Invest in Your Startup Launch
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Choose the perfect plan for your project. No hidden fees or recurring subscriptions required.
          </p>

          {/* Billing Toggle Switch */}
          <div className="pt-6 flex items-center justify-center gap-4">
            <span
              className={`text-sm font-semibold cursor-pointer ${
                !isAnnual ? "text-foreground" : "text-muted-foreground"
              }`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly Billing
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="w-14 h-8 rounded-full bg-secondary border border-border p-1 flex items-center transition-colors relative"
              aria-label="Toggle annual billing"
            >
              <div
                className={`w-6 h-6 rounded-full bg-primary transition-transform ${
                  isAnnual ? "translate-x-6" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-semibold cursor-pointer flex items-center gap-1.5 ${
                isAnnual ? "text-foreground" : "text-muted-foreground"
              }`}
              onClick={() => setIsAnnual(true)}
            >
              Annual Billing
              <span className="text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier) => {
            const price = isAnnual ? tier.priceYearly : tier.priceMonthly;

            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 ${
                  tier.popular
                    ? "bg-card border-2 border-primary shadow-xl shadow-primary/10 lg:-translate-y-4"
                    : "bg-card border border-border hover:border-border/80 hover:shadow-md"
                }`}
              >
                {/* Popular Tag */}
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-md flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Most Popular
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{tier.name}</h3>
                  <p className="text-muted-foreground text-xs min-h-[36px]">{tier.description}</p>

                  {/* Price */}
                  <div className="my-6 flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-black text-foreground">
                      ${price}
                    </span>
                    <span className="text-muted-foreground text-sm font-medium">
                      / month {isAnnual && price > 0 ? "(billed annually)" : ""}
                    </span>
                  </div>

                  {/* Feature Checkmarks */}
                  <ul className="space-y-3.5 text-sm text-foreground/90 mb-8 border-t border-border pt-6">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <a
                  href={tier.ctaHref}
                  className={buttonVariants({
                    className: `w-full py-6 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2 ${
                      tier.popular
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md shadow-primary/20"
                        : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                    }`,
                  })}
                >
                  {tier.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
