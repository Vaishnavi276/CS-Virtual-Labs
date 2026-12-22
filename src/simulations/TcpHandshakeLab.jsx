import { useMemo, useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';

function buildSteps(isnClient, isnServer, payloadBytes) {
  const x = Number(isnClient) || 1000;
  const y = Number(isnServer) || 5000;
  const len = Math.max(1, Number(payloadBytes) || 400);
  return [
    {
      dir: 'C → S',
      flags: 'SYN',
      seq: x,
      ack: '—',
      clientState: 'SYN_SENT',
      serverState: 'LISTEN',
      note: 'Client initiates 3-way handshake; SYN consumes 1 sequence number.',
    },
    {
      dir: 'S → C',
      flags: 'SYN + ACK',
      seq: y,
      ack: x + 1,
      clientState: 'SYN_SENT',
      serverState: 'SYN_RCVD',
      note: `Server acknowledges client SYN (${x}+1=${x + 1}) and sends its own ISN (${y}).`,
    },
    {
      dir: 'C → S',
      flags: 'ACK',
      seq: x + 1,
      ack: y + 1,
      clientState: 'ESTABLISHED',
      serverState: 'ESTABLISHED',
      note: 'Handshake complete! Pure ACK consumes 0 sequence numbers.',
    },
    {
      dir: 'C → S',
      flags: `PSH + ACK (${len} B)`,
      seq: x + 1,
      ack: y + 1,
      clientState: 'ESTABLISHED',
      serverState: 'ESTABLISHED',
      note: `Client sends ${len} bytes: byte numbers ${x + 1} .. ${x + len}.`,
    },
    {
      dir: 'S → C',
      flags: 'ACK',
      seq: y + 1,
      ack: x + 1 + len,
      clientState: 'ESTABLISHED',
      serverState: 'ESTABLISHED',
      note: `Server confirms receipt by asking for next byte ${x + 1 + len}.`,
    },
    {
      dir: 'C → S',
      flags: 'FIN + ACK',
      seq: x + 1 + len,
      ack: y + 1,
      clientState: 'FIN_WAIT_1',
      serverState: 'CLOSE_WAIT',
      note: '4-way teardown starts: FIN consumes 1 sequence number.',
    },
    {
      dir: 'S → C',
      flags: 'ACK',
      seq: y + 1,
      ack: x + 2 + len,
      clientState: 'FIN_WAIT_2',
      serverState: 'CLOSE_WAIT',
      note: 'Server ACKs client FIN (half-closed; server may still finish sending).',
    },
    {
      dir: 'S → C',
      flags: 'FIN + ACK',
      seq: y + 1,
      ack: x + 2 + len,
      clientState: 'TIME_WAIT (2×MSL)',
      serverState: 'LAST_ACK',
      note: 'Server closes its direction; FIN consumes 1 sequence number.',
    },
    {
      dir: 'C → S',
      flags: 'ACK',
      seq: x + 2 + len,
      ack: y + 2,
      clientState: 'TIME_WAIT → CLOSED',
      serverState: 'CLOSED',
      note: 'Final ACK sent; client waits 2×MSL before freeing socket tuple.',
    },
  ];
}

export default function TcpHandshakeLab() {
  const [isnClient, setIsnClient] = useState(1000);
  const [isnServer, setIsnServer] = useState(5000);
  const [payloadBytes, setPayloadBytes] = useState(400);
  const [stepIdx, setStepIdx] = useState(2);

  const steps = useMemo(
    () => buildSteps(isnClient, isnServer, payloadBytes),
    [isnClient, isnServer, payloadBytes],
  );
  const current = steps[stepIdx];

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3 text-xs">
        <label className="space-y-1">
          <span className="font-bold text-slate-700">Client ISN (x)</span>
          <input
            type="number"
            value={isnClient}
            onChange={(e) => setIsnClient(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono"
          />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-slate-700">Server ISN (y)</span>
          <input
            type="number"
            value={isnServer}
            onChange={(e) => setIsnServer(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono"
          />
        </label>
        <label className="space-y-1">
          <span className="font-bold text-slate-700">Data Payload (bytes)</span>
          <input
            type="number"
            min="1"
            max="10000"
            value={payloadBytes}
            onChange={(e) => setPayloadBytes(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono"
          />
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            disabled={stepIdx === 0}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
          >
            ← Prev Step
          </button>
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            disabled={stepIdx === steps.length - 1}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
          >
            Next Step <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setStepIdx(0)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Restart
        </button>
      </div>

      {/* Endpoint State Header */}
      <div className="grid grid-cols-2 gap-3 text-center text-xs">
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3">
          <div className="font-bold text-indigo-900">CLIENT STATE</div>
          <div className="mt-1 font-mono text-sm font-bold text-indigo-700">{current.clientState}</div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3">
          <div className="font-bold text-emerald-900">SERVER STATE</div>
          <div className="mt-1 font-mono text-sm font-bold text-emerald-700">{current.serverState}</div>
        </div>
      </div>

      {/* Exchange Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Direction</th>
              <th className="px-3 py-2">Flags</th>
              <th className="px-3 py-2">Seq</th>
              <th className="px-3 py-2">Ack</th>
              <th className="px-3 py-2">Client / Server</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono">
            {steps.map((s, idx) => (
              <tr
                key={idx}
                onClick={() => setStepIdx(idx)}
                className={`cursor-pointer transition ${
                  idx === stepIdx
                    ? 'bg-amber-50 font-bold text-slate-900'
                    : idx < stepIdx
                    ? 'bg-emerald-50/30 text-slate-700'
                    : 'text-slate-400'
                }`}
              >
                <td className="px-3 py-2">{idx + 1}</td>
                <td className="px-3 py-2">{s.dir}</td>
                <td className="px-3 py-2">{s.flags}</td>
                <td className="px-3 py-2">{s.seq}</td>
                <td className="px-3 py-2">{s.ack}</td>
                <td className="px-3 py-2 font-sans text-[11px]">{s.clientState} / {s.serverState}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 px-4 py-3 text-xs text-slate-800">
        <strong>Step {stepIdx + 1} ({current.dir} {current.flags}):</strong> {current.note}
      </div>
    </div>
  );
}
