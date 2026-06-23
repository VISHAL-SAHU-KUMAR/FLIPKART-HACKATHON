import { useEffect, useState } from "react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Bike, CalendarDays, FileText, ShieldAlert } from "lucide-react";
import { getAnalytics } from "../api.js";
import MetricCard from "../components/MetricCard.jsx";
import ChartCard from "../components/ChartCard.jsx";
import RecordTable from "../components/RecordTable.jsx";

const colors = ["#0F766E", "#2563EB", "#EAB308", "#E11D48", "#7C3AED"];

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getAnalytics().then(setData).catch(() => setData(null));
  }, []);

  if (!data) return <div className="rounded bg-white p-6 font-semibold dark:bg-[#181B1F]">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Violations" value={data.totals.total_violations} icon={ShieldAlert} tone="red" />
        <MetricCard title="Helmet Violations" value={data.totals.helmet_violations} icon={Bike} tone="amber" />
        <MetricCard title="Number Plates Detected" value={data.totals.number_plates_detected} icon={FileText} tone="signal" />
        <MetricCard title="Daily Detection Count" value={data.totals.daily_detection_count} icon={CalendarDays} tone="blue" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <ChartCard title="Daily Detection Count">
          <ResponsiveContainer>
            <AreaChart data={data.daily_trends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area dataKey="detections" stroke="#0F766E" fill="#99F6E4" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Violation Distribution">
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data.violation_distribution} dataKey="value" nameKey="name" outerRadius={95} label>
                {data.violation_distribution.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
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
      <section>
        <h2 className="mb-3 text-lg font-bold">Recent Detection Logs</h2>
        <RecordTable records={data.recent_logs} />
      </section>
    </div>
  );
}
