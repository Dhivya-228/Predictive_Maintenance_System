// Air Temp & Tool Wear — Line Chart (react-chartjs-2)

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)

const labels = ['09:38', '09:39', '09:40', '09:41', '09:42']

const data = {
  labels,
  datasets: [
    {
      label: 'Air Temp (K)',
      data: [299.2, 300.5, 299.1, 305.8, 298.1],
      borderColor: '#0d6efd',
      backgroundColor: 'rgba(13,110,253,0.08)',
      tension: 0.4,
      pointRadius: 3,
      borderWidth: 2,
      fill: true
    },
    {
      label: 'Tool Wear (min)',
      data: [80, 95, 95, 200, 110],
      borderColor: '#f59e0b',
      backgroundColor: 'rgba(245,158,11,0.07)',
      tension: 0.4,
      pointRadius: 3,
      borderWidth: 2,
      fill: true
    }
  ]
}

const options = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: {
      ticks: { color: '#3a5f7a', font: { size: 10 } },
      grid:  { color: '#1a2840' }
    },
    y: {
      ticks: { color: '#3a5f7a', font: { size: 10 } },
      grid:  { color: '#1a2840' }
    }
  }
}

export default function SensorChart() {
  return (
    <div className="panel">
      <div className="panel-title"><span>◈</span> Sensor History</div>
      <div className="chart-wrap">
        <Line data={data} options={options} />
      </div>
    </div>
  )
}
