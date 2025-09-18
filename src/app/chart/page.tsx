'use client'
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  ChartOptions,
  Legend,
  LinearScale,
  LineElement,
  Plugin,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

// Custom plugin for vertical line
const verticalLinePlugin: Plugin = {
  id: 'verticalLine',
  afterDraw: (chart) => {
    if (chart.tooltip && chart.tooltip.getActiveElements().length > 0) {
      const ctx = chart.ctx
      const activeElement = chart.tooltip.getActiveElements()[0]
      const x = activeElement.element.x
      const topY = chart.scales.y.top
      const bottomY = chart.scales.y.bottom

      // Draw vertical line
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(x, topY)
      ctx.lineTo(x, bottomY)
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.3)'
      ctx.setLineDash([5, 5])
      ctx.stroke()
      ctx.restore()
    }
  },
}

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  verticalLinePlugin
)

export default function ChartPage() {
  // Custom plugin for fixed vertical line at Wednesday
  const fixedVerticalLinePlugin: Plugin = {
    id: 'fixedVerticalLine',
    afterDraw: (chart) => {
      const ctx = chart.ctx
      const chartArea = chart.chartArea
      const xScale = chart.scales.x

      // Get the position for Wednesday (index 2)
      const wednesdayIndex = 2
      const x = xScale.getPixelForValue(wednesdayIndex)

      // Draw vertical line
      ctx.save()
      ctx.beginPath()
      ctx.moveTo(x, chartArea.top)
      ctx.lineTo(x, chartArea.bottom)
      ctx.lineWidth = 1
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)'
      ctx.setLineDash([])
      ctx.stroke()
      ctx.restore()
    },
  }

  // Register the custom plugin
  ChartJS.register(fixedVerticalLinePlugin)

  // Redemptions chart options with vertical line
  const redemptionsOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      intersect: false,
      mode: 'index',
    },
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
          title: () => '',
          label: (context) => `Value\n$${context.parsed.y.toLocaleString()}`,
        },
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: 'white',
        bodyColor: 'white',
        borderColor: 'rgba(0, 0, 0, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        padding: 12,
      },
    },
    scales: {
      x: {
        display: true,
        grid: {
          display: false,
        },
        border: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
        },
      },
      y: {
        display: true,
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.1)',
        },
        border: {
          display: false,
        },
        ticks: {
          color: '#6B7280',
          font: {
            size: 12,
          },
          callback: function (value) {
            return Number(value)
          },
        },
        min: 0,
        max: 350,
      },
    },
    elements: {
      point: {
        radius: 0,
        hoverRadius: 6,
        backgroundColor: '#EF4444',
        borderColor: '#ffffff',
        borderWidth: 2,
      },
      line: {
        tension: 0.4,
        borderWidth: 3,
      },
    },
    onHover: (event, activeElements) => {
      if (event.native?.target) {
        ;(event.native.target as HTMLElement).style.cursor =
          activeElements.length > 0 ? 'pointer' : 'default'
      }
    },
  }

  // Redemptions data matching your UI
  const redemptionsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [220, 130, 240, 220, 150, 280, 310],
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: false,
        tension: 0.4,
        pointBackgroundColor: (context: { dataIndex: number }) => {
          return context.dataIndex === 2 ? '#EF4444' : 'transparent'
        },
        pointBorderColor: (context: { dataIndex: number }) => {
          return context.dataIndex === 2 ? '#ffffff' : 'transparent'
        },
        pointBorderWidth: (context: { dataIndex: number }) => {
          return context.dataIndex === 2 ? 3 : 0
        },
        pointRadius: (context: { dataIndex: number }) => {
          return context.dataIndex === 2 ? 6 : 0
        },
      },
    ],
  }

  // Bar chart options
  const barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Weekly Steps' },
    },
  }

  const barChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'My First Dataset',
        data: [65, 59, 80, 81, 56, 55, 40],
        backgroundColor: [
          'rgba(255, 99, 132, 0.2)',
          'rgba(255, 159, 64, 0.2)',
          'rgba(255, 205, 86, 0.2)',
          'rgba(75, 192, 192, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(153, 102, 255, 0.2)',
          'rgba(201, 203, 207, 0.2)',
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(255, 159, 64)',
          'rgb(255, 205, 86)',
          'rgb(75, 192, 192)',
          'rgb(54, 162, 235)',
          'rgb(153, 102, 255)',
          'rgb(201, 203, 207)',
        ],
        borderWidth: 1,
      },
    ],
  }

  return (
    <div className='flex flex-col h-screen gap-5 p-5 bg-gray-50'>
      {/* Redemptions Chart */}
      <div className='bg-white rounded-lg shadow-sm border p-6'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-2'>
            <h2 className='text-lg font-semibold text-gray-900'>Redemptions</h2>
            <div className='w-4 h-4 rounded-full bg-gray-300 flex items-center justify-center'>
              <span className='text-xs text-gray-600'>i</span>
            </div>
          </div>
          <div className='flex items-center gap-2 text-sm text-gray-600'>
            <span>This Week</span>
            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M19 9l-7 7-7-7'
              />
            </svg>
          </div>
        </div>
        <div className='h-80 w-full'>
          <Line data={redemptionsData} options={redemptionsOptions} />
        </div>
      </div>

      {/* Other Charts */}
      <div className='h-1/2 flex gap-3'>
        <div className='bg-white rounded-md w-1/2'>
          <Bar data={barChartData} options={barOptions} />
        </div>
        <div className='bg-white rounded-md w-1/2'>5</div>
      </div>
    </div>
  )
}
