import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import ChartCard from "../components/ChartCard.jsx";
import { getAnalytics } from "../api.js";

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getAnalytics().then(setData);
  }, []);

  if (!data) return <div className="rounded bg-white p-6 font-semibold dark:bg-[#181B1F]">Loading analytics...</div>;

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <ChartCard title="Daily Trends">
        <ResponsiveContainer>
          <LineChart data={data.daily_trends}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line dataKey="detections" stroke="#0F766E" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Top Violation Types">
        <ResponsiveContainer>
          <BarChart data={data.top_violation_types}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#E11D48" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Vehicle Categories">
        <ResponsiveContainer>
          <BarChart data={data.vehicle_categories}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#2563EB" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Violation Distribution">
        <ResponsiveContainer>
          <BarChart data={data.violation_distribution}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} tick={{ fontSize: 11 }} />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="value" fill="#EAB308" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
