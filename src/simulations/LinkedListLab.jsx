import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';

export default function LinkedListLab() {
  const [nodes, setNodes] = useState([10, 20, 30]);
  const [value, setValue] = useState('40');
  const [highlightIdx, setHighlightIdx] = useState(-1);
  const [status, setStatus] = useState('Singly linked list ready.');

  const parseVal = () => {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  };

  const insertHead = () => {
    const n = parseVal();
    if (n === null || nodes.length >= 7) {
      setStatus(n === null ? 'Enter a valid number.' : 'Max 7 nodes for display.');
      return;
    }
    setNodes((prev) => [n, ...prev]);
    setHighlightIdx(0);
    setValue(String(n + 10));
    setStatus(`Inserted ${n} at head in O(1).`);
  };

  const insertTail = () => {
    const n = parseVal();
    if (n === null || nodes.length >= 7) {
      setStatus(n === null ? 'Enter a valid number.' : 'Max 7 nodes for display.');
      return;
    }
    setNodes((prev) => [...prev, n]);
    setHighlightIdx(nodes.length);
    setValue(String(n + 10));
    setStatus(`Inserted ${n} at tail.`);
  };

  const deleteHead = () => {
    if (nodes.length === 0) {
      setStatus('List is already empty.');
      return;
    }
    const removed = nodes[0];
    setNodes((prev) => prev.slice(1));
    setHighlightIdx(-1);
    setStatus(`Deleted head node ${removed} in O(1).`);
  };

  const deleteTail = () => {
    if (nodes.length === 0) {
      setStatus('List is already empty.');
      return;
    }
    const removed = nodes[nodes.length - 1];
    setNodes((prev) => prev.slice(0, -1));
    setHighlightIdx(-1);
    setStatus(`Deleted tail node ${removed} (O(n) traversal in singly list).`);
  };

  const searchNode = () => {
    const n = parseVal();
    if (n === null) return;
    const idx = nodes.indexOf(n);
    setHighlightIdx(idx);
    setStatus(
      idx >= 0
        ? `Found ${n} at position ${idx} (${idx + 1} node visit${idx ? 's' : ''}).`
        : `Value ${n} not found after traversing all ${nodes.length} nodes.`
    );
  };

  const reverseList = () => {
    setNodes((prev) => [...prev].reverse());
    setHighlightIdx(-1);
    setStatus('Reversed list links in-place: O(n) time, O(1) space.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Node value"
          className="w-20 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-xs"
        />
        <button type="button" onClick={insertHead} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700">
          + Head
        </button>
        <button type="button" onClick={insertTail} className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700">
          + Tail
        </button>
        <button type="button" onClick={deleteHead} className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100">
          − Head
        </button>
        <button type="button" onClick={deleteTail} className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100">
          − Tail
        </button>
        <button type="button" onClick={searchNode} className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100">
          Search
        </button>
        <button type="button" onClick={reverseList} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
          Reverse
        </button>
        <button
          type="button"
          onClick={() => {
            setNodes([10, 20, 30]);
            setHighlightIdx(-1);
            setStatus('Reset to 10 → 20 → 30 → NULL.');
          }}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <div className="flex min-w-max items-center gap-2">
          <span className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-bold text-white">
            HEAD
          </span>
          <ArrowRight className="h-4 w-4 text-slate-500" />
          {nodes.map((val, idx) => (
            <div key={`${val}-${idx}`} className="flex items-center gap-2">
              <div
                className={`flex overflow-hidden rounded-lg border font-mono text-sm font-bold ${
                  idx === highlightIdx
                    ? 'border-emerald-600 ring-2 ring-emerald-200'
                    : 'border-slate-300'
                }`}
              >
                <span
                  className={`px-3.5 py-2 ${
                    idx === highlightIdx
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white text-slate-900'
                  }`}
                >
                  {val}
                </span>
                <span className="border-l border-slate-200 bg-slate-100 px-2 py-2 text-[10px] font-semibold text-slate-500">
                  next
                </span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-500" />
            </div>
          ))}
          <span className="rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-slate-500">
            NULL
          </span>
        </div>
      </div>

      <p aria-live="polite" className="text-xs font-medium text-slate-600">
        {status}
      </p>
    </div>
  );
}
