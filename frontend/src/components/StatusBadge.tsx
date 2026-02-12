interface StatusBadgeProps {
  label: string;
  status: "active" | "development" | "planned";
}

const statusStyles = {
  active: "bg-success/10 text-success border-success/20",
  development: "bg-warning/10 text-warning border-warning/20",
  planned: "bg-muted text-muted-foreground border-border",
};

const statusLabels = {
  active: "Active",
  development: "In Development",
  planned: "Planned",
};

const StatusBadge = ({ label, status }: StatusBadgeProps) => {
  return (
    <div className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            status === "active"
              ? "bg-success animate-pulse-soft"
              : status === "development"
              ? "bg-warning"
              : "bg-muted-foreground"
          }`}
        />
        {statusLabels[status]}
      </span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
};

export default StatusBadge;
