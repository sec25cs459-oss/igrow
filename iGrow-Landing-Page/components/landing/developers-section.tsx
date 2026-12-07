"use client";

import { useEffect, useRef, useState } from "react";

const sessionPosters = [
  {
    title: "The Wait Is Over - Bavana P G",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.21.44%E2%80%AFPM-IurOTongd23Pj5KMzAZ3PcgLVs2mgf.png"
  },
  {
    title: "Soft Skills Development - Mrs. R Gayathri",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.22.31%E2%80%AFPM-a7wBOAS0LzsNAV8uBCrNLuZQ0lJQud.png"
  },
  {
    title: "From Idea to Impact - Madhav Sethurasan",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-07%20at%207.51.49%E2%80%AFPM-aHACENd508FHA0EfQp4uDzMvFQzpSB.png"
  },
  {
    title: "EDXTRA 2026 Hackathon",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-07%20at%2019.41.08-zwJYgohVwOFpqOJShwPJAa8lDNzfWA.jpeg"
  },
  {
    title: "Soft Skills Development - Feb 14",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-07%20at%207.51.39%E2%80%AFPM-RpcleGpHQ82rkEe6Aqx8xJdBJtCMW1.png"
  },
];

const features = [
  { 
    title: "Live Interactive", 
    description: "Real-time Q&A with industry experts."
  },
  { 
    title: "Sessions at Affordable Prices", 
    description: "Quality learning accessible to all."
  },
  { 
    title: "Certificates", 
    description: "Get certified for every session."
  },
];

const marqueeStyles = `
  @keyframes seamless-scroll {
    0% {
      transform: translate3d(0, 0, 0);
    }
    100% {
      transform: translate3d(-50%, 0, 0);
    }
  }
  
  .poster-marquee {
    display: flex;
    animation: seamless-scroll 60s linear infinite;
    will-change: transform;
    transform: translate3d(0, 0, 0);
    backface-visibility: hidden;
  }
  
  .poster-marquee:hover {
    animation-play-state: paused;
  }
`;

export function DevelopersSection() {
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
    <section id="past-sessions" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: marqueeStyles }} />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Our Past Successful Sessions
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Learn from experts.
            <br />
            <span className="text-muted-foreground">Grow your skills.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Exclusive webinars with industry leaders covering career development, 
            mental health, soft skills, and emerging technologies.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-3xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`text-center p-6 border border-foreground/10 transition-all duration-500 hover:border-foreground/30 hover:bg-foreground/[0.02] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <h3 className="font-medium mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-width Poster Marquee - Single Row */}
      <div className="w-full overflow-hidden">
        <div className="poster-marquee">
          {/* First set of posters */}
          {sessionPosters.map((poster, index) => (
            <div
              key={`set1-${index}`}
              className="shrink-0 px-4 group cursor-pointer"
            >
              <div className="w-72 md:w-80 h-[380px] md:h-[420px] overflow-hidden rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:scale-[1.02]">
                <img
                  src={poster.image}
                  alt={poster.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
          {/* Duplicate set for seamless loop */}
          {sessionPosters.map((poster, index) => (
            <div
              key={`set2-${index}`}
              className="shrink-0 px-4 group cursor-pointer"
            >
              <div className="w-72 md:w-80 h-[380px] md:h-[420px] overflow-hidden rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-all duration-500 shadow-lg group-hover:shadow-2xl group-hover:scale-[1.02]">
                <img
                  src={poster.image}
                  alt={poster.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Links */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 mt-12">
        <div className="flex items-center justify-center gap-6 text-sm">
          <a href="#" className="text-foreground hover:underline underline-offset-4 font-medium">
            Register for Next Session
          </a>
          <span className="text-foreground/20">|</span>
          <a href="#our-speakers" className="text-muted-foreground hover:text-foreground transition-colors">
            View All Speakers
          </a>
        </div>
      </div>
    </section>
  );
}
