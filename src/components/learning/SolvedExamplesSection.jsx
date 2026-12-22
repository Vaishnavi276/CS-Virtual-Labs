import { useState } from 'react';
import { ChevronDown, ChevronUp, ListOrdered } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

export default function SolvedExamplesSection({
  number = '06',
  examples = [],
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionWrapper
      id="examples"
      number={number}
      title="Step-by-Step Solved Examples"
      subtitle="Worked GATE-style problems demonstrating key reasoning techniques."
      icon={ListOrdered}
    >
      {examples.length > 0 ? (
        <div className="space-y-4">
          {examples.map((example, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={example.title}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 bg-slate-50/80 px-5 py-4 text-left transition-colors hover:bg-slate-100/70"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                      {example.title}
                    </h3>
                    <p className="text-sm text-slate-600">{example.problem}</p>
                  </div>
                  <span className="shrink-0 text-slate-500">
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5" />
                    ) : (
                      <ChevronDown className="h-5 w-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-slate-200 p-5">
                    <ol className="space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {example.steps.map((step, stepIndex) => (
                        <li key={stepIndex} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[11px] font-bold text-indigo-700 ring-1 ring-indigo-100">
                            {stepIndex + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>

                    {example.answer && (
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
                        Result: {example.answer}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          Worked examples for this topic have not been added yet.
        </p>
      )}
    </SectionWrapper>
  );
}
