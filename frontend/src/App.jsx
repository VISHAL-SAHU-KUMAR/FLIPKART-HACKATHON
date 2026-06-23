import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import Landing from "./pages/Landing.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Upload from "./pages/Upload.jsx";
import Reports from "./pages/Reports.jsx";
import Analytics from "./pages/Analytics.jsx";
import Shell from "./components/Shell.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Profile from "./pages/Profile.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("tv-dark") === "true");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("tv-dark", String(darkMode));
  }, [darkMode]);

  return (
    <Routes>
      <Route path="/" element={<Landing darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route path="/login" element={<Login darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route path="/signup" element={<Signup darkMode={darkMode} setDarkMode={setDarkMode} />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Shell darkMode={darkMode} setDarkMode={setDarkMode} />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
}
