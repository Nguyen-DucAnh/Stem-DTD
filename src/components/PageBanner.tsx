import type { ReactNode } from 'react'
import Reveal from './ui/Reveal'

interface PageBannerProps {
  title: string
  subtitle: string
  icon?: ReactNode
}

function PageBanner({ title, subtitle, icon }: PageBannerProps) {
  return (
    <Reveal>
      <section className="relative overflow-hidden rounded-[28px] border border-sky-100 bg-gradient-to-br from-white via-sky-50 to-indigo-50 p-8 shadow-sm sm:p-10">
        <div className="absolute -right-8 top-0 h-32 w-32 rounded-full bg-cyan-200/50 blur-2xl" />
        <div className="absolute -left-12 bottom-0 h-28 w-28 rounded-full bg-indigo-200/50 blur-2xl" />
        <div className="relative flex items-start gap-4">
          {icon && <div className="rounded-2xl bg-white p-3 text-sky-700 shadow-sm">{icon}</div>}
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>
          </div>
        </div>
      </section>
    </Reveal>
  )
}

export default PageBanner
