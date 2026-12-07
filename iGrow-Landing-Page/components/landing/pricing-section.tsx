"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InteractiveParticleBackdrop } from "./interactive-particle-backdrop";

export function PricingSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="pricing" 
      className="relative py-32 lg:py-40 border-t border-foreground/10"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Student Initiative Section */}
        <div 
          className={`relative overflow-hidden text-center mb-32 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <InteractiveParticleBackdrop
            variant="brace"
            className="absolute inset-0 opacity-35 pointer-events-none"
          />
          <div className="relative z-10">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Our Mission
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-foreground/5 flex items-center justify-center">
              <Heart className="w-10 h-10 text-red-500 fill-red-500" />
            </div>
          </div>
          
          <h2 className="font-display italic font-semibold text-4xl md:text-5xl lg:text-6xl tracking-tight text-foreground mb-6">
            Student-Led Initiative
          </h2>
          
          <p className="text-xl md:text-2xl italic font-semibold text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            IGROW is a student-led initiative dedicated to bridging the gap between 
            college and career. All our sessions are available at{" "}
            <span className="text-foreground font-medium">affordable prices</span>{" "}
            to ensure quality learning is accessible to every student.
          </p>
          
          <a href="#upcoming-session">
            <Button 
              size="lg" 
              className="bg-[#000080] hover:bg-[#000066] text-background px-10 h-14 text-base rounded-full group"
            >
              Register Now
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-6 mb-32">
          <div className="flex-1 h-px bg-foreground/10" />
          <span className="text-muted-foreground font-mono text-xs">OR</span>
          <div className="flex-1 h-px bg-foreground/10" />
        </div>

        {/* Become a Speaker Section */}
        <div 
          className={`relative overflow-hidden text-center transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <InteractiveParticleBackdrop
            variant="circles"
            className="absolute inset-0 opacity-35 pointer-events-none"
          />
          <div className="relative z-10">
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-full bg-foreground/5 flex items-center justify-center">
              <Users className="w-10 h-10 text-foreground" />
            </div>
          </div>
          
          <h3 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight text-foreground mb-6">
            Interested in Speaking?
          </h3>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Want to help students from your experience via sessions? 
            We welcome industry professionals, entrepreneurs, and experts 
            who want to give back and inspire the next generation.
          </p>
          
          <p className="text-muted-foreground mb-8">
            Please let us know and we&apos;ll get in touch with you.
          </p>
          
          <a href="mailto:interactwithigrow@gmail.com">
            <Button 
              size="lg" 
              variant="outline"
              className="px-10 h-14 text-base rounded-full border-foreground/20 hover:bg-foreground/5 group"
            >
              Contact Us
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </a>
          </div>
        </div>
      </div>
    </section>
  );
}
