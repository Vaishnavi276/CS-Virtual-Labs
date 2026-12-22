import { BookmarkCheck, KeyRound } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

export default function DefinitionsSection({
  number = '04',
  definitions = [],
  keyConcepts = [],
}) {
  return (
    <SectionWrapper
      id="definitions"
      number={number}
      title="Important Definitions and Key Concepts"
      subtitle="Core terminology and high-yield takeaways for quick revision."
      icon={KeyRound}
    >
      {definitions.length > 0 && (
        <dl className="grid gap-4 sm:grid-cols-2">
          {definitions.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <dt className="text-sm font-bold text-slate-900">{item.term}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {item.definition}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {keyConcepts.length > 0 && (
        <div className={definitions.length > 0 ? 'mt-6' : ''}>
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
            <BookmarkCheck className="h-4 w-4 text-indigo-600" />
            Key Concepts to Remember
          </h3>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {keyConcepts.map((concept, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5 text-sm leading-relaxed text-slate-800"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                <span>{concept}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {definitions.length === 0 && keyConcepts.length === 0 && (
        <p className="text-sm text-slate-500">
          Definitions and key concepts for this topic have not been added yet.
        </p>
      )}
    </SectionWrapper>
  );
}
