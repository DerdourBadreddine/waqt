import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "@/store/appStore";
import { Card, Button } from "@/components/UI";

// All 58 Algerian wilayas
const WILAYAS = [
  { id: 1, name: "Adrar", arabic: "أدرار" },
  { id: 2, name: "Chlef", arabic: "الشلف" },
  { id: 3, name: "Laghouat", arabic: "الأغواط" },
  { id: 4, name: "Oum El Bouaghi", arabic: "أم البواقي" },
  { id: 5, name: "Batna", arabic: "باتنة" },
  { id: 6, name: "Béjaïa", arabic: "بجاية" },
  { id: 7, name: "Biskra", arabic: "بسكرة" },
  { id: 8, name: "Béchar", arabic: "البيض" },
  { id: 9, name: "Blida", arabic: "البليدة" },
  { id: 10, name: "Bouira", arabic: "البويرة" },
  { id: 11, name: "Tamanrasset", arabic: "تمنراست" },
  { id: 12, name: "Tébessa", arabic: "تبسة" },
  { id: 13, name: "Tlemcen", arabic: "تلمسان" },
  { id: 14, name: "Tiaret", arabic: "الطيارة" },
  { id: 15, name: "Tizi Ouzou", arabic: "تيزي وزو" },
  { id: 16, name: "Alger", arabic: "الجزائر" },
  { id: 17, name: "Djelfa", arabic: "الجلفة" },
  { id: 18, name: "Jijel", arabic: "جيجل" },
  { id: 19, name: "Sétif", arabic: "سطيف" },
  { id: 20, name: "Saïda", arabic: "سعيدة" },
  { id: 21, name: "Skikda", arabic: "سكيكدة" },
  { id: 22, name: "Sidi Bel Abbès", arabic: "سيدي بالعباس" },
  { id: 23, name: "Annaba", arabic: "عنابة" },
  { id: 24, name: "Guelma", arabic: "قالمة" },
  { id: 25, name: "Constantine", arabic: "قسنطينة" },
  { id: 26, name: "Médéa", arabic: "الميدية" },
  { id: 27, name: "Mostaghanem", arabic: "مستغانم" },
  { id: 28, name: "M'sila", arabic: "المسيلة" },
  { id: 29, name: "Mascara", arabic: "معسكر" },
  { id: 30, name: "Ouargla", arabic: "ورقلة" },
  { id: 31, name: "Oran", arabic: "وهران" },
  { id: 32, name: "El Bayadh", arabic: "البيض" },
  { id: 33, name: "Illizi", arabic: "إليزي" },
  { id: 34, name: "Bordj Bou Arréridj", arabic: "برج بوعريريج" },
  { id: 35, name: "Boumerdès", arabic: "بومرداس" },
  { id: 36, name: "El Tarf", arabic: "الطارف" },
  { id: 37, name: "Tindouf", arabic: "تندوف" },
  { id: 38, name: "Tissemsilt", arabic: "تيسمسيلت" },
  { id: 39, name: "El Oued", arabic: "الوادي" },
  { id: 40, name: "Khenchela", arabic: "خنشلة" },
  { id: 41, name: "Souk Ahras", arabic: "سوق أهراس" },
  { id: 42, name: "Tipaza", arabic: "تيبازة" },
  { id: 43, name: "Mila", arabic: "ميلة" },
  { id: 44, name: "Aïn Defla", arabic: "عين الدفلى" },
  { id: 45, name: "Naâma", arabic: "نعامة" },
  { id: 46, name: "Aïn Témouchent", arabic: "عين تيموشنت" },
  { id: 47, name: "Ghardaïa", arabic: "غرداية" },
  { id: 48, name: "Relizane", arabic: "غليزان" },
  { id: 49, name: "Drâa", arabic: "درعة" },
  { id: 50, name: "Laghouat", arabic: "الأغواط" },
  { id: 51, name: "El Meghaier", arabic: "المغير" },
  { id: 52, name: "El M'enia", arabic: "المنيعة" },
  { id: 53, name: "Ouled Djellal", arabic: "أولاد جلال" },
  { id: 54, name: "Bordj Baji Mokhtar", arabic: "برج باجي مختار" },
  { id: 55, name: "Béni Abbès", arabic: "بني عباس" },
  { id: 56, name: "In Salah", arabic: "إن صالح" },
  { id: 57, name: "In Guezzim", arabic: "إن قزيم" },
  { id: 58, name: "Touggourt", arabic: "تقرت" },
];

