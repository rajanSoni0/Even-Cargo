export default function MetricList({ metrics, className = '' }) {
  return (
    <ul className={`metric-list grid gap-6 ${className}`} role="list">
      {metrics.map(({ value, label }) => (
        <li className="metric" key={label}>
          <strong className="metric-value">{value}</strong>{' '}
          <span className="metric-label">{label}</span>
        </li>
      ))}
    </ul>
  )
}
