import { Project } from '../data/projects'

interface ProjectVisualProps {
  type: Project['visualType']
  title: string
  className?: string
}

export function ProjectVisual({ type, title, className = 'h-48' }: ProjectVisualProps) {
  if (type === 'vision') {
    return (
      <div
        aria-label={`${title} illustration`}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#081526] to-[#0c1a33] ${className}`}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-500/20 blur-2xl" />
        <div className="absolute -left-8 -bottom-8 h-32 w-32 rounded-full bg-blue-600/20 blur-2xl" />
        <svg viewBox="0 0 360 180" className="relative h-full w-full p-4" fill="none">
          <rect x="28" y="24" width="304" height="132" rx="12" stroke="#1e293b" strokeWidth="1.5" fill="#070d1a" fillOpacity="0.8" />
          <line x1="28" y1="126" x2="332" y2="126" stroke="#1e293b" strokeWidth="1.5" strokeDasharray="6 6" />
          {/* Bounding Box 1 */}
          <rect x="64" y="54" width="96" height="58" rx="6" stroke="#22d3ee" strokeWidth="2" fill="#22d3ee" fillOpacity="0.08" />
          <rect x="64" y="42" width="54" height="12" rx="3" fill="#22d3ee" />
          <text x="69" y="51" fill="#020617" fontSize="8" fontWeight="700" fontFamily="monospace">VEHICLE</text>
          {/* Bounding Box 2 */}
          <rect x="192" y="62" width="84" height="52" rx="6" stroke="#8b5cf6" strokeWidth="2" fill="#8b5cf6" fillOpacity="0.1" />
          <rect x="192" y="50" width="58" height="12" rx="3" fill="#8b5cf6" />
          <text x="197" y="59" fill="#ffffff" fontSize="8" fontWeight="700" fontFamily="monospace">TRACKING</text>
          {/* Scanline */}
          <line x1="36" y1="88" x2="324" y2="88" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="168" cy="84" r="10" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="168" cy="84" r="3" fill="#f43f5e" />
        </svg>
      </div>
    )
  }

  if (type === 'analytics') {
    return (
      <div
        aria-label={`${title} illustration`}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#0b132b] to-[#131936] ${className}`}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute right-4 top-4 h-28 w-28 rounded-full bg-blue-500/20 blur-2xl" />
        <svg viewBox="0 0 360 180" className="relative h-full w-full p-4" fill="none">
          <rect x="28" y="22" width="304" height="136" rx="12" stroke="#1e293b" strokeWidth="1.5" fill="#070d1a" fillOpacity="0.85" />
          {/* Bars */}
          <rect x="58" y="96" width="24" height="40" rx="4" fill="#3b82f6" fillOpacity="0.55" />
          <rect x="96" y="76" width="24" height="60" rx="4" fill="#3b82f6" fillOpacity="0.75" />
          <rect x="134" y="88" width="24" height="48" rx="4" fill="#06b6d4" fillOpacity="0.7" />
          <rect x="172" y="54" width="24" height="82" rx="4" fill="#22d3ee" fillOpacity="0.85" />
          <rect x="210" y="68" width="24" height="68" rx="4" fill="#8b5cf6" fillOpacity="0.75" />
          <rect x="248" y="44" width="24" height="92" rx="4" fill="#a78bfa" fillOpacity="0.9" />
          <rect x="286" y="62" width="24" height="74" rx="4" fill="#38bdf8" fillOpacity="0.8" />
          {/* Trend Line */}
          <path d="M70 86 L108 66 L146 78 L184 46 L222 58 L260 36 L298 52" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="184" cy="46" r="4" fill="#22d3ee" />
          <circle cx="260" cy="36" r="4" fill="#a78bfa" />
        </svg>
      </div>
    )
  }

  if (type === 'dashboard') {
    return (
      <div
        aria-label={`${title} illustration`}
        className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#120e29] to-[#1a1338] ${className}`}
      >
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute left-6 top-6 h-28 w-28 rounded-full bg-violet-500/25 blur-2xl" />
        <svg viewBox="0 0 360 180" className="relative h-full w-full p-4" fill="none">
          <rect x="24" y="20" width="312" height="140" rx="12" stroke="#1e293b" strokeWidth="1.5" fill="#080b18" fillOpacity="0.85" />
          {/* Top KPI cards */}
          <rect x="38" y="34" width="88" height="32" rx="6" fill="#111827" stroke="#334155" strokeWidth="1" />
          <rect x="46" y="42" width="34" height="5" rx="2.5" fill="#64748b" />
          <rect x="46" y="52" width="56" height="7" rx="3" fill="#38bdf8" />

          <rect x="136" y="34" width="88" height="32" rx="6" fill="#111827" stroke="#334155" strokeWidth="1" />
          <rect x="144" y="42" width="38" height="5" rx="2.5" fill="#64748b" />
          <rect x="144" y="52" width="52" height="7" rx="3" fill="#a78bfa" />

          <rect x="234" y="34" width="88" height="32" rx="6" fill="#111827" stroke="#334155" strokeWidth="1" />
          <rect x="242" y="42" width="30" height="5" rx="2.5" fill="#64748b" />
          <rect x="242" y="52" width="60" height="7" rx="3" fill="#22d3ee" />

          {/* Bottom Panels */}
          <rect x="38" y="76" width="176" height="70" rx="8" fill="#0f172a" stroke="#1e293b" />
          <path d="M52 132 C80 120, 102 95, 132 108 C158 118, 178 86, 200 92" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M52 132 C80 120, 102 95, 132 108 C158 118, 178 86, 200 92 L200 138 L52 138 Z" fill="#8b5cf6" fillOpacity="0.15" />

          {/* Donut */}
          <rect x="224" y="76" width="98" height="70" rx="8" fill="#0f172a" stroke="#1e293b" />
          <circle cx="273" cy="111" r="20" stroke="#1e293b" strokeWidth="7" />
          <circle cx="273" cy="111" r="20" stroke="#22d3ee" strokeWidth="7" strokeDasharray="75 125" strokeLinecap="round" />
          <circle cx="273" cy="111" r="20" stroke="#a78bfa" strokeWidth="7" strokeDasharray="35 125" strokeDashoffset="-80" strokeLinecap="round" />
        </svg>
      </div>
    )
  }

  return (
    <div
      aria-label={`${title} illustration`}
      className={`relative overflow-hidden bg-gradient-to-br from-slate-950 via-[#071c1e] to-[#0b232a] ${className}`}
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute right-8 bottom-4 h-28 w-28 rounded-full bg-emerald-500/20 blur-2xl" />
      <svg viewBox="0 0 360 180" className="relative h-full w-full p-4" fill="none">
        <rect x="28" y="22" width="304" height="136" rx="12" stroke="#1e293b" strokeWidth="1.5" fill="#070d1a" fillOpacity="0.85" />
        {/* Ultrasonic Waves */}
        <path d="M196 66 C214 78, 214 102, 196 114" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
        <path d="M214 54 C238 72, 238 108, 214 126" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.7" />
        <path d="M232 42 C262 66, 262 114, 232 138" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
        {/* Robot Chassis */}
        <rect x="78" y="64" width="102" height="52" rx="10" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
        <circle cx="104" cy="122" r="10" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
        <circle cx="154" cy="122" r="10" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
        {/* Sensor eyes */}
        <circle cx="164" cy="82" r="5" fill="#22d3ee" />
        <circle cx="164" cy="98" r="5" fill="#22d3ee" />
        {/* Obstacle */}
        <rect x="278" y="56" width="24" height="68" rx="6" fill="#f43f5e" fillOpacity="0.2" stroke="#f43f5e" strokeWidth="1.5" />
      </svg>
    </div>
  )
}
