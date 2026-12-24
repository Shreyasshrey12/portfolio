import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Github } from 'lucide-react'
import { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

interface ProjectCardProps {
  project: Project
  index?: number
}

const categoryBadgeStyles: Record<Project['category'], string> = {
  'AI/ML & Computer Vision': 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  'Data Analytics': 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  'Embedded Systems': 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
    >
      <Link to={`/projects/${project.slug}`} className="relative block overflow-hidden">
        <ProjectVisual
          type={project.visualType}
          title={project.title}
          className="h-48 w-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3.5 top-3.5">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium backdrop-blur-md ${categoryBadgeStyles[project.category]}`}
          >
            {project.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-300">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3 border-t border-slate-800/80 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600/90 to-cyan-500/90 px-4 py-2.5 text-sm font-medium text-white transition-all hover:from-blue-500 hover:to-cyan-400"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
