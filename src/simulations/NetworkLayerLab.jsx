import { useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const LAYERS = [
  {
    num: 7,
    osi: 'Application',
    tcpip: 'Application',
    pdu: 'Data',
    header: 'HTTP GET /',
    color: 'border-indigo-400 bg-indigo-50 text-indigo-900',
    badge: 'bg-indigo-600 text-white',
    protocols: 'HTTP, DNS, SMTP, FTP, IMAP',
    role: 'Provides user-facing network services and message semantics.',
  },
  {
    num: 6,
    osi: 'Presentation',
    tcpip: 'Application',
    pdu: 'Data',
    header: 'TLS / UTF-8',
    color: 'border-indigo-300 bg-indigo-50/70 text-indigo-900',
    badge: 'bg-indigo-500 text-white',
    protocols: 'TLS/SSL, JSON, JPEG, Base64',
    role: 'Translates, compresses, and encrypts application data.',
  },
  {
    num: 5,
    osi: 'Session',
    tcpip: 'Application',
    pdu: 'Data',
    header: 'Session ID',
    color: 'border-indigo-200 bg-indigo-50/40 text-indigo-900',
    badge: 'bg-indigo-400 text-white',
    protocols: 'RPC, NetBIOS, SIP',
    role: 'Manages dialogs, checkpoints, and session establishment.',
  },
  {
    num: 4,
    osi: 'Transport',
    tcpip: 'Transport',
    pdu: 'Segment',
    header: 'TCP [54321→80]',
    color: 'border-amber-400 bg-amber-50 text-amber-900',
    badge: 'bg-amber-600 text-white',
    protocols: 'TCP, UDP',
    role: 'Process-to-process delivery via ports, reliability, and congestion control.',
  },
  {
    num: 3,
    osi: 'Network',
    tcpip: 'Internet',
    pdu: 'Packet',
    header: 'IP [10.0.0.2→93.184.216.34]',
    color: 'border-blue-400 bg-blue-50 text-blue-900',
    badge: 'bg-blue-600 text-white',
    protocols: 'IPv4, IPv6, ICMP, ARP, OSPF',
    role: 'Logical addressing, fragmentation, and multi-hop routing.',
  },
  {
    num: 2,
    osi: 'Data Link',
    tcpip: 'Network Access',
    pdu: 'Frame',
    header: 'MAC [AA:11→BB:22]',
    trailer: 'FCS (CRC-32)',
    color: 'border-emerald-400 bg-emerald-50 text-emerald-900',
    badge: 'bg-emerald-600 text-white',
    protocols: 'Ethernet (802.3), Wi-Fi (802.11)',
    role: 'Hop-to-hop framing, MAC addressing, error detection, and flow control.',
  },
  {
    num: 1,
    osi: 'Physical',
    tcpip: 'Network Access',
    pdu: 'Bits',
    header: '10110010...',
    color: 'border-slate-400 bg-slate-100 text-slate-900',
    badge: 'bg-slate-700 text-white',
    protocols: 'Copper, Fiber, Radio Waves',
    role: 'Transmits raw encoded bits as electrical, optical, or RF signals.',
  },
];

export default function NetworkLayerLab() {
  const [direction, setDirection] = useState('send');
  const [activeIdx, setActiveIdx] = useState(0);
  const [payload, setPayload] = useState('GET /index.html');

  const layer = LAYERS[activeIdx];
  // Compute visible headers depending on current layer
  const hasTcp = layer.num <= 4;
  const hasIp = layer.num <= 3;
  const hasMac = layer.num <= 2;
  const isBits = layer.num === 1;

  const stepDown = () => setActiveIdx((i) => Math.min(LAYERS.length - 1, i + 1));
  const stepUp = () => setActiveIdx((i) => Math.max(0, i - 1));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setDirection('send'); setActiveIdx(0); }}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
              direction === 'send' ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
            }`}
          >
            <ArrowDown className="h-3.5 w-3.5" /> Sender (Encapsulate)
          </button>
          <button
            type="button"
            onClick={() => { setDirection('recv'); setActiveIdx(6); }}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold ${
              direction === 'recv' ? 'bg-emerald-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
            }`}
          >
            <ArrowUp className="h-3.5 w-3.5" /> Receiver (Decapsulate)
          </button>
        </div>

        <input
          value={payload}
          onChange={(e) => setPayload(e.target.value)}
          className="w-56 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
          placeholder="Application payload"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Stack List */}
        <div className="space-y-1.5">
          {LAYERS.map((l, idx) => (
            <button
              key={l.num}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition ${
                idx === activeIdx
                  ? `${l.color} ring-2 ring-indigo-500/40 font-bold`
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span>
                <span className={`mr-2 inline-block rounded px-1.5 py-0.5 text-[10px] font-bold ${l.badge}`}>
                  L{l.num}
                </span>
                {l.osi}
              </span>
              <span className="text-[10px] text-slate-500">TCP/IP: {l.tcpip}</span>
            </button>
          ))}
        </div>

        {/* Live Packet Anatomy */}
        <div className="flex flex-col justify-between space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900">
                Layer {layer.num}: {layer.osi}
              </h4>
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px] font-bold text-slate-800">
                PDU: {layer.pdu}
              </span>
            </div>
            <p className="text-xs text-slate-700">{layer.role}</p>
            <p className="text-[11px] text-slate-500">
              <strong>TCP/IP Layer:</strong> {layer.tcpip} &nbsp;|&nbsp; <strong>Protocols:</strong> {layer.protocols}
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              {direction === 'send' ? 'Encapsulated Unit Passing Down' : 'Unit Arriving & Stripped Up'}
            </div>
            {isBits ? (
              <div className="rounded-lg bg-slate-900 px-3 py-3 text-center font-mono text-xs font-bold text-emerald-400">
                01001000 01010100 01010100 01010000 10110010 ... (Bits on Wire)
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-1 font-mono text-[11px]">
                {hasMac && (
                  <span className="rounded border border-emerald-500 bg-emerald-100 px-2 py-2 font-bold text-emerald-900">
                    MAC Hdr
                  </span>
                )}
                {hasIp && (
                  <span className="rounded border border-blue-500 bg-blue-100 px-2 py-2 font-bold text-blue-900">
                    IP Hdr
                  </span>
                )}
                {hasTcp && (
                  <span className="rounded border border-amber-500 bg-amber-100 px-2 py-2 font-bold text-amber-900">
                    TCP Hdr
                  </span>
                )}
                <span className="flex-1 rounded border border-indigo-400 bg-indigo-100 px-2 py-2 text-center font-bold text-indigo-900">
                  {payload.slice(0, 22) || 'Data'}
                </span>
                {hasMac && (
                  <span className="rounded border border-emerald-500 bg-emerald-100 px-2 py-2 font-bold text-emerald-900">
                    FCS
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex justify-between gap-2">
            <button
              type="button"
              onClick={stepUp}
              disabled={activeIdx === 0}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
            >
              ↑ Move Up
            </button>
            <button
              type="button"
              onClick={stepDown}
              disabled={activeIdx === LAYERS.length - 1}
              className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
            >
              Move Down ↓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
