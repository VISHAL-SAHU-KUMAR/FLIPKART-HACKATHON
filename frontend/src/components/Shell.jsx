import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, FileSearch, Gauge, LogOut, Menu, Moon, Sun, UploadCloud, UserCircle, Video, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: Gauge },
  { to: "/upload", label: "Upload", icon: UploadCloud },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/reports", label: "Reports", icon: FileSearch },
  { to: "/profile", label: "Profile", icon: UserCircle },
];

export default function Shell({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const NavItems = ({ onClick }) => (
    <>
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          onClick={onClick}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded px-4 py-3 text-sm font-semibold transition ${
              isActive
                ? "bg-signal text-white shadow-soft"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5"
            }`
          }
        >
          <Icon size={19} />
          {label}
        </NavLink>
      ))}
    </>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-ink dark:bg-[#111315] dark:text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#181B1F] lg:block">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded bg-signal text-white">
            <Video size={23} />
          </div>
          <div>
            <p className="text-lg font-bold">TrafficVision AI</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Evidence console</p>
          </div>
        </div>
        <nav className="mt-9 space-y-2">
          <NavItems />
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/5">
          <NavLink to="/profile" className="flex items-center gap-3 rounded p-1 hover:bg-white dark:hover:bg-white/10">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded bg-signal text-sm font-black text-white">
              {(user?.name || "O").slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black">{user?.name || "Officer"}</p>
              <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">{user?.agency}</p>
            </div>
          </NavLink>
          <button onClick={signOut} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-2 text-sm font-bold text-white dark:bg-signal">
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#181B1F]/90 sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button onClick={() => setOpen(true)} className="focus-ring grid h-10 w-10 place-items-center rounded border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5 lg:hidden" aria-label="Open navigation">
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">Gridlock Hackathon 2.0</p>
              <h1 className="truncate text-lg font-bold sm:text-xl">Automated Violation Detection</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden rounded bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300 sm:block">
              Live MVP
            </div>
            <NavLink to="/profile" className="hidden rounded border border-slate-200 px-3 py-2 text-xs font-bold hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/10 md:block">
              {user?.name || "Officer"}
            </NavLink>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="focus-ring grid h-10 w-10 place-items-center rounded border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={signOut} className="focus-ring hidden h-10 w-10 place-items-center rounded border border-slate-200 bg-white dark:border-white/10 dark:bg-white/5 sm:grid" aria-label="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </header>
        {open && (
          <div className="fixed inset-0 z-40 bg-ink/50 lg:hidden" onClick={() => setOpen(false)}>
            <aside className="h-full w-[min(20rem,86vw)] bg-white p-5 shadow-soft dark:bg-[#181B1F]" onClick={(event) => event.stopPropagation()}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded bg-signal text-white">
                    <Video size={21} />
                  </div>
                  <div>
                    <p className="font-black">TrafficVision AI</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{user?.role}</p>
                  </div>
                </div>
                <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded bg-slate-100 dark:bg-white/10" aria-label="Close navigation">
                  <X size={18} />
                </button>
              </div>
              <nav className="mt-8 space-y-2">
                <NavItems onClick={() => setOpen(false)} />
              </nav>
              <button onClick={signOut} className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded bg-ink px-4 py-3 text-sm font-bold text-white dark:bg-signal">
                <LogOut size={16} />
                Logout
              </button>
            </aside>
          </div>
        )}
        <main className="p-4 sm:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
