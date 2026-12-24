import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('404 - Page Not Found | Shreyas D R')

  return (
    <PageTransition>
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-950/20 bg-slate-950 text-cyan-300">
          <Compass className="h-8 w-8" />
        </div>
        <p className="mt-6 font-display text-6xl font-bold text-slate-950">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 max-w-md text-sm font-medium text-slate-900 sm:text-base">
          The route you requested does not exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/projects"
            className="glass-card rounded-xl px-5 py-2.5 text-sm font-medium text-slate-200 hover:text-white"
          >
            View Projects
          </Link>
        </div>
      </div>
    </PageTransition>
  )
}
