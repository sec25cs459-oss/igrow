"use client";

import { useEffect, useState, useRef } from "react";

const speakers = [
  { 
    name: "Dr. Saranya JaiKumar", 
    role: "Celebrity Psychologist", 
    status: "Upcoming",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.12.00%E2%80%AFPM-K52goFpZwIPhD7C4nNqhmuNvXEtDUQ.png"
  },
  { 
    name: "K. Vigneswara", 
    role: "R&D Executive", 
    status: "Coming Soon",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1683739095442-CvuvReHN9QPvz1T8jRY8sXoEomMWe1.jpeg"
  },
  { 
    name: "Prabhu", 
    role: "Video Editor", 
    status: "Coming Soon",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-07%20at%203.44.42%E2%80%AFPM-AVlpvRV42w0lV59KLJyI0DQPWh9fcW.png"
  },
  { 
    name: "Mr. Alagan Chandran", 
    role: "Motivational Speaker & Competitive Exam Coach", 
    status: "Completed",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.12.10%E2%80%AFPM-3c0bnZSxKgJhw0fA47YIItYBNcj45P.png"
  },
  { 
    name: "Mrs. Gayathri", 
    role: "Cambridge Certificate Coach", 
    status: "Completed",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.12.22%E2%80%AFPM-rzaaU5r8Q9rtgS3ae4WgOb5MVlGJEq.png"
  },
  { 
    name: "Madhav Sethurasan", 
    role: "CEO Terabyte India", 
    status: "Completed",
    photo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.12.34%E2%80%AFPM-Q1cBplxXrAMULJfVi7gQKCJvM85NsU.png"
  },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLocation((prev) => (prev + 1) % speakers.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="our-speakers" ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Our Speakers
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Expert-led
              <br />
              sessions.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              Learn directly from industry professionals who have walked the path 
              you aspire to take. Real experience, real insights.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">10+</div>
                <div className="text-sm text-muted-foreground">Expert Speakers</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Industries Covered</div>
              </div>
              <div>
                <div className="text-4xl lg:text-5xl font-display mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Verified Experts</div>
              </div>
            </div>
          </div>

          {/* Right: Location list */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-foreground/10">
              {/* Header */}
              <div className="px-6 py-4 border-b border-foreground/10 flex items-center justify-between">
                <span className="text-sm font-mono text-muted-foreground">Speaker Lineup</span>
                <span className="flex items-center gap-2 text-xs font-mono text-green-600">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  Sessions Active
                </span>
              </div>

              {/* Speakers */}
              <div>
                {speakers.map((speaker, index) => (
                  <div
                    key={speaker.name}
                    className={`px-6 py-5 border-b border-foreground/5 last:border-b-0 flex items-center justify-between transition-all duration-300 ${
                      activeLocation === index ? "bg-foreground/[0.02]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      {/* Profile Photo */}
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-foreground/10 shrink-0 bg-foreground/5">
                        <img 
                          src={speaker.photo} 
                          alt={speaker.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{speaker.name}</div>
                        <div className="text-sm text-muted-foreground">{speaker.role}</div>
                      </div>
                    </div>
                    <span className={`font-mono text-xs px-3 py-1 rounded-full ${
                      speaker.status === "Upcoming" 
                        ? "bg-green-500/10 text-green-600" 
                        : speaker.status === "Coming Soon"
                        ? "bg-yellow-500/10 text-yellow-600"
                        : "bg-foreground/5 text-muted-foreground"
                    }`}>
                      {speaker.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
