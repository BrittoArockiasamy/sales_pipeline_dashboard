


'use client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#22c55e', '#ef4444']; // Yes = green, No = red

export default function ChartDisplay({ data, pieData }) {
  if ((!data || data.length === 0) && (!pieData || pieData.length === 0)) return null;

  return (
    <div className="w-full h-[300px] bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold mb-4">Commit Value Chart</h2>
      <ResponsiveContainer width="100%" height="100%">
        {pieData && pieData.length > 0 ? (
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        ) : (
          <BarChart data={data}>
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="commitValue" fill="#3b82f6" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
