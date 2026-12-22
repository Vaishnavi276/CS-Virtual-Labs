import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-10">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Compass className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
        We could not find that page
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The URL you visited does not match any subject, topic, or lab route in CS Virtual Labs.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Go Home
        </Link>
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Browse All Subjects
        </Link>
      </div>
    </div>
  );
}
