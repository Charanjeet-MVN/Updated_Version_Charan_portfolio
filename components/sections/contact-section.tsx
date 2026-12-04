"use client";

import * as React from "react";
import { Download, Mail, Send } from "lucide-react";
import {
  RESUME_CONFIG,
  SITE_IDENTITY,
  SOCIAL_LINKS,
  type SocialLinkItem,
} from "@/data/site";
import { Container } from "@/components/shared/container";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Button, ButtonLink } from "@/components/ui/button";

const OPPORTUNITY_TYPES = [
  "AI/ML Engineering",
  "Applied AI Research",
  "Software / Full-Stack Engineering",
  "Project Collaboration",
] as const;

function GitHubGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function SocialGlyph({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "github":
      return <GitHubGlyph />;
    case "linkedin":
      return <LinkedInGlyph />;
    case "email":
      return <Mail className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
  }
}

/**
 * SECTION 11 — Contact / Let's Build Something
 * Editorial closing section with direct channels and a mailto-backed inquiry form.
 */
export function ContactSection() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [opportunity, setOpportunity] = React.useState<string>(
    OPPORTUNITY_TYPES[0]
  );
  const [message, setMessage] = React.useState("");
  const [feedback, setFeedback] = React.useState<string | null>(null);

  const emailLink = SOCIAL_LINKS.find((item) => item.id === "email")?.href ?? null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFeedback("Please fill in your name, email, and message.");
      return;
    }

    if (emailLink && emailLink.startsWith("mailto:")) {
      const recipient = emailLink.replace("mailto:", "");
      const subject = encodeURIComponent(
        `[${opportunity}] Portfolio Inquiry from ${name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${email.trim()}\nOpportunity: ${opportunity}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
      setFeedback("Opening your email client with the composed message.");
      return;
    }

    setFeedback(
      "Message validated locally. Configure your email destination in data/site.ts to launch mailto directly."
    );
  };

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="scroll-mt-24 border-t border-border bg-white py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <MotionReveal>
          <div className="overflow-hidden rounded-2xl border border-border-blue bg-[linear-gradient(135deg,#FFFFFF_0%,#F4F7FC_100%)] p-6 shadow-(--shadow-card) sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Editorial CTA & Direct Links */}
              <div className="flex flex-col justify-between gap-8 lg:col-span-5">
                <div className="space-y-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
                    {"// CONTACT"}
                  </span>
                  <h2 className="text-3xl font-bold tracking-[-0.03em] text-navy sm:text-4xl leading-[1.1]">
                    Have an interesting problem?{" "}
                    <span className="text-royal">
                      Let&apos;s engineer a solution.
                    </span>
                  </h2>
                  <p className="text-[15px] leading-[1.7] text-body">
                    Open to AI/ML engineering roles, applied research
                    collaborations, and software engineering opportunities with{" "}
                    <span className="font-semibold text-navy">
                      {SITE_IDENTITY.name}
                    </span>
                    .
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-secondary">
                    Direct Channels
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {SOCIAL_LINKS.map((item) => {
                      const isEmail = item.href.startsWith("mailto:");
                      return (
                        <a
                          key={item.id}
                          href={item.href}
                          target={isEmail ? undefined : "_blank"}
                          rel={isEmail ? undefined : "noopener noreferrer"}
                          aria-label={item.ariaLabel}
                          className="inline-flex items-center gap-2 rounded-xl border border-border-blue bg-white px-4 py-2.5 text-xs font-semibold text-royal shadow-2xs transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-sky-ring hover:bg-accent-tint hover:text-royal-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
                        >
                          <SocialGlyph id={item.id} />
                          <span>{item.label}</span>
                        </a>
                      );
                    })}
                  </div>

                  {RESUME_CONFIG.href ? (
                    <ButtonLink
                      href={RESUME_CONFIG.href}
                      download={RESUME_CONFIG.downloadFilename}
                      variant="outline-pill"
                      size="sm"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{RESUME_CONFIG.downloadLabel}</span>
                    </ButtonLink>
                  ) : (
                    <Button
                      variant="outline-pill"
                      size="sm"
                      className="cursor-default"
                      aria-disabled="true"
                      title="Add public/resume.pdf and update RESUME_CONFIG.href"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{RESUME_CONFIG.downloadLabel}</span>
                    </Button>
                  )}
                </div>
              </div>

              {/* Right Inquiry Composer */}
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 rounded-xl border border-border bg-white p-6 shadow-2xs sm:p-7 lg:col-span-7"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-navy"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="h-11 w-full rounded-xl border border-border bg-soft-blue/40 px-3.5 text-sm text-navy placeholder:text-muted focus:border-royal focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-navy"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organization.com"
                      className="h-11 w-full rounded-xl border border-border bg-soft-blue/40 px-3.5 text-sm text-navy placeholder:text-muted focus:border-royal focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-navy">
                    Opportunity Type
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {OPPORTUNITY_TYPES.map((type) => {
                      const active = opportunity === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOpportunity(type)}
                          className={
                            active
                              ? "rounded-full border border-royal bg-accent-tint px-3.5 py-1.5 text-xs font-semibold text-royal cursor-pointer"
                              : "rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-secondary transition-colors hover:border-sky-ring hover:text-navy cursor-pointer"
                          }
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-navy"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a role, research problem, or engineering collaboration..."
                    className="w-full rounded-xl border border-border bg-soft-blue/40 p-3.5 text-sm text-navy placeholder:text-muted focus:border-royal focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Button type="submit" variant="primary" size="md">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </Button>

                  {feedback && (
                    <p
                      role="status"
                      className="text-xs font-medium text-royal"
                    >
                      {feedback}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </section>
  );
}
