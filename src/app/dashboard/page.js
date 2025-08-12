

'use client';
import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function DashboardPage() {
  const [sheets, setSheets] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('excelData');
    if (stored) {
      setSheets(JSON.parse(stored));
    }
  }, []);

  if (sheets.length === 0) return <p className="p-4">No data available. Please upload a sheet first.</p>;

  // Example: Use the first sheet’s first 2 columns for charting
  const firstSheet = sheets[0];
  const labels = firstSheet.data.slice(1).map(row => row[0]); // Assume first column is labels
  const values = firstSheet.data.slice(1).map(row => row[1]); // Second column is values

  const data = {
    labels,
    datasets: [
      {
        label: firstSheet.sheetName,
        data: values,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
      },
    ],
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="w-full max-w-3xl">
        <Bar data={data} />
      </div>
    </div>
  );
}

