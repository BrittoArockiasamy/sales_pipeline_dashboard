import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const COLORS = ['#00C49F', '#FF8042', '#FFBB28'];

export default function GlobalSalesChart({ data }) {
  if (!data || data.length === 0) return <p className="text-center">No chart data available</p>;

  return (
    <div className="w-full h-[400px] p-4 shadow rounded-xl bg-white">
      <h2 className="text-xl font-semibold mb-4">Global Sales Chart</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="label"
            cx="50%"
            cy="50%"
            outerRadius={120}
            fill="#8884d8"
            label
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}  
