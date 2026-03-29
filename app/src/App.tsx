import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";

import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import PrayerTimes from "@/pages/PrayerTimes";
import QuranReader from "@/pages/QuranReader";
import DhikrCounter from "@/pages/DhikrCounter";
import HijriCalendar from "@/pages/HijriCalendar";
import RamadanMode from "@/pages/RamadanMode";
import Settings from "@/pages/Settings";
import WilayaSelector from "@/pages/WilayaSelector";

function App() {
  const { theme } = useAppStore();

  // Apply theme to document
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prayer-times" element={<PrayerTimes />} />
          <Route path="/quran" element={<QuranReader />} />
          <Route path="/dhikr" element={<DhikrCounter />} />
          <Route path="/calendar" element={<HijriCalendar />} />
          <Route path="/ramadan" element={<RamadanMode />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/wilaya" element={<WilayaSelector />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
