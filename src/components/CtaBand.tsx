import { Phone, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CtaBand = () => {
  const { t } = useLanguage();
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section className="bg-charcoal py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div
        ref={ref}
        className={`container mx-auto px-6 max-w-3xl text-center transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="w-12 h-px bg-primary mx-auto mb-8" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-background mb-6">
          {t.hero.ctaTitle}
        </h2>
        <p className="text-background/70 text-lg leading-relaxed mb-10">{t.hero.ctaText}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="h-14 px-8 text-base font-semibold bg-primary text-charcoal hover:bg-primary/90 shadow-gold group"
          >
            {t.hero.pricingButton}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-14 px-8 text-base font-semibold bg-transparent border-background/30 text-background hover:bg-background/10 hover:text-background"
          >
            <a href="tel:+306987404210">
              <Phone className="h-4 w-4" />
              {t.hero.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaBand;
