import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, List } from 'lucide-react';

export default function TopicSectionNav({
  sections = [],
  subject,
  activeTopicId,
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id || '');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (sections.length === 0) return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      {/* Mobile collapsible section jumper */}
      {sections.length > 0 && (
      <div className="rounded-2xl border border-slate-200 bg-white lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-indigo-600" />
            Jump to Section
          </span>
          {mobileOpen ? (
            <ChevronUp className="h-4 w-4 text-slate-500" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-500" />
          )}
        </button>

        {mobileOpen && (
          <nav
            aria-label="Lesson sections"
            className="border-t border-slate-100 p-2"
          >
            <ul className="space-y-0.5">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium ${
                      activeId === section.id
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="text-[11px] font-bold opacity-70">
                      {section.number}
                    </span>
                    <span className="truncate">{section.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
      )}

      {/* Desktop sticky sidebar */}
      <div className="hidden space-y-5 lg:block">
        {sections.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <List className="h-3.5 w-3.5 text-indigo-600" />
            Lesson Sections
          </p>
          <nav aria-label="Lesson sections">
            <ul className="space-y-0.5">
              {sections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-indigo-50 font-semibold text-indigo-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-bold ${
                          isActive ? 'text-indigo-600' : 'text-slate-400'
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="leading-snug">{section.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
        )}

        {subject && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {subject.shortName} Topics
            </p>
            <ul className="space-y-1">
              {subject.topics.map((topic) => {
                const isCurrent = topic.id === activeTopicId;
                return (
                  <li key={topic.id}>
                    <Link
                      to={`/subjects/${subject.id}/topics/${topic.id}`}
                      className={`block rounded-lg px-2.5 py-2 text-xs leading-snug transition-colors ${
                        isCurrent
                          ? 'bg-slate-900 font-semibold text-white'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      {topic.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
