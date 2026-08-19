import { Container } from "@/components/common/Container";
import { Terminal, Cpu, Rocket } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Configure Site Settings",
    description: "Update brand name, nav links, social media handles, and messaging in `src/config/site.ts` in under 60 seconds.",
    icon: <Terminal className="w-6 h-6 text-primary" />,
  },
  {
    step: "02",
    title: "Customize Component Sections",
    description: "Mix and match high-converting landing sections, layout wrappers, and UI primitives to suit your product.",
    icon: <Cpu className="w-6 h-6 text-primary" />,
  },
  {
    step: "03",
    title: "Deploy to Production",
    description: "Push to GitHub and connect to Vercel or Netlify for lightning-fast edge delivery worldwide.",
    icon: <Rocket className="w-6 h-6 text-primary" />,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-muted/20 border-t border-border">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            3-Step Workflow
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            How It Works
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            From initial git clone to live production website in three straightforward steps.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative p-8 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-primary/40 shadow-xs hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-extrabold text-muted-foreground/30 tracking-tight">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
