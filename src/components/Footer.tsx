import { Link } from 'react-router-dom'
import { ArrowUp, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile } from '../data/profile'
import { ResumeButton } from './ResumeButton'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-slate-800/80 bg-[#04060c]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-wider text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 text-xs font-bold text-slate-950">
                SD
              </span>
              <span className="tracking-[0.14em]">SHREYAS D R</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Data Analyst, Python Developer, AI/ML Enthusiast, and Computer Vision Developer
              transforming raw data into meaningful insights and intelligent applications.
            </p>
            <ResumeButton variant="secondary" className="px-4 py-2 text-xs" />
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="hover:text-cyan-300 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-300 transition-colors">About</Link>
              </li>
              <li>
                <Link to="/experience" className="hover:text-cyan-300 transition-colors">Experience</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-cyan-300 transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-cyan-300 transition-colors">Skills</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-300 transition-colors">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-200">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href={`mailto:${profile.personalInfo.email}`}
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Mail className="h-4 w-4 text-cyan-400" />
                  <span>{profile.personalInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.personalInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>{profile.personalInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-violet-400" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2 text-slate-400">
                <MapPin className="h-4 w-4 text-emerald-400" />
                <span>{profile.personalInfo.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Shreyas D R. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-cyan-400" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
