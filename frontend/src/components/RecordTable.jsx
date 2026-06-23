import { fileUrl } from "../api.js";

export default function RecordTable({ records }) {
  return (
    <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-white/5 dark:text-slate-400">
            <tr>
              <th className="px-4 py-3">Evidence</th>
              <th className="px-4 py-3">Plate</th>
              <th className="px-4 py-3">Violation</th>
              <th className="px-4 py-3">Vehicle</th>
              <th className="px-4 py-3">Confidence</th>
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">Report</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/10">
            {records.map((record) => (
              <tr key={record._id} className="hover:bg-slate-50 dark:hover:bg-white/5">
                <td className="px-4 py-3 font-semibold">{record._id}</td>
                <td className="px-4 py-3">{record.plate_number}</td>
                <td className="px-4 py-3">
                  <span className="rounded bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">
                    {record.violation_type}
                  </span>
                </td>
                <td className="px-4 py-3">{record.vehicle_type}</td>
                <td className="px-4 py-3">{Math.round(record.confidence * 100)}%</td>
                <td className="px-4 py-3">{new Date(record.timestamp).toLocaleString()}</td>
                <td className="px-4 py-3">
                  <a className="font-bold text-signal hover:underline" href={fileUrl(record.report_url)} target="_blank" rel="noreferrer">
                    Download
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
