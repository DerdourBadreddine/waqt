/**
 * Algerian Wilayas Database with Coordinates
 * All 58 official wilayas as of the 2019 administrative reorganization.
 * Used for prayer time calculations and location services.
 */

export interface Wilaya {
  id: number;
  name: string;
  arabic: string;
  french: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export const WILAYAS: Wilaya[] = [
  { id: 1,  name: "Adrar",               arabic: "أدرار",          french: "Adrar",               latitude: 27.876, longitude: -0.263, timezone: "Africa/Algiers" },
  { id: 2,  name: "Chlef",               arabic: "الشلف",          french: "Chlef",               latitude: 36.163, longitude:  1.337, timezone: "Africa/Algiers" },
  { id: 3,  name: "Laghouat",            arabic: "الأغواط",         french: "Laghouat",            latitude: 33.800, longitude:  2.900, timezone: "Africa/Algiers" },
  { id: 4,  name: "Oum El Bouaghi",      arabic: "أم البواقي",      french: "Oum El Bouaghi",      latitude: 35.867, longitude:  7.108, timezone: "Africa/Algiers" },
  { id: 5,  name: "Batna",               arabic: "باتنة",           french: "Batna",               latitude: 35.556, longitude:  6.167, timezone: "Africa/Algiers" },
  { id: 6,  name: "Béjaïa",              arabic: "بجاية",           french: "Béjaïa",              latitude: 36.760, longitude:  5.087, timezone: "Africa/Algiers" },
  { id: 7,  name: "Biskra",              arabic: "بسكرة",           french: "Biskra",              latitude: 34.800, longitude:  5.800, timezone: "Africa/Algiers" },
  { id: 8,  name: "Béchar",              arabic: "بشار",            french: "Béchar",              latitude: 31.633, longitude: -2.217, timezone: "Africa/Algiers" },
  { id: 9,  name: "Blida",               arabic: "البليدة",         french: "Blida",               latitude: 36.478, longitude:  2.828, timezone: "Africa/Algiers" },
  { id: 10, name: "Bouira",              arabic: "البويرة",         french: "Bouira",              latitude: 36.368, longitude:  3.898, timezone: "Africa/Algiers" },
  { id: 11, name: "Tamanrasset",         arabic: "تمنراست",         french: "Tamanrasset",         latitude: 22.790, longitude:  5.510, timezone: "Africa/Algiers" },
  { id: 12, name: "Tébessa",             arabic: "تبسة",            french: "Tébessa",             latitude: 35.400, longitude:  8.120, timezone: "Africa/Algiers" },
  { id: 13, name: "Tlemcen",             arabic: "تلمسان",          french: "Tlemcen",             latitude: 35.300, longitude: -0.642, timezone: "Africa/Algiers" },
  { id: 14, name: "Tiaret",              arabic: "تيارت",           french: "Tiaret",              latitude: 35.383, longitude:  1.307, timezone: "Africa/Algiers" },
  { id: 15, name: "Tizi Ouzou",          arabic: "تيزي وزو",        french: "Tizi Ouzou",          latitude: 36.716, longitude:  4.068, timezone: "Africa/Algiers" },
  { id: 16, name: "Algiers",             arabic: "الجزائر",         french: "Alger",               latitude: 36.753, longitude:  3.058, timezone: "Africa/Algiers" },
  { id: 17, name: "Djelfa",              arabic: "الجلفة",          french: "Djelfa",              latitude: 34.667, longitude:  3.250, timezone: "Africa/Algiers" },
  { id: 18, name: "Jijel",               arabic: "جيجل",            french: "Jijel",               latitude: 36.820, longitude:  5.770, timezone: "Africa/Algiers" },
  { id: 19, name: "Sétif",               arabic: "سطيف",            french: "Sétif",               latitude: 36.193, longitude:  5.414, timezone: "Africa/Algiers" },
  { id: 20, name: "Saïda",               arabic: "سعيدة",           french: "Saïda",               latitude: 35.238, longitude:  0.146, timezone: "Africa/Algiers" },
  { id: 21, name: "Skikda",              arabic: "سكيكدة",          french: "Skikda",              latitude: 36.878, longitude:  6.909, timezone: "Africa/Algiers" },
  { id: 22, name: "Sidi Bel Abbès",      arabic: "سيدي بلعباس",     french: "Sidi Bel Abbès",      latitude: 35.189, longitude: -0.642, timezone: "Africa/Algiers" },
  { id: 23, name: "Annaba",              arabic: "عنابة",           french: "Annaba",              latitude: 36.930, longitude:  7.770, timezone: "Africa/Algiers" },
  { id: 24, name: "Guelma",              arabic: "قالمة",           french: "Guelma",              latitude: 36.466, longitude:  7.433, timezone: "Africa/Algiers" },
  { id: 25, name: "Constantine",         arabic: "قسنطينة",         french: "Constantine",         latitude: 36.365, longitude:  6.635, timezone: "Africa/Algiers" },
  { id: 26, name: "Médéa",               arabic: "المدية",          french: "Médéa",               latitude: 36.270, longitude:  2.750, timezone: "Africa/Algiers" },
  { id: 27, name: "Mostaganem",          arabic: "مستغانم",         french: "Mostaganem",          latitude: 35.946, longitude:  0.088, timezone: "Africa/Algiers" },
  { id: 28, name: "M'Sila",              arabic: "المسيلة",         french: "M'Sila",              latitude: 35.720, longitude:  4.543, timezone: "Africa/Algiers" },
  { id: 29, name: "Mascara",             arabic: "معسكر",           french: "Mascara",             latitude: 35.387, longitude:  0.141, timezone: "Africa/Algiers" },
  { id: 30, name: "Ouargla",             arabic: "ورقلة",           french: "Ouargla",             latitude: 31.950, longitude:  5.327, timezone: "Africa/Algiers" },
  { id: 31, name: "Oran",                arabic: "وهران",           french: "Oran",                latitude: 35.734, longitude: -0.643, timezone: "Africa/Algiers" },
  { id: 32, name: "El Bayadh",           arabic: "البيض",           french: "El Bayadh",           latitude: 33.650, longitude:  1.000, timezone: "Africa/Algiers" },
  { id: 33, name: "Illizi",              arabic: "إليزي",           french: "Illizi",              latitude: 26.533, longitude:  8.483, timezone: "Africa/Algiers" },
  { id: 34, name: "Bordj Bou Arréridj",  arabic: "برج بوعريريج",    french: "Bordj Bou Arréridj",  latitude: 36.068, longitude:  4.765, timezone: "Africa/Algiers" },
  { id: 35, name: "Boumerdes",           arabic: "بومرداس",         french: "Boumerdes",           latitude: 36.766, longitude:  3.478, timezone: "Africa/Algiers" },
  { id: 36, name: "El Tarf",             arabic: "الطارف",          french: "El Tarf",             latitude: 37.100, longitude:  8.280, timezone: "Africa/Algiers" },
  { id: 37, name: "Tindouf",             arabic: "تندوف",           french: "Tindouf",             latitude: 27.670, longitude: -8.150, timezone: "Africa/Algiers" },
  { id: 38, name: "Tissemsilt",          arabic: "تيسمسيلت",        french: "Tissemsilt",          latitude: 35.617, longitude:  1.745, timezone: "Africa/Algiers" },
  { id: 39, name: "El Oued",             arabic: "الوادي",          french: "El Oued",             latitude: 33.370, longitude:  6.860, timezone: "Africa/Algiers" },
  { id: 40, name: "Khenchela",           arabic: "خنشلة",           french: "Khenchela",           latitude: 35.430, longitude:  7.140, timezone: "Africa/Algiers" },
  { id: 41, name: "Souk Ahras",          arabic: "سوق أهراس",       french: "Souk Ahras",          latitude: 35.770, longitude:  7.990, timezone: "Africa/Algiers" },
  { id: 42, name: "Tipaza",              arabic: "تيبازة",          french: "Tipaza",              latitude: 36.594, longitude:  2.445, timezone: "Africa/Algiers" },
  { id: 43, name: "Mila",                arabic: "ميلة",            french: "Mila",                latitude: 36.384, longitude:  6.270, timezone: "Africa/Algiers" },
  { id: 44, name: "Aïn Defla",           arabic: "عين الدفلى",      french: "Aïn Defla",           latitude: 36.211, longitude:  1.940, timezone: "Africa/Algiers" },
  { id: 45, name: "Naâma",               arabic: "النعامة",         french: "Naâma",               latitude: 33.770, longitude: -0.295, timezone: "Africa/Algiers" },
  { id: 46, name: "Aïn Témouchent",      arabic: "عين تموشنت",      french: "Aïn Témouchent",      latitude: 35.302, longitude: -1.138, timezone: "Africa/Algiers" },
  { id: 47, name: "Ghardaïa",            arabic: "غرداية",          french: "Ghardaïa",            latitude: 32.485, longitude:  3.780, timezone: "Africa/Algiers" },
  { id: 48, name: "Relizane",            arabic: "غليزان",          french: "Relizane",            latitude: 35.736, longitude:  0.743, timezone: "Africa/Algiers" },
  // New wilayas created in 2019
  { id: 49, name: "El Meghaier",         arabic: "المغير",          french: "El Meghaier",         latitude: 33.950, longitude:  5.920, timezone: "Africa/Algiers" },
  { id: 50, name: "El Meniaa",           arabic: "المنيعة",         french: "El Meniaa",           latitude: 30.580, longitude:  2.890, timezone: "Africa/Algiers" },
  { id: 51, name: "Ouled Djellal",       arabic: "أولاد جلال",      french: "Ouled Djellal",       latitude: 34.420, longitude:  5.070, timezone: "Africa/Algiers" },
  { id: 52, name: "Bordj Badji Mokhtar", arabic: "برج باجي مختار",  french: "Bordj Badji Mokhtar", latitude: 21.330, longitude:  0.930, timezone: "Africa/Algiers" },
  { id: 53, name: "Béni Abbès",          arabic: "بني عباس",        french: "Béni Abbès",          latitude: 30.130, longitude: -2.170, timezone: "Africa/Algiers" },
  { id: 54, name: "Timimoun",            arabic: "تيميمون",         french: "Timimoun",            latitude: 29.260, longitude:  0.240, timezone: "Africa/Algiers" },
  { id: 55, name: "Touggourt",           arabic: "تقرت",            french: "Touggourt",           latitude: 33.110, longitude:  6.074, timezone: "Africa/Algiers" },
  { id: 56, name: "Djanet",              arabic: "جانت",            french: "Djanet",              latitude: 24.577, longitude:  9.453, timezone: "Africa/Algiers" },
  { id: 57, name: "In Salah",            arabic: "عين صالح",        french: "In Salah",            latitude: 27.200, longitude:  2.470, timezone: "Africa/Algiers" },
  { id: 58, name: "In Guezzam",          arabic: "عين قزام",        french: "In Guezzam",          latitude: 19.570, longitude:  5.770, timezone: "Africa/Algiers" },
];

export function getWilayaById(id: number): Wilaya | undefined {
  return WILAYAS.find((w) => w.id === id);
}

export function getWilayaByName(name: string): Wilaya | undefined {
  return WILAYAS.find((w) => w.name.toLowerCase() === name.toLowerCase());
}
