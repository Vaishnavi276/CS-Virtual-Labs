import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getSubjectById } from '../data/subjects.js';
import SubjectIcon from '../components/SubjectIcon.jsx';

export default function SubjectDetails() {
  const { subjectId } = useParams();
  const subject = getSubjectById(subjectId);

  if (!subject) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold text-slate-900">
          Subject not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested subject does not exist in the syllabus.
        </p>
        <Link
          to="/subjects"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Subjects
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          to="/subjects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          All Subjects
        </Link>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <SubjectIcon name={subject.icon} className="h-6 w-6" />
          </span>
          <div className="space-y-2">
            <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
              {subject.code}
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {subject.name}
            </h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {subject.description}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Topics ({subject.topics.length})
        </h2>

        <div className="grid gap-4">
          {subject.topics.map((topic, index) => (
            <Link
              key={topic.id}
              to={`/subjects/${subject.id}/topics/${topic.id}`}
              className="group flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-300 hover:shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-indigo-600">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-semibold text-slate-900 group-hover:text-indigo-600">
                    {topic.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600">{topic.summary}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-indigo-600">
                Open topic
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
