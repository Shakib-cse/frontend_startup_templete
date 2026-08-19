import { Container } from "@/components/common/Container";

const techLogos = [
  { name: "Next.js 16", badge: "Framework" },
  { name: "React 19", badge: "UI Library" },
  { name: "TypeScript", badge: "Type Safe" },
  { name: "Tailwind v4", badge: "Styling" },
  { name: "Base UI", badge: "Primitives" },
  { name: "Shadcn UI", badge: "Components" },
];

export function TechStack() {
  return (
    <section className="py-12 bg-muted/30 border-y border-border">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
          Built on Modern, Production-Grade Web Standards
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {techLogos.map((tech) => (
            <div
              key={tech.name}
              className="flex flex-col items-center justify-center p-4 rounded-xl bg-card border border-border hover:border-primary/40 shadow-xs hover:shadow-md transition-all duration-300 group"
            >
              <span className="font-bold text-foreground group-hover:text-primary transition-colors text-sm sm:text-base">
                {tech.name}
              </span>
              <span className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground mt-1">
                {tech.badge}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
