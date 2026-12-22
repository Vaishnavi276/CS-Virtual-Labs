import { FileText } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

export default function TheorySection({ number = '03', sections = [] }) {
  return (
    <SectionWrapper
      id="theory"
      number={number}
      title="Detailed Theory and Notes"
      subtitle="Structured technical explanation, identities, and reference tables."
      icon={FileText}
    >
      {sections.length > 0 ? (
        <div className="space-y-8">
          {sections.map((block) => (
            <div key={block.id || block.heading} className="space-y-3.5">
              <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                {block.heading}
              </h3>

              {block.paragraphs?.map((para, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed text-slate-700 sm:text-base"
                >
                  {para}
                </p>
              ))}

              {block.bullets?.length > 0 && (
                <ul className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-sm text-slate-700">
                  {block.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {block.table && (
                <div className="space-y-2">
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full min-w-[480px] text-left text-sm">
                      <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                        <tr>
                          {block.table.headers.map((header) => (
                            <th key={header} className="px-4 py-3">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {block.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx} className="hover:bg-slate-50/60">
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-2.5 ${
                                  cellIdx === 0
                                    ? 'font-semibold text-slate-900'
                                    : 'text-slate-700'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {block.table.caption && (
                    <p className="text-xs text-slate-500">
                      {block.table.caption}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500">
          Detailed theory notes for this topic will be added using this module
          structure.
        </p>
      )}
    </SectionWrapper>
  );
}
