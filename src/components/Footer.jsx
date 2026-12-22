import { Link } from 'react-router-dom';
import { FlaskConical } from 'lucide-react';
import { subjects } from '../data/subjects.js';

export default function Footer() {
  const firstColumn = subjects.slice(0, 5);
  const secondColumn = subjects.slice(5, 10);

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <FlaskConical className="h-5 w-5" />
              </span>
              <span className="text-base font-bold tracking-tight text-slate-900">
                CS Virtual Labs
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600">
              An academic virtual learning platform organized around the 10 core
              technical subjects of the GATE Computer Science syllabus.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="transition-colors hover:text-indigo-700">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/subjects"
                  className="transition-colors hover:text-indigo-700"
                >
                  All Subjects
                </Link>
              </li>
              <li>
                <Link
                  to="/#about"
                  className="transition-colors hover:text-indigo-700"
                >
                  About the Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/#features"
                  className="transition-colors hover:text-indigo-700"
                >
                  Learning Features
                </Link>
              </li>
            </ul>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Foundations & Algorithms
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {firstColumn.map((subject) => (
                  <li key={subject.id}>
                    <Link
                      to={`/subjects/${subject.id}`}
                      className="transition-colors hover:text-indigo-700"
                    >
                      {subject.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Languages & Systems
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                {secondColumn.map((subject) => (
                  <li key={subject.id}>
                    <Link
                      to={`/subjects/${subject.id}`}
                      className="transition-colors hover:text-indigo-700"
                    >
                      {subject.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>CS Virtual Labs — Structured for GATE CS preparation.</p>
          <p>10 Core Subjects · {subjects.reduce((n, s) => n + s.topics.length, 0)} Curriculum Topics</p>
        </div>
      </div>
    </footer>
  );
}
