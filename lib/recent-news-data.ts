type SportsDbEvent = {
  idEvent: string;
  strEvent: string;
  strLeague: string;
  dateEvent: string;
  strVenue?: string;
  strThumb?: string;
  intHomeScore?: string | null;
  intAwayScore?: string | null;
};

type SportsDbResponse = {
  events?: SportsDbEvent[];
};

type CurrencyApiItem = {
  Ccy: string;
  Rate: string;
  Diff: string;
  Date: string;
};

type WeatherApiResponse = {
  current?: {
    temp_c: number;
    humidity: number;
    feelslike_c: number;
    wind_kph: number;
    condition: {
      text: string;
    };
  };
  location?: {
    localtime_epoch: number;
  };
};

type ChessPlayer = {
  rank: number;
  name?: string;
  username: string;
  score: number;
  country?: string;
  title?: string;
};

type ChessResponse = {
  live_rapid?: ChessPlayer[];
};

export type DashboardNewsItem = {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
};

export type DashboardRateItem = {
  code: string;
  rate: string;
  diff: string;
  isUp: boolean;
  date: string;
};

export type DashboardWeather = {
  temperature: string;
  description: string;
  humidity: string;
  wind: string;
  feelsLike: string;
  updatedAt: string;
};

export type DashboardRankingItem = {
  rank: number;
  name: string;
  country: string;
  rating: number;
};

export type DashboardData = {
  news: DashboardNewsItem[];
  rates: DashboardRateItem[];
  weather: DashboardWeather;
  rankings: DashboardRankingItem[];
};

const ONE_HOUR = 3600;

const newsFallback: DashboardNewsItem[] = [
  {
    id: "fallback-1",
    category: "Futbol",
    date: "24.04.2026",
    title: "So‘nggi sport yangiliklari vaqtincha demo rejimda",
    summary: "Yangiliklar API ishlamasa ham sahifa bo‘sh qolmaydi. Aloqa tiklangach ma’lumotlar avtomatik yangilanadi."
  },
  {
    id: "fallback-2",
    category: "Basketbol",
    date: "24.04.2026",
    title: "Turnir natijalari keyingi yangilanishda ko‘rinadi",
    summary: "Server ma’lumotni qayta olganda bu blok yangi sport voqealari bilan almashadi."
  },
  {
    id: "fallback-3",
    category: "Tennis",
    date: "24.04.2026",
    title: "Jonli sarlavhalar uchun API ulanishi kutilmoqda",
    summary: "Hozircha zaxira matn ko‘rsatilmoqda, keyin real sarlavhalar keladi."
  },
  {
    id: "fallback-4",
    category: "Formula 1",
    date: "24.04.2026",
    title: "Sport voqealari sahifasi dinamik yangilanadigan holatga tayyor",
    summary: "API qaytsa, yangi sarlavha va qisqa tavsiflar shu joyda aks etadi."
  }
];

const ratesFallback: DashboardRateItem[] = [
  { code: "USD", rate: "12 015.96", diff: "-26.53", isUp: false, date: "24.04.2026" },
  { code: "EUR", rate: "14 051.46", diff: "+96.06", isUp: true, date: "24.04.2026" },
  { code: "RUB", rate: "160.30", diff: "-0.25", isUp: false, date: "24.04.2026" },
  { code: "GBP", rate: "16 222.75", diff: "-59.90", isUp: false, date: "24.04.2026" }
];

const weatherFallback: DashboardWeather = {
  temperature: "+22°C",
  description: "Qisman bulutli",
  humidity: "57%",
  wind: "4.7 km/soat",
  feelsLike: "+22.8°C",
  updatedAt: "08:15"
};

const rankingsFallback: DashboardRankingItem[] = [
  { rank: 1, name: "Magnus Carlsen", country: "NO", rating: 2946 },
  { rank: 2, name: "Nodirbek Abdusattorov", country: "UZ", rating: 2779 },
  { rank: 3, name: "Arjun Erigaisi", country: "IN", rating: 2771 },
  { rank: 4, name: "Fabiano Caruana", country: "US", rating: 2764 },
  { rank: 5, name: "Ian Nepomniachtchi", country: "RU", rating: 2813 }
];

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    next: { revalidate: ONE_HOUR },
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

