export default function SectionWrapper({
  id,
  number,
  title,
  subtitle,
  icon: Icon,
  children,
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <header className="mb-6 flex items-start gap-3.5 border-b border-slate-100 pb-4">
        {Icon && (
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
            <Icon className="h-5 w-5" />
          </span>
        )}
        <div className="min-w-0 flex-1">
          {number && (
            <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
              Section {number}
            </p>
          )}
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
      </header>
      {children}
    </section>
  );
}
