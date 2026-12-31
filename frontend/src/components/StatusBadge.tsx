interface StatusBadgeProps {
  status: string;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    critical: "bg-red-500/20 text-red-400 border-red-500/30",
    high: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    low: "bg-green-500/20 text-green-400 border-green-500/30",
    active: "bg-blue-500/20 text-blue-400 border-blue-500/30",
    available: "bg-green-500/20 text-green-400 border-green-500/30",
    pending: "bg-gray-500/20 text-gray-400 border-gray-500/30",
    completed: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    unavailable: "bg-red-500/20 text-red-400 border-red-500/30",
  };

  const key = status.toLowerCase();

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[key] || styles.pending
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;