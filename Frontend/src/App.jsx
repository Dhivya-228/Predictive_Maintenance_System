// All Components are Merged here
// State management + API call are occuring here

import { useState } from 'react'
import { usePredict } from './hooks/usePredict'

import Header         from './components/Header'
import MetricCards    from './components/MetricCards'
import SensorControls from './components/SensorControls'
import ResultBox      from './components/ResultBox'
import SensorChart    from './components/SensorChart'
import FeatureChart   from './components/FeatureChart'
import PredictionLog  from './components/PredictionLog'

import './styles/dashboard.css'

// Default sensor values
const DEFAULT_SENSORS = {
  airTemp:  298.1,
  procTemp: 308.6,
  rpm:      1500,
  torque:   40.0,
  wear:     120
}

// Initial log data
const INITIAL_LOGS = [
  { time: '09:42:01', airTemp: '300.2', rpm: 1498, torque: '38.5', wear: 110, prediction: 0 },
  { time: '09:41:00', airTemp: '305.8', rpm: 1350, torque: '58.2', wear: 200, prediction: 1 },
  { time: '09:40:12', airTemp: '299.1', rpm: 1600, torque: '42.0', wear: 95,  prediction: 0 },
  { time: '09:39:45', airTemp: '301.0', rpm: 1455, torque: '45.5', wear: 130, prediction: 0 }
]

export default function App() {
  const [sensors, setSensors] = useState(DEFAULT_SENSORS)
  const [logs, setLogs]       = useState(INITIAL_LOGS)

  const { predict, result, loading, error } = usePredict()

  // Slider change → sensor state update
  function handleSensorChange(id, value) {
    setSensors((prev) => ({ ...prev, [id]: value }))
  }

  // Predict button click
  async function handlePredict() {
    const data = await predict(sensors)
    if (data) {
      const now    = new Date().toLocaleTimeString('en-GB')
      const newLog = {
        time:       now,
        airTemp:    sensors.airTemp.toFixed(1),
        rpm:        Math.round(sensors.rpm),
        torque:     sensors.torque.toFixed(1),
        wear:       Math.round(sensors.wear),
        prediction: data.prediction
      }
      // Max 8 logs here
      setLogs((prev) => [newLog, ...prev].slice(0, 8))
    }
  }

  return (
    <div className="dashboard">

      {/* HEADER */}
      <Header />

      {/* TOP METRIC CARDS */}
      <MetricCards sensors={sensors} />

      {/* MAIN GRID */}
      <div className="main-grid">

        {/* LEFT — Charts + Log */}
        <div>
          <div className="charts-row">
            <SensorChart />
            <FeatureChart />
          </div>
          <PredictionLog logs={logs} />
        </div>

        {/* RIGHT — Controls + Result */}
        <div>
          <SensorControls
            sensors={sensors}
            onChange={handleSensorChange}
            onPredict={handlePredict}
            loading={loading}
          />
          <ResultBox result={result} error={error} />
        </div>

      </div>

      {/* FOOTER */}
      <div className="footer-row">
        <span className="footer-text">
          EDGE PREDICTIVE MAINTENANCE SYSTEM &nbsp;|&nbsp; FASTAPI BACKEND
        </span>
        <span className="model-tag">
          MODEL: RandomForestClassifier · ACC: ~97%
        </span>
      </div>

    </div>
  )
}
