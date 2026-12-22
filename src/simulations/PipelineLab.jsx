import { useState } from 'react';

const NO_FWD = [
  { instr: 'LW R1, 0(R2)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', '', ''] },
  { instr: 'ADD R3, R1, R4', cells: ['', 'IF', 'ST', 'ST', 'ID', 'EX', 'MEM', 'WB', '', ''] },
  { instr: 'SUB R5, R6, R7', cells: ['', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
  { instr: 'AND R8, R9, R10', cells: ['', '', '', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB'] },
];

const WITH_FWD = [
  { instr: 'LW R1, 0(R2)', cells: ['IF', 'ID', 'EX', 'MEM', 'WB', '', '', '', ''] },
  { instr: 'ADD R3, R1, R4', cells: ['', 'IF', 'ID', 'ST', 'EX', 'MEM', 'WB', '', ''] },
  { instr: 'SUB R5, R6, R7', cells: ['', '', 'IF', 'ID', 'EX', 'MEM', 'WB', '', ''] },
  { instr: 'AND R8, R9, R10', cells: ['', '', '', 'IF', 'ID', 'EX', 'MEM', 'WB', ''] },
];

const STAGE_STYLE = {
  IF: 'bg-sky-100 text-sky-800',
  ID: 'bg-indigo-100 text-indigo-800',
  EX: 'bg-violet-100 text-violet-800',
  MEM: 'bg-amber-100 text-amber-800',
  WB: 'bg-emerald-100 text-emerald-800',
  ST: 'bg-rose-600 text-white font-bold',
};

export default function PipelineLab() {
  const [forwarding, setForwarding] = useState(true);
  const rows = forwarding ? WITH_FWD : NO_FWD;
  const cycles = forwarding ? 8 : 9;
  const stalls = forwarding ? 1 : 2;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setForwarding(false)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              !forwarding ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            Without Forwarding
          </button>
          <button
            type="button"
            onClick={() => setForwarding(true)}
            className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              forwarding ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-200 bg-white text-slate-700'
            }`}
          >
            With Forwarding
          </button>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-800">
          Stalls: {stalls} · Total: {cycles} cycles · CPI: {(1 + stalls / 4).toFixed(2)}
        </span>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full min-w-[540px] border-collapse text-center font-mono text-xs">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="border-b border-slate-200 px-3 py-2 text-left">Instruction</th>
              {Array.from({ length: cycles }, (_, c) => (
                <th key={c} className="border-b border-slate-200 px-2 py-2">C{c + 1}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.instr}>
                <td className="whitespace-nowrap px-3 py-2.5 text-left font-bold text-slate-900">{r.instr}</td>
                {r.cells.slice(0, cycles).map((cell, c) => (
                  <td key={c} className="px-1 py-2">
                    {cell && (
                      <span className={`inline-block w-10 rounded py-1 text-[10px] font-bold ${STAGE_STYLE[cell]}`}>
                        {cell === 'ST' ? 'STALL' : cell}
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-600">
        {forwarding
          ? 'Load-Use hazard between LW and ADD still incurs 1 stall cycle even with full forwarding because data arrives after MEM.'
          : 'Without forwarding, ADD stalls 2 cycles waiting for LW to write R1 during WB (split-cycle register read/write).'}
      </p>
    </div>
  );
}
