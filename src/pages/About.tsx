import { motion } from 'framer-motion'
import { Award, Calendar, GraduationCap, Mail, MapPin, User } from 'lucide-react'
import { profile } from '../data/profile'
import { PageTransition } from '../components/PageTransition'
import { ResumeButton } from '../components/ResumeButton'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function About() {
  useDocumentTitle(
    'About Me | Shreyas D R',
    'Learn about Shreyas D R — Electronics and Communication Engineering graduate, Data Analyst, Python & AI/ML Developer.'
  )

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-900">
            <User className="h-3.5 w-3.5" />
            About Me
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Get to Know Me
          </h1>
        </motion.div>

        {/* Intro + Personal Profile */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {profile.aboutIntro.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-slate-300">
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <ResumeButton variant="primary" />
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="font-display text-xl font-semibold text-white">
              Personal Profile
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex flex-col border-b border-slate-800/70 pb-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500">Name</dt>
                <dd className="mt-1 font-medium text-slate-100">{profile.personalInfo.name}</dd>
              </div>
              <div className="flex flex-col border-b border-slate-800/70 pb-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500">Education</dt>
                <dd className="mt-1 font-medium text-slate-100">{profile.personalInfo.education}</dd>
              </div>
              <div className="flex flex-col border-b border-slate-800/70 pb-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500">College</dt>
                <dd className="mt-1 font-medium text-slate-100">{profile.personalInfo.college}</dd>
              </div>
              <div className="flex flex-col border-b border-slate-800/70 pb-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500">Graduation</dt>
                <dd className="mt-1 font-medium text-cyan-300">{profile.personalInfo.graduation}</dd>
              </div>
              <div className="flex flex-col border-b border-slate-800/70 pb-3">
                <dt className="text-xs uppercase tracking-wider text-slate-500">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${profile.personalInfo.email}`}
                    className="inline-flex items-center gap-1.5 font-medium text-cyan-300 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {profile.personalInfo.email}
                  </a>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="text-xs uppercase tracking-wider text-slate-500">Location</dt>
                <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-slate-100">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  {profile.personalInfo.location}
                </dd>
              </div>
            </dl>
          </motion.aside>
        </div>

        {/* Education Timeline */}
        <section className="mt-16">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-6 w-6 text-slate-950" />
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
              Education Timeline
            </h2>
          </div>

          <div className="relative mt-8 space-y-6 pl-6 sm:pl-10">
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-gradient-to-b from-blue-500 via-cyan-400 to-violet-500/30 sm:left-4"
            />
            {profile.educationTimeline.map((edu, idx) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 h-3.5 w-3.5 rounded-full bg-cyan-400 ring-4 ring-[#05070e] shadow-[0_0_14px_rgba(34,211,238,0.7)] sm:-left-[30px]"
                />
                <div className="glass-card glass-card-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {edu.institution}
                      </h3>
                      <p className="mt-1 text-sm text-slate-300">{edu.program}</p>
                    </div>
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
                      {edu.score}
                    </span>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    <span>{edu.period}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-16">
          <div className="flex items-center gap-2.5">
            <Award className="h-6 w-6 text-slate-950" />
            <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
              Certifications
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {profile.certifications.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="glass-card glass-card-hover flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-400">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
