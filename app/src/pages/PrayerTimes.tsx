import { useState, useEffect } from "react";
import { useAppStore } from "@/store/appStore";
import { Card, Button } from "@/components/UI";
import { usePrayerTimes } from "@/lib/usePrayerTimes";

type TimeView = "daily" | "weekly" | "monthly";

const prayerNames = [
  { en: "Fajr", ar: "الفجر", desc: "Dawn" },
  { en: "Dhuhr", ar: "الظهر", desc: "Noon" },
  { en: "Asr", ar: "العصر", desc: "Afternoon" },
  { en: "Maghrib", ar: "المغرب", desc: "Sunset" },
  { en: "Isha", ar: "العشاء", desc: "Night" },
];

export default function PrayerTimes() {
  const { selectedWilaya, prayerMethod } = useAppStore();
  const [view, setView] = useState<TimeView>("daily");
  const [nextPrayer, setNextPrayer] = useState("Maghrib");
  const [timeRemaining, setTimeRemaining] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const { prayerTimes, loading, error } = usePrayerTimes(
    selectedWilaya || "Blida",
    (prayerMethod as any) || "ALGERIA",
  );

  useEffect(() => {
    if (!prayerTimes) return;

    const calculateNextPrayer = () => {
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

      // Calculate time remaining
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

      setTimeRemaining({ hours, minutes, seconds });
    };

    calculateNextPrayer();
    const timer = setInterval(calculateNextPrayer, 1000);
    return () => clearInterval(timer);
  }, [prayerTimes]);

  return (
    <div className="space-y-8">
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-on-surface-variant">
              Calculating prayer times...
            </p>
          </div>
        </div>
      )}

      {error && (
        <Card className="bg-error/10 border border-error p-4">
          <p className="text-error font-bold">Error: {error}</p>
        </Card>
      )}

      {prayerTimes && (
        <>
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="text-secondary font-label uppercase tracking-widest text-sm">
                {selectedWilaya}, Algeria
              </span>
              <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface">
                Prayer Times{" "}
                <span className="text-secondary block md:inline md:ml-2 font-normal">
                  (مواقيت الصلاة)
                </span>
              </h1>
            </div>

            {/* View tabs */}
            <div className="flex bg-surface-container-low p-1 rounded-full w-fit gap-1">
              {(["daily", "weekly", "monthly"] as TimeView[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all capitalize ${
                    view === v
                      ? "bg-surface-container-highest text-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {view === "daily" && (
            <>
              {/* Hero Card: Next Prayer */}
              <Card className="md:col-span-8 bg-surface-container-low border-l-4 border-secondary p-10 relative overflow-hidden">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="material-symbols-outlined text-secondary"
                          style={{ fontVariationSettings: "'FILL' 1" }}
                        >
                          {prayerTimes[
                            nextPrayer.toLowerCase() as keyof typeof prayerTimes
                          ]?.icon || "wb_twilight"}
                        </span>
                        <span className="text-secondary font-label font-bold uppercase tracking-widest text-sm">
                          Next Prayer
                        </span>
                      </div>
                      <h2 className="text-5xl md:text-6xl font-headline text-on-surface mb-2">
                        {nextPrayer}
                      </h2>
                      <p className="text-2xl font-headline text-on-surface-variant opacity-80">
                        {prayerNames.find((p) => p.en === nextPrayer)?.ar || ""}
                      </p>
                    </div>
                    <div className="mt-8">
                      <p className="text-on-surface-variant font-label uppercase text-xs tracking-tighter mb-2">
                        Time Remaining
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl md:text-5xl font-headline text-primary tabular-nums">
                          {timeRemaining.hours.toString().padStart(2, "0")}:
                          {timeRemaining.minutes.toString().padStart(2, "0")}
                        </span>
                        <span className="text-on-surface-variant text-sm">
                          hours
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between text-right">
                    <div className="bg-primary-container/20 px-4 py-2 rounded-lg">
                      <span className="text-primary font-bold text-3xl">
                        {prayerTimes[
                          nextPrayer.toLowerCase() as keyof typeof prayerTimes
                        ]?.time || "-"}
                      </span>
                    </div>
                    <div className="hidden md:block">
                      <div className="w-32 h-32 rounded-full border border-outline-variant/30 flex items-center justify-center relative">
                        <div className="absolute inset-2 rounded-full border-2 border-dashed border-primary/20 animate-spin"></div>
                        <span className="material-symbols-outlined text-4xl text-secondary">
                          explore
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Sun & Moon Card */}
              <Card className="bg-surface-container-low p-8">
                <h3 className="text-xl font-headline font-bold mb-6">
                  Sun & Moon
                </h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant">
                        light_mode
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        Sunrise (Chourouk)
                      </span>
                    </div>
                    <span className="font-bold tabular-nums text-on-surface">
                      {prayerTimes.sunrise.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-on-surface-variant">
                        dark_mode
                      </span>
                      <span className="text-on-surface-variant font-medium">
                        Sunset
                      </span>
                    </div>
                    <span className="font-bold tabular-nums text-on-surface">
                      {prayerTimes.maghrib.time}
                    </span>
                  </div>
                </div>
              </Card>

              {/* Daily Timetable */}
              <div className="bg-surface-container-low rounded-xl overflow-hidden">
                <div className="grid grid-cols-2 md:grid-cols-6 border-b border-outline-variant/10">
                  <div className="p-6 text-center border-r border-outline-variant/10">
                    <p className="text-xs font-label text-on-surface-variant uppercase mb-2">
                      Fajr
                    </p>
                    <p className="text-2xl font-headline text-on-surface">
                      {prayerTimes.fajr.time}
                    </p>
                    <p className="text-xs text-on-surface-variant/60 font-headline">
                      الفجر
                    </p>
                  </div>
                  <div className="p-6 text-center border-r border-outline-variant/10">
                    <p className="text-xs font-label text-on-surface-variant uppercase mb-2">
                      Dhuhr
                    </p>
                    <p className="text-2xl font-headline text-on-surface">
                      {prayerTimes.dhuhr.time}
                    </p>
                    <p className="text-xs text-on-surface-variant/60 font-headline">
                      الظهر
                    </p>
                  </div>
                  <div className="p-6 text-center border-r border-outline-variant/10">
                    <p className="text-xs font-label text-on-surface-variant uppercase mb-2">
                      Asr
                    </p>
                    <p className="text-2xl font-headline text-on-surface">
                      {prayerTimes.asr.time}
                    </p>
                    <p className="text-xs text-on-surface-variant/60 font-headline">
                      العصر
                    </p>
                  </div>
                  <div className="p-6 text-center border-r border-outline-variant/10 bg-primary-container/10">
                    <p className="text-xs font-label text-primary font-bold uppercase mb-2">
                      Maghrib
                    </p>
                    <p className="text-2xl font-headline text-primary">
                      {prayerTimes.maghrib.time}
                    </p>
                    <p className="text-xs text-primary/60 font-headline">
                      المغرب
                    </p>
                  </div>
                  <div className="p-6 text-center border-r border-outline-variant/10">
                    <p className="text-xs font-label text-on-surface-variant uppercase mb-2">
                      Isha
                    </p>
                    <p className="text-2xl font-headline text-on-surface">
                      {prayerTimes.isha.time}
                    </p>
                    <p className="text-xs text-on-surface-variant/60 font-headline">
                      العشاء
                    </p>
                  </div>
                  <div className="p-6 text-center">
                    <p className="text-xs font-label text-on-surface-variant uppercase mb-2">
                      Shuruq
                    </p>
                    <p className="text-2xl font-headline text-on-surface-variant">
                      {prayerTimes.sunrise.time}
                    </p>
                    <p className="text-xs text-on-surface-variant/60 font-headline">
                      الشروق
                    </p>
                  </div>
                </div>
              </div>

              {/* Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-surface-container-low flex items-center gap-6">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary text-3xl">
                      notifications_active
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-on-surface">
                      Prayer Notifications
                    </h4>
                    <p className="text-sm text-on-surface-variant">
                      Active for all prayers. Next Adhan in{" "}
                      {timeRemaining.hours}h {timeRemaining.minutes}m.
                    </p>
                  </div>
                </Card>

                <Card className="bg-surface-container-low flex items-center gap-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-3xl">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-on-surface">
                      Current Location
                    </h4>
                    <p className="text-sm text-on-surface-variant">
                      {selectedWilaya}. Adjust location in settings.
                    </p>
                  </div>
                </Card>
              </div>
            </>
          )}

          {view === "weekly" && (
            <Card className="p-8 text-center">
              <p className="text-on-surface-variant">
                Weekly view coming soon...
              </p>
            </Card>
          )}

          {view === "monthly" && (
            <Card className="p-8 text-center">
              <p className="text-on-surface-variant">
                Monthly calendar view coming soon...
              </p>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
