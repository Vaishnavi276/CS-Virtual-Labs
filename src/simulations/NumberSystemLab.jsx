import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

const INITIAL_BITS = [0, 0, 0, 0, 1, 1, 0, 1]; // +13

export default function NumberSystemLab() {
  const [bits, setBits] = useState(INITIAL_BITS);

  const binaryStr = bits.join('');
  const unsignedVal = parseInt(binaryStr, 2);
  const signBit = bits[0];
  const magnitude = parseInt(bits.slice(1).join(''), 2);
  const signMagVal = signBit === 1 ? -magnitude : magnitude;
  const onesCompVal = signBit === 1 ? -(255 - unsignedVal) : unsignedVal;
  const twosCompVal = signBit === 1 ? unsignedVal - 256 : unsignedVal;

  const hexStr = `0x${unsignedVal.toString(16).toUpperCase().padStart(2, '0')}`;
  const octalStr = `0o${unsignedVal.toString(8).padStart(3, '0')}`;
  const invertedBits = bits.map((b) => (b ? 0 : 1)).join('');
  const negatedTwos = ((256 - unsignedVal) & 0xff)
    .toString(2)
    .padStart(8, '0');

  const toggleBit = (index) => {
    setBits((prev) => prev.map((b, i) => (i === index ? (b ? 0 : 1) : b)));
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-700">
              8-Bit Register Inspector
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Click any bit (MSB b7 to LSB b0) to toggle between 0 and 1.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setBits(((256 - unsignedVal) & 0xff).toString(2).padStart(8, '0').split('').map(Number))
              }
              className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
            >
              Negate (2’s Comp)
            </button>
            <button
              type="button"
              onClick={() => setBits([0, 0, 0, 0, 0, 0, 0, 0])}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear Bits
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {bits.map((bit, index) => {
            const bitPos = 7 - index;
            const isMsb = index === 0;
            return (
              <button
                key={bitPos}
                type="button"
                onClick={() => toggleBit(index)}
                aria-label={`Bit ${bitPos}, currently ${bit}`}
                aria-pressed={bit === 1}
                className={`flex flex-col items-center rounded-xl border py-3 font-mono transition-all ${
                  bit
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                }`}
              >
                <span
                  className={`text-[10px] font-medium ${
                    bit ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  b{bitPos}
                  {isMsb ? ' (S)' : ''}
                </span>
                <span className="mt-1 text-lg font-bold">{bit}</span>
                <span
                  className={`mt-0.5 text-[10px] ${
                    bit ? 'text-indigo-100' : 'text-slate-400'
                  }`}
                >
                  {isMsb ? '−128' : 2 ** bitPos}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Unsigned Decimal</p>
          <p className="mt-1 font-mono text-xl font-bold text-slate-900">
            {unsignedVal}
          </p>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4">
          <p className="text-xs font-medium text-indigo-700">
            2’s Complement (Signed)
          </p>
          <p className="mt-1 font-mono text-xl font-bold text-indigo-900">
            {twosCompVal > 0 ? `+${twosCompVal}` : twosCompVal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Hexadecimal / Octal
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">
            {hexStr} · {octalStr}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Sign-Magnitude</p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">
            {signBit === 1 && magnitude === 0 ? '−0' : signMagVal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">1’s Complement</p>
          <p className="mt-1 font-mono text-lg font-bold text-slate-900">
            {signBit === 1 && unsignedVal === 255 ? '−0' : onesCompVal}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">
            Bitwise NOT / 2’s Negation
          </p>
          <p className="mt-1 font-mono text-xs font-semibold text-slate-800">
            1’s: {invertedBits}
          </p>
          <p className="mt-0.5 font-mono text-xs font-semibold text-indigo-700">
            2’s: {negatedTwos}
          </p>
        </div>
      </div>
    </div>
  );
}
