/**
 * Algerian Wilayas Database with Coordinates
 * Used for prayer time calculations and location services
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
  // Coastal wilayas
  { id: 1, name: "Adrar", arabic: "أدرار", french: "Adrar", latitude: 27.876, longitude: -0.263, timezone: "Africa/Algiers" },
  { id: 2, name: "Chlef", arabic: "الشلف", french: "Chélif", latitude: 36.163, longitude: 1.337, timezone: "Africa/Algiers" },
  { id: 3, name: "Laghouat", arabic: "الأغواط", french: "Laghouat", latitude: 33.8, longitude: 2.9, timezone: "Africa/Algiers" },
  { id: 4, name: "Oum El Bouaghi", arabic: "أم البواقي", french: "Oum El Bouaghi", latitude: 35.867, longitude: 7.108, timezone: "Africa/Algiers" },
  { id: 5, name: "Batna", arabic: "باتنة", french: "Batna", latitude: 35.556, longitude: 6.167, timezone: "Africa/Algiers" },
  { id: 6, name: "Béjaïa", arabic: "بجاية", french: "Béjaïa", latitude: 36.76, longitude: 5.087, timezone: "Africa/Algiers" },
  { id: 7, name: "Biskra", arabic: "بسكرة", french: "Biskra", latitude: 34.8, longitude: 5.8, timezone: "Africa/Algiers" },
  { id: 8, name: "Béchar", arabic: "البيض", french: "Béchar", latitude: 31.633, longitude: -2.217, timezone: "Africa/Algiers" },
  { id: 9, name: "Blida", arabic: "البليدة", french: "Blida", latitude: 36.478, longitude: 2.828, timezone: "Africa/Algiers" },
  { id: 10, name: "Bouira", arabic: "البويرة", french: "Bouira", latitude: 36.368, longitude: 3.898, timezone: "Africa/Algiers" },
  { id: 11, name: "Tamanrasset", arabic: "تمنراست", french: "Tamanrasset", latitude: 22.79, longitude: 5.51, timezone: "Africa/Algiers" },
  { id: 12, name: "Tébessa", arabic: "تبسة", french: "Tébessa", latitude: 35.4, longitude: 8.12, timezone: "Africa/Algiers" },
  { id: 13, name: "Tlemcen", arabic: "تلمسان", french: "Tlemcen", latitude: 35.3, longitude: -0.642, timezone: "Africa/Algiers" },
  { id: 14, name: "Tiaret", arabic: "تيارت", french: "Tiaret", latitude: 35.383, longitude: 1.307, timezone: "Africa/Algiers" },
  { id: 15, name: "Tizi Ouzou", arabic: "تيزي وزو", french: "Tizi Ouzou", latitude: 36.716, longitude: 4.068, timezone: "Africa/Algiers" },
  { id: 16, name: "Algiers", arabic: "الجزائر", french: "Alger", latitude: 36.753, longitude: 3.058, timezone: "Africa/Algiers" },
  { id: 17, name: "Djanet", arabic: "جانت", french: "Djanet", latitude: 24.577, longitude: 9.453, timezone: "Africa/Algiers" },
  { id: 18, name: "Setif", arabic: "سطيف", french: "Sétif", latitude: 36.193, longitude: 5.414, timezone: "Africa/Algiers" },
  { id: 19, name: "Saïda", arabic: "سعيدة", french: "Saïda", latitude: 35.238, longitude: 0.146, timezone: "Africa/Algiers" },
  { id: 20, name: "Skikda", arabic: "سكيكدة", french: "Skikda", latitude: 36.878, longitude: 6.909, timezone: "Africa/Algiers" },
  { id: 21, name: "Sidi Bel Abbès", arabic: "سيدي بلعباس", french: "Sidi Bel Abbès", latitude: 35.189, longitude: -0.642, timezone: "Africa/Algiers" },
  { id: 22, name: "Annaba", arabic: "عنابة", french: "Annaba", latitude: 36.93, longitude: 7.77, timezone: "Africa/Algiers" },
  { id: 23, name: "Guelma", arabic: "قالمة", french: "Guelma", latitude: 36.466, longitude: 7.433, timezone: "Africa/Algiers" },
  { id: 24, name: "Constantine", arabic: "قسنطينة", french: "Constantine", latitude: 36.365, longitude: 6.635, timezone: "Africa/Algiers" },
  { id: 25, name: "Médéa", arabic: "المدية", french: "Médéa", latitude: 36.27, longitude: 2.75, timezone: "Africa/Algiers" },
  { id: 26, name: "Mostaganem", arabic: "مستغانم", french: "Mostaganem", latitude: 35.946, longitude: 0.088, timezone: "Africa/Algiers" },
  { id: 27, name: "Msila", arabic: "المسيلة", french: "M'Sila", latitude: 35.72, longitude: 4.543, timezone: "Africa/Algiers" },
  { id: 28, name: "Mascara", arabic: "معسكر", french: "Mascara", latitude: 35.387, longitude: 0.141, timezone: "Africa/Algiers" },
  { id: 29, name: "Oran", arabic: "وهران", french: "Oran", latitude: 35.734, longitude: -0.643, timezone: "Africa/Algiers" },
  { id: 30, name: "El Asnam", arabic: "الأصنام", french: "Aïn Defla", latitude: 36.211, longitude: 1.94, timezone: "Africa/Algiers" },
  { id: 31, name: "El Bayadh", arabic: "البيض", french: "El Bayadh", latitude: 33.65, longitude: 1.0, timezone: "Africa/Algiers" },
  { id: 32, name: "Illizi", arabic: "إليزي", french: "Illizi", latitude: 26.533, longitude: 8.483, timezone: "Africa/Algiers" },
  { id: 33, name: "Bordj Bou Arréridj", arabic: "برج بوعريريج", french: "Bordj Bou Arréridj", latitude: 36.068, longitude: 4.765, timezone: "Africa/Algiers" },
  { id: 34, name: "Boumerdes", arabic: "بومرداس", french: "Boumerdes", latitude: 36.766, longitude: 3.478, timezone: "Africa/Algiers" },
  { id: 35, name: "El Tarf", arabic: "الطارف", french: "El Tarf", latitude: 37.1, longitude: 8.28, timezone: "Africa/Algiers" },
  { id: 36, name: "Tindouf", arabic: "تندوف", french: "Tindouf", latitude: 27.67, longitude: -8.15, timezone: "Africa/Algiers" },
  { id: 37, name: "Touggourt", arabic: "ورقلة", french: "Touggourt", latitude: 33.11, longitude: 6.074, timezone: "Africa/Algiers" },
  { id: 38, name: "Témouchent", arabic: "تيسمسيلت", french: "Aïn Témouchent", latitude: 35.302, longitude: -1.138, timezone: "Africa/Algiers" },
  { id: 39, name: "Ghardaïa", arabic: "غردايا", french: "Ghardaïa", latitude: 32.485, longitude: 3.78, timezone: "Africa/Algiers" },
  { id: 40, name: "Relizane", arabic: "غليزان", french: "Relizane", latitude: 35.736, longitude: 0.743, timezone: "Africa/Algiers" },
  // New wilayas (41-58)
  { id: 41, name: "Mila", arabic: "ميلة", french: "Mila", latitude: 36.384, longitude: 6.27, timezone: "Africa/Algiers" },
  { id: 42, name: "Ain Defla", arabic: "عين الدفلة", french: "Aïn Defla", latitude: 36.211, longitude: 1.94, timezone: "Africa/Algiers" },
  { id: 43, name: "Naama", arabic: "النعامة", french: "Naama", latitude: 33.77, longitude: -0.295, timezone: "Africa/Algiers" },
  { id: 44, name: "Ain Temouchent", arabic: "عين تموشنت", french: "Aïn Témouchent", latitude: 35.302, longitude: -1.138, timezone: "Africa/Algiers" },
  { id: 45, name: "Moskara", arabic: "مسكرة", french: "Moskareta", latitude: 35.387, longitude: 0.141, timezone: "Africa/Algiers" },
  { id: 46, name: "Ouargla", arabic: "ورقلة", french: "Ouargla", latitude: 31.95, longitude: 5.327, timezone: "Africa/Algiers" },
  { id: 47, name: "Tissemsilt", arabic: "تيسمسيلت", french: "Tissemsilt", latitude: 35.617, longitude: 1.745, timezone: "Africa/Algiers" },
  { id: 48, name: "El Meghaier", arabic: "المغير", french: "El Meghaier", latitude: 32.04, longitude: 5.53, timezone: "Africa/Algiers" },
  { id: 49, name: "El Menia", arabic: "المنيعة", french: "El Menia", latitude: 33.405, longitude: 3.543, timezone: "Africa/Algiers" },
  { id: 50, name: "Rélizane", arabic: "غليزان", french: "Relizane", latitude: 35.736, longitude: 0.743, timezone: "Africa/Algiers" },
  { id: 51, name: "Souk Ahras", arabic: "سوق أهراس", french: "Souk Ahras", latitude: 35.77, longitude: 7.99, timezone: "Africa/Algiers" },
  { id: 52, name: "Tipaza", arabic: "تيبازة", french: "Tipaza", latitude: 36.594, longitude: 2.445, timezone: "Africa/Algiers" },
  { id: 53, name: "Mila", arabic: "ميلة", french: "Mila", latitude: 36.384, longitude: 6.27, timezone: "Africa/Algiers" },
  { id: 54, name: "Saïda", arabic: "سعيدة", french: "Saïda", latitude: 35.238, longitude: 0.146, timezone: "Africa/Algiers" },
  { id: 55, name: "Bab Ezzouar", arabic: "باب الزوار", french: "Bab Ezzouar", latitude: 36.41, longitude: 3.266, timezone: "Africa/Algiers" },
  { id: 56, name: "Benchaaboun", arabic: "بنشعبون", french: "Benchaaboun", latitude: 36.42, longitude: 3.25, timezone: "Africa/Algiers" },
  { id: 57, name: "Kouba", arabic: "القبة", french: "Kouba", latitude: 36.72, longitude: 3.05, timezone: "Africa/Algiers" },
  { id: 58, name: "Dely Brahim", arabic: "دالي إبراهيم", french: "Dely Brahim", latitude: 36.746, longitude: 3.107, timezone: "Africa/Algiers" },
];

export function getWilayaById(id: number): Wilaya | undefined {
  return WILAYAS.find(w => w.id === id);
}

export function getWilayaByName(name: string): Wilaya | undefined {
  return WILAYAS.find(w => w.name.toLowerCase() === name.toLowerCase());
}
