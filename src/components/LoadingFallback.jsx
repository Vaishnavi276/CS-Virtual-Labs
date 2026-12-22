export default function LoadingFallback({ label = 'Loading module...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs"
    >
      <div
        className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-200 border-t-indigo-600"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
}
