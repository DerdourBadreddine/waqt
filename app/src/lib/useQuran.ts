/**
 * Quran API Integration Hook
 * Fetches surahs and verses from api.quran.com
 */

import { useState, useEffect } from "react";

export interface Surah {
  number: number;
  name: string;
  arabicName: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: "Meccan" | "Medinan";
}

export interface Verse {
  number: number;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajdah: boolean;
  text: string;
  translations?: {
    en?: string;
    fr?: string;
  };
}

export interface QuranData {
  surahs: Surah[] | null;
  verses: Verse[] | null;
  selectedSurah: number | null;
  loading: boolean;
  error: string | null;
}

const API_BASE = "https://api.quran.com/api/v4";

export function useQuran() {
  const [surahs, setSurahs] = useState<Surah[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch all surahs
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${API_BASE}/chapters`);
        if (!response.ok) throw new Error("Failed to fetch surahs");

        const data = await response.json();
        const formattedSurahs: Surah[] = data.chapters.map(
          (ch: any): Surah => ({
            number: ch.number,
            name: ch.name,
            arabicName: ch.name_arabic,
            englishName: ch.name_simple,
            englishNameTranslation: ch.name_complex.split(" - ")[1] || "",
            numberOfAyahs: ch.ayahs_count,
            revelationType:
              ch.revelation_type === "Meccan" ? "Meccan" : "Medinan",
          }),
        );

        setSurahs(formattedSurahs);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch surahs");
        console.error("Quran API error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  // Fetch verses for a specific surah
  const fetchVerses = async (surahNumber: number): Promise<Verse[]> => {
    try {
      // translations=131 (Saheeh International EN), 136 (Hamidullah FR)
      // fields=text_uthmani requests the Arabic Uthmani script at the verse level
      const response = await fetch(
        `${API_BASE}/chapters/${surahNumber}/verses?fields=text_uthmani&translations=131,136`,
      );
      if (!response.ok) throw new Error("Failed to fetch verses");

      const data = await response.json();
      const verses: Verse[] = data.verses.map(
        (v: any): Verse => ({
          number: v.id ?? v.number,
          numberInSurah: v.verse_number ?? v.number_in_surah,
          juz: v.juz_number ?? v.juz,
          manzil: v.manzil_number ?? v.manzil,
          page: v.page_number ?? v.page,
          ruku: v.ruku_number ?? v.ruku,
          hizbQuarter: v.rub_el_hizb_number ?? v.hizb_quarter,
          sajdah: v.sajdah_number != null,
          text: v.text_uthmani || v.text_arabic || v.text || "",
          translations: {
            en: v.translations?.[0]?.text,
            fr: v.translations?.[1]?.text,
          },
        }),
      );

      return verses;
    } catch (err) {
      console.error("Error fetching verses:", err);
      throw err;
    }
  };

  // Get a single surah by number
  const getSurah = (number: number): Surah | undefined => {
    return surahs?.find((s) => s.number === number);
  };

  // Search surahs by name
  const searchSurahs = (query: string): Surah[] => {
    if (!surahs) return [];
    const q = query.toLowerCase();
    return surahs.filter(
      (s) =>
        s.englishName.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.arabicName.includes(query),
    );
  };

  return {
    surahs,
    loading,
    error,
    fetchVerses,
    getSurah,
    searchSurahs,
  };
}
