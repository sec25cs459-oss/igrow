import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ParticleGlobe } from "@/components/about/particle-globe";

const teamMembers = [
  { name: "Vijayabharathi.G", role: "Founder & CEO" },
  { name: "Arulselvan.S", role: "Managing Director" },
  { name: "Bhavana", role: "Marketing and Outreach Coordinator" },
  { name: "Ajay.R", role: "Web Lead" },
  { name: "Saran.K", role: "Web Co-Lead" },
  { name: "Kishore.S", role: "Social Media Coordinator" },
  { name: "Reshmen.R.A", role: "Design Coordinator" },
  { name: "Sujin Ram.U.S", role: "Design Coordinator" },
  { name: "Sivaperumal.D", role: "Event Co-Ordinator" },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden noise-overlay">
      <ParticleGlobe className="absolute inset-0 z-0" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{
              top: `${12.5 * (i + 1)}%`,
              left: 0,
              right: 0,
            }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{
              left: `${8.33 * (i + 1)}%`,
              top: 0,
              bottom: 0,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-10 lg:py-16">
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <section className="mb-16 lg:mb-24">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            About Us
          </span>
          <h1 className="text-5xl lg:text-7xl font-display tracking-tight leading-[0.95] mb-8">
            Building meaningful
            <br />
            student outcomes.
          </h1>
          <p className="text-lg lg:text-2xl text-muted-foreground leading-relaxed max-w-3xl">
            IGROW is a mission-driven learning platform that bridges college and career
            through expert-led webinars, practical guidance, and accessible growth
            opportunities for ambitious students.
          </p>
        </section>

        <section className="grid lg:grid-cols-5 gap-8 lg:gap-12 mb-16 lg:mb-24">
          <div className="lg:col-span-3 border border-foreground/10 bg-background/60 backdrop-blur-sm p-6 lg:p-8">
            <h2 className="text-2xl lg:text-4xl font-display tracking-tight mb-6">
              Leadership & Core Team
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {teamMembers.map((member) => (
                <div
                  key={member.name}
                  className="border border-foreground/10 bg-foreground/[0.01] p-4 hover:bg-foreground/[0.03] transition-colors"
                >
                  <p className="text-base font-medium mb-1">{member.name}</p>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 border border-foreground/10 bg-background/60 backdrop-blur-sm p-6 lg:p-8 overflow-hidden relative">
            <h3 className="text-xl lg:text-2xl font-display mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We are building a future where every student can learn directly from
              experienced professionals, gain confidence, and move into the next stage
              of their career with clarity.
            </p>

            <div className="relative h-56 border border-foreground/10 bg-foreground/[0.02] p-4 font-mono text-xs text-foreground/70">
              <div className="absolute inset-0 pointer-events-none ascii-float">
                <pre className="absolute top-4 left-4 opacity-60">{`+-------------------+
|  STUDENT GROWTH   |
+---------+---------+
          |
     +----v----+
     |  IGROW  |
     +----+----+
          |
 +--------v---------+
 | INDUSTRY MENTORS |
 +------------------+`}</pre>
                <span className="absolute top-4 right-4 text-xl spin-slow">✦</span>
                <span className="absolute bottom-4 right-8 text-lg pulse-soft">◎</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style>{`
        .ascii-float {
          animation: drift 6s ease-in-out infinite;
        }
        .spin-slow {
          animation: spin 8s linear infinite;
        }
        .pulse-soft {
          animation: pulse 2.2s ease-in-out infinite;
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.45; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.08); }
        }
      `}</style>
    </main>
  );
}
