import Link from "next/link";
import ProgressBar from "./ProgressBar";

interface SubjectCardProps {
  id: string;
  subject: string;
  total: number;
  completed: number;
  inProgress: number;
  percentage: number;
}

const subjectIcons: Record<string, string> = {
  Polity: "🏛️",
  History: "📜",
  Geography: "🌍",
  Economy: "💰",
  Environment: "🌿",
  "Science & Tech": "🔬",
  Ethics: "⚖️",
  Essay: "✍️",
  "MP Specific": "🗺️",
};

const subjectGradients: Record<string, string> = {
  Polity: "from-blue-500/20 to-indigo-500/20 hover:from-blue-500/30 hover:to-indigo-500/30 border-blue-500/20",
  History: "from-amber-500/20 to-orange-500/20 hover:from-amber-500/30 hover:to-orange-500/30 border-amber-500/20",
  Geography: "from-emerald-500/20 to-teal-500/20 hover:from-emerald-500/30 hover:to-teal-500/30 border-emerald-500/20",
  Economy: "from-yellow-500/20 to-amber-500/20 hover:from-yellow-500/30 hover:to-amber-500/30 border-yellow-500/20",
  Environment: "from-green-500/20 to-lime-500/20 hover:from-green-500/30 hover:to-lime-500/30 border-green-500/20",
  "Science & Tech": "from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 border-cyan-500/20",
  Ethics: "from-purple-500/20 to-violet-500/20 hover:from-purple-500/30 hover:to-violet-500/30 border-purple-500/20",
  Essay: "from-pink-500/20 to-rose-500/20 hover:from-pink-500/30 hover:to-rose-500/30 border-pink-500/20",
  "MP Specific": "from-teal-500/20 to-cyan-500/20 hover:from-teal-500/30 hover:to-cyan-500/30 border-teal-500/20",
};

export default function SubjectCard({
  id,
  subject,
  total,
  completed,
  inProgress,
  percentage,
}: SubjectCardProps) {
  const icon = subjectIcons[subject] || "📚";
  const gradient = subjectGradients[subject] || "from-slate-500/20 to-gray-500/20 border-slate-500/20";

  return (
    <Link href={`/subject/${id}`}>
      <div
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} border backdrop-blur-sm p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer`}
      >
        {/* Background decoration */}
        <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors duration-300" />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-3xl mb-2 block">{icon}</span>
              <h3 className="text-lg font-bold text-white">{subject}</h3>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-white">{percentage}%</div>
              <div className="text-xs text-slate-400">complete</div>
            </div>
          </div>

          <ProgressBar percentage={percentage} size="sm" showLabel={false} />

          <div className="flex items-center gap-4 mt-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-slate-400">
                <span className="text-slate-300 font-semibold">{completed}</span> done
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="text-slate-400">
                <span className="text-slate-300 font-semibold">{inProgress}</span> in progress
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-500" />
              <span className="text-slate-400">
                <span className="text-slate-300 font-semibold">{total}</span> total
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
