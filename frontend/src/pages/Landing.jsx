import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, BrainCircuit, Camera, Database, FileText, Moon, Network, ShieldCheck, Sun, UploadCloud } from "lucide-react";

const features = [
  { icon: Camera, title: "Violation Detection", text: "Detects bikes, vehicles, plates, and helmet non-compliance from uploaded traffic frames." },
  { icon: BrainCircuit, title: "YOLOv8 + OCR", text: "Expandable AI pipeline for seatbelt, triple riding, red light, stop line, and parking violations." },
  { icon: FileText, title: "Evidence PDF", text: "Generates annotated images, timestamps, confidence scores, and downloadable enforcement reports." },
  { icon: BarChart3, title: "Analytics", text: "Operational dashboards for trends, vehicle categories, and top violation types." },
];

const architecture = [
  "React Vite control console",
  "FastAPI evidence API",
  "YOLOv8 detection service",
  "PaddleOCR number plate OCR",
  "MongoDB evidence store",
  "PDF report generator",
];

export default function Landing({ darkMode, setDarkMode }) {
  return (
    <div className="min-h-screen bg-slate-100 text-ink dark:bg-[#111315] dark:text-slate-100">
      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/20 bg-white/80 backdrop-blur dark:bg-[#181B1F]/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded bg-signal text-white">
              <ShieldCheck size={22} />
            </div>
            <span className="text-lg font-black">TrafficVision AI</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden rounded px-3 py-2 text-sm font-bold text-ink hover:bg-slate-100 dark:text-white dark:hover:bg-white/10 sm:block">
              Login
            </Link>
            <Link to="/signup" className="hidden rounded bg-signal px-4 py-2 text-sm font-bold text-white shadow-sm sm:block">
              Signup
            </Link>
            <button onClick={() => setDarkMode(!darkMode)} className="focus-ring grid h-10 w-10 place-items-center rounded bg-white shadow-sm dark:bg-white/10" aria-label="Toggle dark mode">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/dashboard" className="focus-ring rounded bg-ink px-4 py-2 text-sm font-bold text-white dark:bg-signal">
              Open Console
            </Link>
          </div>
        </div>
      </header>

      <section className="relative min-h-[92vh] overflow-hidden pt-24">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1494522855154-9297ac14b55f?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101418]/90 via-[#101418]/72 to-[#0f766e]/50" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="mb-4 inline-flex rounded bg-amberline px-3 py-1 text-sm font-black text-ink">Gridlock Hackathon 2.0 Round 2</p>
            <h1 className="max-w-4xl text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">TrafficVision AI</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              Automated Traffic Violation Detection and Evidence Generation Platform for enforcement agencies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/upload" className="focus-ring inline-flex items-center gap-2 rounded bg-signal px-5 py-3 font-bold text-white shadow-soft">
                <UploadCloud size={20} />
                Detect Violations
              </Link>
              <Link to="/signup" className="focus-ring inline-flex items-center gap-2 rounded bg-white px-5 py-3 font-bold text-ink">
                <BarChart3 size={20} />
                Create Account
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.65 }} className="rounded border border-white/20 bg-white/10 p-5 backdrop-blur">
            <div className="grid gap-3">
              {["Helmet Non Compliance", "Number Plate: KA01AB1234", "Vehicle: Bike", "Confidence: 96%"].map((item) => (
                <div key={item} className="flex items-center justify-between rounded bg-white/90 px-4 py-3 text-sm font-bold text-ink">
                  <span>{item}</span>
                  <span className="h-2 w-2 rounded-full bg-signal" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase text-signal">Problem Statement</p>
            <h2 className="mt-3 text-3xl font-black">Manual traffic enforcement is slow, inconsistent, and difficult to audit.</h2>
          </div>
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
            TrafficVision AI converts traffic images into structured violation records with annotated evidence, OCR-extracted plate numbers, searchable history, analytics, and downloadable PDFs.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-[#181B1F]">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-3xl font-black">Platform Features</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded border border-slate-200 p-5 dark:border-white/10">
                <Icon className="text-signal" size={28} />
                <h3 className="mt-4 font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="text-3xl font-black">Architecture Overview</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {architecture.map((item, index) => (
            <div key={item} className="flex items-center gap-4 rounded border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-[#181B1F]">
              <div className="grid h-10 w-10 place-items-center rounded bg-signal text-white">{index + 1}</div>
              <div className="font-bold">{item}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-white dark:bg-black">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-black">Team TrafficVision</h2>
            <p className="mt-3 max-w-2xl text-slate-300">AI engineers, frontend builders, backend developers, and product thinkers building safer roads through automated evidence workflows.</p>
          </div>
          <div className="rounded border border-white/10 p-5">
            <Network className="text-amberline" />
            <p className="mt-4 font-bold">Ready for live demo, judging walkthrough, and extension with custom trained models.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
