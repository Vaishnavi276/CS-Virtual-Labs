import { useState } from 'react';

const MODES = [
  { id: 'immediate', label: 'Immediate', syntax: 'LOAD #50', ea: 'None (embedded)', memReads: 0, operand: 50, steps: 'Value 50 is read straight from the instruction field.' },
  { id: 'direct', label: 'Direct', syntax: 'LOAD 400', ea: '400', memReads: 1, operand: 750, steps: 'EA = 400 → Operand = M[400] = 750.' },
  { id: 'indirect', label: 'Indirect', syntax: 'LOAD (400)', ea: 'M[400] = 750', memReads: 2, operand: 99, steps: 'Read pointer M[400] = 750 → Operand = M[750] = 99.' },
  { id: 'register', label: 'Register', syntax: 'LOAD R1', ea: 'Register R1', memReads: 0, operand: 400, steps: 'Operand resides directly inside CPU register R1 = 400.' },
  { id: 'indexed', label: 'Indexed', syntax: 'LOAD 50(R1)', ea: 'R1 + 50 = 450', memReads: 1, operand: 900, steps: 'EA = 400 + 50 = 450 → Operand = M[450] = 900.' },
  { id: 'relative', label: 'PC-Relative', syntax: 'BR 50(PC)', ea: 'PC + 50 = 250', memReads: 1, operand: 120, steps: 'EA = PC(200) + 50 = 250 → Target M[250] = 120.' },
];

export default function AddressingModesLab() {
  const [modeId, setModeId] = useState('indexed');
  const m = MODES.find((x) => x.id === modeId) || MODES[0];

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-[11px] text-slate-600">
        Machine State: PC = 200 · R1 = 400 · M[250] = 120 · M[400] = 750 · M[450] = 900 · M[750] = 99
      </div>

      <div className="flex flex-wrap gap-2">
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setModeId(item.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              modeId === item.id
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-[11px] text-slate-500">Instruction</p>
          <p className="mt-1 font-mono text-sm font-bold text-slate-900">{m.syntax}</p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5">
          <p className="text-[11px] text-indigo-700">Effective Address</p>
          <p className="mt-1 font-mono text-sm font-bold text-indigo-900">{m.ea}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3.5">
          <p className="text-[11px] text-slate-500">Data Mem Reads</p>
          <p className="mt-1 font-mono text-sm font-bold text-slate-900">{m.memReads}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
          <p className="text-[11px] text-emerald-700">Fetched Operand</p>
          <p className="mt-1 font-mono text-sm font-bold text-emerald-900">{m.operand}</p>
        </div>
      </div>

      <p className="text-xs font-medium text-slate-700">{m.steps}</p>
    </div>
  );
}
