import { Download } from 'lucide-react'

interface ResumeButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  label?: string
}

export function ResumeButton({
  variant = 'secondary',
  className = '',
  label = 'Download Resume',
}: ResumeButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:ring-offset-2 focus:ring-offset-[#05070e]'

  const variants = {
    primary:
      'bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 px-5 py-3 text-sm text-white shadow-lg shadow-blue-500/20 hover:brightness-110',
    secondary:
      'glass-card px-5 py-3 text-sm text-slate-200 hover:border-cyan-400/40 hover:text-white hover:bg-slate-800/70',
    ghost:
      'px-3.5 py-2 text-sm text-slate-300 hover:text-cyan-300 hover:bg-white/5',
  }

  return (
    <a
      href="/resume.pdf"
      download="Shreyas_D_R_Resume.pdf"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      <Download className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  )
}
