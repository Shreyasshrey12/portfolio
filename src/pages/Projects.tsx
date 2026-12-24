import { useState } from 'react'
import { motion } from 'framer-motion'
import { FolderGit2 } from 'lucide-react'
import { PROJECT_CATEGORIES, ProjectCategory, projects } from '../data/projects'
import { PageTransition } from '../components/PageTransition'
import { ProjectCard } from '../components/ProjectCard'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Projects() {
  useDocumentTitle(
    'Projects | Shreyas D R',
    'Explore projects by Shreyas D R in Computer Vision, Data Analytics, Business Intelligence, and Embedded Systems.'
  )

  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All Projects')

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-900">
            <FolderGit2 className="h-3.5 w-3.5" />
            Portfolio Gallery
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Projects
          </h1>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-900">
            Selected work across Computer Vision, Data Analytics, Business Intelligence,
            and Embedded Robotics.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 text-white shadow-md shadow-blue-500/20'
                    : 'glass-card text-slate-300 hover:border-cyan-500/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
