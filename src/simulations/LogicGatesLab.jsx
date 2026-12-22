import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { GATES, getGateById, getTruthTable } from './logicGateDefs.js';

const OUTPUT_WIRE_START = {
  AND: 165,
  NAND: 173,
  OR: 168,
  NOR: 174,
  XOR: 168,
  XNOR: 174,
  NOT: 170,
};

const INPUT_WIRE_END = {
  AND: 90,
  NAND: 90,
  OR: 92,
  NOR: 92,
  XOR: 83,
  XNOR: 83,
  NOT: 92,
};

function GateSymbolSvg({ gateId, a, b, y }) {
  const high = '#4f46e5';
  const low = '#94a3b8';
  const colorA = a ? high : low;
  const colorB = b ? high : low;
  const colorY = y ? high : low;
  const isUnary = gateId === 'NOT';
  const inEnd = INPUT_WIRE_END[gateId] ?? 90;
  const outStart = OUTPUT_WIRE_START[gateId] ?? 170;

  const renderShape = () => {
    switch (gateId) {
      case 'AND':
        return (
          <path
            d="M90 35 H130 A35 35 0 0 1 130 105 H90 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
        );
      case 'NAND':
        return (
          <>
            <path
              d="M90 35 H125 A35 35 0 0 1 125 105 H90 Z"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle
              cx="167"
              cy="70"
              r="6"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </>
        );
      case 'OR':
        return (
          <path
            d="M84 35 Q102 70 84 105 H118 Q152 105 168 70 Q152 35 118 35 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="2.5"
          />
        );
      case 'NOR':
        return (
          <>
            <path
              d="M84 35 Q102 70 84 105 H114 Q146 105 162 70 Q146 35 114 35 Z"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle
              cx="168"
              cy="70"
              r="6"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </>
        );
      case 'XOR':
        return (
          <>
            <path
              d="M76 35 Q94 70 76 105"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M86 35 Q104 70 86 105 H118 Q152 105 168 70 Q152 35 118 35 Z"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </>
        );
      case 'XNOR':
        return (
          <>
            <path
              d="M76 35 Q94 70 76 105"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M86 35 Q104 70 86 105 H114 Q146 105 162 70 Q146 35 114 35 Z"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
            <circle
              cx="168"
              cy="70"
              r="6"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </>
        );
      case 'NOT':
      default:
        return (
          <>
            <path
              d="M92 36 L158 70 L92 104 Z"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle
              cx="164"
              cy="70"
              r="6"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="2.5"
            />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 280 140"
      className="h-40 w-full max-w-md"
      role="img"
      aria-label={`${gateId} gate circuit diagram with input A=${a}${isUnary ? '' : `, B=${b}`} and output Y=${y}`}
    >
      {isUnary ? (
        <>
          <line
            x1="50"
            y1="70"
            x2={inEnd}
            y2="70"
            stroke={colorA}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="70" r="8" fill={colorA} />
          <text
            x="44"
            y="74"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#ffffff"
          >
            {a}
          </text>
          <text x="14" y="74" fontSize="13" fontWeight="700" fill="#0f172a">
            A
          </text>
        </>
      ) : (
        <>
          <line
            x1="50"
            y1="52"
            x2={inEnd}
            y2="52"
            stroke={colorA}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="52" r="8" fill={colorA} />
          <text
            x="44"
            y="56"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#ffffff"
          >
            {a}
          </text>
          <text x="14" y="56" fontSize="13" fontWeight="700" fill="#0f172a">
            A
          </text>

          <line
            x1="50"
            y1="88"
            x2={inEnd}
            y2="88"
            stroke={colorB}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="44" cy="88" r="8" fill={colorB} />
          <text
            x="44"
            y="92"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#ffffff"
          >
            {b}
          </text>
          <text x="14" y="92" fontSize="13" fontWeight="700" fill="#0f172a">
            B
          </text>
        </>
      )}

      <line
        x1={outStart}
        y1="70"
        x2="220"
        y2="70"
        stroke={colorY}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="228" cy="70" r="10" fill={colorY} />
      <text
        x="228"
        y="74"
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fill="#ffffff"
      >
        {y}
      </text>
      <text x="246" y="74" fontSize="13" fontWeight="700" fill="#0f172a">
        Y
      </text>

      {renderShape()}
    </svg>
  );
}

function InputSwitch({ label, value, onToggle }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value === 1}
      aria-label={`Input ${label}, currently ${value}`}
      onClick={onToggle}
      className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-left transition-colors hover:border-indigo-300"
    >
      <span className="text-sm font-bold text-slate-900">Input {label}</span>
      <span
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
          value ? 'bg-indigo-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition-transform ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </span>
      <span
        className={`w-14 font-mono text-xs font-bold ${
          value ? 'text-indigo-700' : 'text-slate-500'
        }`}
      >
        {value} ({value ? 'HIGH' : 'LOW'})
      </span>
    </button>
  );
}

