"use client";

import { useEffect, useState, useRef } from "react";

const partnerLogos = [
  { 
    name: "Wyntrix", 
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/663686081_1670161667668335_7190612283078313917_n-VVgiHLHpHj5nd5IR8lbsA91uQE1zxo.jpg" 
  },
  { 
    name: "Teenovators", 
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/662927466_1766838801367141_2247263836953051221_n-JG13FilUHJF4mNRWKSHQTajLxT08k9.jpg" 
  },
  { 
    name: "Vzync Studios", 
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/663850576_2006244433629721_8025461721296959282_n-APNXvCRnANEoufVSYH7g2gNOUXY7bX.jpg" 
  },
  { 
    name: "Terabyte India", 
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/662289081_1274779107955542_1688552938565852748_n-vfL21cjhO5QoUGRFIEwiS5iAQtu7mB.jpg" 
  },
  { 
    name: "IGROW", 
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-07%20at%203.45.09%E2%80%AFPM-348j2ShR7KVSDANW2RwkA1Xuixe7Qo.png" 
  },
];

export function IntegrationsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="partners" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-16 lg:mb-24 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Partners
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Our supportive
            <br />
            partners.
          </h2>
          <p className="text-xl text-muted-foreground">
            Working together with amazing organizations to empower students.
          </p>
        </div>

      </div>
      
      {/* Full-width logo marquee */}
      <div className="w-full mb-8">
        <div className="flex gap-12 marquee items-center">
          {[...Array(4)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-12 shrink-0 items-center">
              {partnerLogos.map((partner) => (
                <div
                  key={`${partner.name}-${setIndex}`}
                  className="shrink-0 w-32 h-32 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 group"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain rounded-lg group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      
      {/* Reverse logo marquee */}
      <div className="w-full">
        <div className="flex gap-12 marquee-reverse items-center">
          {[...Array(4)].map((_, setIndex) => (
            <div key={setIndex} className="flex gap-12 shrink-0 items-center">
              {[...partnerLogos].reverse().map((partner) => (
                <div
                  key={`${partner.name}-reverse-${setIndex}`}
                  className="shrink-0 w-32 h-32 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 group"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="w-full h-full object-contain rounded-lg group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
