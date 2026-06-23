import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, UserPlus } from "lucide-react";
import AuthLayout from "./AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Signup({ darkMode, setDarkMode }) {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", agency: "Traffic Enforcement Department", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await signup(form);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError("Account create nahi hua. Email already used ho sakta hai ya password short hai.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Signup data JSON datastore mein save hota hai for the MVP demo." darkMode={darkMode} setDarkMode={setDarkMode}>
      <form onSubmit={onSubmit} className="space-y-4">
        <input
          className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
          placeholder="Full name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
        <input
          className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
          type="email"
          placeholder="Official email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
        <input
          className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
          placeholder="Agency / Department"
          value={form.agency}
          onChange={(event) => setForm({ ...form, agency: event.target.value })}
          required
        />
        <input
          className="focus-ring w-full rounded border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
          type="password"
          placeholder="Password, minimum 6 characters"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
        {error && <p className="rounded bg-rose-50 p-3 text-sm font-semibold text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}
        <button className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <UserPlus size={20} />}
          Create Account
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        Already registered? <Link to="/login" className="font-black text-signal">Login</Link>
      </p>
    </AuthLayout>
  );
}
