import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight, Download } from 'lucide-react'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#05070e]/90 backdrop-blur-xl shadow-lg shadow-black/30'
          : 'border-b border-slate-900/40 bg-[#05070e]/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-wider text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-cyan-400 to-violet-500 text-xs font-bold text-slate-950 shadow-md shadow-cyan-500/25 transition-transform duration-200 group-hover:scale-105">
            SD
          </span>
          <span className="tracking-[0.14em] text-slate-100 group-hover:text-cyan-300 transition-colors">
            SHREYAS D R
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => {
                const projectSubRouteActive =
                  item.to === '/projects' && location.pathname.startsWith('/projects/')
                const active = isActive || projectSubRouteActive
                return `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'text-cyan-300'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }}
            >
              {({ isActive }) => {
                const projectSubRouteActive =
                  item.to === '/projects' && location.pathname.startsWith('/projects/')
                const active = isActive || projectSubRouteActive
                return (
                  <>
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )
              }}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA & Resume */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href="/resume.pdf"
            download="Shreyas_D_R_Resume.pdf"
            title="Download Resume PDF"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-500/40 hover:text-white"
          >
            <Download className="h-3.5 w-3.5 text-cyan-400" />
            <span>Resume</span>
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition-all hover:brightness-110 hover:shadow-cyan-500/30"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-500/40 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-slate-800/80 bg-[#070b15]/95 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const projectSubRouteActive =
                      item.to === '/projects' && location.pathname.startsWith('/projects/')
                    const active = isActive || projectSubRouteActive
                    return `block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/25'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }}
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="flex flex-col gap-2 pt-3 border-t border-slate-800/80">
                <a
                  href="/resume.pdf"
                  download="Shreyas_D_R_Resume.pdf"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  <span>Download Resume</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
