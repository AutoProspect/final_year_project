import { ArrowRight } from "lucide-react";

const steps = [
  { label: "Prospecting", sublabel: "JSON", color: "bg-primary" },
  { label: "Outreach", sublabel: "Email", color: "bg-warning" },
  { label: "Follow-up", sublabel: "Action", color: "bg-muted-foreground" },
];

const PipelineFlow = () => {
  return (
    <section className="rounded-lg border border-border bg-card shadow-card">
      <div className="px-6 py-5">
        <p className="mb-5 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Agent Pipeline
        </p>
        <div className="flex items-center justify-center gap-2">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex h-10 items-center rounded-lg px-5 text-sm font-medium text-primary-foreground ${step.color}`}
                >
                  {step.label}
                </div>
                <span className="text-xs text-muted-foreground">
                  {step.sublabel}
                </span>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PipelineFlow;
