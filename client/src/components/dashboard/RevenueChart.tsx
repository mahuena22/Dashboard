import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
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

interface RevenueChartProps {
  labels: string[];
  series1: number[];
  series2: number[];
}

export function RevenueChart({ labels, series1, series2 }: RevenueChartProps) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: series1,
        backgroundColor: 'hsl(217, 91%, 60%)', // Primary Blue
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
      {
        label: 'Target',
        data: series2,
        backgroundColor: 'hsl(45, 93%, 47%)', // Secondary Yellow
        borderRadius: 4,
        barPercentage: 0.6,
        categoryPercentage: 0.8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Hide legend to match design cleanly or keep if needed
      },
      title: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#1f2937',
        bodyColor: '#1f2937',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: 10,
        cornerRadius: 8,
        displayColors: true,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.03)',
          drawBorder: false,
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            size: 10,
            family: "'Outfit', sans-serif"
          },
          color: '#9ca3af'
        }
      },
      x: {
        grid: {
          display: false,
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            size: 11,
            family: "'Outfit', sans-serif"
          },
          color: '#4b5563'
        }
      },
    },
  };

  return (
    <Card className="h-full border-none shadow-sm rounded-[2rem] p-2">
      <CardHeader className="pb-2 pt-6 px-6">
        <CardTitle className="text-lg font-medium">Revenue Growth</CardTitle>
      </CardHeader>
      <CardContent className="h-[250px] md:h-[300px] px-4 pb-4">
        {/* @ts-ignore - chart.js types can be finicky */}
        <Bar data={data} options={options} />
      </CardContent>
    </Card>
  );
}
