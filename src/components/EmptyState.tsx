interface EmptyStateProps {
  title: string
  description: string
}

function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
      <h3 className="text-xl font-bold text-slate-800">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-slate-600">{description}</p>
    </div>
  )
}

export default EmptyState
