import { CheckpointRow } from './CheckpointRow.jsx'

export function CheckpointList({ checkpoints, waitData }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1 px-1">
        <svg className="w-3.5 h-3.5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">TSA Security</span>
      </div>
      <div className="bg-surface-700 bg-opacity-40 rounded-lg px-3">
        {checkpoints.map(cp => (
          <CheckpointRow
            key={cp.id}
            name={cp.name}
            data={waitData[cp.id]}
            hasPrecheck={cp.hasPrecheck}
          />
        ))}
      </div>
    </div>
  )
}
