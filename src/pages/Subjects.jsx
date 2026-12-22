import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { subjectCategories, subjects } from '../data/subjects.js';
import SubjectCard from '../components/SubjectCard.jsx';

export default function Subjects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSubjects =
    selectedCategory === 'All'
      ? subjects
      : subjects.filter((subject) => subject.category === selectedCategory);

  const totalTopics = filteredSubjects.reduce(
    (count, subject) => count + subject.topics.length,
    0
  );

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-700">
              <BookOpen className="h-3.5 w-3.5" />
              GATE CS Subject Catalogue
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Technical Subjects
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Browse all 10 core GATE Computer Science subjects. Select any card
              to view its structured syllabus topics and key concepts.
            </p>
          </div>

          <p className="shrink-0 rounded-xl bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
            Showing {filteredSubjects.length} of {subjects.length} subjects ·{' '}
            {totalTopics} topics
          </p>
        </div>

        <div
          className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5"
          role="tablist"
          aria-label="Filter subjects by domain"
        >
          {subjectCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {filteredSubjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} />
        ))}
      </section>
    </div>
  );
}
