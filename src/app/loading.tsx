export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50/50 p-4">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"></div>
        <h2 className="text-lg font-bold text-slate-800">Please wait</h2>
        <p className="text-sm text-slate-500 max-w-xs">
          We are loading the spare parts inventory and setting up your workspace...
        </p>
      </div>
    </div>
  );
}
