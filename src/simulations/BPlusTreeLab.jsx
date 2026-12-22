import { useMemo, useState } from 'react';
import { Plus, RotateCcw, Search } from 'lucide-react';

// Pure functional B+ Tree helpers (order m = max children per internal node; max keys = m - 1)
function cloneNode(node) {
  return node.isLeaf
    ? { isLeaf: true, keys: [...node.keys] }
    : { isLeaf: false, keys: [...node.keys], children: node.children.map(cloneNode) };
}

function insertIntoTree(rootInput, key, order) {
  const maxKeys = order - 1;
  const logs = [];
  const root = cloneNode(rootInput);

  function insertRec(node) {
    if (node.isLeaf) {
      if (node.keys.includes(key)) {
        logs.push(`Key ${key} already exists in leaf [${node.keys.join(', ')}] — skipped.`);
        return null;
      }
      node.keys.push(key);
      node.keys.sort((a, b) => a - b);
      logs.push(`Insert ${key} into leaf → [${node.keys.join(', ')}]`);

      if (node.keys.length <= maxKeys) return null;

      // Split leaf: copy separator key up
      const splitIdx = Math.ceil(node.keys.length / 2);
      const right = { isLeaf: true, keys: node.keys.slice(splitIdx) };
      node.keys = node.keys.slice(0, splitIdx);
      const sepKey = right.keys[0];
      logs.push(`Leaf split! Left=[${node.keys.join(', ')}], Right=[${right.keys.join(', ')}], COPY separator ${sepKey} up.`);
      return { promoted: sepKey, right };
    }

    // Internal node routing
    let childIdx = 0;
    while (childIdx < node.keys.length && key >= node.keys[childIdx]) {
      childIdx++;
    }
    const split = insertRec(node.children[childIdx]);
    if (!split) return null;

    node.keys.splice(childIdx, 0, split.promoted);
    node.children.splice(childIdx + 1, 0, split.right);
    if (node.keys.length <= maxKeys) return null;

    // Split internal node: PUSH (move) middle key up
    const mid = Math.floor(node.keys.length / 2);
    const promoted = node.keys[mid];
    const right = {
      isLeaf: false,
      keys: node.keys.slice(mid + 1),
      children: node.children.slice(mid + 1),
    };
    node.keys = node.keys.slice(0, mid);
    node.children = node.children.slice(0, mid + 1);
    logs.push(`Internal split! PUSH middle key ${promoted} up (not duplicated).`);
    return { promoted, right };
  }

  const rootSplit = insertRec(root);
  if (rootSplit) {
    logs.push(`Root split! Create new root [${rootSplit.promoted}].`);
    return {
      root: { isLeaf: false, keys: [rootSplit.promoted], children: [root, rootSplit.right] },
      logs,
    };
  }
  return { root, logs };
}

function collectLevels(root) {
  const levels = [];
  let current = [{ node: root, path: '0' }];
  while (current.length > 0) {
    levels.push(current);
    const next = [];
    for (const item of current) {
      if (!item.node.isLeaf) {
        item.node.children.forEach((child, idx) => {
          next.push({ node: child, path: `${item.path}-${idx}` });
        });
      }
    }
    current = next;
  }
  return levels;
}

function traceSearch(root, target) {
  const visitedPaths = new Set();
  const steps = [];
  let node = root;
  let path = '0';
  while (true) {
    visitedPaths.add(path);
    if (node.isLeaf) {
      const found = node.keys.includes(target);
      steps.push(`Reached leaf [${node.keys.join(', ')}] → ${found ? `FOUND ${target} ✓` : `${target} NOT FOUND ✗`}`);
      return { visitedPaths, steps, found };
    }
    let idx = 0;
    while (idx < node.keys.length && target >= node.keys[idx]) idx++;
    steps.push(`At internal [${node.keys.join(', ')}]: follow child pointer #${idx} (${idx === 0 ? `< ${node.keys[0]}` : idx === node.keys.length ? `≥ ${node.keys[idx - 1]}` : `${node.keys[idx - 1]}..${node.keys[idx] - 1}`}).`);
    node = node.children[idx];
    path = `${path}-${idx}`;
  }
}

const DEFAULT_KEYS = [10, 20, 5, 15, 25, 30];

