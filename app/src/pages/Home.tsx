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

  if (error) {
    return (
      <Card className="bg-error/10">
        <p className="font-bold text-error">Error: {error}</p>
      </Card>
    );
  }

  if (loading || !prayerTimes) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary/30 border-t-primary" />
          <p className="text-on-surface-variant">Loading prayer times...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 md:space-y-10">
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <Card className="stagger-in lg:col-span-7">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-tertiary/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-tertiary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-tertiary" />
              Live · {selectedWilaya}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-on-surface-variant">
                Next prayer
              </p>
              <h2 className="mt-2 font-headline text-5xl font-bold tracking-tight text-primary md:text-6xl">
                {nextPrayer}{" "}
                <span className="font-normal italic text-on-surface-variant">
                  ({getArabicName(nextPrayer)})
                </span>
              </h2>
            </div>

            <div className="rounded-3xl bg-surface-container p-4 md:p-5">
              <p className="mb-3 text-sm font-medium text-on-surface-variant">
                Starts in
              </p>
              <Countdown
                hours={countdown.hours}
                minutes={countdown.minutes}
                seconds={countdown.seconds}
              />
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-on-surface-variant md:text-base">
              "Indeed, prayer has been decreed upon the believers a decree of
              specified times."
            </p>
          </div>
        </Card>

        <Card className="stagger-in relative overflow-hidden lg:col-span-5">
          <div className="pointer-events-none absolute -right-10 -top-8 h-36 w-36 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full bg-tertiary/20 blur-3xl" />

          <div className="relative flex h-full min-h-[280px] flex-col justify-between rounded-[1.75rem] bg-surface-container p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-on-surface-variant">
                Sunrise
              </p>
              <p className="mt-2 font-headline text-5xl font-bold text-secondary md:text-6xl">
                {prayerTimes.sunrise.time}
              </p>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-surface px-4 py-3">
              <p className="text-sm text-on-surface-variant">
                Blessed day ahead
              </p>
              <span className="material-symbols-outlined fill text-tertiary">
                light_mode
              </span>
            </div>
          </div>
        </Card>
      </section>

      <section className="stagger-in">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-headline text-3xl font-bold text-on-surface">
              Daily Prayer Times
            </h3>
            <p className="text-sm text-on-surface-variant">
              {selectedWilaya} ·{" "}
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
          >
            Full timetable
          </Button>
        </div>

        <div className="space-y-3">
          <PrayerCard
            name="Fajr"
            arabicName="الفجر"
            time={prayerTimes.fajr.time}
            icon={prayerTimes.fajr.icon}
            englishName="Dawn"
            active={nextPrayer === "Fajr"}
          />
          <PrayerCard
            name="Dhuhr"
            arabicName="الظهر"
            time={prayerTimes.dhuhr.time}
            icon={prayerTimes.dhuhr.icon}
            englishName="Noon"
            active={nextPrayer === "Dhuhr"}
          />
          <PrayerCard
            name="Asr"
            arabicName="العصر"
            time={prayerTimes.asr.time}
            icon={prayerTimes.asr.icon}
            englishName="Afternoon"
            active={nextPrayer === "Asr"}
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
            active={nextPrayer === "Isha"}
          />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="stagger-in md:col-span-2">
          <div className="flex h-full min-h-[260px] flex-col justify-between">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-headline text-2xl font-bold text-on-surface">
                  Daily Dhikr
                </h4>
                <p className="mt-1 text-on-surface-variant">
                  SubhanAllah (سبحان الله)
                </p>
              </div>
              <span
                className="material-symbols-outlined text-4xl text-primary"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                auto_awesome
              </span>
            </div>

            <div className="mt-8 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-widest text-on-surface-variant">
                  Today count
                </p>
                <p className="font-headline text-7xl font-bold text-primary">
                  {dhikrHistory.length}
                </p>
              </div>

              <button
                onClick={() => navigate("/dhikr")}
                className="sacred-gradient flex h-28 w-28 items-center justify-center rounded-full text-on-primary shadow-editorial transition-transform hover:scale-[1.02]"
              >
                <span className="material-symbols-outlined text-4xl">
                  fingerprint
                </span>
              </button>
            </div>
          </div>
        </Card>

        <div className="stagger-in space-y-3">
          <button
            onClick={() => navigate("/ramadan")}
            className="w-full rounded-[1.75rem] bg-surface-container p-5 text-left transition-colors hover:bg-surface-container-high"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
              Ramadan Mode
            </p>
            <p className="mt-1 font-headline text-2xl font-bold text-on-surface">
              Iftar
            </p>
            <p className="text-sm text-primary">{prayerTimes.maghrib.time}</p>
          </button>

          <button
            onClick={() => navigate("/calendar")}
            className="w-full rounded-[1.75rem] bg-surface-container p-5 text-left transition-colors hover:bg-surface-container-high"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
              Hijri Calendar
            </p>
            <p className="mt-1 font-headline text-2xl font-bold text-on-surface">
              Today
            </p>
            <p className="text-sm text-primary">View date insights</p>
          </button>

          <button
            onClick={() => navigate("/settings")}
            className="w-full rounded-[1.75rem] bg-surface-container p-5 text-left transition-colors hover:bg-surface-container-high"
          >
            <p className="text-sm font-semibold uppercase tracking-widest text-on-surface-variant">
              Settings
            </p>
            <p className="mt-1 font-headline text-2xl font-bold text-on-surface">
              Refine app
            </p>
            <p className="text-sm text-primary">Method, language, alerts</p>
          </button>
        </div>
      </section>
    </div>
  );
}
