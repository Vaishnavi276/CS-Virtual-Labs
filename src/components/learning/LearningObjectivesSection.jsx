import { CheckCircle2, Target } from 'lucide-react';
import SectionWrapper from './SectionWrapper.jsx';

export default function LearningObjectivesSection({
  number = '02',
  objectives = [],
}) {
  return (
    <SectionWrapper
      id="objectives"
      number={number}
      title="Learning Objectives"
      subtitle="What you should be able to understand and apply after completing this topic."
      icon={Target}
    >
      {objectives.length > 0 ? (
        <ul className="space-y-3">
          {objectives.map((objective, index) => (
            <li
              key={index}
              className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-700"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-500">
          Detailed learning objectives for this topic have not been added yet.
        </p>
      )}
    </SectionWrapper>
  );
}
