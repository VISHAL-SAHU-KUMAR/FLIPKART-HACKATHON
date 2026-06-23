import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Loader2, LogIn } from "lucide-react";
import AuthLayout from "./AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login({ darkMode, setDarkMode }) {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setError("Email ya password galat hai. Signup karke phir login karo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Login to continue to the TrafficVision enforcement console." darkMode={darkMode} setDarkMode={setDarkMode}>
      <form onSubmit={onSubmit} className="space-y-4">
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
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          required
        />
        {error && <p className="rounded bg-rose-50 p-3 text-sm font-semibold text-rose-700 dark:bg-rose-400/10 dark:text-rose-300">{error}</p>}
        <button className="focus-ring inline-flex w-full items-center justify-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white">
          {loading ? <Loader2 className="animate-spin" size={20} /> : <LogIn size={20} />}
          Login
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-500 dark:text-slate-400">
        New officer account? <Link to="/signup" className="font-black text-signal">Create signup</Link>
      </p>
    </AuthLayout>
  );
}
