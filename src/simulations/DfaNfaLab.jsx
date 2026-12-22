import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const STATES = ['q0', 'q1', 'q2'];

const PRESETS = {
  dfa01: {
    label: 'DFA: Ends in "01"',
    accept: { q0: false, q1: false, q2: true },
    transitions: {
      q0: { '0': 'q1', '1': 'q0' },
      q1: { '0': 'q1', '1': 'q2' },
      q2: { '0': 'q1', '1': 'q0' },
    },
    sample: '1101',
  },
  even0: {
    label: 'DFA: Even # of 0s',
    accept: { q0: true, q1: false, q2: false },
    transitions: {
      q0: { '0': 'q1', '1': 'q0' },
      q1: { '0': 'q0', '1': 'q1' },
      q2: { '0': 'q2', '1': 'q2' },
    },
    sample: '10101',
  },
  nfa01: {
    label: 'NFA: Ends in "01"',
    accept: { q0: false, q1: false, q2: true },
    transitions: {
      q0: { '0': 'q0,q1', '1': 'q0' },
      q1: { '0': '', '1': 'q2' },
      q2: { '0': '', '1': '' },
    },
    sample: '0101',
  },
};

function parseTargets(str) {
  return str
    .split(',')
    .map((s) => s.trim())
    .filter((s) => STATES.includes(s));
}

function traceInput(transitions, input) {
  const clean = input.replace(/[^01]/g, '');
  let current = ['q0'];
  const history = [{ idx: 0, symbol: 'start', states: [...current] }];
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const nextSet = new Set();
    for (const st of current) {
      const targets = parseTargets(transitions[st]?.[ch] || '');
      targets.forEach((t) => nextSet.add(t));
    }
    current = STATES.filter((s) => nextSet.has(s));
    history.push({ idx: i + 1, symbol: ch, states: [...current] });
  }
  return { clean, history };
}

export default function DfaNfaLab() {
  const [presetKey, setPresetKey] = useState('dfa01');
  const [accept, setAccept] = useState(PRESETS.dfa01.accept);
  const [transitions, setTransitions] = useState(PRESETS.dfa01.transitions);
  const [input, setInput] = useState(PRESETS.dfa01.sample);
  const [step, setStep] = useState(0);

  const { clean, history } = traceInput(transitions, input);
  const safeStep = Math.min(step, history.length - 1);
  const current = history[safeStep];
  const isFinalStep = safeStep === history.length - 1;
  const accepted = current.states.some((s) => accept[s]);

  const loadPreset = (key) => {
    setPresetKey(key);
    setAccept({ ...PRESETS[key].accept });
    setTransitions(JSON.parse(JSON.stringify(PRESETS[key].transitions)));
    setInput(PRESETS[key].sample);
    setStep(0);
  };

  const updateTransition = (st, sym, val) => {
    setTransitions((prev) => ({
      ...prev,
      [st]: { ...prev[st], [sym]: val },
    }));
    setStep(0);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {Object.entries(PRESETS).map(([key, p]) => (
          <button
            key={key}
            type="button"
            onClick={() => loadPreset(key)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              presetKey === key
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 lg:col-span-6">
          <p className="mb-2 text-xs font-bold text-slate-800">
            Editable Transition Table (comma-separate targets for NFA)
          </p>
          <table className="w-full text-center font-mono text-xs">
            <thead className="bg-slate-50 font-sans text-slate-600">
              <tr>
                <th className="px-2 py-2">State</th>
                <th className="px-2 py-2">On 0</th>
                <th className="px-2 py-2">On 1</th>
                <th className="px-2 py-2">Accept?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STATES.map((st) => {
                const isActive = current.states.includes(st);
                return (
                  <tr key={st} className={isActive ? 'bg-indigo-50' : ''}>
                    <td className="px-2 py-2 font-bold text-slate-900">
                      {st === 'q0' ? '→ q0' : st}
                    </td>
                    {['0', '1'].map((sym) => (
                      <td key={sym} className="px-2 py-1.5">
                        <input
                          type="text"
                          value={transitions[st][sym]}
                          onChange={(e) => updateTransition(st, sym, e.target.value)}
                          aria-label={`Transition from ${st} on ${sym}`}
                          className="w-20 rounded border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs"
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <input
                        type="checkbox"
                        checked={accept[st]}
                        onChange={() =>
                          setAccept((prev) => ({ ...prev, [st]: !prev[st] }))
                        }
                        aria-label={`Mark ${st} as accept state`}
                        className="h-4 w-4 accent-indigo-600"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
          <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
            Input String (0/1):
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value.replace(/[^01]/g, ''));
                setStep(0);
              }}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs"
            />
          </label>

          <div className="flex flex-wrap gap-1.5 font-mono text-xs">
            {clean.split('').map((ch, i) => (
              <span
                key={i}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-md border font-bold ${
                  i === safeStep - 1
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : i < safeStep
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                {ch}
              </span>
            ))}
            {clean.length === 0 && (
              <span className="text-slate-500">ε (empty string)</span>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs">
            <span className="text-slate-500">Active states: </span>
            <span className="font-bold text-indigo-700">
              {current.states.length ? `{${current.states.join(', ')}}` : '∅ (dead)'}
            </span>
          </div>

          {isFinalStep && (
            <div
              className={`rounded-lg border px-3.5 py-2 text-xs font-bold ${
                accepted
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-rose-200 bg-rose-50 text-rose-800'
              }`}
            >
              Result: {accepted ? 'ACCEPTED' : 'REJECTED'}
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={safeStep >= history.length - 1}
              onClick={() => setStep((s) => Math.min(history.length - 1, s + 1))}
              className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
            >
              Step Symbol
            </button>
            <button
              type="button"
              onClick={() => setStep(history.length - 1)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              Run All
            </button>
            <button
              type="button"
              onClick={() => setStep(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
