import { CheckCircle, Calendar, Mail, MessageSquare } from "lucide-react";

const FollowUpSection = () => {
  return (
    <section className="rounded-lg border border-border bg-card shadow-card">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-muted">
            <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">
            Follow-up & Scheduling Agent
          </h2>
          <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
            Planned
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          {/* Incoming message */}
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
              DS
            </div>
            <div className="rounded-lg rounded-tl-none border border-border bg-muted/50 px-4 py-3">
              <p className="text-sm text-foreground">
                "Sounds interesting, can we schedule a call next week?"
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Dr. Sharma · SmileCare Dental
              </p>
            </div>
          </div>

          {/* Intent detection */}
          <div className="flex items-center gap-2 rounded-lg border border-success/20 bg-success/5 px-4 py-2.5">
            <CheckCircle className="h-4 w-4 text-success" />
            <span className="text-sm font-medium text-success">
              Detected Intent: Interested
            </span>
          </div>

          {/* Actions taken */}
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Actions Taken
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 text-sm text-foreground">
                <Calendar className="h-4 w-4 text-primary" />
                <span>Meeting scheduled for next Tuesday, 10:00 AM IST</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span>Calendar invite sent to clinic@smilecare.in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FollowUpSection;
