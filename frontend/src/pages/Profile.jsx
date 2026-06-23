import { useEffect, useState } from "react";
import { BadgeCheck, Building2, CheckCircle2, Clock3, Edit3, Mail, ShieldCheck, UserCircle } from "lucide-react";
import { getAnalytics } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    agency: user?.agency || "",
    role: user?.role || "Officer",
  });
  const [analytics, setAnalytics] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getAnalytics().then(setAnalytics).catch(() => setAnalytics(null));
  }, []);

  useEffect(() => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      agency: user?.agency || "",
      role: user?.role || "Officer",
    });
  }, [user]);

  const onSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    setError("");
    try {
      await updateUser(form);
      setSaved(true);
    } catch (err) {
      setError("Profile update nahi hua. Backend running hai ya nahi check karo.");
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    { label: "Total Cases", value: analytics?.totals?.total_violations ?? 0, icon: ShieldCheck },
    { label: "Plate Reads", value: analytics?.totals?.number_plates_detected ?? 0, icon: BadgeCheck },
    { label: "Daily Detections", value: analytics?.totals?.daily_detection_count ?? 0, icon: Clock3 },
  ];

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
        <div className="bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center">
          <div className="bg-ink/72 px-5 py-10 text-white sm:px-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded border border-white/25 bg-signal text-3xl font-black shadow-soft">
                  {(user?.name || "O").slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-teal-100">Traffic Enforcement Profile</p>
                  <h2 className="truncate text-3xl font-black">{user?.name || "Officer"}</h2>
                  <p className="mt-1 truncate text-sm text-slate-200">{user?.agency}</p>
                </div>
              </div>
              <div className="rounded bg-white/12 px-4 py-3 text-sm font-bold backdrop-blur">
                {user?.role || "Officer"} Access
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
          <h3 className="flex items-center gap-2 text-lg font-black">
            <UserCircle className="text-signal" size={22} />
            Officer Details
          </h3>
          <div className="mt-5 space-y-3">
            {[
              [Mail, "Email", user?.email],
              [Building2, "Agency", user?.agency],
              [ShieldCheck, "Role", user?.role || "Officer"],
              [CheckCircle2, "Account Status", "Active"],
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex items-center gap-3 rounded bg-slate-50 p-4 dark:bg-white/5">
                <div className="grid h-10 w-10 place-items-center rounded bg-white text-signal dark:bg-[#111315]">
                  <Icon size={19} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="truncate font-black">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
          <h3 className="flex items-center gap-2 text-lg font-black">
            <Edit3 className="text-signal" size={21} />
            Edit Profile
          </h3>
          <form onSubmit={onSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Full Name</span>
              <input className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Email</span>
              <input className="w-full cursor-not-allowed rounded border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 dark:border-white/10 dark:bg-white/5" value={form.email} disabled />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Agency</span>
              <input className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5" value={form.agency} onChange={(event) => setForm({ ...form, agency: event.target.value })} required />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Role</span>
              <select className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#181B1F]" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
                <option>Officer</option>
                <option>Inspector</option>
                <option>Admin</option>
                <option>Analyst</option>
              </select>
            </label>
            <div className="sm:col-span-2">
              {error && <p className="mb-3 rounded bg-rose-50 p-3 text-sm font-semibold text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}
              {saved && <p className="mb-3 rounded bg-emerald-50 p-3 text-sm font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">Profile updated successfully.</p>}
              <button className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white sm:w-auto">
                <CheckCircle2 size={19} />
                {saving ? "Saving..." : "Save Profile"}
              </button>
            </div>
          </form>
        </section>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#181B1F]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-2 text-3xl font-black">{value}</p>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded bg-teal-50 text-signal dark:bg-teal-400/10 dark:text-teal-300">
                <Icon size={23} />
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
