// components/SensorControls.jsx
// 5 sliders + Predict button
// onChange → parent - sensor values sends into App.jsx

export default function SensorControls({ sensors, onChange, onPredict, loading }) {
  const sliders = [
    {
      id:    'airTemp',
      label: 'AIR TEMPERATURE (K)',
      min:   295, max: 315, step: 0.1,
      decimals: 1
    },
    {
      id:    'procTemp',
      label: 'PROCESS TEMPERATURE (K)',
      min:   305, max: 325, step: 0.1,
      decimals: 1
    },
    {
      id:    'rpm',
      label: 'ROTATIONAL SPEED (RPM)',
      min:   1168, max: 2886, step: 1,
      decimals: 0
    },
    {
      id:    'torque',
      label: 'TORQUE (Nm)',
      min:   3.8, max: 76.6, step: 0.1,
      decimals: 1
    },
    {
      id:    'wear',
      label: 'TOOL WEAR (min)',
      min:   0, max: 253, step: 1,
      decimals: 0
    }
  ]

  return (
    <div className="panel">
      <div className="panel-title">
        <span>◈</span> Input Parameters
      </div>

      <div className="sensor-grid">
        {sliders.map((s) => (
          <div key={s.id} className="sensor-row">
            <div className="sensor-header">
              <span className="sensor-name">{s.label}</span>
              <span className="sensor-val">
                {s.decimals === 0
                  ? Math.round(sensors[s.id])
                  : Number(sensors[s.id]).toFixed(s.decimals)}
              </span>
            </div>
            <input
              type="range"
              min={s.min}
              max={s.max}
              step={s.step}
              value={sensors[s.id]}
              onChange={(e) =>
                onChange(s.id, parseFloat(e.target.value))
              }
            />
            <div className="sensor-range">
              <span>{s.min}</span>
              <span>{s.max}</span>
            </div>
          </div>
        ))}
      </div>

      <button
        className="predict-btn"
        onClick={onPredict}
        disabled={loading}
      >
        {loading ? '⏳ PREDICTING...' : '⚡ RUN PREDICTION'}
      </button>
    </div>
  )
}