export default function WilayaSelector() {
  const navigate = useNavigate();
  const { selectedWilaya, setSelectedWilaya } = useAppStore();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredWilayas = useMemo(() => {
    return WILAYAS.filter(
      (w) =>
        w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        w.arabic.includes(searchTerm) ||
        w.id.toString() === searchTerm,
    );
  }, [searchTerm]);

  const currentWilaya = WILAYAS.find((w) => w.name === selectedWilaya);

  const handleSelectWilaya = (wilaya: string) => {
    setSelectedWilaya(wilaya);
    // Scroll to top to show success feedback
    window.scrollTo(0, 0);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section>
        <h1 className="font-headline text-4xl md:text-5xl text-primary font-bold mb-4">
          Select Your Wilaya{" "}
          <span className="block md:inline md:ml-2 text-secondary font-normal">
            (اختر ولايتك)
          </span>
        </h1>
        <p className="font-body text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Connect your soul to the local rhythms of prayer. Choose your location
          to sync Waqt with your exact region.
        </p>
      </section>

      {/* Search & Current Selection */}
      <section className="flex flex-col md:flex-row gap-4 items-start md:items-center">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input
            type="text"
            placeholder="Search wilaya by name or number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-surface-container-highest border border-outline-variant/10 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent text-on-surface placeholder-on-surface-variant/60 font-body transition-all"
          />
        </div>

        {currentWilaya && (
          <div className="flex items-center gap-3 bg-secondary-container text-on-secondary-container px-6 py-3 rounded-xl">
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              location_on
            </span>
            <div>
              <span className="text-xs block font-bold tracking-widest uppercase opacity-70">
                Current
              </span>
              <span className="font-bold text-lg leading-none">
                {currentWilaya.id} - {currentWilaya.name}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Wilayas Grid */}
      <section>
        {filteredWilayas.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredWilayas.map((wilaya) => (
              <button
                key={wilaya.id}
                onClick={() => handleSelectWilaya(wilaya.name)}
                className={`group relative p-5 rounded-xl shadow transition-all active:scale-95 border-2 text-left flex flex-col justify-between items-start ${
                  selectedWilaya === wilaya.name
                    ? "bg-primary text-on-primary border-primary"
                    : "bg-surface-container-lowest text-on-surface border-outline-variant/10 hover:shadow-lg hover:bg-surface-container-high"
                }`}
              >
                <span
                  className={`text-sm font-bold mb-2 opacity-80 ${
                    selectedWilaya === wilaya.name
                      ? "opacity-100"
                      : "text-primary/60"
                  }`}
                >
                  {wilaya.id.toString().padStart(2, "0")}
                </span>
                <div className="mb-1">
                  <h3 className="text-lg font-headline font-bold">
                    {wilaya.name}
                  </h3>
                </div>
                <p
                  className={`text-sm font-medium ${
                    selectedWilaya === wilaya.name
                      ? "text-on-primary/80"
                      : "text-on-surface-variant"
                  }`}
                >
                  {wilaya.arabic}
                </p>

                {selectedWilaya === wilaya.name && (
                  <span className="absolute top-4 right-4 material-symbols-outlined text-on-primary">
                    check_circle
                  </span>
                )}
              </button>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-outline-variant mb-4 block">
              search_off
            </span>
            <p className="text-on-surface-variant text-lg">
              No wilayas found matching "{searchTerm}"
            </p>
          </Card>
        )}
      </section>

      {/* Info section */}
      <section className="bg-surface-container-low rounded-xl p-8">
        <h3 className="font-headline font-bold text-lg mb-3 text-on-surface">
          Why Choose Your Wilaya?
        </h3>
        <ul className="space-y-2 text-on-surface-variant">
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary flex-shrink-0 mt-1">
              check
            </span>
            <span>
              Accurate prayer times calculated for your exact location
            </span>
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary flex-shrink-0 mt-1">
              check
            </span>
            <span>Localized Islamic event notifications and holidays</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary flex-shrink-0 mt-1">
              check
            </span>
            <span>Synchronized with Ministry of Religious Affairs data</span>
          </li>
        </ul>
      </section>

      {/* Action buttons */}
      <section className="flex gap-4 justify-center pb-8">
        <Button variant="tertiary" onClick={() => navigate("/")}>
          Back to Home
        </Button>
        <Button variant="primary" onClick={() => navigate("/")}>
          {currentWilaya
            ? `Continue with ${currentWilaya.name}`
            : "Select to Continue"}
        </Button>
      </section>
    </div>
  );
}
