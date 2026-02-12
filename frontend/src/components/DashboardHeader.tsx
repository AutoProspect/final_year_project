import StatusBadge from "./StatusBadge";

const DashboardHeader = () => {
  return (
    <header className="border-b border-border bg-card px-6 py-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              AI-Powered SDR Platform for Dental Clinics
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Multi-Agent Sales Orchestration System
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusBadge label="Prospecting Agent" status="active" />
            <StatusBadge label="Outreach Agent" status="development" />
            <StatusBadge label="Follow-up Agent" status="planned" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
