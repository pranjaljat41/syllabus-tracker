interface ProgressBarProps {
  percentage: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({
  percentage,
  size = "md",
  showLabel = true,
  className = "",
}: ProgressBarProps) {
  const heightMap = { sm: "h-2", md: "h-3", lg: "h-5" };
  const height = heightMap[size];

  const getColor = () => {
    if (percentage >= 80) return "from-emerald-500 to-green-400";
    if (percentage >= 50) return "from-amber-500 to-yellow-400";
    if (percentage >= 20) return "from-orange-500 to-amber-400";
    return "from-red-500 to-rose-400";
  };

  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs font-medium text-slate-400">Progress</span>
          <span className="text-xs font-bold text-slate-300">{percentage}%</span>
        </div>
      )}
      <div className={`w-full ${height} bg-slate-700/50 rounded-full overflow-hidden`}>
        <div
          className={`${height} bg-gradient-to-r ${getColor()} rounded-full transition-all duration-700 ease-out shadow-sm`}
          style={{ width: `${Math.max(percentage, 0)}%` }}
        />
      </div>
    </div>
  );
}
