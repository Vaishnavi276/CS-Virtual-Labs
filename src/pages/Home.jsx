import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  LayoutGrid,
  Lightbulb,
  Microscope,
  Target,
} from 'lucide-react';
import { subjects } from '../data/subjects.js';
import SubjectCard from '../components/SubjectCard.jsx';

const learningFeatures = [
  {
    icon: Target,
    title: 'Exact GATE CS Alignment',
    description:
      'Every subject and topic mirrors the official GATE Computer Science technical syllabus without off-topic clutter.',
  },
  {
    icon: Microscope,
    title: 'Simulation-Ready Topics',
    description:
      'Topic pages are structured to host interactive visual labs alongside concise conceptual summaries.',
  },
  {
    icon: Layers,
    title: 'Structured Topic Progression',
    description:
      'Move logically from foundational math and logic into algorithms, language processors, and core systems.',
  },
  {
    icon: Lightbulb,
    title: 'Concept-First Clarity',
    description:
      'Key definitions, formulas, and exam-critical properties are highlighted up front for focused revision.',
  },
  {
    icon: Compass,
    title: 'Effortless Navigation',
    description:
      'Jump cleanly between subjects, syllabi, and individual topic modules with breadcrumbs and next-topic links.',
  },
  {
    icon: BookOpen,
    title: 'Distraction-Free Reading',
    description:
      'A crisp academic interface built for extended study sessions across desktop, tablet, and mobile screens.',
  },
];

const pillars = [
  {
    number: '01',
    title: 'Foundations',
    detail: 'Engineering Mathematics, Digital Logic, and Programming and Data Structures.',
  },
  {
    number: '02',
    title: 'Theory & Languages',
    detail: 'Algorithms, Theory of Computation, and Compiler Design.',
  },
  {
    number: '03',
    title: 'Core Systems',
    detail: 'Computer Organization and Architecture, Operating Systems, Databases, and Computer Networks.',
  },
];

export default function Home() {
  const { hash } = useLocation();
  const totalTopics = subjects.reduce(
    (count, subject) => count + subject.topics.length,
    0
  );

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <div className="space-y-20 pb-4">
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-12 shadow-sm sm:px-10 sm:py-16 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-sky-50 blur-3xl"
        />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-700">
              <FlaskConical className="h-3.5 w-3.5" />
              GATE Computer Science Virtual Laboratory
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
              Master Computer Science through structured concepts and virtual labs
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              CS Virtual Labs brings all 10 technical subjects of the GATE CS
              syllabus into one clean, academic workspace built for deep
              understanding and interactive exploration.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/subjects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 hover:shadow-sm"
              >
                Explore Subjects
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#subjects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
              >
                View Curriculum
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/90 p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                    Curriculum Overview
                  </p>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    GATE CS Technical Syllabus
                  </h2>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-indigo-600 ring-1 ring-slate-200">
                  <LayoutGrid className="h-5 w-5" />
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Core Subjects
                  </dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {subjects.length}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-white p-4">
                  <dt className="text-xs font-medium text-slate-500">
                    Syllabus Topics
                  </dt>
                  <dd className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    {totalTopics}
                  </dd>
                </div>
              </dl>

              <ul className="mt-5 space-y-2.5">
                {pillars.map((pillar) => (
                  <li
                    key={pillar.number}
                    className="flex items-start gap-3 rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-slate-200/70"
                  >
                    <span className="mt-0.5 text-xs font-bold text-indigo-600">
                      {pillar.number}
                    </span>
                    <div className="text-xs leading-relaxed">
                      <span className="font-semibold text-slate-900">
                        {pillar.title}:
                      </span>{' '}
                      <span className="text-slate-600">{pillar.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24">
        <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              About CS Virtual Labs
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Designed for conceptual depth, not rote memorization
            </h2>
          </div>

          <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:col-span-7">
            <p>
              Preparing for GATE Computer Science demands more than reading
              isolated formulas. Students need a clear mental model of how
              boolean gates build processors, how schedulers manage memory, how
              grammars drive compilers, and how protocols behave across networks.
            </p>
            <p>
              CS Virtual Labs organizes all 10 technical subjects into concise,
              navigable topic modules engineered to pair foundational theory
              with interactive laboratory simulations—accessible directly in the
              browser with no accounts or setup required.
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
            Learning Features
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built to support rigorous engineering study
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Every design decision focuses on clarity, logical organization, and
            fast navigation across the technical curriculum.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningFeatures.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-indigo-200 hover:shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="subjects" className="scroll-mt-24 space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              GATE CS Catalogue
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              All 10 Technical Subjects
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Select any subject below to open its syllabus breakdown and core
              learning topics.
            </p>
          </div>
          <Link
            to="/subjects"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-800"
          >
            Open full catalogue
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>

      <section className="rounded-3xl bg-slate-900 px-6 py-10 text-white sm:px-10 sm:py-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to explore the complete syllabus?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              Browse all 10 GATE Computer Science subjects in the catalogue and
              filter by domain.
            </p>
          </div>
          <Link
            to="/subjects"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-indigo-50 hover:text-indigo-700"
          >
            Explore Subjects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
