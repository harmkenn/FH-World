export interface City {
  readonly name: string;
  readonly country: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly label: string;
}

function city(
  name: string,
  country: string,
  latitude: number,
  longitude: number
): City {
  return {
    name,
    country,
    latitude,
    longitude,
    label: `${name}, ${country}`,
  };
}

export const CITIES: readonly City[] = [
  city("Auckland", "New Zealand", -36.85, 174.76),
  city("Sydney", "Australia", -33.87, 151.21),
  city("Melbourne", "Australia", -37.81, 144.96),
  city("Brisbane", "Australia", -27.47, 153.03),
  city("Perth", "Australia", -31.95, 115.86),
  city("Tokyo", "Japan", 35.68, 139.69),
  city("Osaka", "Japan", 34.69, 135.5),
  city("Seoul", "South Korea", 37.57, 126.98),
  city("Shanghai", "China", 31.23, 121.47),
  city("Beijing", "China", 39.9, 116.4),
  city("Hong Kong", "China", 22.32, 114.17),
  city("Taipei", "Taiwan", 25.03, 121.57),
  city("Manila", "Philippines", 14.6, 120.98),
  city("Singapore", "Singapore", 1.35, 103.82),
  city("Bangkok", "Thailand", 13.76, 100.5),
  city("Hanoi", "Vietnam", 21.03, 105.85),
  city("Ho Chi Minh City", "Vietnam", 10.82, 106.63),
  city("Jakarta", "Indonesia", -6.21, 106.85),
  city("Kuala Lumpur", "Malaysia", 3.14, 101.69),
  city("Phnom Penh", "Cambodia", 11.56, 104.93),
  city("Delhi", "India", 28.61, 77.21),
  city("Mumbai", "India", 19.08, 72.88),
  city("Kolkata", "India", 22.57, 88.36),
  city("Karachi", "Pakistan", 24.86, 67.01),
  city("Kathmandu", "Nepal", 27.72, 85.32),
  city("Dhaka", "Bangladesh", 23.81, 90.41),
  city("Dubai", "United Arab Emirates", 25.2, 55.27),
  city("Doha", "Qatar", 25.29, 51.53),
  city("Riyadh", "Saudi Arabia", 24.71, 46.68),
  city("Tehran", "Iran", 35.69, 51.39),
  city("Istanbul", "Turkey", 41.01, 28.98),
  city("Athens", "Greece", 37.98, 23.73),
  city("Cairo", "Egypt", 30.04, 31.24),
  city("Nairobi", "Kenya", -1.29, 36.82),
  city("Addis Ababa", "Ethiopia", 8.98, 38.76),
  city("Dar es Salaam", "Tanzania", -6.79, 39.21),
  city("Cape Town", "South Africa", -33.92, 18.42),
  city("Johannesburg", "South Africa", -26.2, 28.04),
  city("Lagos", "Nigeria", 6.52, 3.38),
  city("Accra", "Ghana", 5.6, -0.19),
  city("Dakar", "Senegal", 14.72, -17.47),
  city("Casablanca", "Morocco", 33.57, -7.59),
  city("Algiers", "Algeria", 36.75, 3.06),
  city("Reykjavik", "Iceland", 64.15, -21.94),
  city("London", "United Kingdom", 51.51, -0.13),
  city("Paris", "France", 48.86, 2.35),
  city("Amsterdam", "Netherlands", 52.37, 4.9),
  city("Brussels", "Belgium", 50.85, 4.35),
  city("Copenhagen", "Denmark", 55.68, 12.57),
  city("Stockholm", "Sweden", 59.33, 18.07),
  city("Oslo", "Norway", 59.91, 10.75),
  city("Helsinki", "Finland", 60.17, 24.94),
  city("Madrid", "Spain", 40.42, -3.7),
  city("Lisbon", "Portugal", 38.72, -9.14),
  city("Rome", "Italy", 41.9, 12.5),
  city("Vienna", "Austria", 48.21, 16.37),
  city("Prague", "Czechia", 50.08, 14.44),
  city("Berlin", "Germany", 52.52, 13.41),
  city("Moscow", "Russia", 55.76, 37.62),
  city("Kyiv", "Ukraine", 50.45, 30.52),
  city("New York", "United States", 40.71, -74.01),
  city("Toronto", "Canada", 43.65, -79.38),
  city("Montreal", "Canada", 45.5, -73.57),
  city("Chicago", "United States", 41.88, -87.63),
  city("Miami", "United States", 25.76, -80.19),
  city("Seattle", "United States", 47.61, -122.33),
  city("Washington, D.C.", "United States", 38.91, -77.04),
  city("Havana", "Cuba", 23.11, -82.37),
  city("Panama City", "Panama", 8.98, -79.52),
  city("Mexico City", "Mexico", 19.43, -99.13),
  city("Bogota", "Colombia", 4.71, -74.07),
  city("Quito", "Ecuador", -0.18, -78.47),
  city("Caracas", "Venezuela", 10.48, -66.9),
  city("Lima", "Peru", -12.05, -77.04),
  city("La Paz", "Bolivia", -16.49, -68.12),
  city("Santiago", "Chile", -33.45, -70.67),
  city("Buenos Aires", "Argentina", -34.6, -58.38),
  city("Montevideo", "Uruguay", -34.9, -56.19),
  city("Sao Paulo", "Brazil", -23.56, -46.64),
  city("Rio de Janeiro", "Brazil", -22.91, -43.17),
  city("Anchorage", "United States", 61.22, -149.9),
  city("Los Angeles", "United States", 34.05, -118.24),
  city("San Francisco", "United States", 37.77, -122.42),
  city("Vancouver", "Canada", 49.28, -123.12),
  city("Honolulu", "United States", 21.31, -157.86),
  city("Suva", "Fiji", -18.14, 178.44),
  city("Port Moresby", "Papua New Guinea", -9.44, 147.18),
  city("Aarhus", "Denmark", 56.16, 10.21),
  city("Abidjan", "Ivory Coast", 5.36, -4.01),
  city("Almaty", "Kazakhstan", 43.26, 76.93),
  city("Amman", "Jordan", 31.95, 35.93),
  city("Ankara", "Turkey", 39.93, 32.86),
  city("Antananarivo", "Madagascar", -18.88, 47.51),
  city("Apia", "Samoa", -13.83, -171.77),
  city("Asuncion", "Paraguay", -25.28, -57.63),
  city("Baghdad", "Iraq", 33.31, 44.36),
  city("Baku", "Azerbaijan", 40.38, 49.89),
  city("Bamako", "Mali", 12.65, -8.0),
  city("Beirut", "Lebanon", 33.89, 35.5),
  city("Belo Horizonte", "Brazil", -19.92, -43.94),
  city("Bengaluru", "India", 12.97, 77.59),
  city("Bergen", "Norway", 60.39, 5.32),
  city("Birmingham", "United Kingdom", 52.48, -1.89),
  city("Bishkek", "Kyrgyzstan", 42.87, 74.6),
  city("Bordeaux", "France", 44.84, -0.58),
  city("Brasilia", "Brazil", -15.79, -47.88),
  city("Bucharest", "Romania", 44.43, 26.1),
  city("Budapest", "Hungary", 47.5, 19.04),
  city("Busan", "South Korea", 35.18, 129.08),
  city("Cairns", "Australia", -16.92, 145.77),
  city("Calgary", "Canada", 51.05, -114.07),
  city("Canberra", "Australia", -35.28, 149.13),
  city("Cebu City", "Philippines", 10.31, 123.89),
  city("Chengdu", "China", 30.66, 104.07),
  city("Chiang Mai", "Thailand", 18.79, 98.99),
  city("Christchurch", "New Zealand", -43.53, 172.62),
  city("Colombo", "Sri Lanka", 6.93, 79.85),
  city("Cotonou", "Benin", 6.37, 2.42),
  city("Da Nang", "Vietnam", 16.07, 108.22),
  city("Darwin", "Australia", -12.46, 130.84),
  city("Dublin", "Ireland", 53.35, -6.26),
  city("Dunedin", "New Zealand", -45.87, 170.5),
  city("Edinburgh", "United Kingdom", 55.95, -3.19),
  city("Fukuoka", "Japan", 33.59, 130.4),
  city("Galway", "Ireland", 53.27, -9.05),
  city("Geneva", "Switzerland", 46.2, 6.15),
  city("Glasgow", "United Kingdom", 55.86, -4.25),
  city("Guatemala City", "Guatemala", 14.62, -90.53),
  city("Halifax", "Canada", 44.65, -63.58),
  city("Harare", "Zimbabwe", -17.83, 31.05),
  city("Honiara", "Solomon Islands", -9.43, 159.97),
  city("Incheon", "South Korea", 37.48, 126.63),
  city("Jaipur", "India", 26.92, 75.82),
  city("Jerusalem", "Israel", 31.77, 35.21),
  city("Johor Bahru", "Malaysia", 1.49, 103.76),
  city("Kabul", "Afghanistan", 34.53, 69.17),
  city("Kampala", "Uganda", 0.32, 32.58),
  city("Kigali", "Rwanda", -1.95, 30.06),
  city("Kuwait City", "Kuwait", 29.38, 47.98),
  city("Lahore", "Pakistan", 31.55, 74.35),
  city("Luang Prabang", "Laos", 19.89, 102.13),
  city("Lusaka", "Zambia", -15.39, 28.32),
  city("Mandalay", "Myanmar", 21.98, 96.09),
  city("Medan", "Indonesia", 3.59, 98.67),
  city("Milan", "Italy", 45.46, 9.19),
  city("Minsk", "Belarus", 53.9, 27.57),
  city("Munich", "Germany", 48.14, 11.58),
  city("Muscat", "Oman", 23.61, 58.59),
  city("Nadi", "Fiji", -17.76, 177.45),
  city("Nanjing", "China", 32.06, 118.79),
  city("Naples", "Italy", 40.84, 14.25),
  city("Nassau", "Bahamas", 25.05, -77.35),
  city("Nicosia", "Cyprus", 35.18, 33.37),
  city("Papeete", "French Polynesia", -17.54, -149.57),
  city("Peshawar", "Pakistan", 34.01, 71.58),
  city("Port Louis", "Mauritius", -20.16, 57.5),
  city("Port of Spain", "Trinidad and Tobago", 10.65, -61.52),
  city("Pretoria", "South Africa", -25.75, 28.24),
  city("Qingdao", "China", 36.07, 120.38),
  city("Rabat", "Morocco", 34.02, -6.84),
  city("Riga", "Latvia", 56.95, 24.11),
  city("Salvador", "Brazil", -12.97, -38.51),
  city("Sanaa", "Yemen", 15.35, 44.21),
  city("San Jose", "Costa Rica", 9.93, -84.08),
  city("San Juan", "Puerto Rico", 18.47, -66.11),
  city("Santiago de los Caballeros", "Dominican Republic", 19.47, -70.7),
  city("Sapporo", "Japan", 43.06, 141.35),
  city("Seville", "Spain", 37.39, -5.99),
  city("Sofia", "Bulgaria", 42.7, 23.32),
  city("Surabaya", "Indonesia", -7.26, 112.74),
  city("Tbilisi", "Georgia", 41.71, 44.83),
  city("Tegucigalpa", "Honduras", 14.08, -87.21),
  city("Tirana", "Albania", 41.33, 19.82),
  city("Tripoli", "Libya", 32.89, 13.19),
  city("Ulaanbaatar", "Mongolia", 47.92, 106.92),
  city("Valencia", "Spain", 39.47, -0.38),
  city("Vientiane", "Laos", 17.97, 102.61),
  city("Wellington", "New Zealand", -41.29, 174.78),
  city("Yerevan", "Armenia", 40.18, 44.51),
  city("Zagreb", "Croatia", 45.81, 15.98),
  city("Zurich", "Switzerland", 47.37, 8.54),
  city("Adelaide", "Australia", -34.93, 138.6),
  city("Belfast", "United Kingdom", 54.6, -5.93),
  city("Cordoba", "Argentina", -31.42, -64.19),
  city("Freetown", "Sierra Leone", 8.48, -13.23),
  city("Gdansk", "Poland", 54.35, 18.65),
  city("Izmir", "Turkey", 38.42, 27.14),
  city("Ljubljana", "Slovenia", 46.05, 14.51),
  city("Luanda", "Angola", -8.84, 13.23),
  city("Marrakech", "Morocco", 31.63, -7.99),
  city("New Orleans", "United States", 29.95, -90.07),
  city("Omaha", "United States", 41.26, -95.94),
  city("Ponta Delgada", "Portugal", 37.77, -25.67),
  city("Porto Alegre", "Brazil", -30.03, -51.23),
  city("Saint Petersburg", "Russia", 59.93, 30.31),
  city("Shenzhen", "China", 22.55, 114.06),
  city("Tashkent", "Uzbekistan", 41.26, 69.22),
  city("Xi'an", "China", 34.27, 108.95),
  city("Harbin", "China", 45.75, 126.63),
  city("Marseille", "France", 43.3, 5.37),
];

