import { Container } from "@/components/common/Container";
import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <Container>
        <div className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground border border-primary/20 p-8 sm:p-14 text-center shadow-2xl shadow-primary/20">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-foreground/15 text-primary-foreground text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Launch Faster, Scale Bigger</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to Launch Your Startup Today?
            </h2>

            <p className="text-primary-foreground/90 text-base sm:text-lg leading-relaxed">
              Clone this clean architecture template, edit your site settings, and deploy to Vercel in less than 5 minutes.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#pricing"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "w-full sm:w-auto bg-background text-foreground hover:bg-background/90 font-bold text-base px-8 py-6 rounded-2xl shadow-xl transition-all duration-300 hover:scale-[1.03] flex items-center justify-center gap-2",
                })}
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 text-foreground" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
