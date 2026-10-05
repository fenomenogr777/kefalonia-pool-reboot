import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const Pricing = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation(0.1);

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    contactSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-24 sm:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-14 sm:mb-20">
          <span className="text-sm font-semibold text-primary tracking-widest uppercase mb-4 block animate-fade-in">
            {t.pricing.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal mb-4">
            {t.pricing.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            {t.pricing.subtitle}
          </p>
        </div>

        <div
          ref={ref}
          className={`max-w-4xl mx-auto rounded-2xl bg-card border border-border shadow-soft overflow-hidden transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Price */}
            <div className="p-10 sm:p-12 flex flex-col items-center justify-center text-center md:items-start md:text-left">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">
                {t.pricing.fromOnly}
              </span>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-6xl sm:text-7xl font-bold tracking-tight text-charcoal">
                  {t.pricing.priceValue}
                </span>
                <span className="text-3xl sm:text-4xl font-semibold text-primary">€</span>
                <span className="text-base text-muted-foreground">
                  /{t.pricing.perMonth}
                </span>
              </div>
              <Button
                onClick={scrollToContact}
                size="lg"
                className="w-full sm:w-auto h-12 px-8 text-base font-semibold bg-primary hover:bg-primary-light text-charcoal shadow-gold hover:shadow-elegant hover:scale-[1.02] transition-all duration-300"
              >
                {t.pricing.ctaPrimary}
              </Button>
            </div>

            {/* Detail */}
            <div className="p-10 sm:p-12 border-t md:border-t-0 md:border-l border-border bg-secondary/30 flex flex-col items-center justify-center text-center md:items-start md:text-left">
              <div className="w-10 h-0.5 bg-primary mb-6" />
              <p className="text-base text-foreground leading-relaxed max-w-sm mb-8">
                {t.pricing.priceDetail}
              </p>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-12 px-8 text-base transition-all duration-300 hover:scale-[1.02] border-border text-charcoal hover:bg-secondary hover:border-primary/40"
              >
                <a href="tel:+306987404210" className="flex items-center justify-center gap-2">
                  <Phone className="w-4 h-4" />
                  {t.pricing.ctaSecondary}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
