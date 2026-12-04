import { VERIFIED_TESTIMONIALS } from "@/data/testimonials";
import { Container } from "@/components/shared/container";

/**
 * SECTION 09 — Testimonials / Professional Recognition
 * Strictly stays hidden unless genuine verified quotations exist in data/testimonials.ts.
 */
export function TestimonialsSection() {
  if (VERIFIED_TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Professional Recognition and Testimonials"
      className="border-t border-border bg-[#FAFBFD] py-16 sm:py-20"
    >
      <Container className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {VERIFIED_TESTIMONIALS.map((item) => (
          <blockquote
            key={item.id}
            className="rounded-2xl border border-border bg-white p-6 shadow-(--shadow-card)"
          >
            <p className="text-[15px] leading-relaxed text-body">
              &ldquo;{item.quote}&rdquo;
            </p>
            <footer className="mt-4 text-xs font-semibold text-navy">
              {item.author} &middot;{" "}
              <span className="text-secondary">
                {item.role}, {item.organization}
              </span>
            </footer>
          </blockquote>
        ))}
      </Container>
    </section>
  );
}

