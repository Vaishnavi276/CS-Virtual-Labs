import { useMemo, useState } from 'react';

function parseAttrs(str) {
  return [...new Set(str.toUpperCase().split(/[,\s]+/).map((s) => s.trim()).filter(Boolean))];
}

function parseFds(str) {
  return str
    .split(/[,;\n]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => {
      const [lhsRaw, rhsRaw] = part.split(/->|→/);
      if (!lhsRaw || !rhsRaw) return null;
      const lhs = lhsRaw.toUpperCase().replace(/[^A-Z]/g, '').split('');
      const rhs = rhsRaw.toUpperCase().replace(/[^A-Z]/g, '').split('');
      if (lhs.length === 0 || rhs.length === 0) return null;
      return { lhs: [...new Set(lhs)], rhs: [...new Set(rhs)], label: `${[...new Set(lhs)].join('')} → ${[...new Set(rhs)].join('')}` };
    })
    .filter(Boolean);
}

function computeClosure(seed, fds) {
  const closure = new Set(seed);
  const steps = [`Start: {${[...closure].join(', ')}}`];
  let changed = true;
  while (changed) {
    changed = false;
    for (const fd of fds) {
      if (fd.lhs.every((a) => closure.has(a))) {
        const added = fd.rhs.filter((a) => !closure.has(a));
        if (added.length > 0) {
          added.forEach((a) => closure.add(a));
          steps.push(`Apply ${fd.label}: add {${added.join(', ')}} → {${[...closure].sort().join(', ')}}`);
          changed = true;
        }
      }
    }
  }
  return { set: [...closure].sort(), steps };
}

function findCandidateKeys(attrs, fds) {
  const n = attrs.length;
  if (n === 0 || n > 8) return [];
  const cks = [];
  for (let size = 1; size <= n; size++) {
    const combos = [];
    const backtrack = (start, curr) => {
      if (curr.length === size) {
        combos.push([...curr]);
        return;
      }
      for (let i = start; i < n; i++) {
        curr.push(attrs[i]);
        backtrack(i + 1, curr);
        curr.pop();
      }
    };
    backtrack(0, []);
    for (const combo of combos) {
      if (cks.some((ck) => ck.every((a) => combo.includes(a)))) continue;
      if (computeClosure(combo, fds).set.length === n) {
        cks.push(combo);
      }
    }
  }
  return cks;
}

function checkNormalForm(attrs, fds, cks) {
  const prime = new Set(cks.flat());
  const nonPrime = attrs.filter((a) => !prime.has(a));
  const isSuperKey = (set) => computeClosure(set, fds).set.length === attrs.length;

  let bcnfFail = null;
  let threeNfFail = null;
  let twoNfFail = null;

  for (const fd of fds) {
    for (const y of fd.rhs) {
      if (fd.lhs.includes(y)) continue; // trivial
      const lhsSk = isSuperKey(fd.lhs);
      if (!lhsSk && !bcnfFail) bcnfFail = `${fd.lhs.join('')} → ${y} (LHS not superkey)`;
      if (!lhsSk && !prime.has(y) && !threeNfFail) threeNfFail = `${fd.lhs.join('')} → ${y} (LHS not superkey, ${y} non-prime)`;
      if (nonPrime.includes(y)) {
        const isProperSubsetOfCk = cks.some(
          (ck) => fd.lhs.length < ck.length && fd.lhs.every((a) => ck.includes(a)),
        );
        if (isProperSubsetOfCk && !twoNfFail) {
          twoNfFail = `${fd.lhs.join('')} → ${y} (partial dependency on non-prime ${y})`;
        }
      }
    }
  }

  if (twoNfFail) return { level: '1NF', reason: twoNfFail, prime: [...prime].sort() };
  if (threeNfFail) return { level: '2NF', reason: threeNfFail, prime: [...prime].sort() };
  if (bcnfFail) return { level: '3NF', reason: bcnfFail, prime: [...prime].sort() };
  return { level: 'BCNF', reason: 'Every non-trivial FD has a superkey on the LHS.', prime: [...prime].sort() };
}

