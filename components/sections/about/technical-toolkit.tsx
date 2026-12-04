import { Brain, Database, Layout, Server, Terminal } from "lucide-react";
import { TECHNICAL_TOOLKIT, type ToolkitCategory } from "@/data/about";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { Badge } from "@/components/ui/badge";

function CategoryGlyph({ id }: { id: ToolkitCategory["id"] }) {
  const props = {
    className: "h-4 w-4 text-royal shrink-0",
    strokeWidth: 1.8,
    "aria-hidden": true as const,
  };
  switch (id) {
    case "programming":
      return <Terminal {...props} />;
    case "ai-ml":
      return <Brain {...props} />;
    case "backend":
      return <Server {...props} />;
    case "frontend":
      return <Layout {...props} />;
    case "database-tools":
      return <Database {...props} />;
  }
}

/**
 * "// TECHNICAL TOOLKIT" typographic technology index with zero proficiency bars.
 */
export function TechnicalToolkit() {
  return (
    <div className="space-y-7 border-t border-border pt-12">
      <MotionReveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-royal">
              {"// TECHNICAL TOOLKIT"}
            </span>
            <h3 className="text-2xl font-bold tracking-[-0.025em] text-navy sm:text-[30px]">
              Technologies across my stack.
            </h3>
          </div>
          <p className="text-xs text-secondary">
            Verified tools &amp; frameworks used across projects
          </p>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.05}>
        <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-(--shadow-card) divide-y divide-border">
          {TECHNICAL_TOOLKIT.map((group) => (
            <div
              key={group.id}
              className="flex flex-col lg:flex-row lg:items-center"
            >
              <div className="flex items-center gap-2.5 border-b border-border bg-soft-blue/70 px-5 py-3.5 lg:w-64 lg:shrink-0 lg:border-r lg:border-b-0 lg:px-6 lg:py-5">
                <CategoryGlyph id={group.id} />
                <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                  {group.category}
                </h4>
              </div>

              <div className="flex flex-wrap gap-2 px-5 py-4 lg:px-6 lg:py-5">
                {group.items.map((tech) => (
                  <Badge
                    key={tech}
                    variant="tech"
                    className="bg-white px-3 py-1.5 text-[13px] font-medium text-navy hover:border-sky-ring"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </MotionReveal>
    </div>
  );
}

