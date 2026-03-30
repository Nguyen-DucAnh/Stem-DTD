interface SectionTitleProps {
  title: string
  subtitle?: string
  center?: boolean
}

function SectionTitle({ title, subtitle, center = false }: SectionTitleProps) {
  return (
    <div className={center ? 'text-center' : ''}>
      <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">{title}</h2>
      {subtitle && <p className="mt-3 text-slate-600">{subtitle}</p>}
    </div>
  )
}

export default SectionTitle
