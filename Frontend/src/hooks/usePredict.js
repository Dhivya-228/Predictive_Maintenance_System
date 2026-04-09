 // FastAPI /predict endpoint call 

import { useState } from 'react'

const API_URL = 'http://127.0.0.1:8000/predict'

export function usePredict() {
  const [result, setResult]   = useState(null)   // { prediction, result }
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  async function predict(sensorValues) {
    setLoading(true)
    setError(null)

    const payload = {
      air_temperature:     sensorValues.airTemp,
      process_temperature: sensorValues.procTemp,
      rotational_speed:    sensorValues.rpm,
      torque:              sensorValues.torque,
      tool_wear:           sensorValues.wear
    }

    try {
      const res  = await fetch(API_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload)
      })
      const data = await res.json()
      setResult(data)
      return data
    } catch (e) {
      setError('Backend not reachable — start FastAPI server first')
      return null
    } finally {
      setLoading(false)
    }
  }

  return { predict, result, loading, error }
}
