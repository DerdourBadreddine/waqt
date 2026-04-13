import { useState } from "react";
import { useAppStore } from "@/store/appStore";
import { Card, Button } from "@/components/UI";

export default function Settings() {
  const {
    theme,
    setTheme,
    language,
    setLanguage,
    selectedWilaya,
    notificationsEnabled,
    setNotificationsEnabled,
    prayerMethod,
    setPrayerMethod,
    largeText,
    setLargeText,
    highContrast,
    setHighContrast,
    reduceAnimations,
    setReduceAnimations,
    resetToDefaults,
  } = useAppStore();

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-8 max-w-2xl">
      {/* Hero */}
      <div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-2">
          Settings
        </h1>
        <p className="text-on-surface-variant">
          Customize your Waqt experience
        </p>
      </div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {/* Theme */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-on-surface mb-1">Theme</h3>
              <p className="text-sm text-on-surface-variant">
                Choose light or dark mode
              </p>
            </div>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as "light" | "dark")}
              className="px-4 py-2 bg-surface-container rounded-lg text-on-surface font-medium border border-outline-variant/20"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
        </Card>

        {/* Language */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-on-surface mb-1">Language</h3>
              <p className="text-sm text-on-surface-variant">
                Select your preferred language
              </p>
            </div>
            <select
              value={language}
              onChange={(e) =>
                setLanguage(e.target.value as "en" | "fr" | "ar")
              }
              className="px-4 py-2 bg-surface-container rounded-lg text-on-surface font-medium border border-outline-variant/20"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
            </select>
          </div>
        </Card>

        {/* Current Location */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-on-surface mb-1">
                Current Location
              </h3>
              <p className="text-sm text-on-surface-variant">
                {selectedWilaya}
              </p>
            </div>
            <span className="material-symbols-outlined text-primary">
              location_on
            </span>
          </div>
        </Card>

        {/* Prayer Calculation Method */}
        <Card>
          <label className="block mb-4">
            <h3 className="font-bold text-on-surface mb-1">
              Prayer Calculation Method
            </h3>
            <p className="text-sm text-on-surface-variant mb-4">
              Used to calculate prayer times based on sun position
            </p>
          </label>
          <select
            value={prayerMethod}
            onChange={(e) => setPrayerMethod(e.target.value)}
            className="w-full px-4 py-3 bg-surface-container rounded-lg text-on-surface font-medium border border-outline-variant/20"
          >
            <option value="ALGERIA">Algeria (Official Ministry)</option>
            <option value="ISNA">ISNA (North America)</option>
            <option value="KARACHI">
              Karachi (University of Islamic Sciences)
            </option>
            <option value="MAKKAH">Makkah (Umm Al-Qura)</option>
            <option value="MWL">Muslim World League</option>
          </select>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="space-y-4">
            <label className="flex items-start gap-4 cursor-pointer">
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
                className="w-5 h-5 mt-1 rounded border-2 border-primary accent-primary"
              />
              <div>
                <p className="font-bold text-on-surface">
                  Prayer Notifications
                </p>
                <p className="text-sm text-on-surface-variant">
                  Receive Adhan notifications before each prayer
                </p>
              </div>
            </label>

            {notificationsEnabled && (
              <div className="ml-9 space-y-3 pt-4 border-t border-outline-variant/20">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-2 border-primary accent-primary"
                  />
                  <span className="text-sm text-on-surface">
                    Fajr (5 min before)
                  </span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-2 border-primary accent-primary"
                  />
                  <span className="text-sm text-on-surface">Dhuhr</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-2 border-primary accent-primary"
                  />
                  <span className="text-sm text-on-surface">Asr</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-2 border-primary accent-primary"
                  />
                  <span className="text-sm text-on-surface">Maghrib</span>
                </label>
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-2 border-primary accent-primary"
                  />
                  <span className="text-sm text-on-surface">Isha</span>
                </label>
              </div>
            )}
          </div>
        </Card>

        {/* Accessibility */}
        <Card>
          <div className="space-y-4">
            <h3 className="font-bold text-on-surface mb-2">Accessibility</h3>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={largeText}
                onChange={(e) => setLargeText(e.target.checked)}
                className="w-4 h-4 rounded border-2 border-primary accent-primary"
              />
              <span className="text-sm text-on-surface">Large text</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-4 h-4 rounded border-2 border-primary accent-primary"
              />
              <span className="text-sm text-on-surface">High contrast</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={reduceAnimations}
                onChange={(e) => setReduceAnimations(e.target.checked)}
                className="w-4 h-4 rounded border-2 border-primary accent-primary"
              />
              <span className="text-sm text-on-surface">Reduce animations</span>
            </label>
          </div>
        </Card>

        {/* About */}
        <Card className="bg-surface-container-low">
          <div className="space-y-2">
            <h3 className="font-bold text-on-surface">About Waqt</h3>
            <p className="text-sm text-on-surface-variant">
              Waqt is a modern Islamic companion app built for Algerian Muslims
              with offline-first functionality, accurate prayer times, and a
              focus on mindfulness.
            </p>
            <div className="pt-4 border-t border-outline-variant/20 space-y-2">
              <p className="text-xs text-on-surface-variant">
                <strong>Version:</strong> 0.1.0
              </p>
              <p className="text-xs text-on-surface-variant">
                <strong>© 2024</strong> Blessings to all who use this tool.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Save Button */}
      <div className="flex gap-4">
        <Button
          variant="primary"
          size="lg"
          onClick={handleSave}
          className="flex-1"
        >
          {saved ? "Saved ✓" : "Save Settings"}
        </Button>
        <Button variant="tertiary" size="lg" className="flex-1" onClick={resetToDefaults}>
          Reset to Defaults
        </Button>
      </div>

      {/* Success Message */}
      {saved && (
        <div className="fixed bottom-8 left-8 right-8 md:left-auto md:right-8 md:w-96 bg-secondary text-on-secondary px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 animate-fade-in">
          <span className="material-symbols-outlined">check_circle</span>
          <p className="font-medium">Your settings have been saved</p>
        </div>
      )}
    </div>
  );
}
