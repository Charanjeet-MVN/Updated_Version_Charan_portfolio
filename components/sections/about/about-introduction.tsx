import { ABOUT_OPENING, WHO_I_AM_CONTENT } from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";

/**
 * Editorial opening ("ABOUT / 01") paired with the asymmetric "// WHO I AM" narrative.
 */
export function AboutIntroduction() {
  return (
    <div className="space-y-12">
      {/* Section Opening: ABOUT / 01 */}
      <MotionReveal className="space-y-6">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[2px] w-7 rounded-full bg-royal" />
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-royal">
            {ABOUT_OPENING.identifier}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="text-4xl font-bold tracking-[-0.035em] text-navy leading-[1.04] sm:text-5xl lg:col-span-7 lg:text-[54px]">
            {ABOUT_OPENING.headingLead}{" "}
            <span className="text-royal">{ABOUT_OPENING.headingAccent}</span>
          </h2>

          <p className="border-l-2 border-royal pl-4 text-base font-semibold leading-snug text-navy sm:text-lg lg:col-span-5">
            {ABOUT_OPENING.supportingStatement}
          </p>
        </div>

        <p className="max-w-3xl text-base leading-relaxed text-body sm:text-[17px]">
          {ABOUT_OPENING.introLine}
        </p>
      </MotionReveal>

      {/* // WHO I AM — Two-Column Editorial Spread */}
      <MotionReveal delay={0.04}>
        <div className="grid grid-cols-1 gap-6 border-t border-border pt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {WHO_I_AM_CONTENT.label}
            </span>
          </div>

          <div className="space-y-4 lg:col-span-8">
            {WHO_I_AM_CONTENT.paragraphs.map((item, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.78] text-body sm:text-[16.5px]"
              >
                {item.before}
                <span className="font-semibold text-royal">{item.highlight}</span>
                {item.middle}
                {item.highlightTwo && (
                  <span className="font-semibold text-royal">
                    {item.highlightTwo}
                  </span>
                )}
                {item.after}
              </p>
            ))}
          </div>
        </div>
      </MotionReveal>
    </div>
  );
}

