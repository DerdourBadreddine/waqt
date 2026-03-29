import { useState } from "react";
import { Card, Button } from "@/components/UI";

export default function HijriCalendar() {
  const [currentMonth] = useState({
    hijri: "Sha'ban",
    hijriDate: 1445,
    gregorian: "February",
    gregorianDate: 2024,
  });
  const [selectedDay, setSelectedDay] = useState(14);

  const daysInMonth = 30;
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const islamicEvents = [
    { day: 27, name: "Laylat Al-Qadri (approx)", type: "important" },
    { day: 1, name: "New Month", type: "event" },
    { day: 15, name: "Midpoint of month", type: "event" },
  ];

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
        <Button variant="tertiary">Previous</Button>
        <div className="text-center">
          <p className="text-3xl font-headline font-bold text-on-surface">
            {currentMonth.hijri} {currentMonth.hijriDate}
          </p>
          <p className="text-on-surface-variant">
            {currentMonth.gregorian} {currentMonth.gregorianDate}
          </p>
        </div>
        <Button variant="tertiary">Next</Button>
      </div>

      {/* Dual Calendar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Hijri Calendar */}
        <Card>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-6">
            {currentMonth.hijri} {currentMonth.hijriDate}
          </h2>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-2 mb-4">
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
          <div className="grid grid-cols-7 gap-2">
            {daysArray.map((day) => {
              const event = islamicEvents.find((e) => e.day === day);
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm font-bold transition-all ${
                    selectedDay === day
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                  } ${event?.type === "important" ? "ring-2 ring-tertiary" : ""}`}
                >
                  <span className="text-lg">{day}</span>
                  {event && <span className="text-xs opacity-70">★</span>}
                </button>
              );
            })}
          </div>

          {/* Events legend */}
          <div className="mt-6 pt-6 border-t border-outline-variant/20 space-y-2">
            <p className="font-bold text-on-surface mb-3">Important Dates:</p>
            {islamicEvents.map((event) => (
              <div
                key={event.day}
                className="text-sm text-on-surface-variant flex items-center gap-2"
              >
                <span
                  className={
                    event.type === "important"
                      ? "text-tertiary"
                      : "text-primary"
                  }
                >
                  ★
                </span>
                <span>
                  {event.day} {currentMonth.hijri} - {event.name}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Gregorian Calendar & Info */}
        <Card>
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-6">
            {currentMonth.gregorian} {currentMonth.gregorianDate}
          </h2>

          {/* Quick Info */}
          <div className="space-y-4 mb-6">
            <div className="bg-primary-fixed/10 p-4 rounded-lg border border-primary/10">
              <p className="text-sm text-on-surface-variant mb-1">
                Days remaining in month
              </p>
              <p className="text-3xl font-headline font-bold text-primary">
                {daysInMonth - selectedDay} days
              </p>
            </div>

            <div className="bg-secondary-fixed/10 p-4 rounded-lg border border-secondary/10">
              <p className="text-sm text-on-surface-variant mb-1">
                Next Islamic Month
              </p>
              <p className="text-xl font-headline font-bold text-on-surface">
                Ramadan 1445
              </p>
              <p className="text-xs text-on-surface-variant mt-1">
                in {daysInMonth - selectedDay + 1} days
              </p>
            </div>
          </div>

          {/* Day Info */}
          <div className="pt-6 border-t border-outline-variant/20">
            <p className="font-bold text-on-surface mb-4">
              Selected: {selectedDay} {currentMonth.hijri} 1445
            </p>

            <div className="space-y-2">
              <p className="text-sm text-on-surface-variant">
                <strong>Islamic Date:</strong> {selectedDay}{" "}
                {currentMonth.hijri} 1445
              </p>
              <p className="text-sm text-on-surface-variant">
                <strong>Gregorian Date:</strong> February {selectedDay}, 2024
              </p>
              {islamicEvents.find((e) => e.day === selectedDay) && (
                <div className="mt-4 p-3 bg-tertiary-fixed/10 rounded-lg border border-tertiary/10">
                  <p className="text-sm font-bold text-on-surface">
                    {islamicEvents.find((e) => e.day === selectedDay)?.name}
                  </p>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Islamic Events Section */}
      <Card className="bg-surface-container-low">
        <h3 className="text-xl font-headline font-bold text-on-surface mb-4">
          Upcoming Islamic Events
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div>
              <p className="font-bold text-on-surface">Ramadan 1445</p>
              <p className="text-xs text-on-surface-variant">
                Islamic fasting month
              </p>
            </div>
            <p className="text-secondary font-bold">Coming Soon</p>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div>
              <p className="font-bold text-on-surface">Eid Al-Fitr</p>
              <p className="text-xs text-on-surface-variant">End of Ramadan</p>
            </div>
            <p className="text-tertiary font-bold">1.5 months</p>
          </div>
          <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-lg">
            <div>
              <p className="font-bold text-on-surface">Hajj Season</p>
              <p className="text-xs text-on-surface-variant">
                Islamic pilgrimage
              </p>
            </div>
            <p className="text-primary font-bold">6 months</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
