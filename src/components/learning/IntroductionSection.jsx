import { BookOpen } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

export default function IntroductionSection({
  number = '01',
  paragraphs = [],
  highlights = [],
}) {
  return (
    <SectionWrapper
      id="introduction"
      number={number}
      title="Introduction"
      subtitle="Context, motivation, and relevance to GATE Computer Science."
      icon={BookOpen}
    >
      <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
        {paragraphs.map((text, index) => (
          <p key={index}>{text}</p>
        ))}
      </div>

      {highlights.length > 0 && (
        <dl className="mt-6 grid gap-3 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <dt className="text-xs font-medium text-slate-500">
                {item.label}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </SectionWrapper>
  );
}
