import { Compass, Handshake, Sparkles } from "lucide-react";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { IconBox } from "@/components/ui/icon-box";

const LEADERSHIP_TRACK = {
  eyebrow: "Chapter Leadership",
  title: "ACM-W Student Chapter, SRMIST",
  role: "Board Member — Corporate Relations",
  description:
    "Driving external partnerships, professional communication, and sponsorship coordination to connect student engineering initiatives with industry collaborators.",
  items: [
    "Coordinating corporate outreach and external partner communication",
    "Preparing sponsorship proposals and engaging prospective industry sponsors",
    "Supporting sponsorship initiatives for Milan",
    "Contributing to collaborative event planning and execution",
  ] as const,
  tags: ["Corporate Relations", "Sponsorships", "Industry Outreach", "Milan"],
} as const;

const COMMUNITY_TRACK = {
  eyebrow: "Hackathons & Developer Ecosystem",
  title: "Technical Community Involvement",
  description:
    "Active participation across rapid-prototyping hackathons, prompt engineering competitions, ideathons, and developer community sessions.",
  events: [
    { name: "DEVENGERS PromptWars 2026", type: "Prompt Engineering · 2026" },
    { name: "Ideathon 2026", type: "Ideation & Prototyping · 2026" },
    { name: "CODEMAVENS 2025", type: "Technical Hackathon · 2025" },
    { name: "NVIDIA Fastathon", type: "Accelerated Computing Hackathon" },
    {
      name: "Google Developer Community Events",
      type: "Developer Ecosystem Participation",
    },
  ] as const,
} as const;

/**
 * SECTION 08 — Leadership & Community
 * Asymmetric editorial two-track chronicle highlighting contributions beyond software code.
 */
export function LeadershipSection() {
  return (
    <section
      id="leadership"
      aria-label="Leadership and Community"
      className="scroll-mt-24 border-t border-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <MotionReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2.5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {"// LEADERSHIP & COMMUNITY"}
            </span>
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl lg:text-[40px] leading-[1.08]">
              Beyond the <span className="text-royal">Codebase.</span>
            </h2>
          </div>

          <p className="max-w-xl text-[15px] leading-relaxed text-secondary">
            Corporate outreach, sponsorship coordination, event collaboration, and
            active participation across technical developer communities.
          </p>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Asymmetric Track: ACM-W SRM Corporate Relations (7 cols) */}
          <MotionReveal delay={0.04} className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-border-blue bg-[linear-gradient(145deg,#FFFFFF_0%,#F4F7FC_100%)] p-6 shadow-(--shadow-card) sm:p-8">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                    {LEADERSHIP_TRACK.eyebrow}
                  </span>
                  <IconBox size="md" tone="blue">
                    <Handshake className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </IconBox>
                </div>

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-navy">
                    {LEADERSHIP_TRACK.title}
                  </h3>
                  <p className="mt-1 text-[15px] font-semibold text-royal">
                    {LEADERSHIP_TRACK.role}
                  </p>
                </div>

                <p className="text-[15px] leading-[1.7] text-body">
                  {LEADERSHIP_TRACK.description}
                </p>

                <ul className="space-y-2.5 border-t border-border-blue/70 pt-4">
                  {LEADERSHIP_TRACK.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-royal"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 pt-2">
                {LEADERSHIP_TRACK.tags.map((tag) => (
                  <Badge key={tag} variant="tech" className="bg-white">
                    {tag}
                  </Badge>
                ))}
              </div>
            </article>
          </MotionReveal>

          {/* Right Track: Hackathons & Community Chronicle (5 cols) */}
          <MotionReveal delay={0.08} className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card) sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-royal">
                    {COMMUNITY_TRACK.eyebrow}
                  </span>
                  <IconBox size="sm" tone="blue">
                    <Compass className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </IconBox>
                </div>

                <div>
                  <h3 className="text-xl font-bold tracking-tight text-navy">
                    {COMMUNITY_TRACK.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {COMMUNITY_TRACK.description}
                  </p>
                </div>

                <ol className="divide-y divide-border/80 border-t border-border">
                  {COMMUNITY_TRACK.events.map((event) => (
                    <li
                      key={event.name}
                      className="flex items-start justify-between gap-3 py-3 first:pt-3.5 last:pb-0"
                    >
                      <div className="flex items-start gap-2.5">
                        <Sparkles
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-royal"
                          strokeWidth={1.85}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-semibold text-navy leading-snug">
                            {event.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-secondary">
                            {event.type}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </MotionReveal>
        </div>
      </Container>
    </section>
  );
}

