export function Footer() {
  return (
    <footer className="border-t border-surface-600 mt-16 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xs text-muted">
              <span className="font-semibold text-wait-yellow">⚠ Simulated Data</span>
              {' '}— Wait times are generated for demonstration purposes only.
            </p>
            <p className="text-xs text-surface-500 mt-1">
              Not affiliated with TSA, CBP, or any airport authority. For real wait times, check{' '}
              <span className="text-muted">MyTSA app</span> or the{' '}
              <span className="text-muted">CBP One app</span>.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-surface-500">
            <span>🛡 TSA PreCheck</span>
            <span>·</span>
            <span>🌐 CBP Global Entry</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
