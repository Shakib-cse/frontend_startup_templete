import { statsData } from "@/config/site";
import { Container } from "@/components/common/Container";

export function Stats() {
  return (
    <section className="py-16 bg-primary/5 border-y border-border">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {statsData.map((stat, i) => (
            <div key={i} className={`text-center space-y-1 ${i > 0 ? "pt-6 lg:pt-0" : ""}`}>
              <div className="text-4xl sm:text-5xl font-black tracking-tight text-primary">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-foreground">{stat.label}</div>
              {stat.description && (
                <div className="text-xs text-muted-foreground">{stat.description}</div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
