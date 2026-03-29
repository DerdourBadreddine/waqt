/**
 * Prayer Times Calculation Hook
 * Uses Adhan.js library for accurate Islamic prayer times
 */

import { useState, useEffect } from "react";
import * as AdhanLib from "adhan";
import { getWilayaByName } from "./wilayas";

export interface PrayerTimes {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
}

export interface FormattedPrayerTimes {
  fajr: { time: string; icon: string; arabicName: string; englishName: string };
  sunrise: {
    time: string;
    icon: string;
    arabicName: string;
    englishName: string;
  };
  dhuhr: {
    time: string;
    icon: string;
    arabicName: string;
    englishName: string;
  };
  asr: { time: string; icon: string; arabicName: string; englishName: string };
  maghrib: {
    time: string;
    icon: string;
    arabicName: string;
    englishName: string;
  };
  isha: { time: string; icon: string; arabicName: string; englishName: string };
}

export type PrayerMethod = "ALGERIA" | "ISNA" | "KARACHI" | "MAKKAH" | "MWL";

const getCalculationMethod = (method: PrayerMethod) => {
  switch (method) {
    case "ALGERIA":
    case "MWL":
      return AdhanLib.CalculationMethod.MuslimWorldLeague();
    case "ISNA":
      return AdhanLib.CalculationMethod.NorthAmerica();
    case "KARACHI":
      return AdhanLib.CalculationMethod.Karachi();
    case "MAKKAH":
      return AdhanLib.CalculationMethod.UmmAlQura();
    default:
      return AdhanLib.CalculationMethod.MuslimWorldLeague();
  }
};

export function usePrayerTimes(
  wilayaName: string,
  method: PrayerMethod = "ALGERIA",
) {
  const [prayerTimes, setPrayerTimes] = useState<FormattedPrayerTimes | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const calculatePrayers = () => {
      try {
        setLoading(true);
        setError(null);

        const wilaya = getWilayaByName(wilayaName);
        if (!wilaya) {
          throw new Error(`Wilaya "${wilayaName}" not found`);
        }

        // Get today's date
        const today = new Date();
        const coordinates = new AdhanLib.Coordinates(
          wilaya.latitude,
          wilaya.longitude,
        );
        const calculationMethod = getCalculationMethod(method);
        const params = calculationMethod;

        // Get prayer times for today
        const prayers = new AdhanLib.PrayerTimes(coordinates, today, params);

        const formatTime = (time: Date): string => {
          return time.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });
        };

        setPrayerTimes({
          fajr: {
            time: formatTime(prayers.fajr),
            icon: "wb_twilight",
            arabicName: "الفجر",
            englishName: "Dawn",
          },
          sunrise: {
            time: formatTime(prayers.sunrise),
            icon: "light_mode",
            arabicName: "الشروق",
            englishName: "Sunrise",
          },
          dhuhr: {
            time: formatTime(prayers.dhuhr),
            icon: "wb_sunny",
            arabicName: "الظهر",
            englishName: "Noon",
          },
          asr: {
            time: formatTime(prayers.asr),
            icon: "wb_sunny",
            arabicName: "العصر",
            englishName: "Afternoon",
          },
          maghrib: {
            time: formatTime(prayers.maghrib),
            icon: "wb_sunset",
            arabicName: "المغرب",
            englishName: "Sunset",
          },
          isha: {
            time: formatTime(prayers.isha),
            icon: "nights_stay",
            arabicName: "العشاء",
            englishName: "Night",
          },
        });
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to calculate prayer times",
        );
        console.error("Prayer times calculation error:", err);
      } finally {
        setLoading(false);
      }
    };

    calculatePrayers();
  }, [wilayaName, method]);

  return { prayerTimes, loading, error };
}
