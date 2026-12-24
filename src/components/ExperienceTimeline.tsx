import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2 } from 'lucide-react'
import { ExperienceItem } from '../data/experience'

interface ExperienceTimelineProps {
  items: ExperienceItem[]
}

const accentDot: Record<ExperienceItem['accent'], string> = {
  blue: 'bg-blue-500 shadow-[0_0_16px_rgba(59,130,246,0.75)]',
  cyan: 'bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.75)]',
  violet: 'bg-violet-500 shadow-[0_0_16px_rgba(139,92,246,0.75)]',
}

const accentBadge: Record<ExperienceItem['accent'], string> = {
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="relative space-y-8 pl-6 sm:pl-10">
      {/* Vertical timeline spine */}
      <div
        aria-hidden="true"
        className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-blue-500/70 via-cyan-400/50 to-violet-500/20 sm:left-4"
      />

      {items.map((item, index) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45, delay: index * 0.1 }}
          className="relative"
        >
          {/* Timeline node */}
          <span
            aria-hidden="true"
            className={`absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full ring-4 ring-[#05070e] sm:-left-[30px] ${accentDot[item.accent]}`}
          />

          <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm font-medium text-cyan-300">{item.company}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-white">
                  {item.role}
                </h2>
              </div>

              <span
                className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${accentBadge[item.accent]}`}
              >
                {item.type}
              </span>
            </div>

            <ul className="mt-5 space-y-3">
              {item.responsibilities.map((resp) => (
                <li key={resp} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-800/70 pt-4">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  )
}
