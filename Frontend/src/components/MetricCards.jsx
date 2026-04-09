// Top 4 sensor value cards — sensor values

export default function MetricCards({ sensors }) {
  const cards = [
    {
      label: 'Air Temperature',
      value: sensors.airTemp,
      unit:  'K',
      sub:   'Target: 298–303 K',
      color: 'blue'
    },
    {
      label: 'Rotational Speed',
      value: sensors.rpm,
      unit:  'rpm',
      sub:   'Target: 1200–2000',
      color: 'green'
    },
    {
      label: 'Torque',
      value: sensors.torque,
      unit:  'Nm',
      sub:   'Threshold: 60 Nm',
      color: 'amber'
    },
    {
      label: 'Tool Wear',
      value: sensors.wear,
      unit:  'min',
      sub:   'Max: 250 min',
      color: 'red'
    }
  ]

  return (
    <div className="metrics-row">
      {cards.map((card) => (
        <div key={card.label} className={`metric-card ${card.color}`}>
          <div className="metric-label">{card.label}</div>
          <div className="metric-value">
            {typeof card.value === 'number'
              ? Number.isInteger(card.value)
                ? card.value
                : card.value.toFixed(1)
              : card.value}
            <span className="metric-unit">{card.unit}</span>
          </div>
          <div className="metric-sub">{card.sub}</div>
        </div>
      ))}
    </div>
  )
}
