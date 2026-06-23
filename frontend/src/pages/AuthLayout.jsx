import { Link } from "react-router-dom";
import { Moon, ShieldCheck, Sun } from "lucide-react";

export default function AuthLayout({ children, title, subtitle, darkMode, setDarkMode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-ink dark:bg-[#111315] dark:text-slate-100">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-20 dark:opacity-10" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded bg-signal text-white">
            <ShieldCheck size={22} />
          </div>
          <span className="text-lg font-black">TrafficVision AI</span>
        </Link>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="focus-ring grid h-10 w-10 place-items-center rounded border border-slate-200 bg-white dark:border-white/10 dark:bg-white/10"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </header>
      <main className="relative z-10 mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-10 px-5 py-10 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="hidden lg:block">
          <p className="inline-flex rounded bg-amberline px-3 py-1 text-sm font-black text-ink">Secure Evidence Console</p>
          <h1 className="mt-5 max-w-xl text-5xl font-black leading-tight">AI-powered traffic enforcement workspace.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Sign in to upload camera frames, generate violation evidence, review reports, and track analytics from one responsive dashboard.
          </p>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {["YOLOv8", "PaddleOCR", "PDF Evidence"].map((item) => (
              <div key={item} className="rounded border border-slate-200 bg-white/80 p-4 text-sm font-black shadow-sm backdrop-blur dark:border-white/10 dark:bg-[#181B1F]/80">
                {item}
              </div>
            ))}
          </div>
        </section>
        <section className="mx-auto w-full max-w-md rounded border border-slate-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-[#181B1F] sm:p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-black">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">{subtitle}</p>
          </div>
          {children}
        </section>
      </main>
    </div>
  );
}
