import { Mail, Sparkles } from "lucide-react";

const OutreachPreview = () => {
  return (
    <section className="rounded-lg border border-border bg-card shadow-card">
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-warning/10">
            <Mail className="h-3.5 w-3.5 text-warning" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">
            Outreach Agent – Personalized Email Preview
          </h2>
          <span className="ml-2 rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning">
            In Development
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="rounded-lg border border-border bg-muted/30 p-5">
          <div className="mb-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-medium">To:</span>
              <span>clinic@smilecare.in</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-foreground">
              <span className="text-muted-foreground">Subject:</span>
              Congrats on the new SmileCare branch 🎉
            </div>
          </div>

          <div className="space-y-3 text-sm leading-relaxed text-foreground">
            <p>Hi Dr. Sharma,</p>
            <p>
              I noticed that{" "}
              <span className="rounded bg-info/10 px-1 py-0.5 text-info">
                SmileCare Dental
              </span>{" "}
              recently{" "}
              <span className="rounded bg-info/10 px-1 py-0.5 text-info">
                opened a new branch in Koramangala
              </span>
              — congratulations on the expansion!
            </p>
            <p>
              With your growth, managing patient scheduling and follow-ups
              across multiple locations can get complex. Our AI-powered platform
              helps dental clinics like yours automate outreach and streamline
              patient acquisition.
            </p>
            <p>Would you be open to a quick 15-minute call this week?</p>
            <p className="text-muted-foreground">
              Best regards,
              <br />
              AI SDR Agent
            </p>
          </div>

          <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>AI-personalized using clinic expansion data</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OutreachPreview;
