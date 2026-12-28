import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface BarChartProps {
  labels: string[];
  data: number[];
  loading?: boolean;
}

export function BarChart({ labels, data: values, loading }: BarChartProps) {
  if (loading) {
    return <div className="skeleton" style={{ width: '100%', height: '100%' }} />;
  }

  const barColors = [
    'rgba(0, 70, 200, 0.8)',
    'rgba(37, 99, 235, 0.8)',
    'rgba(59, 130, 246, 0.8)',
    'rgba(96, 165, 250, 0.8)',
    'rgba(147, 197, 253, 0.8)',
  ];

  const borderColors = [
    '#0046C8',
    '#2563eb',
    '#3b82f6',
    '#60a5fa',
    '#93c5fd',
  ];

  const data = {
    labels,
    datasets: [
      {
        label: '환율 (KRW)',
        data: values,
        backgroundColor: barColors.slice(0, labels.length),
        borderColor: borderColors.slice(0, labels.length),
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: '#1a1a2e',
        titleFont: { family: "'Noto Sans KR', sans-serif" },
        bodyFont: { family: "'Noto Sans KR', sans-serif" },
        callbacks: {
          label: (ctx: { parsed: { y: number | null } }) =>
            `${new Intl.NumberFormat('ko-KR').format(ctx.parsed.y ?? 0)} 원`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: {
          callback: (val: string | number) =>
            new Intl.NumberFormat('ko-KR', { notation: 'compact' }).format(Number(val)),
          font: { size: 11 },
        },
      },
      x: {
        grid: { display: false },
        ticks: {
          font: { size: 12, weight: 'bold' as const },
        },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
