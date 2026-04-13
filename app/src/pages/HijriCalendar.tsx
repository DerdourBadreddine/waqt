import { useState, useMemo } from "react";
import { Card, Button } from "@/components/UI";

const HIJRI_MONTHS = [
  "Muharram", "Safar", "Rabi al-Awwal", "Rabi al-Thani",
  "Jumada al-Awwal", "Jumada al-Thani", "Rajab", "Sha'ban",
  "Ramadan", "Shawwal", "Dhul Qi'dah", "Dhul Hijjah",
];

const ISLAMIC_EVENTS: Record<number, { day: number; name: string; type: "important" | "event" }[]> = {
  1:  [{ day: 1,  name: "Islamic New Year",       type: "important" }, { day: 10, name: "Ashura",                 type: "important" }],
  3:  [{ day: 12, name: "Mawlid al-Nabi",          type: "important" }],
  7:  [{ day: 27, name: "Isra Mi'raj",              type: "important" }],
  8:  [{ day: 15, name: "Nisf Sha'ban",             type: "event"     }],
  9:  [{ day: 1,  name: "Start of Ramadan",         type: "important" }, { day: 27, name: "Laylat al-Qadr (approx)", type: "important" }],
  10: [{ day: 1,  name: "Eid al-Fitr",              type: "important" }],
  12: [{ day: 8,  name: "Hajj Begins",              type: "event"     }, { day: 10, name: "Eid al-Adha",            type: "important" }],
};

interface HijriParts { year: number; month: number; day: number }

function toHijri(date: Date): HijriParts | null {
  try {
    const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      year: "numeric", month: "numeric", day: "numeric",
    });
    const parts = fmt.formatToParts(date);
    return {
      year:  parseInt(parts.find((p) => p.type === "year")?.value  ?? "0"),
      month: parseInt(parts.find((p) => p.type === "month")?.value ?? "0"),
      day:   parseInt(parts.find((p) => p.type === "day")?.value   ?? "1"),
    };
  } catch {
    return null;
  }
}

/** Walk backwards from a date to find the first day of its Hijri month. */
function findFirstDayOfHijriMonth(refDate: Date, hijriMonth: number): Date {
  const d = new Date(refDate);
  for (let i = 0; i < 32; i++) {
    const h = toHijri(d);
    if (!h || h.month !== hijriMonth) {
      // We went too far back — step forward one day
      d.setDate(d.getDate() + 1);
      break;
    }
    d.setDate(d.getDate() - 1);
  }
  return d;
}

/** Count days in a Hijri month (always 29 or 30). */
function daysInHijriMonth(firstDay: Date, hijriMonth: number): number {
  for (let n = 29; n <= 30; n++) {
    const test = new Date(firstDay);
    test.setDate(test.getDate() + n);
    const h = toHijri(test);
    if (!h || h.month !== hijriMonth) return n;
  }
  return 30;
}

