 // Prediction result — Healthy / Failure / Error / Idle

export default function ResultBox({ result, error }) {
  if (error) {
    return (
      <div className="result-box failure">
        <div className="result-status">CONNECTION ERROR</div>
        <div className="result-desc">{error}</div>
      </div>
    )
  }

  if (!result) {
    return (
      <div className="result-box idle">
        <div className="result-status">AWAITING INPUT</div>
        <div className="result-desc">Adjust parameters and run prediction</div>
      </div>
    )
  }

  const isFailure = result.prediction === 1

  return (
    <div className={`result-box ${isFailure ? 'failure' : 'healthy'}`}>
      <div className="result-status">
        {isFailure ? '⚠ FAILURE DETECTED' : '✔ MACHINE HEALTHY'}
      </div>
      <div className="result-desc">{result.result}</div>
    </div>
  )
}
