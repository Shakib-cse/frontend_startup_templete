import { featuresData } from "@/config/site";
import { Container } from "@/components/common/Container";
import { Zap, Palette, Layers, Search, ShieldCheck, Smartphone, Check } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Zap: <Zap className="w-6 h-6 text-primary" />,
  Palette: <Palette className="w-6 h-6 text-primary" />,
  Layers: <Layers className="w-6 h-6 text-primary" />,
  Search: <Search className="w-6 h-6 text-primary" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-primary" />,
  Smartphone: <Smartphone className="w-6 h-6 text-primary" />,
};

export function Features() {
  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <Container>
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
            Startup Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Everything You Need To Ship Fast
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed">
            Stop wasting weeks setting up folder structures, styling tokens, and layout boilerplate. Focus 100% on your product logic.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => (
            <div
              key={feature.id}
              className={`relative group rounded-2xl p-8 transition-all duration-300 ${
                feature.highlight
                  ? "bg-primary/5 border-2 border-primary/40 shadow-xl shadow-primary/5"
                  : "bg-card border border-border hover:border-primary/40 hover:shadow-lg"
              }`}
            >
              {/* Badge if present */}
              {feature.badge && (
                <span className="absolute top-6 right-6 text-[10px] uppercase font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                  {feature.badge}
                </span>
              )}

              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {iconMap[feature.iconName] || <Zap className="w-6 h-6 text-primary" />}
              </div>

              {/* Title & Description */}
              <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-border/60 flex items-center text-xs font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                <span>Explore implementation</span>
                <Check className="w-3.5 h-3.5 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
