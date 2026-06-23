import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getReports } from "../api.js";
import RecordTable from "../components/RecordTable.jsx";

export default function Reports() {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({ vehicle_number: "", violation_type: "", date: "" });
  const [loading, setLoading] = useState(false);

  const load = async (nextFilters = filters) => {
    setLoading(true);
    try {
      setRecords(await getReports(nextFilters));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    load(filters);
  };

  return (
    <div className="space-y-5">
      <form onSubmit={onSubmit} className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
        <div className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
          <input
            className="focus-ring rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
            placeholder="Vehicle Number"
            value={filters.vehicle_number}
            onChange={(event) => setFilters({ ...filters, vehicle_number: event.target.value })}
          />
          <input
            className="focus-ring rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
            placeholder="Violation Type"
            value={filters.violation_type}
            onChange={(event) => setFilters({ ...filters, violation_type: event.target.value })}
          />
          <input
            className="focus-ring rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
            type="date"
            value={filters.date}
            onChange={(event) => setFilters({ ...filters, date: event.target.value })}
          />
          <button className="focus-ring inline-flex items-center justify-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white">
            <Search size={18} />
            Search
          </button>
        </div>
      </form>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-black">Violation History and Evidence Records</h2>
        {loading && <span className="text-sm text-slate-500">Refreshing...</span>}
      </div>
      <RecordTable records={records} />
    </div>
  );
}