export default function HijriCalendar() {
  const todayGreg = useMemo(() => new Date(), []);
  const todayHijri = useMemo(() => toHijri(todayGreg), [todayGreg]);

  // monthOffset: 0 = current month, -1 = previous, +1 = next
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState<number>(todayHijri?.day ?? 1);

  const calendar = useMemo(() => {
    // Get a representative date inside the target month by offsetting ~29.5 days
    const probe = new Date(todayGreg);
    probe.setDate(probe.getDate() + Math.round(monthOffset * 29.5));

    const hijri = toHijri(probe);
    if (!hijri) return null;

    const firstDay = findFirstDayOfHijriMonth(probe, hijri.month);
    const totalDays = daysInHijriMonth(firstDay, hijri.month);
    const startDayOfWeek = firstDay.getDay(); // 0=Sun

    // Is today in this displayed month?
    const todayDay =
      todayHijri?.month === hijri.month && todayHijri?.year === hijri.year
        ? todayHijri.day
        : -1;

    const events = ISLAMIC_EVENTS[hijri.month] ?? [];

    // Gregorian info for the first of this Hijri month
    const gregMonth = new Intl.DateTimeFormat("en", { month: "long" }).format(firstDay);
    const gregYear = firstDay.getFullYear();

    // Compute last Gregorian day that falls in this Hijri month
    const lastDay = new Date(firstDay);
    lastDay.setDate(lastDay.getDate() + totalDays - 1);
    const gregMonthEnd = new Intl.DateTimeFormat("en", { month: "long" }).format(lastDay);

    const gregRange =
      gregMonth === gregMonthEnd
        ? `${gregMonth} ${gregYear}`
        : `${gregMonth}–${gregMonthEnd} ${gregYear}`;

    return {
      hijriYear: hijri.year,
      hijriMonth: hijri.month,
      monthName: HIJRI_MONTHS[hijri.month - 1],
      totalDays,
      startDayOfWeek,
      todayDay,
      events,
      firstDay,
      gregRange,
    };
  }, [monthOffset, todayGreg, todayHijri]);

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  if (!calendar) {
    return (
      <Card>
        <p className="text-on-surface-variant">
          Hijri calendar is not supported in this browser.
        </p>
      </Card>
    );
  }

  const daysArray = Array.from({ length: calendar.totalDays }, (_, i) => i + 1);
  const blanks = Array.from({ length: calendar.startDayOfWeek }, (_, i) => i);

  const selectedEvent = calendar.events.find((e) => e.day === selectedDay);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-2">
          Hijri Calendar
        </h1>
        <p className="text-on-surface-variant">Islamic lunar calendar view</p>
      </div>

      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="tertiary" onClick={() => setMonthOffset((o) => o - 1)}>
          Previous
        </Button>
        <div className="text-center">
          <p className="text-3xl font-headline font-bold text-on-surface">
            {calendar.monthName} {calendar.hijriYear}
          </p>
          <p className="text-on-surface-variant">{calendar.gregRange}</p>
        </div>
        <Button variant="tertiary" onClick={() => setMonthOffset((o) => o + 1)}>
          Next
        </Button>
      </div>

      {/* Dual Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Hijri Calendar Grid */}
        <Card>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-6">
            {calendar.monthName} {calendar.hijriYear}
          </h2>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-1 mb-4">
            {weekDays.map((day) => (
              <div
                key={day}
                className="text-center font-bold text-on-surface-variant text-xs uppercase"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-1">
            {blanks.map((i) => (
              <div key={`blank-${i}`} />
            ))}
            {daysArray.map((day) => {
              const event = calendar.events.find((e) => e.day === day);
              const isToday = day === calendar.todayDay;
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-bold transition-all ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : isToday
                      ? "bg-tertiary/20 text-tertiary ring-2 ring-tertiary"
                      : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                  } ${event?.type === "important" && !isSelected ? "ring-2 ring-secondary" : ""}`}
                >
                  <span className="text-lg">{day}</span>
                  {event && <span className="text-xs opacity-70">★</span>}
                </button>
              );
            })}
          </div>

          {/* Events legend */}
          {calendar.events.length > 0 && (
            <div className="mt-6 pt-6 border-t border-outline-variant/20 space-y-2">
              <p className="font-bold text-on-surface mb-3">Important Dates:</p>
              {calendar.events.map((event) => (
                <div
                  key={event.day}
                  className="text-sm text-on-surface-variant flex items-center gap-2"
                >
                  <span className={event.type === "important" ? "text-secondary" : "text-primary"}>
                    ★
                  </span>
                  <span>
                    {event.day} {calendar.monthName} — {event.name}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Info Panel */}
        <Card>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-6">
            {calendar.gregRange}
          </h2>

          <div className="space-y-4 mb-6">
            <div className="bg-primary-fixed/10 p-4 rounded-lg border border-primary/10">
              <p className="text-sm text-on-surface-variant mb-1">
                Days remaining in month
              </p>
              <p className="text-3xl font-headline font-bold text-primary">
                {calendar.totalDays - selectedDay} days
              </p>
            </div>

            {calendar.todayDay > 0 && (
              <div className="bg-tertiary/10 p-4 rounded-lg border border-tertiary/10">
                <p className="text-sm text-on-surface-variant mb-1">Today</p>
                <p className="text-xl font-headline font-bold text-on-surface">
                  {calendar.todayDay} {calendar.monthName} {calendar.hijriYear}
                </p>
              </div>
            )}
          </div>

          {/* Selected Day Info */}
          <div className="pt-6 border-t border-outline-variant/20">
            <p className="font-bold text-on-surface mb-4">
              Selected: {selectedDay} {calendar.monthName} {calendar.hijriYear}
            </p>
            {selectedEvent && (
              <div className="mt-3 p-3 bg-secondary/10 rounded-lg border border-secondary/10">
                <p className="text-sm font-bold text-on-surface">
                  {selectedEvent.name}
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Upcoming Events */}
      <Card className="bg-surface-container-low">
        <h3 className="text-xl font-headline font-bold text-on-surface mb-4">
          This Month's Islamic Events
        </h3>
        {calendar.events.length === 0 ? (
          <p className="text-on-surface-variant text-sm">
            No major Islamic events this month.
          </p>
        ) : (
          <div className="space-y-3">
            {calendar.events.map((event) => (
              <div
                key={event.day}
                className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg"
              >
                <div>
                  <p className="font-bold text-on-surface">{event.name}</p>
                  <p className="text-xs text-on-surface-variant">
                    {event.day} {calendar.monthName} {calendar.hijriYear}
                  </p>
                </div>
                <span
                  className={
                    event.type === "important" ? "text-secondary font-bold" : "text-primary font-bold"
                  }
                >
                  {event.type === "important" ? "★" : "•"}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
