interface PagePlaceholderProps {
  title: string
  description: string
  bullets?: string[]
}

function PagePlaceholder({ title, description, bullets }: PagePlaceholderProps) {
  return (
    <section className="mx-auto max-w-4xl space-y-4">
      <header>
        <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-600">{description}</p>
      </header>
      {bullets && bullets.length > 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-medium uppercase tracking-wide text-slate-500">Planned features</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}

export default PagePlaceholder