export default function LogicGatesLab() {
  const [gateId, setGateId] = useState('AND');
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);

  const gate = getGateById(gateId);
  const outputY = gate.evaluate(inputA, inputB);
  const truthRows = getTruthTable(gate);

  const handleReset = () => {
    setInputA(0);
    setInputB(0);
  };

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Select logic gate"
      >
        {GATES.map((item) => {
          const active = item.id === gateId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setGateId(item.id)}
              aria-pressed={active}
              className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
                  {gate.label} Gate
                </p>
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600 ring-1 ring-slate-200">
                  {gate.category}
                </span>
              </div>
              <p className="mt-1 font-mono text-base font-bold text-slate-900">
                {gate.expr}
              </p>
              <p className="mt-0.5 font-mono text-xs text-slate-500">
                Live evaluation: {gate.formatEval(inputA, inputB, outputY)}
              </p>
            </div>

            <div
              aria-live="polite"
              className={`rounded-xl px-3.5 py-2 text-center font-mono text-xs font-bold ${
                outputY
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-800'
              }`}
            >
              <span className="block text-[10px] font-medium uppercase tracking-wider opacity-85">
                Output
              </span>
              Y = {outputY} ({outputY ? 'HIGH' : 'LOW'})
            </div>
          </div>

          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-5">
            <GateSymbolSvg gateId={gate.id} a={inputA} b={inputB} y={outputY} />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <InputSwitch
                label="A"
                value={inputA}
                onToggle={() => setInputA((prev) => (prev ? 0 : 1))}
              />
              {gate.inputs === 2 && (
                <InputSwitch
                  label="B"
                  value={inputB}
                  onToggle={() => setInputB((prev) => (prev ? 0 : 1))}
                />
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Inputs
              </button>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-3.5">
              <p className="text-xs font-semibold text-slate-900">
                How {gate.label} works
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {gate.explanation}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-5">
          <h3 className="text-sm font-bold text-slate-900">
            Dynamic Truth Table
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            The active input/output combination is highlighted. Select any row
            to apply its inputs.
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-center text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
                <tr>
                  <th className="px-3 py-2.5">A</th>
                  {gate.inputs === 2 && <th className="px-3 py-2.5">B</th>}
                  <th className="px-3 py-2.5">Y</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {truthRows.map((row) => {
                  const isActive =
                    row.a === inputA && (gate.inputs === 1 || row.b === inputB);
                  return (
                    <tr
                      key={`${row.a}-${row.b}`}
                      onClick={() => {
                        setInputA(row.a);
                        if (gate.inputs === 2) {
                          setInputB(row.b);
                        }
                      }}
                      className={`cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-indigo-50 font-bold text-indigo-800'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <td className="px-3 py-3">{row.a}</td>
                      {gate.inputs === 2 && (
                        <td className="px-3 py-3">{row.b}</td>
                      )}
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-xs ${
                            isActive
                              ? row.y
                                ? 'bg-indigo-600 text-white'
                                : 'bg-slate-700 text-white'
                              : row.y
                                ? 'bg-indigo-50 text-indigo-700'
                                : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {row.y}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center gap-4 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />
              HIGH (1)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
              LOW (0)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