export default function BPlusTreeLab() {
  const [order, setOrder] = useState(4);
  const [keys, setKeys] = useState(DEFAULT_KEYS);
  const [inputKey, setInputKey] = useState('35');
  const [searchKey, setSearchKey] = useState('');
  const [lastLogs, setLastLogs] = useState(['Loaded default keys: 10, 20, 5, 15, 25, 30 (Order m=4, max 3 keys/node).']);

  const tree = useMemo(() => {
    let curr = { isLeaf: true, keys: [] };
    for (const k of keys) {
      curr = insertIntoTree(curr, k, order).root;
    }
    return curr;
  }, [keys, order]);

  const levels = useMemo(() => collectLevels(tree), [tree]);

  const searchResult = useMemo(() => {
    const val = Number(searchKey);
    if (searchKey.trim() === '' || Number.isNaN(val)) return null;
    return traceSearch(tree, val);
  }, [tree, searchKey]);

  const handleInsert = () => {
    const num = Number(inputKey);
    if (inputKey.trim() === '' || Number.isNaN(num) || !Number.isInteger(num)) return;
    const { logs } = insertIntoTree(tree, num, order);
    if (!keys.includes(num)) setKeys([...keys, num]);
    setLastLogs(logs);
    setInputKey('');
  };

  const reset = (nextOrder = order) => {
    setOrder(nextOrder);
    setKeys(DEFAULT_KEYS);
    setSearchKey('');
    setLastLogs([`Reset B+ Tree to order m=${nextOrder} (max ${nextOrder - 1} keys per node).`]);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-700">Order (m):</span>
          {[3, 4].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => reset(m)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                order === m ? 'bg-indigo-600 text-white' : 'border border-slate-300 bg-white text-slate-700'
              }`}
            >
              m = {m} (max {m - 1} keys)
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => reset(order)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-1.5">
          <input
            type="number"
            value={inputKey}
            onChange={(e) => setInputKey(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleInsert()}
            className="w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm"
            placeholder="Key"
          />
          <button
            type="button"
            onClick={handleInsert}
            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Plus className="h-3.5 w-3.5" /> Insert
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="number"
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            className="w-28 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm"
            placeholder="Search key"
          />
        </div>
      </div>

      {/* Tree Level Visualizer */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-5">
        <div className="space-y-6">
          {levels.map((level, lvlIdx) => {
            const isLeafRow = lvlIdx === levels.length - 1;
            return (
              <div key={lvlIdx} className="space-y-1.5">
                <div className="text-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {lvlIdx === 0 ? 'Root' : isLeafRow ? 'Leaf Level (Linked List →)' : `Internal Level ${lvlIdx}`}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {level.map((item, idx) => {
                    const hit = searchResult?.visitedPaths.has(item.path);
                    const boxStyle = hit
                      ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                      : item.node.isLeaf
                      ? 'border-emerald-500 bg-emerald-50/70'
                      : 'border-indigo-500 bg-indigo-50/70';
                    return (
                      <div key={item.path} className="flex items-center gap-2">
                        <div className={`flex divide-x divide-slate-300 rounded-lg border-2 ${boxStyle}`}>
                          {item.node.keys.length === 0 ? (
                            <span className="px-3 py-1.5 font-mono text-xs text-slate-400">empty</span>
                          ) : (
                            item.node.keys.map((k) => (
                              <span
                                key={k}
                                className={`px-3 py-1.5 font-mono text-xs font-bold ${
                                  searchResult && Number(searchKey) === k && item.node.isLeaf
                                    ? 'bg-amber-300 text-slate-900'
                                    : 'text-slate-900'
                                }`}
                              >
                                {k}{item.node.isLeaf ? '*' : ''}
                              </span>
                            ))
                          )}
                        </div>
                        {isLeafRow && idx < level.length - 1 && (
                          <span className="font-bold text-emerald-600">→</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Operation Log */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
        <div className="mb-1.5 font-bold text-slate-800">
          {searchResult ? `Search Trace for ${searchKey}` : 'Last Insertion Trace'}
        </div>
        <ol className="list-decimal space-y-1 pl-4 font-mono text-slate-700">
          {(searchResult ? searchResult.steps : lastLogs).map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ol>
      </div>
    </div>
  );
}
