import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/cozy_restaurant_lounge_interior.png";

function checkIfOpen(): boolean {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hour + minutes / 60;

  if (day === 0) return false;

  return currentTime >= 16 && currentTime < 23;
}

export default function HeroSection() {
  const [isOpen, setIsOpen] = useState(checkIfOpen());

  useEffect(() => {
    const interval = setInterval(() => {
      setIsOpen(checkIfOpen());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beasley's Lounge interior with warm ambient lighting"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-amber-300 font-medium tracking-widest uppercase text-sm mb-4">
          Est. 2012
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Beasley's Lounge
          <span className="block text-amber-300">&amp; Grill</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Where Indian spices meet classic comfort. Experience our unique fusion
          of bold flavors and cozy lounge atmosphere.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("#menu")}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
            data-testid="button-view-menu"
          >
            View Our Menu
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("#location")}
            className="border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 px-8 py-6 text-lg"
            data-testid="button-reserve-hero"
          >
            Reserve a Table
          </Button>
        </div>

        <div className="mt-16 flex items-center justify-center gap-8 text-gray-300 text-sm">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-400" : "bg-red-400"}`} />
            <span>{isOpen ? "Open Now" : "Closed Now"}</span>
          </div>
          <span className="opacity-50">|</span>
          <span>Canadian-Owned Since 2012</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <button
          onClick={() => scrollToSection("#menu")}
          className="text-white/60 hover:text-white transition-colors"
          data-testid="button-scroll-down"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
