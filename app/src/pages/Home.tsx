import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "@/store/appStore";
import { Card, Countdown, PrayerCard, Button } from "@/components/UI";
import { usePrayerTimes } from "@/lib/usePrayerTimes";

export default function Home() {
  const navigate = useNavigate();
  const { selectedWilaya, prayerMethod, dhikrHistory } = useAppStore();
  const [countdown, setCountdown] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [nextPrayer, setNextPrayer] = useState("Maghrib");

  const { prayerTimes, loading, error } = usePrayerTimes(
    selectedWilaya || "Blida",
    (prayerMethod as any) || "ALGERIA",
  );

  // Calculate next prayer and countdown
  useEffect(() => {
    if (!prayerTimes) return;

    const updateCountdown = () => {
      const now = new Date();
      const prayers = [
        { name: "Fajr", time: prayerTimes.fajr.time },
        { name: "Dhuhr", time: prayerTimes.dhuhr.time },
        { name: "Asr", time: prayerTimes.asr.time },
        { name: "Maghrib", time: prayerTimes.maghrib.time },
        { name: "Isha", time: prayerTimes.isha.time },
      ];

      let next = prayers[0];
      for (const prayer of prayers) {
        const [h, m] = prayer.time.split(":").map(Number);
        const prayerTime = new Date();
        prayerTime.setHours(h, m, 0, 0);

        if (prayerTime > now) {
          next = prayer;
          break;
        }
      }

      setNextPrayer(next.name);

      // Calculate countdown
      const [h, m] = next.time.split(":").map(Number);
      const nextTime = new Date();
      nextTime.setHours(h, m, 0, 0);

      if (nextTime < now) {
        nextTime.setDate(nextTime.getDate() + 1);
      }

      const diff = nextTime.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [prayerTimes]);

  const prayerNames = [
    { en: "Fajr", ar: "الفجر" },
    { en: "Dhuhr", ar: "الظهر" },
    { en: "Asr", ar: "العصر" },
    { en: "Maghrib", ar: "المغرب" },
    { en: "Isha", ar: "العشاء" },
  ];

  const getArabicName = (prayerName: string) => {
    const prayer = prayerNames.find((p) => p.en === prayerName);
    return prayer?.ar || "";
  };

  return (
    <div className="space-y-12">
      {error && (
        <Card className="bg-error/10 border border-error p-4">
          <p className="text-error font-bold">Error: {error}</p>
        </Card>
      )}

      {loading || !prayerTimes ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-on-surface-variant">Loading prayer times...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Hero Section: Next Prayer */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Left side: Prayer info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Live indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-tertiary-fixed/30 rounded-full text-tertiary font-semibold text-xs uppercase tracking-tighter">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary animate-pulse" />
                Live • {selectedWilaya}
              </div>

              {/* Next prayer heading */}
              <h2 className="text-5xl md:text-6xl font-headline font-bold text-primary tracking-tight">
                {nextPrayer}{" "}
                <span className="font-normal italic text-on-surface-variant">
                  ({getArabicName(nextPrayer)})
                </span>
              </h2>

              {/* Countdown */}
              <div className="flex items-baseline gap-3">
                <p className="text-2xl text-on-surface-variant font-light">
                  In
                </p>
                <Countdown
                  hours={countdown.hours}
                  minutes={countdown.minutes}
                  seconds={countdown.seconds}
                />
              </div>

              {/* Quote */}
              <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
                "Indeed, prayer has been decreed upon the believers a decree of
                specified times."
              </p>
            </div>

            {/* Right side: Sunrise circular card */}
            <div className="lg:col-span-1">
              <Card className="w-full aspect-square flex flex-col items-center justify-center bg-surface-container-high/40 backdrop-blur-xl border-outline-variant/10 relative">
                <div className="w-full h-full rounded-3xl border-[12px] border-surface-container-highest flex items-center justify-center flex-col">
                  <span className="text-sm font-label text-outline-variant uppercase tracking-tighter mb-2">
                    Sunrise
                  </span>
                  <span className="text-4xl font-headline text-secondary font-bold">
                    {prayerTimes.sunrise.time}
                  </span>
                </div>
              </Card>
            </div>
          </section>

          {/* Prayer Times Grid */}
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
              <div>
                <h3 className="text-3xl font-headline font-bold text-on-surface">
                  Daily Prayer Times
                </h3>
                <p className="text-on-surface-variant text-sm">
                  {selectedWilaya} •{" "}
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <Button
                variant="tertiary"
                size="sm"
                onClick={() => navigate("/prayer-times")}
                className="text-primary hover:text-on-primary"
              >
                Full Timetable
              </Button>
            </div>

            {/* Prayer times cards */}
            <div className="space-y-3">
              <PrayerCard
                name="Fajr"
                arabicName="الفجر"
                time={prayerTimes.fajr.time}
                icon={prayerTimes.fajr.icon}
                englishName="Dawn"
              />
              <PrayerCard
                name="Dhuhr"
                arabicName="الظهر"
                time={prayerTimes.dhuhr.time}
                icon={prayerTimes.dhuhr.icon}
                englishName="Noon"
              />
              <PrayerCard
                name="Asr"
                arabicName="العصر"
                time={prayerTimes.asr.time}
                icon={prayerTimes.asr.icon}
                englishName="Afternoon"
              />
              <PrayerCard
                name="Maghrib"
                arabicName="المغرب"
                time={prayerTimes.maghrib.time}
                icon={prayerTimes.maghrib.icon}
                englishName="Sunset"
                active={nextPrayer === "Maghrib"}
              />
              <PrayerCard
                name="Isha"
                arabicName="العشاء"
                time={prayerTimes.isha.time}
                icon={prayerTimes.isha.icon}
                englishName="Night"
              />
            </div>
          </section>

          {/* Quick Actions */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Dhikr Counter */}
            <div className="md:col-span-2">
              <Card className="flex flex-col justify-between min-h-[280px] bg-surface-container-lowest relative overflow-hidden group">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-2xl font-headline font-bold text-on-surface mb-2">
                      Daily Dhikr
                    </h4>
                    <p className="text-on-surface-variant">
                      SubhanAllah (سبحان الله)
                    </p>
                  </div>
                  <span
                    className="material-symbols-outlined text-4xl text-primary-fixed-dim"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    motion_sensor_active
                  </span>
                </div>

                <div className="flex items-end justify-between">
                  <div className="text-7xl font-headline font-bold text-primary opacity-20 group-hover:opacity-100 transition-opacity">
                    {dhikrHistory.length}
                  </div>
                  <button
                    onClick={() => navigate("/dhikr")}
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-xl active:scale-95 transition-transform hover:shadow-2xl"
                  >
                    <span className="material-symbols-outlined text-5xl">
                      fingerprint
                    </span>
                  </button>
                </div>
              </Card>
            </div>

            {/* Side Quick Actions */}
            <div className="space-y-3">
              <button
                onClick={() => navigate("/ramadan")}
                className="flex items-center gap-4 w-full p-5 bg-surface-container-high rounded-2xl hover:bg-primary-fixed transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">
                    local_dining
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface text-sm">
                    Ramadan Mode
                  </p>
                  <p className="text-xs text-on-surface-variant font-medium">
                    Iftar: {prayerTimes.maghrib.time}
                  </p>
                </div>
              </button>

              <button
                onClick={() => navigate("/calendar")}
                className="flex items-center gap-4 w-full p-5 bg-surface-container-high rounded-2xl hover:bg-primary-fixed transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">
                    calendar_month
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface text-sm">
                    Hijri Calendar
                  </p>
                  <p className="text-xs text-on-surface-variant font-medium">
                    Today
                  </p>
                </div>
              </button>

              <button
                onClick={() => navigate("/settings")}
                className="flex items-center gap-4 w-full p-5 bg-surface-container-high rounded-2xl hover:bg-primary-fixed transition-all group"
              >
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">settings</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-on-surface text-sm">Settings</p>
                  <p className="text-xs text-on-surface-variant font-medium">
                    Prayer method, Language
                  </p>
                </div>
              </button>
            </div>
          </section>

          {/* Additional features section */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button onClick={() => navigate("/quran")} className="group">
              <Card className="h-full hover:shadow-editorial transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-headline font-bold text-on-surface">
                    Quran Reader
                  </h4>
                  <span className="material-symbols-outlined text-2xl text-tertiary group-hover:scale-110 transition-transform">
                    menu_book
                  </span>
                </div>
                <p className="text-on-surface-variant">Read the Holy Quran</p>
                <p className="text-sm text-tertiary mt-4 font-medium">
                  All 114 Surahs with translations
                </p>
              </Card>
            </button>

            <button onClick={() => navigate("/dhikr")} className="group">
              <Card className="h-full hover:shadow-editorial transition-all cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-headline font-bold text-on-surface">
                    Dhikr Tracker
                  </h4>
                  <span className="material-symbols-outlined text-2xl text-secondary group-hover:scale-110 transition-transform">
                    spa
                  </span>
                </div>
                <p className="text-on-surface-variant">
                  Your daily remembrance
                </p>
                <p className="text-sm text-secondary mt-4 font-medium">
                  {dhikrHistory.length} today
                </p>
              </Card>
            </button>
          </section>
        </>
      )}
    </div>
  );
}
