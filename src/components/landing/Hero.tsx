import { siteConfig } from "@/config/site";
import { Container } from "@/components/common/Container";
import { ArrowRight, Sparkles, CheckCircle2, Play, Star, ShieldCheck, Zap } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32 bg-background">
      {/* Subtle Ambient Radial Glow */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[400px] bg-primary/10 blur-[120px] pointer-events-none rounded-full"
        aria-hidden="true"
      />

      <Container className="relative z-10 text-center">
        {/* Feature Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs sm:text-sm font-semibold mb-8 shadow-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span>Next.js 16 & Tailwind CSS v4 Startup Template</span>
          <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase px-2 py-0.5 rounded-full">
            NEW
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground max-w-5xl mx-auto leading-[1.1]">
          Build & Scale Your Next Big Startup{" "}
          <span className="text-primary">
            In Record Days
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-normal">
          {siteConfig.description}
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className={buttonVariants({
              size: "lg",
              className:
                "w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base px-8 py-6 rounded-2xl shadow-lg shadow-primary/25 transition-all duration-300 hover:scale-[1.02] group flex items-center justify-center gap-2",
            })}
          >
            Start Building Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#features"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className:
                "w-full sm:w-auto border-border bg-secondary hover:bg-secondary/80 text-foreground font-semibold text-base px-8 py-6 rounded-2xl transition-all flex items-center justify-center gap-2",
            })}
          >
            <Play className="w-4 h-4 fill-foreground text-foreground" />
            Watch Demo (2 min)
          </a>
        </div>

        {/* Feature Checkmarks */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-muted-foreground font-medium">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>No Credit Card Required</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Production Ready Code</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>TypeScript Native</span>
          </div>
        </div>

        {/* Social Proof Avatars */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="flex -space-x-3">
            {[
              "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
              "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80",
            ].map((url, index) => (
              <img
                key={index}
                src={url}
                alt="User Avatar"
                className="w-9 h-9 rounded-full border-2 border-background object-cover"
              />
            ))}
          </div>
          <div className="text-left text-xs">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
              ))}
            </div>
            <p className="text-muted-foreground mt-0.5">
              Loved by <span className="text-foreground font-semibold">2,500+</span> founders & developers
            </p>
          </div>
        </div>

        {/* Interactive App Mockup Showcase Container */}
        <div className="mt-14 relative mx-auto max-w-5xl">
          <div className="relative rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-2xl shadow-primary/5">
            {/* Top Mockup Header Bar */}
            <div className="flex items-center justify-between pb-3 px-3 border-b border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
              </div>
              <div className="text-[11px] font-mono text-muted-foreground bg-muted px-4 py-1 rounded-md border border-border hidden sm:block">
                app.yourstartup.com/dashboard
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider">Live System</span>
              </div>
            </div>

            {/* Dashboard Content Mock */}
            <div className="p-4 sm:p-6 bg-muted/40 rounded-xl mt-3 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              {/* Card 1 */}
              <div className="p-4 rounded-xl bg-card border border-border space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Total Revenue</span>
                  <Zap className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-2xl font-bold text-foreground">$48,250.00</div>
                <div className="text-xs text-emerald-600 font-medium">↑ +24.8% from last month</div>
              </div>

              {/* Card 2 */}
              <div className="p-4 rounded-xl bg-card border border-border space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Active Users</span>
                  <ShieldCheck className="w-4 h-4 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">12,840</div>
                <div className="text-xs text-primary font-medium">↑ +1,240 new this week</div>
              </div>

              {/* Card 3 */}
              <div className="p-4 rounded-xl bg-card border border-border space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Conversion Rate</span>
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">4.82%</div>
                <div className="text-xs text-primary font-medium">Top 5% industry standard</div>
              </div>

              {/* Preview Chart graphic area */}
              <div className="md:col-span-3 p-5 rounded-xl bg-card border border-border shadow-sm mt-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">Growth Analytics</h4>
                    <p className="text-xs text-muted-foreground">Real-time user engagement metric</p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary font-semibold px-2.5 py-1 rounded-lg border border-primary/20">
                    Real-time
                  </span>
                </div>
                <div className="h-32 w-full flex items-end gap-2 pt-4">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 100, 75, 95, 110].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-primary/80 hover:bg-primary rounded-t-sm transition-all duration-300"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
