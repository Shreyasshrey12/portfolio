import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experiences } from '../data/experience'
import { ExperienceTimeline } from '../components/ExperienceTimeline'
import { PageTransition } from '../components/PageTransition'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Experience() {
  useDocumentTitle(
    'Experience | Shreyas D R',
    'Professional experience of Shreyas D R across Data Analytics, Automation, and Embedded Systems.'
  )

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-900">
            <Briefcase className="h-3.5 w-3.5" />
            Career Journey
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Professional Experience
          </h1>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
            Hands-on roles spanning data analytics, business intelligence dashboards,
            workflow automation, and embedded hardware systems.
          </p>
        </motion.div>

        <div className="mt-12">
          <ExperienceTimeline items={experiences} />
        </div>
      </div>
    </PageTransition>
  )
}
