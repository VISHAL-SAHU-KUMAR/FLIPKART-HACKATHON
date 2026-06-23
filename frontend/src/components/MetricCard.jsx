export default function MetricCard({ title, value, icon: Icon, tone = "signal" }) {
  const tones = {
    signal: "bg-teal-50 text-signal dark:bg-teal-400/10 dark:text-teal-300",
    amber: "bg-yellow-50 text-yellow-700 dark:bg-yellow-400/10 dark:text-yellow-300",
    blue: "bg-blue-50 text-patrol dark:bg-blue-400/10 dark:text-blue-300",
    red: "bg-rose-50 text-alert dark:bg-rose-400/10 dark:text-rose-300",
  };

  return (
    <section className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold">{value}</p>
        </div>
        <div className={`grid h-12 w-12 place-items-center rounded ${tones[tone]}`}>
          <Icon size={24} />
        </div>
      </div>
    </section>
  );
}
