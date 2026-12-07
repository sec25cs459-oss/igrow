"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";

export function UpcomingSessionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      id="upcoming-session"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      {/* Celebration confetti corners */}
      <div className="absolute top-0 left-0 w-32 h-32 opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="10" cy="20" r="3" fill="#FFD700" />
          <circle cx="25" cy="10" r="2" fill="#FF6B6B" />
          <circle cx="15" cy="35" r="2.5" fill="#4ECDC4" />
          <circle cx="40" cy="15" r="2" fill="#FF6B6B" />
          <circle cx="30" cy="30" r="3" fill="#FFD700" />
          <rect x="5" y="45" width="8" height="3" fill="#4ECDC4" transform="rotate(-30 5 45)" />
          <rect x="35" y="25" width="6" height="2" fill="#FF6B6B" transform="rotate(15 35 25)" />
          <rect x="20" y="50" width="7" height="2.5" fill="#FFD700" transform="rotate(-15 20 50)" />
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="90" cy="20" r="3" fill="#FFD700" />
          <circle cx="75" cy="10" r="2" fill="#FF6B6B" />
          <circle cx="85" cy="35" r="2.5" fill="#4ECDC4" />
          <circle cx="60" cy="15" r="2" fill="#FF6B6B" />
          <circle cx="70" cy="30" r="3" fill="#FFD700" />
          <rect x="87" y="45" width="8" height="3" fill="#4ECDC4" transform="rotate(30 87 45)" />
          <rect x="55" y="25" width="6" height="2" fill="#FF6B6B" transform="rotate(-15 55 25)" />
          <rect x="73" y="50" width="7" height="2.5" fill="#FFD700" transform="rotate(15 73 50)" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="10" cy="80" r="3" fill="#FFD700" />
          <circle cx="25" cy="90" r="2" fill="#FF6B6B" />
          <circle cx="15" cy="65" r="2.5" fill="#4ECDC4" />
          <circle cx="40" cy="85" r="2" fill="#FF6B6B" />
          <circle cx="30" cy="70" r="3" fill="#FFD700" />
          <rect x="5" y="55" width="8" height="3" fill="#4ECDC4" transform="rotate(30 5 55)" />
          <rect x="35" y="75" width="6" height="2" fill="#FF6B6B" transform="rotate(-15 35 75)" />
        </svg>
      </div>
      <div className="absolute bottom-0 right-0 w-32 h-32 opacity-60">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="90" cy="80" r="3" fill="#FFD700" />
          <circle cx="75" cy="90" r="2" fill="#FF6B6B" />
          <circle cx="85" cy="65" r="2.5" fill="#4ECDC4" />
          <circle cx="60" cy="85" r="2" fill="#FF6B6B" />
          <circle cx="70" cy="70" r="3" fill="#FFD700" />
          <rect x="87" y="55" width="8" height="3" fill="#4ECDC4" transform="rotate(-30 87 55)" />
          <rect x="55" y="75" width="6" height="2" fill="#FF6B6B" transform="rotate(15 55 75)" />
        </svg>
      </div>

      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Current Session
            <span className="w-8 h-px bg-foreground/30" />
          </span>
          <h2
            className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Upcoming Scheduled
            <br />
            <span className="text-muted-foreground">Session</span>
          </h2>
        </div>

        {/* Main Content */}
        <div 
          className={`max-w-6xl mx-auto transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Poster Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-500/20 via-red-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative overflow-hidden rounded-2xl border-2 border-foreground/10 shadow-2xl">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/663059467_927291650121894_4316866157286841890_n-ypwx1cBOAbVi7mdcXe4p7ZG62fwXNU.jpg"
                  alt="Psychology of Success - Dr. Saranya Jaikumar"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Session Details */}
            <div className="space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-green-600">Registrations Open</span>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-3xl lg:text-4xl font-display tracking-tight mb-4">
                  Psychology of Success
                </h3>
                <p className="text-xl text-muted-foreground">
                  How Successful People Think, Decide &amp; Achieve
                </p>
              </div>

              {/* Speaker Info */}
              <div className="flex items-center gap-4 p-4 bg-foreground/[0.02] border border-foreground/10 rounded-xl">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-foreground/10 shrink-0">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-04-08%20at%2012.12.00%E2%80%AFPM-K52goFpZwIPhD7C4nNqhmuNvXEtDUQ.png"
                    alt="Dr. Saranya Jaikumar"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">Dr. Saranya Jaikumar</h4>
                  <p className="text-sm text-muted-foreground">Educational Psychologist &amp; Motivational Speaker</p>
                  <p className="text-xs text-muted-foreground mt-1">India&apos;s first woman to receive a Doctorate in Educational Psychology</p>
                </div>
              </div>

              {/* Event Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 bg-foreground/[0.02] border border-foreground/10 rounded-xl">
                  <Calendar className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">Friday, April 10, 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-foreground/[0.02] border border-foreground/10 rounded-xl">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Time</p>
                    <p className="font-medium">6:00 PM - 7:00 PM</p>
                  </div>
                </div>
              </div>

              {/* Highlight */}
              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
                <p className="text-sm font-medium text-yellow-700 dark:text-yellow-500">
                  Most valuable sessions - Don&apos;t miss the opportunity!
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  &quot;Success is not luck - it is psychology&quot;
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSfctegaHCMCJkhwycEQ0pDZ7vlc5GR3W3Lw0kVmR2IyVApoDQ/viewform" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-[#000080] hover:bg-[#000066] text-background px-8 h-14 text-base rounded-full group"
                  >
                    Register Now
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="m9 15 2 2 4-4" />
                  </svg>
                  <span className="text-sm font-medium">Certificate Included</span>
                </div>
              </div>

              {/* Price Tag */}
              <p className="text-center text-sm text-muted-foreground font-mono">
                At Affordable Price - Don&apos;t Miss It!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
