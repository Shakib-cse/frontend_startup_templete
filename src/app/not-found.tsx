import Link from "next/link";
import { Container } from "@/components/common/Container";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ArrowLeft, Compass } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24">
        <Container className="text-center space-y-6 max-w-lg">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary">
            <Compass className="w-8 h-8 animate-spin-slow" />
          </div>
          <span className="text-sm font-extrabold uppercase tracking-widest text-primary">
            404 Error
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Page Not Found
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Sorry, the page you are looking for does not exist or has been moved.
          </p>
          <div className="pt-4">
            <Link
              href="/"
              className={buttonVariants({
                className: "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl px-6 py-5 inline-flex items-center gap-2",
              })}
            >
              <ArrowLeft className="w-4 h-4" /> Return to Home
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
