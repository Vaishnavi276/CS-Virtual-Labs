import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const STAGES = [
  { name: 'Fetch 1 (MAR ← PC)', pc: '0x1000', mar: '0x1000', mdr: '—', ir: '—', acc: '12', bus: 'Address Bus: 0x1000', note: 'CPU copies next instruction address from PC into MAR.' },
  { name: 'Fetch 2 (Read RAM)', pc: '0x1004', mar: '0x1000', mdr: 'ADD 0x2000', ir: '—', acc: '12', bus: 'Data Bus: ADD 0x2000', note: 'Memory returns instruction into MDR while PC increments by 4.' },
  { name: 'Fetch 3 (IR ← MDR)', pc: '0x1004', mar: '0x1000', mdr: 'ADD 0x2000', ir: 'ADD 0x2000', acc: '12', bus: 'Internal CPU Bus', note: 'Instruction moves into IR for Control Unit decoding.' },
  { name: 'Decode', pc: '0x1004', mar: '0x2000', mdr: 'ADD 0x2000', ir: 'ADD 0x2000', acc: '12', bus: 'Control: MemRead', note: 'Control Unit decodes ADD opcode and loads operand address 0x2000 into MAR.' },
  { name: 'Operand Read', pc: '0x1004', mar: '0x2000', mdr: '30', ir: 'ADD 0x2000', acc: '12', bus: 'Data Bus: 30', note: 'Operand value 30 fetched from M[0x2000] into MDR.' },
  { name: 'Execute & Write Back', pc: '0x1004', mar: '0x2000', mdr: '30', ir: 'ADD 0x2000', acc: '42', bus: 'ALU: 12 + 30 = 42', note: 'ALU adds ACC (12) + MDR (30) and writes 42 back into ACC.' },
];

export default function InstructionCycleLab() {
  const [step, setStep] = useState(0);
  const s = STAGES[step];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-1.5">
        {STAGES.map((st, idx) => (
          <button
            key={st.name}
            type="button"
            onClick={() => setStep(idx)}
            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
              step === idx
                ? 'border-indigo-600 bg-indigo-600 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-indigo-300'
            }`}
          >
            {idx + 1}. {st.name.split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-5">
        {[
          ['PC', s.pc],
          ['MAR', s.mar],
          ['MDR', s.mdr],
          ['IR', s.ir],
          ['ACC', s.acc],
        ].map(([reg, val]) => (
          <div key={reg} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">{reg}</p>
            <p className="mt-1 font-mono text-xs font-bold text-slate-900">{val}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs">
        <p className="font-mono font-bold text-indigo-800">Active: {s.bus}</p>
        <p className="mt-1 text-slate-700">{s.note}</p>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          disabled={step >= STAGES.length - 1}
          onClick={() => setStep((i) => Math.min(STAGES.length - 1, i + 1))}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:bg-slate-300"
        >
          Next Micro-Step
        </button>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
