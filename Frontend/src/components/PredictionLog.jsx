// Prediction history table 

export default function PredictionLog({ logs }) {
  return (
    <div className="panel">
      <div className="panel-title"><span>◈</span> Prediction Log</div>
      <table className="history-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Air T (K)</th>
            <th>RPM</th>
            <th>Torque</th>
            <th>Wear</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {logs.map((log, i) => (
            <tr key={i}>
              <td>{log.time}</td>
              <td>{log.airTemp}</td>
              <td>{log.rpm}</td>
              <td>{log.torque}</td>
              <td>{log.wear}</td>
              <td>
                <span className={`badge ${log.prediction === 1 ? 'err' : 'ok'}`}>
                  {log.prediction === 1 ? 'Failure' : 'Healthy'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
