import { Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  center?: boolean
}

function SectionHeader({ center = false, ...props }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className={`${center ? 'mx-auto text-center' : ''} max-w-4xl`}>
        {props.badge && (
          <div className={`mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/50 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 shadow-sm ${center ? 'mx-auto' : ''}`}>
            <Sparkles size={14} className="animate-pulse" />
            <span>{props.badge}</span>
          </div>
        )}
        <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl leading-[1.1]">
          {props.title}
        </h2>
        {props.subtitle && (
          <p className="mt-6 text-lg font-medium leading-relaxed text-slate-500 sm:text-xl max-w-2xl">
            {props.subtitle}
          </p>
        )}
      </div>
    </Reveal>
  )
}


export default SectionHeader
