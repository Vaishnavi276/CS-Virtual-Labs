import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SubjectIcon from './SubjectIcon.jsx';

const accentStyles = {
  indigo: {
    iconBg: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
    borderHover: 'hover:border-indigo-300',
    cta: 'text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600',
  },
  sky: {
    iconBg: 'bg-sky-50 text-sky-700 ring-sky-100',
    borderHover: 'hover:border-sky-300',
    cta: 'text-sky-700 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600',
  },
  blue: {
    iconBg: 'bg-blue-50 text-blue-700 ring-blue-100',
    borderHover: 'hover:border-blue-300',
    cta: 'text-blue-700 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600',
  },
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    borderHover: 'hover:border-emerald-300',
    cta: 'text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600',
  },
  violet: {
    iconBg: 'bg-violet-50 text-violet-700 ring-violet-100',
    borderHover: 'hover:border-violet-300',
    cta: 'text-violet-700 group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-700 ring-amber-100',
    borderHover: 'hover:border-amber-300',
    cta: 'text-amber-700 group-hover:bg-amber-600 group-hover:text-white group-hover:border-amber-600',
  },
  teal: {
    iconBg: 'bg-teal-50 text-teal-700 ring-teal-100',
    borderHover: 'hover:border-teal-300',
    cta: 'text-teal-700 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600',
  },
  rose: {
    iconBg: 'bg-rose-50 text-rose-700 ring-rose-100',
    borderHover: 'hover:border-rose-300',
    cta: 'text-rose-700 group-hover:bg-rose-600 group-hover:text-white group-hover:border-rose-600',
  },
  cyan: {
    iconBg: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    borderHover: 'hover:border-cyan-300',
    cta: 'text-cyan-700 group-hover:bg-cyan-600 group-hover:text-white group-hover:border-cyan-600',
  },
  slate: {
    iconBg: 'bg-slate-100 text-slate-700 ring-slate-200',
    borderHover: 'hover:border-slate-400',
    cta: 'text-slate-700 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900',
  },
};

export default function SubjectCard({ subject }) {
  const accent = accentStyles[subject.accent] || accentStyles.indigo;

  return (
    <Link
      to={`/subjects/${subject.id}`}
      className={`group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${accent.borderHover}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${accent.iconBg}`}
        >
          <SubjectIcon name={subject.icon} className="h-6 w-6" />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
            {subject.category}
          </span>
          <span className="text-xs font-semibold tracking-wide text-slate-400">
            {subject.code}
          </span>
        </div>
      </div>

      <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-indigo-700">
        {subject.name}
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
        {subject.description}
      </p>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium text-slate-500">
          {subject.topics.length} core topics
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${accent.cta}`}
        >
          Explore
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