function formatSportsDate(dateString: string): string {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

function getWeatherDescription(code: number): string {
  const codeMap: Record<number, string> = {
    0: "Ochiq osmon",
    1: "Asosan ochiq",
    2: "Biroz bulutli",
    3: "Bulutli",
    45: "Tuman",
    48: "Qalin tuman",
    51: "Yengil yomg‘ir",
    53: "O‘rtacha yomg‘ir",
    55: "Kuchli yomg‘ir",
    61: "Yengil yomg‘ir",
    63: "Yomg‘ir",
    65: "Kuchli yomg‘ir",
    71: "Yengil qor",
    73: "Qor",
    75: "Kuchli qor",
    80: "Yomg‘ir yog‘moqda",
    81: "Kuchli yomg‘ir yog‘moqda",
    82: "Juda kuchli yomg‘ir",
    95: "Momaqaldiroq"
  };

  return codeMap[code] ?? "Ob-havo ma’lumoti";
}

function extractCountryCode(countryUrl?: string): string {
  if (!countryUrl) {
    return "—";
  }

  const parts = countryUrl.split("/").filter(Boolean);
  return parts.at(-1) ?? "—";
}

async function fetchNews(): Promise<DashboardNewsItem[]> {
  const data = await getJson<SportsDbResponse>(
    "https://www.thesportsdb.com/api/v1/json/3/eventspastleague.php?id=4328"
  );

  const events = data.events?.slice(0, 4) ?? [];

  if (events.length === 0) {
    return newsFallback;
  }

  return events.map((event) => {
    const scoreAvailable = event.intHomeScore && event.intAwayScore;
    const summaryParts = [event.strLeague];

    if (scoreAvailable) {
      summaryParts.push(`${event.intHomeScore}:${event.intAwayScore}`);
    }

    if (event.strVenue) {
      summaryParts.push(event.strVenue);
    }

    const [category] = event.strLeague.split(" ");

    return {
      id: event.idEvent,
      category: category || "Sport",
      date: formatSportsDate(event.dateEvent),
      title: event.strEvent,
      summary: summaryParts.join(" • ")
    };
  });
}

async function fetchRates(): Promise<DashboardRateItem[]> {
  const data = await getJson<CurrencyApiItem[]>(
    "https://www.cbu.uz/uz/arkhiv-kursov-valyut/json/"
  );

  const neededCodes = ["USD", "EUR", "RUB", "GBP"];
  const result = data.filter((item) => neededCodes.includes(item.Ccy)).slice(0, 4);

  if (result.length === 0) {
    return ratesFallback;
  }

  return result.map((item) => ({
    code: item.Ccy,
    rate: item.Rate,
    diff: item.Diff,
    isUp: Number(item.Diff) >= 0,
    date: item.Date
  }));
}

async function fetchWeather(): Promise<DashboardWeather> {
  const apiKey = "c5fadf5a855cc09ad772f7e51d23248d";
  const data = await getJson<WeatherApiResponse>(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=Tashkent&aqi=no`
  );

  const current = data.current;

  if (!current) {
    return weatherFallback;
  }

  return {
    temperature: `${current.temp_c > 0 ? "+" : ""}${Math.round(current.temp_c)}°C`,
    description: current.condition?.text || "Ob-havo ma'lumoti",
    humidity: `${current.humidity}%`,
    wind: `${Math.round(current.wind_kph)} km/soat`,
    feelsLike: `${current.feelslike_c > 0 ? "+" : ""}${Math.round(current.feelslike_c)}°C`,
    updatedAt: new Date(current.feelslike_c ? new Date().toISOString() : "").toLocaleTimeString("uz-UZ", { hour: "2-digit", minute: "2-digit" }) || "Hozir"
  };
}

async function fetchRankings(): Promise<DashboardRankingItem[]> {
  const data = await getJson<ChessResponse>("https://api.chess.com/pub/leaderboards");
  const rankings = data.live_rapid?.slice(0, 5) ?? [];

  if (rankings.length === 0) {
    return rankingsFallback;
  }

  return rankings.map((player) => ({
    rank: player.rank,
    name: player.name || player.username,
    country: extractCountryCode(player.country),
    rating: player.score
  }));
}

export async function getRecentDashboardData(): Promise<DashboardData> {
  const [news, rates, weather, rankings] = await Promise.allSettled([
    fetchNews(),
    fetchRates(),
    fetchWeather(),
    fetchRankings()
  ]);

  return {
    news: news.status === "fulfilled" ? news.value : newsFallback,
    rates: rates.status === "fulfilled" ? rates.value : ratesFallback,
    weather: weather.status === "fulfilled" ? weather.value : weatherFallback,
    rankings: rankings.status === "fulfilled" ? rankings.value : rankingsFallback
  };
}
