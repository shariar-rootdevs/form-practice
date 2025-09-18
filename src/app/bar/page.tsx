'use client'
import { CategoryScale, Chart as ChartJS, Legend, LinearScale, Title, Tooltip } from 'chart.js'
import { Chart } from 'react-chartjs-2'

// Register basic chart stuff
ChartJS.register(CategoryScale, LinearScale, Title, Tooltip, Legend)

// Custom plugin to draw capsule bars
const capsulePlugin = {
  id: 'capsuleBar',
  afterDatasetsDraw(chart: any) {
    const {
      ctx,
      chartArea: { bottom },
      scales: { x, y },
    } = chart

    chart.data.datasets.forEach((dataset: any, datasetIndex: number) => {
      const meta = chart.getDatasetMeta(datasetIndex)
      meta.data.forEach((bar: any, index: number) => {
        const value = dataset.data[index]
        const xPos = bar.x
        const yTop = y.getPixelForValue(value)
        const yBottom = y.getPixelForValue(0)

        const barWidth = x.bandwidth() * 0.6
        const radius = barWidth / 2

        ctx.beginPath()
        ctx.fillStyle = dataset.backgroundColor

        // draw capsule style rounded rect
        ctx.moveTo(xPos - barWidth / 2, yBottom - radius)
        ctx.arcTo(xPos - barWidth / 2, yTop, xPos + barWidth / 2, yTop, radius)
        ctx.arcTo(xPos + barWidth / 2, yTop, xPos + barWidth / 2, yBottom, radius)
        ctx.arcTo(xPos + barWidth / 2, yBottom, xPos - barWidth / 2, yBottom, radius)
        ctx.arcTo(xPos - barWidth / 2, yBottom, xPos - barWidth / 2, yTop, radius)
        ctx.closePath()
        ctx.fill()
      })
    })
  },
}

export default function Page() {
  const data = {
    labels: ['Pillar'],
    datasets: [
      {
        label: 'Outer Pillar',
        data: [6], // height = 6
        backgroundColor: 'pink',
      },
      {
        label: 'Inner Pillar',
        data: [4], // height = 4
        backgroundColor: 'red',
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Capsule Style Bar' },
    },
    scales: {
      x: { stacked: true },
      y: { beginAtZero: true, max: 6 },
    },
  }

  return (
    <div className='h-screen flex items-center justify-center bg-gray-100 p-10'>
      <div className='w-40 h-96 bg-white rounded-md shadow-md p-3'>
        <Chart type='bar' data={data} options={options} plugins={[capsulePlugin]} />
      </div>
    </div>
  )
}
