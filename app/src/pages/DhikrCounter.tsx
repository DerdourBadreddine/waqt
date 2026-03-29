import { useState, useEffect } from "react";
import { Card, Button } from "@/components/UI";
import { useAppStore } from "@/store/appStore";

const PREDEFINED_DHIKRS = [
  { label: "SubhanAllah", arabic: "سبحان الله", count: 33, icon: "done_all" },
  { label: "Alhamdulillah", arabic: "الحمد لله", count: 33, icon: "favorite" },
  {
    label: "Allahu Akbar",
    arabic: "الله أكبر",
    count: 33,
    icon: "auto_awesome",
  },
  {
    label: "La ilaha illallah",
    arabic: "لا إله إلا الله",
    count: undefined,
    icon: "praying_hands",
  },
];

export default function DhikrCounter() {
  const { dhikrHistory, addDhikrRecord } = useAppStore();
  const [currentCount, setCurrentCount] = useState(0);
  const [selectedDhikr, setSelectedDhikr] = useState(PREDEFINED_DHIKRS[0]);
  const [saveWaiting, setSaveWaiting] = useState(false);

  const maxCount = selectedDhikr.count;
  const isComplete = maxCount && currentCount >= maxCount;

  const handleIncrement = () => {
    if (maxCount && currentCount >= maxCount) {
      // Don't increment beyond the max
      return;
    }
    setCurrentCount((prev) => prev + 1);
  };

  const handleReset = () => {
    // If there's a count, save it to history first
    if (currentCount > 0) {
      addDhikrRecord({
        name: selectedDhikr.label,
        count: currentCount,
        timestamp: new Date().toISOString(),
        icon: selectedDhikr.icon,
      });
      setSaveWaiting(true);
      setTimeout(() => setSaveWaiting(false), 2000);
    }
    setCurrentCount(0);
  };

  useEffect(() => {
    setCurrentCount(0);
  }, [selectedDhikr]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface leading-tight">
          Dhikr Counter{" "}
          <span className="block text-secondary font-normal">
            (مسبحة - السبحة الإلكترونية)
          </span>
        </h1>
        <p className="text-on-surface-variant font-body tracking-wide opacity-80 italic">
          The Sacred Breath • Le Souffle Sacré
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Counter Section */}
        <div className="md:col-span-2 flex flex-col items-center justify-center space-y-8">
          {/* Dhikr Selector */}
          <div className="w-full">
            <label className="block text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-4">
              Select Dhikr
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {PREDEFINED_DHIKRS.map((dhikr) => (
                <button
                  key={dhikr.label}
                  onClick={() => setSelectedDhikr(dhikr)}
                  className={`p-4 rounded-xl transition-all ${
                    selectedDhikr.label === dhikr.label
                      ? "bg-primary text-on-primary"
                      : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                  }`}
                >
                  <p className="font-bold text-sm">{dhikr.label}</p>
                  <p className="text-xs mt-1 opacity-70">{dhikr.arabic}</p>
                  {dhikr.count && (
                    <p className="text-xs opacity-60 mt-1">x{dhikr.count}</p>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* The Big Counter */}
          <div className="relative group w-full max-w-sm mx-auto">
            {/* Background Decorative Rings */}
            <div className="absolute inset-0 rounded-full border border-primary/5 scale-110"></div>
            <div className="absolute inset-0 rounded-full border border-primary/10 scale-125"></div>

            {/* Main Counter Button */}
            <button
              onClick={handleIncrement}
              disabled={!!isComplete}
              className={`relative w-full aspect-square rounded-full flex flex-col items-center justify-center text-on-primary shadow-2xl transition-all duration-300 active:scale-95 ${
                isComplete
                  ? "bg-gradient-to-br from-secondary to-secondary-container opacity-75 cursor-not-allowed"
                  : "bg-gradient-to-br from-primary to-primary-container hover:shadow-primary/20"
              }`}
            >
              <span className="text-7xl md:text-8xl font-headline font-bold tabular-nums">
                {currentCount}
              </span>
              <span className="mt-4 text-sm md:text-base font-semibold uppercase tracking-widest opacity-90">
                {selectedDhikr.label}
              </span>

              {maxCount && (
                <span className="mt-2 text-xs opacity-75">
                  {currentCount} / {maxCount}
                </span>
              )}

              {/* Feedback Ring */}
              <div className="absolute inset-4 rounded-full border-2 border-white/10"></div>

              {/* Completion indicator */}
              {isComplete && (
                <div className="absolute top-8 right-8 bg-on-primary px-3 py-1 rounded-full flex items-center gap-2">
                  <span className="text-xs font-bold">COMPLETE!</span>
                </div>
              )}
            </button>

            {/* Haptic feedback indicator */}
            {currentCount > 0 && (
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-tertiary-fixed text-on-tertiary-fixed px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 text-xs">
                <span
                  className="material-symbols-outlined text-base"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  vibration
                </span>
                Counting...
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-4 w-full max-w-sm flex-col sm:flex-row">
            <Button
              variant="tertiary"
              size="lg"
              onClick={() => setCurrentCount(0)}
              className="flex-1 flex items-center justify-center gap-2 group"
            >
              <span className="material-symbols-outlined group-hover:-rotate-45 transition-transform duration-500">
                restart_alt
              </span>
              Reset
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={handleReset}
              disabled={currentCount === 0}
              className="flex-1 flex items-center justify-center gap-2 relative"
            >
              {saveWaiting ? (
                <>
                  <span
                    className="material-symbols-outlined animate-spin"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    check_circle
                  </span>
                  Saved!
                </>
              ) : (
                <>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    save
                  </span>
                  Save & Reset
                </>
              )}
            </Button>
          </div>
        </div>

        {/* History Sidebar */}
        <div className="md:col-span-1">
          <Card className="bg-surface-container-low h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-headline font-bold text-on-surface">
                Recent
              </h2>
              <span className="material-symbols-outlined text-tertiary">
                history
              </span>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {dhikrHistory.length > 0 ? (
                dhikrHistory.map((item) => {
                  const timestamp = new Date(item.timestamp);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl hover:bg-surface-container transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 rounded-full bg-primary-fixed/30 flex items-center justify-center text-primary flex-shrink-0">
                          <span className="material-symbols-outlined text-base">
                            {item.icon}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-on-surface text-sm truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-on-surface-variant">
                            {timestamp.toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                      <span className="text-lg font-headline font-bold text-primary flex-shrink-0">
                        {item.count}
                      </span>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <span className="material-symbols-outlined text-4xl text-outline-variant/30 block mb-2">
                    history
                  </span>
                  <p className="text-sm text-on-surface-variant">
                    No history yet
                  </p>
                </div>
              )}
            </div>

            {/* Tip */}
            <div className="mt-6 p-4 bg-primary-fixed/20 rounded-xl border border-primary/5">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary text-lg flex-shrink-0 mt-0.5">
                  lightbulb
                </span>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-on-primary-fixed-variant">
                    Did you know?
                  </p>
                  <p className="text-xs text-on-primary-fixed-variant/80 leading-relaxed">
                    The Prophet (ﷺ) taught that saying SubhanAllah 33 times
                    after each prayer cleanses the soul.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