export const MIN_LEGS = 2;
export const MAX_LEGS = 20;
export const EARTH_RADIUS_KM = 6371.0088;

const CITIES_BY_NAME = new Map<string, City>(
  CITIES.map((entry) => [entry.name, entry])
);

export const SORTED_CITIES: readonly City[] = [...CITIES].sort((a, b) =>
  a.label < b.label ? -1 : a.label > b.label ? 1 : 0
);

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

function positiveModulo(value: number, modulus: number): number {
  return ((value % modulus) + modulus) % modulus;
}

function longitudeDistance(first: number, second: number): number {
  return Math.abs(positiveModulo(first - second + 180, 360) - 180);
}

export function haversineKm(first: City, second: City): number {
  const latitude1 = toRadians(first.latitude);
  const latitude2 = toRadians(second.latitude);
  const latitudeDelta = latitude2 - latitude1;
  const longitudeDelta = toRadians(second.longitude - first.longitude);
  const haversine =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(latitude1) *
      Math.cos(latitude2) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(haversine));
}

export function buildRoute(startName: string, legCount: number): City[] {
  const maxAllowed = Math.min(MAX_LEGS, CITIES.length);
  if (!Number.isInteger(legCount) || legCount < MIN_LEGS || legCount > maxAllowed) {
    throw new Error(`Choose between ${MIN_LEGS} and ${maxAllowed} route legs.`);
  }

  const start = CITIES_BY_NAME.get(startName);
  if (!start) {
    throw new Error("Choose a starting city from the list.");
  }

  const route: City[] = [start];
  const selectedNames = new Set<string>([start.name]);

  for (let index = 1; index < legCount; index += 1) {
    const targetLongitude = start.longitude + (360 * index) / legCount;
    let bestCity: City | null = null;
    let bestLonDist = Infinity;
    let bestHaversine = Infinity;

    for (const candidate of CITIES) {
      if (selectedNames.has(candidate.name)) {
        continue;
      }
      const lonDist = longitudeDistance(candidate.longitude, targetLongitude);
      const dist = haversineKm(start, candidate);

      if (
        bestCity === null ||
        lonDist < bestLonDist ||
        (lonDist === bestLonDist && dist < bestHaversine) ||
        (lonDist === bestLonDist &&
          dist === bestHaversine &&
          candidate.name < bestCity.name)
      ) {
        bestCity = candidate;
        bestLonDist = lonDist;
        bestHaversine = dist;
      }
    }

    if (bestCity) {
      route.push(bestCity);
      selectedNames.add(bestCity.name);
    }
  }

  route.push(start);
  return route;
}

export function routeDistanceKm(route: readonly City[]): number {
  let total = 0;
  for (let i = 0; i < route.length - 1; i += 1) {
    total += haversineKm(route[i], route[i + 1]);
  }
  return total;
}

export function formatStops(route: readonly City[]): string {
  if (route.length === 0) {
    return "";
  }
  const stops: string[] = [`1. Start: ${route[0].label}`];
  for (let index = 1; index < route.length - 1; index += 1) {
    stops.push(`${index + 1}. ${route[index].label}`);
  }
  stops.push(`${route.length}. Return: ${route[route.length - 1].label}`);
  return stops.join("\n");
}
