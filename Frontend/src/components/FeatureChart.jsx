 // Feature Importance — Horizontal Bar Chart

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip)

const data = {
  labels: ['Tool Wear', 'Torque', 'RPM', 'Proc Temp', 'Air Temp'],
  datasets: [
    {
      data: [32, 27, 20, 12, 9],
      backgroundColor: ['#0d6efd', '#00d4ff', '#22c55e', '#f59e0b', '#8b5cf6'],
      borderRadius: 4
    }
  ]
}

const options = {
  indexAxis: 'y',
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: {
      ticks: { color: '#3a5f7a', font: { size: 10 } },
      grid:  { color: '#1a2840' }
    },
    y: {
      ticks: { color: '#8aafd0', font: { size: 10 } },
      grid:  { display: false }
    }
  }
}

export default function FeatureChart() {
  return (
    <div className="panel">
      <div className="panel-title"><span>◈</span> Feature Importance</div>
      <div className="chart-wrap">
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}