export default function FdClosureLab() {
  const [tab, setTab] = useState('closure');
  const [attrsText, setAttrsText] = useState('A, B, C');
  const [fdsText, setFdsText] = useState('AB -> C, C -> B');
  const [seedText, setSeedText] = useState('AC');
  const [r1Text, setR1Text] = useState('A, B');
  const [r2Text, setR2Text] = useState('A, C');

  const attrs = useMemo(() => parseAttrs(attrsText), [attrsText]);
  const fds = useMemo(() => parseFds(fdsText), [fdsText]);
  const seed = useMemo(() => seedText.toUpperCase().replace(/[^A-Z]/g, '').split('').filter((a) => attrs.includes(a)), [seedText, attrs]);
  const closure = useMemo(() => computeClosure([...new Set(seed)], fds), [seed, fds]);
  const candidateKeys = useMemo(() => findCandidateKeys(attrs, fds), [attrs, fds]);
  const nf = useMemo(() => checkNormalForm(attrs, fds, candidateKeys), [attrs, fds, candidateKeys]);

  const losslessCheck = useMemo(() => {
    const r1 = parseAttrs(r1Text).filter((a) => attrs.includes(a));
    const r2 = parseAttrs(r2Text).filter((a) => attrs.includes(a));
    const common = r1.filter((a) => r2.includes(a));
    const unionAll = [...new Set([...r1, ...r2])];
    const coversAll = attrs.every((a) => unionAll.includes(a));
    const commonClosure = computeClosure(common, fds).set;
    const isSkR1 = r1.length > 0 && r1.every((a) => commonClosure.includes(a));
    const isSkR2 = r2.length > 0 && r2.every((a) => commonClosure.includes(a));
    const lossless = coversAll && common.length > 0 && (isSkR1 || isSkR2);
    return { r1, r2, common, commonClosure, coversAll, isSkR1, isSkR2, lossless };
  }, [r1Text, r2Text, attrs, fds]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('closure')}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
            tab === 'closure' ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
          }`}
        >
          Closure, Keys &amp; Normal Form
        </button>
        <button
          type="button"
          onClick={() => setTab('decomp')}
          className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
            tab === 'decomp' ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
          }`}
        >
          Lossless Decomposition Test
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">Relation Attributes R (comma separated)</label>
          <input
            value={attrsText}
            onChange={(e) => setAttrsText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
            placeholder="A, B, C, D"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-slate-700">Functional Dependencies F</label>
          <input
            value={fdsText}
            onChange={(e) => setFdsText(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
            placeholder="AB -> C, C -> B"
          />
        </div>
      </div>

      {tab === 'closure' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-40">
              <label className="mb-1 block text-xs font-bold text-slate-700">Seed Attributes X</label>
              <input
                value={seedText}
                onChange={(e) => setSeedText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm uppercase"
                placeholder="A"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: '3NF not BCNF', a: 'A, B, C', f: 'AB -> C, C -> B', s: 'AC' },
                { label: '1NF (Partial FD)', a: 'A, B, C, D', f: 'AB -> C, A -> D', s: 'AB' },
                { label: '2NF (Transitive)', a: 'A, B, C', f: 'A -> B, B -> C', s: 'A' },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setAttrsText(p.a);
                    setFdsText(p.f);
                    setSeedText(p.s);
                  }}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-indigo-50"
                >
                  Preset: {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wide text-indigo-700">
                Attribute Closure ({[...new Set(seed)].join('') || '∅'})⁺ = {`{${closure.set.join(', ')}}`}
              </div>
              <ol className="list-decimal space-y-1 pl-4 font-mono text-xs text-slate-700">
                {closure.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-emerald-800">Keys &amp; Highest Normal Form</span>
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">
                  {nf.level}
                </span>
              </div>
              <p className="text-xs text-slate-700">
                <strong>Candidate Keys:</strong>{' '}
                <span className="font-mono">{candidateKeys.map((k) => `{${k.join('')}}`).join(', ') || 'None'}</span>
              </p>
              <p className="text-xs text-slate-700">
                <strong>Prime Attributes:</strong>{' '}
                <span className="font-mono">{`{${nf.prime.join(', ')}}`}</span>
              </p>
              <p className="text-xs text-slate-700">
                <strong>Why {nf.level}:</strong> {nf.reason}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Decomposed Table R1</label>
              <input
                value={r1Text}
                onChange={(e) => setR1Text(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
                placeholder="A, B"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">Decomposed Table R2</label>
              <input
                value={r2Text}
                onChange={(e) => setR2Text(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-sm"
                placeholder="A, C"
              />
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-2 text-xs ${
              losslessCheck.lossless
                ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900'
                : 'border-rose-200 bg-rose-50/60 text-rose-900'
            }`}
          >
            <div className="text-sm font-bold">
              {losslessCheck.lossless ? 'LOSSLESS JOIN DECOMPOSITION ✓' : 'LOSSY DECOMPOSITION ✗'}
            </div>
            <p>1. R1 ∪ R2 covers all attributes of R: <strong>{losslessCheck.coversAll ? 'Yes' : 'No'}</strong></p>
            <p>2. Intersection R1 ∩ R2 = <span className="font-mono">{`{${losslessCheck.common.join(', ')}}`}</span></p>
            <p>3. Closure (R1 ∩ R2)⁺ = <span className="font-mono">{`{${losslessCheck.commonClosure.join(', ')}}`}</span></p>
            <p>
              4. Superkey of R1? <strong>{losslessCheck.isSkR1 ? 'Yes' : 'No'}</strong> | Superkey of R2?{' '}
              <strong>{losslessCheck.isSkR2 ? 'Yes' : 'No'}</strong>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
