import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface LineChartProps {
  labels: string[];
  highData: number[];
  lowData: number[];
  loading?: boolean;
}

export function LineChart({ labels, highData, lowData, loading }: LineChartProps) {
  if (loading) {
    return <div className="skeleton" style={{ width: '100%', height: '100%' }} />;
  }

  const data = {
    labels,
    datasets: [
      {
        label: '최고 기온',
        data: highData,
        borderColor: '#0046C8',
        backgroundColor: 'rgba(0, 70, 200, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#0046C8',
      },
      {
        label: '최저 기온',
        data: lowData,
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96, 165, 250, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: '#60a5fa',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 16,
          font: { size: 12, family: "'Noto Sans KR', sans-serif" },
        },
      },
      tooltip: {
        backgroundColor: '#1a1a2e',
        titleFont: { family: "'Noto Sans KR', sans-serif" },
        bodyFont: { family: "'Noto Sans KR', sans-serif" },
        callbacks: {
          label: (ctx: { dataset: { label?: string }; parsed: { y: number | null } }) =>
            `${ctx.dataset.label}: ${ctx.parsed.y}°C`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: {
          callback: (val: string | number) => `${val}°C`,
          font: { size: 11 },
        },
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 11 } },
      },
    },
  };

  return <Line data={data} options={options} />;
}
