interface PlaceholderPageProps {
  title: string
  description: string
}

function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 max-w-xl text-sm text-slate-400">{description}</p>
      <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-nx-panel/40 p-10 text-center text-sm text-slate-400">
        This page will be built in a later step.
      </div>
    </section>
  )
}

export default PlaceholderPage