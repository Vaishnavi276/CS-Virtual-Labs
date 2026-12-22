import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';

function ipToInt(ipStr) {
  const parts = ipStr.trim().split('.');
  if (parts.length !== 4) return null;
  let num = 0;
  for (const p of parts) {
    if (!/^\d+$/.test(p)) return null;
    const oct = Number(p);
    if (oct < 0 || oct > 255) return null;
    num = ((num << 8) + oct) >>> 0;
  }
  return num;
}

function intToIp(num) {
  return [
    (num >>> 24) & 255,
    (num >>> 16) & 255,
    (num >>> 8) & 255,
    num & 255,
  ].join('.');
}

function intToBin(num) {
  return [
    ((num >>> 24) & 255).toString(2).padStart(8, '0'),
    ((num >>> 16) & 255).toString(2).padStart(8, '0'),
    ((num >>> 8) & 255).toString(2).padStart(8, '0'),
    (num & 255).toString(2).padStart(8, '0'),
  ].join('.');
}

const PRESETS = [
  { label: '/26 Host Subnet', ip: '192.168.45.130', prefix: 26 },
  { label: '/22 Corporate Block', ip: '172.16.25.80', prefix: 22 },
  { label: '/30 Point-to-Point', ip: '10.0.12.5', prefix: 30 },
  { label: '/32 Host Route', ip: '203.0.113.42', prefix: 32 },
];

export default function SubnettingLab() {
  const [ipText, setIpText] = useState('192.168.45.130');
  const [prefix, setPrefix] = useState(26);

  const calc = useMemo(() => {
    const ipInt = ipToInt(ipText);
    if (ipInt === null) return { error: 'Enter a valid IPv4 address (4 octets, 0–255).' };

    const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const wildcardInt = (~maskInt) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const broadcastInt = (networkInt | wildcardInt) >>> 0;
    const totalIps = 2 ** (32 - prefix);

    let usableCount = 0;
    let firstHost = 'N/A';
    let lastHost = 'N/A';
    if (prefix <= 30) {
      usableCount = totalIps - 2;
      firstHost = intToIp((networkInt + 1) >>> 0);
      lastHost = intToIp((broadcastInt - 1) >>> 0);
    } else if (prefix === 31) {
      usableCount = 2; // RFC 3021 point-to-point
      firstHost = intToIp(networkInt);
      lastHost = intToIp(broadcastInt);
    } else {
      usableCount = 1;
      firstHost = intToIp(networkInt);
      lastHost = intToIp(networkInt);
    }

    return {
      error: null,
      ipBin: intToBin(ipInt),
      mask: intToIp(maskInt),
      maskBin: intToBin(maskInt),
      wildcard: intToIp(wildcardInt),
      network: intToIp(networkInt),
      broadcast: intToIp(broadcastInt),
      totalIps,
      usableCount,
      firstHost,
      lastHost,
    };
  }, [ipText, prefix]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => { setIpText(p.ip); setPrefix(p.prefix); }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-indigo-50"
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => { setIpText('192.168.45.130'); setPrefix(26); }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">IPv4 Address</label>
          <input
            value={ipText}
            onChange={(e) => setIpText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
            placeholder="192.168.45.130"
          />
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs font-bold text-slate-700">
            <span>CIDR Prefix Length</span>
            <span className="font-mono text-indigo-700">/{prefix} ({32 - prefix} host bits)</span>
          </div>
          <input
            type="range"
            min="8"
            max="32"
            value={prefix}
            onChange={(e) => setPrefix(Number(e.target.value))}
            className="mt-2 w-full"
          />
        </div>
      </div>

      {calc.error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
          {calc.error}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-xs">
            {[
              { label: 'Subnet Mask', val: calc.mask, cls: 'border-indigo-200 bg-indigo-50 text-indigo-900' },
              { label: 'Network Address', val: `${calc.network}/${prefix}`, cls: 'border-blue-200 bg-blue-50 text-blue-900' },
              { label: 'Broadcast Address', val: calc.broadcast, cls: 'border-amber-200 bg-amber-50 text-amber-900' },
              { label: 'Usable Host Range', val: `${calc.firstHost} – ${calc.lastHost}`, cls: 'border-emerald-200 bg-emerald-50 text-emerald-900' },
              { label: 'Total / Usable IPs', val: `${calc.totalIps.toLocaleString()} / ${calc.usableCount.toLocaleString()}`, cls: 'border-slate-200 bg-white text-slate-900' },
              { label: 'Wildcard Mask', val: calc.wildcard, cls: 'border-slate-200 bg-white text-slate-900' },
            ].map((card) => (
              <div key={card.label} className={`rounded-xl border p-3 ${card.cls}`}>
                <div className="text-[10px] font-bold uppercase opacity-75">{card.label}</div>
                <div className="mt-1 font-mono text-sm font-bold">{card.val}</div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 font-mono text-[11px] text-slate-200 space-y-1 overflow-x-auto">
            <div><span className="text-slate-400">IP   (bin): </span><span className="text-sky-300">{calc.ipBin}</span></div>
            <div><span className="text-slate-400">Mask (bin): </span><span className="text-emerald-300">{calc.maskBin}</span></div>
            <div className="text-[10px] text-slate-400 pt-1">
              {prefix === 31 ? 'RFC 3021 /31 link uses both addresses for point-to-point routers.' : prefix === 32 ? '/32 represents a single host route.' : 'Network = IP AND Mask; Broadcast = Network OR Wildcard.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
