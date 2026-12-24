import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  Briefcase,
  Calendar,
  Code2,
  Cpu,
  Eye,
  FolderGit2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { PageTransition } from '../components/PageTransition'
import { ProjectCard } from '../components/ProjectCard'
import { ResumeButton } from '../components/ResumeButton'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const focusAreas = [
  {
    title: 'Data Analytics & Business Intelligence',
    description:
      'Cleaning, modeling, and analyzing datasets with Python, SQL, Excel, and Power BI to uncover trends and build interactive KPI dashboards.',
    icon: BarChart3,
    accent: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  },
  {
    title: 'AI/ML & Computer Vision',
    description:
      'Building intelligent visual detection and tracking solutions using YOLOv8, OpenCV, PyTorch, and deep learning techniques.',
    icon: Eye,
    accent: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  },
  {
    title: 'Python Development & Automation',
    description:
      'Writing clean Python scripts with Pandas and NumPy to automate reporting workflows, data collection, and analytical pipelines.',
    icon: Terminal,
    accent: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
  },
]

const highlights = [
  { label: 'Professional Experiences', value: '3', icon: Briefcase },
  { label: 'Featured Projects', value: '4', icon: FolderGit2 },
  { label: 'B.E. in ECE', value: 'ECE', icon: GraduationCap },
  { label: 'Graduate', value: '2025', icon: Calendar },
]

const coreStack = [
  'Python',
  'Pandas',
  'NumPy',
  'SQL (MySQL)',
  'Power BI',
  'YOLOv8',
  'OpenCV',
  'PyTorch',
]

export function Home() {
  useDocumentTitle(
    'Shreyas D R | Data Analyst, Python & AI/ML Developer',
    'Portfolio of Shreyas D R — Data Analyst, Python Developer, AI/ML Enthusiast, and Computer Vision Developer.'
  )

  const [titleIndex, setTitleIndex] = useState(0)
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % profile.titles.length)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/60">
        {/* Subtle Ambient Background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="bg-grid-pattern absolute inset-0 opacity-30" />
          <div className="absolute -left-24 top-8 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
          <div className="absolute right-0 top-16 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-violet-600/10 blur-[130px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
              >
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Available for Opportunities</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
              </motion.h1>

              {/* Animated Role Titles */}
              <div className="mt-4 flex h-10 items-center overflow-hidden sm:h-12">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={profile.titles[titleIndex]}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.35 }}
                    className="font-display text-xl font-semibold text-cyan-300 sm:text-2xl"
                  >
                    {profile.titles[titleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
              >
                {profile.heroIntro}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/about"
                  className="glass-card inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <span>More About Me</span>
                </Link>

                <ResumeButton variant="secondary" />
              </motion.div>

              {/* Social / Direct Links */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="mt-7 flex flex-wrap items-center gap-6 text-sm text-slate-400"
              >
                <a
                  href={profile.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profile.personalInfo.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>{profile.personalInfo.email}</span>
                </a>
              </motion.div>
            </div>

            {/* Right Visual: Executive Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-500/15 blur-3xl"
                />

                {/* Profile Header */}
                <div className="relative flex items-center gap-4 border-b border-slate-800/80 pb-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-blue-600/25 via-cyan-500/20 to-violet-600/25 font-display text-xl font-bold tracking-wider text-white shadow-inner">
                    SDR
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg font-bold text-white">
                      {profile.name}
                    </h2>
                    <p className="text-xs font-medium text-cyan-300">
                      B.E. in ECE • July 2025 Graduate
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{profile.personalInfo.location}</span>
                    </p>
                  </div>
                </div>

                {/* Role & Focus Matrix */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                      <BarChart3 className="h-3.5 w-3.5" />
                      <span>Analytics &amp; BI</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      EDA, KPI Dashboards, Modeling
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                      <BrainCircuit className="h-3.5 w-3.5" />
                      <span>AI &amp; Vision</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Object Detection &amp; Tracking
                    </p>
                  </div>
                </div>

                {/* Core Stack Pills */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium uppercase tracking-wider text-slate-300">
                      <Code2 className="h-3.5 w-3.5 text-cyan-400" />
                      Core Technologies
                    </span>
                    <Link to="/skills" className="text-cyan-300 hover:underline">
                      All skills →
                    </Link>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {coreStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Career Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {highlights.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="glass-card flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-cyan-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                    {item.value}
                  </div>
                  <p className="text-xs font-medium text-slate-400">
                    {item.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* What I Do */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-400">
              <Sparkles className="h-3.5 w-3.5" />
              What I Do
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Core Focus Areas
            </h2>
          </div>
          <Link
            to="/skills"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            <span>Explore Technical Skills</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {focusAreas.map((area, idx) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${area.accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {area.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {area.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400">
              <Cpu className="h-3.5 w-3.5" />
              Selected Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl"
          />
          <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-300">
                <GraduationCap className="h-4 w-4" />
                <span>2025 ECE Graduate • Open to Opportunities</span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                Looking for a Data Analyst or Python &amp; AI/ML Developer?
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Let&apos;s discuss how my analytical mindset and technical skills can add value to your team.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
            >
              <span>Get in Touch</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
