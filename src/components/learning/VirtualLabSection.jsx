import { Suspense, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { getSimulationComponent } from '../../simulations/index.js';
import LoadingFallback from '../LoadingFallback.jsx';
import SectionWrapper from './SectionWrapper.jsx';

const LAB_LABELS = {
  'crc-calculator-lab': 'CRC Calculator Lab',
  'sliding-window-lab': 'Sliding Window ARQ Lab',
  'subnetting-lab': 'IPv4 Subnetting Lab',
  'routing-algorithm-lab': 'Dijkstra Routing Lab',
};

function formatLabLabel(id) {
  return (
    LAB_LABELS[id] ||
    id
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  );
}

export default function VirtualLabSection({
  number = '07',
  simulationId,
  simulationIds,
  topicTitle,
}) {
  const validIds = (simulationIds?.length ? simulationIds : simulationId ? [simulationId] : []).filter(
    (id) => Boolean(getSimulationComponent(id)),
  );
  const [activeIdx, setActiveIdx] = useState(0);

  if (validIds.length === 0) {
    return null;
  }

  const currentId = validIds[Math.min(activeIdx, validIds.length - 1)];
  const SimulationComponent = getSimulationComponent(currentId);

  return (
    <SectionWrapper
      id="virtual-lab"
      number={number}
      title="Interactive Virtual Lab / Simulation"
      subtitle={`Hands-on experimentation workspace for ${topicTitle}.`}
      icon={FlaskConical}
    >
      {validIds.length > 1 && (
        <div
          role="tablist"
          aria-label="Virtual labs for this topic"
          className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-3"
        >
          {validIds.map((id, idx) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              onClick={() => setActiveIdx(idx)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                idx === activeIdx
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {formatLabLabel(id)}
            </button>
          ))}
        </div>
      )}
      <Suspense fallback={<LoadingFallback label="Loading interactive lab..." />}>
        <SimulationComponent />
      </Suspense>
    </SectionWrapper>
  );
}
