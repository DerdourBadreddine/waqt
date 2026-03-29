import { useState, useEffect } from "react";
import { Card, Button } from "@/components/UI";
import { useQuran, type Verse } from "@/lib/useQuran";

export default function QuranReader() {
  const { surahs, loading, error, fetchVerses, getSurah } = useQuran();
  const [selectedSurahNum, setSelectedSurahNum] = useState(1);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [versesLoading, setVersesLoading] = useState(false);
  const [selectedAyah, setSelectedAyah] = useState(1);

  const selectedSurah = getSurah(selectedSurahNum);

  // Load verses when surah is selected
  useEffect(() => {
    const loadVerses = async () => {
      try {
        setVersesLoading(true);
        const verseData = await fetchVerses(selectedSurahNum);
        setVerses(verseData);
        setSelectedAyah(1);
      } finally {
        setVersesLoading(false);
      }
    };

    loadVerses();
  }, [selectedSurahNum, fetchVerses]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-2">
          Quran Reader
        </h1>
        <p className="text-on-surface-variant">
          Read and reflect on the Holy Quran (القرآن الكريم)
        </p>
      </div>

      {error && (
        <Card className="bg-error/10 border border-error p-4">
          <p className="text-error font-bold">Error: {error}</p>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Surah List */}
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <h3 className="font-bold text-on-surface mb-4">Surahs</h3>

            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {surahs?.map((surah) => (
                  <button
                    key={surah.number}
                    onClick={() => setSelectedSurahNum(surah.number)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedSurahNum === surah.number
                        ? "bg-primary text-on-primary"
                        : "bg-surface-container-low hover:bg-surface-container text-on-surface"
                    }`}
                  >
                    <div className="font-bold text-sm">{surah.englishName}</div>
                    <div className="text-xs opacity-70">{surah.arabicName}</div>
                    <div className="text-xs opacity-60">
                      {surah.numberOfAyahs} ayahs
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quran Text */}
        <div className="lg:col-span-2 space-y-4">
          {selectedSurah && (
            <>
              {/* Surah Header */}
              <Card>
                <div className="text-center space-y-2 mb-4">
                  <div className="text-sm text-on-surface-variant font-label uppercase tracking-widest">
                    Surah {selectedSurah.number}
                  </div>
                  <h2 className="text-3xl font-headline font-bold text-primary">
                    {selectedSurah.englishName}
                  </h2>
                  <div className="space-y-1">
                    <p className="text-2xl font-headline text-on-surface">
                      {selectedSurah.arabicName}
                    </p>
                    <p className="text-sm text-on-surface-variant">
                      {selectedSurah.numberOfAyahs} verses •{" "}
                      {selectedSurah.revelationType}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Reading Area */}
              <Card className="bg-surface-container-low min-h-96 p-8">
                {versesLoading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-on-surface-variant">
                        Loading verses...
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6 text-lg leading-relaxed">
                    {verses.slice(0, 5).map((verse) => (
                      <div
                        key={verse.number}
                        onClick={() => setSelectedAyah(verse.numberInSurah)}
                        className={`p-4 rounded-lg cursor-pointer transition-colors ${
                          selectedAyah === verse.numberInSurah
                            ? "bg-primary-container/20 border-l-4 border-primary"
                            : "hover:bg-surface-container"
                        }`}
                      >
                        <div className="text-right mb-3">
                          <p className="font-headline text-on-surface leading-loose text-xl md:text-2xl">
                            {verse.text}
                          </p>
                        </div>
                        <div className="text-on-surface-variant text-base">
                          {verse.translations?.en ||
                            "Translation not available"}
                        </div>
                        <div className="text-sm text-on-surface-variant/70 italic mt-2">
                          {verse.translations?.fr && (
                            <>الترجمة الفرنسية: {verse.translations.fr}</>
                          )}
                        </div>
                        <p className="text-xs text-on-surface-variant mt-2">
                          Ayah {verse.numberInSurah} • Page {verse.page}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

              {/* Controls */}
              <div className="flex gap-4 justify-center flex-wrap">
                <Button variant="tertiary">
                  <span className="material-symbols-outlined">bookmark</span>{" "}
                  Bookmark
                </Button>
                <Button variant="tertiary">
                  <span className="material-symbols-outlined">share</span> Share
                </Button>
                <Button variant="tertiary">
                  <span className="material-symbols-outlined">search</span>{" "}
                  Search
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
