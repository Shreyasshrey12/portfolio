import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu } from 'lucide-react'
import { skillCategories } from '../data/skills'
import { PageTransition } from '../components/PageTransition'
import { SkillCard } from '../components/SkillCard'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Skills() {
  useDocumentTitle(
    'Technical Skills | Shreyas D R',
    'Technical and soft skills of Shreyas D R in AI/ML, Computer Vision, Python, Data Analytics, BI, and Databases.'
  )

  const [activeFilter, setActiveFilter] = useState<string>('all')

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === activeFilter)

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-900">
            <Cpu className="h-3.5 w-3.5" />
            Capabilities
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Technical Skills
          </h1>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
            Core competencies across AI/ML, Computer Vision, Python development,
            Data Analytics, Business Intelligence, and foundational data engineering.
          </p>
        </motion.div>

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          <button
            role="tab"
            aria-selected={activeFilter === 'all'}
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-md shadow-blue-500/20'
                : 'glass-card text-slate-300 hover:border-cyan-500/40 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeFilter === cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                activeFilter === cat.id
                  ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-md shadow-blue-500/20'
                  : 'glass-card text-slate-300 hover:border-cyan-500/40 hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
