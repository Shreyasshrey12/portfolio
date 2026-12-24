import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Github,
  Image as ImageIcon,
  Layers,
  Target,
} from 'lucide-react'
import { Project, projects } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

interface ProjectDetailsProps {
  project: Project
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  const currentIndex = projects.findIndex((p) => p.slug === project.slug)
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1]
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Back to Projects */}
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4 text-cyan-400" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-4"
      >
        <span className="inline-flex items-center rounded-full border border-slate-950/20 bg-slate-950/90 px-3.5 py-1 text-xs font-medium text-cyan-300">
          {project.category}
        </span>

        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-base font-medium leading-relaxed text-slate-900 sm:text-lg">
          {project.description}
        </p>
      </motion.div>

      {/* Hero Visual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="glass-card mt-8 overflow-hidden rounded-2xl"
      >
        <ProjectVisual
          type={project.visualType}
          title={project.title}
          className="h-64 w-full sm:h-80"
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Overview */}
          <section className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-cyan-300">
              <Layers className="h-5 w-5" />
              <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.overview}
            </p>
          </section>

          {/* Problem Statement */}
          <section className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-violet-300">
              <Target className="h-5 w-5" />
              <h2 className="font-display text-xl font-semibold text-white">
                Problem Statement
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.problemStatement}
            </p>
          </section>

          {/* Implementation Details */}
          <section className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-blue-300">
              <Code2 className="h-5 w-5" />
              <h2 className="font-display text-xl font-semibold text-white">
                Implementation Details
              </h2>
            </div>
            <ul className="mt-4 space-y-3">
              {project.implementationDetails.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm text-slate-300 sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Screenshot Placeholders */}
          <section className="glass-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-cyan-300">
              <ImageIcon className="h-5 w-5" />
              <h2 className="font-display text-xl font-semibold text-white">
                Project Screenshots &amp; Media
              </h2>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.label}
                  className="flex flex-col justify-between rounded-xl border border-dashed border-slate-700/80 bg-slate-950/60 p-4"
                >
                  <div className="flex h-28 items-center justify-center rounded-lg bg-slate-900/70 text-slate-500">
                    <ImageIcon className="h-8 w-8 opacity-50" />
                  </div>
                  <div className="mt-3">
                    <p className="text-sm font-medium text-slate-200">{shot.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {shot.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Technologies Used */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Technologies Used
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-cyan-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project Links */}
          <div className="glass-card rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-white">
              Project Links
            </h2>
            <div className="mt-4 space-y-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-700"
                >
                  <Github className="h-4 w-4" />
                  <span>View Source on GitHub</span>
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-900/50 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <Github className="h-4 w-4 text-slate-500" />
                    <span>GitHub Repository</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Repository link not yet configured.
                  </p>
                </div>
              )}

              {project.liveDemoUrl ? (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2.5 text-sm font-medium text-white transition-all hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Demo</span>
                </a>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-900/50 p-3.5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                    <ExternalLink className="h-4 w-4 text-slate-500" />
                    <span>Live Demo</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    Live demo link not yet configured.
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Project pagination"
        className="mt-12 grid gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2"
      >
        <Link
          to={`/projects/${prevProject.slug}`}
          className="glass-card glass-card-hover group flex items-center gap-4 rounded-2xl p-5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-colors group-hover:border-cyan-500/40 group-hover:text-cyan-300">
            <ArrowLeft className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs uppercase tracking-wider text-slate-500">Previous Project</p>
            <p className="truncate font-display text-base font-semibold text-white group-hover:text-cyan-300">
              {prevProject.title}
            </p>
          </div>
        </Link>

        <Link
          to={`/projects/${nextProject.slug}`}
          className="glass-card glass-card-hover group flex items-center justify-between gap-4 rounded-2xl p-5 text-right"
        >
          <div className="min-w-0 flex-1">
            <p className="text-xs uppercase tracking-wider text-slate-500">Next Project</p>
            <p className="truncate font-display text-base font-semibold text-white group-hover:text-cyan-300">
              {nextProject.title}
            </p>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-colors group-hover:border-cyan-500/40 group-hover:text-cyan-300">
            <ArrowRight className="h-5 w-5" />
          </div>
        </Link>
      </nav>
    </div>
  )
}
