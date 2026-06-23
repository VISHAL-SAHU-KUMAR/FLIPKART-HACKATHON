export default function ChartCard({ title, children }) {
  return (
    <section className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
      <h2 className="mb-4 text-base font-bold">{title}</h2>
      <div className="h-72">{children}</div>
    </section>
  );
}
