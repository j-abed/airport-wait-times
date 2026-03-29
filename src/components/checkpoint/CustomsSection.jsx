import { CheckpointRow } from './CheckpointRow.jsx'

export function CustomsSection({ customs, waitData }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1 px-1">
        <svg className="w-3.5 h-3.5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-wider text-muted">Customs & Immigration (CBP)</span>
      </div>
      <div className="bg-surface-700 bg-opacity-40 rounded-lg px-3">
        {customs.map(cp => (
          <CheckpointRow
            key={cp.id}
            name={cp.name}
            data={waitData[cp.id]}
            hasPrecheck={false}
            isCustoms={true}
          />
        ))}
      </div>
    </div>
  )
}
