import { motion } from 'framer-motion'
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Sparkles,
  LucideIcon,
} from 'lucide-react'
import { SkillCategory } from '../data/skills'

interface SkillCardProps {
  category: SkillCategory
  index: number
}

const iconMap: Record<string, LucideIcon> = {
  'ai-ml-cv': BrainCircuit,
  'programming-frameworks': Code2,
  'data-analytics-bi': BarChart3,
  'technical-knowledge': Database,
  'soft-skills': Sparkles,
}

const accentMap: Record<SkillCategory['accent'], string> = {
  cyan: 'from-cyan-500/20 to-blue-500/10 text-cyan-300 border-cyan-500/30',
  blue: 'from-blue-500/20 to-indigo-500/10 text-blue-300 border-blue-500/30',
  violet: 'from-violet-500/20 to-purple-500/10 text-violet-300 border-violet-500/30',
  indigo: 'from-indigo-500/20 to-blue-500/10 text-indigo-300 border-indigo-500/30',
  emerald: 'from-emerald-500/20 to-cyan-500/10 text-emerald-300 border-emerald-500/30',
}

export function SkillCard({ category, index }: SkillCardProps) {
  const Icon = iconMap[category.id] || Code2

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
    >
      <div className="flex items-start gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accentMap[category.accent]}`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold text-white">
            {category.title}
          </h2>
          <p className="mt-1 text-sm text-slate-400">{category.subtitle}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {category.skills.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-cyan-200"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.section>
  )
}
