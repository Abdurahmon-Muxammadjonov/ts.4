import Link from "next/link";
import { getRecentDashboardData } from "@/lib/recent-news-data";

const clubs = [
  [1, "Manchester City", 38, 29, 6, 3, 99, 26, 73],
  [2, "Liverpool", 38, 28, 8, 2, 94, 26, 68],
  [3, "Chelsea", 38, 21, 11, 6, 76, 33, 43],
  [4, "Tottenham Hotspur", 38, 22, 5, 11, 69, 40, 29],
  [5, "Arsenal", 38, 22, 3, 13, 61, 48, 13],
  [6, "Manchester United", 38, 16, 10, 12, 57, 57, 0]
] as const;

const trendingItems = [
  {
    image:
      "https://images.unsplash.com/photo-1565992441121-4367c2967103?auto=format&fit=crop&w=900&q=80",
    meta: "Race98 - 03 June 2023",
    title: "6-Year-Old Horse Dies at Belmont Park After Race Injury",
    excerpt: "NEW YORK—A 6-year-old horse died after being injured in a race at Belmont Park ahead of next week’s"
  },
  {
    image:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=80",
    meta: "Jony.Ls - 03 June 2023",
    title: "Savilia Blunk Embraces Longer Season With World Cup",
    excerpt: "Last year, Savilia Blunk took a more conservative approach to her first season as an Elite Class athlete, skipping some"
  },
  {
    image:
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=80",
    meta: "King.F - 03 June 2023",
    title: "Ryan Garcia is fighting again, this time on social media",
    excerpt: "Boxing star Ryan Garcia and his promoter, Hall of Fame fighter Oscar De La Hoya, reignited their war of words via Twitter on"
  }
];

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-28 pt-2">
      <div className="grid gap-8 xl:grid-cols-[1fr_276px]">
        <article className="relative min-h-[690px] overflow-hidden rounded-[32px] bg-white px-4 py-8 sm:px-6 lg:px-0">
          <div className="absolute left-2 top-8 h-[438px] w-[438px] rounded-full bg-[radial-gradient(circle_at_45%_45%,#eef1f7_0%,#edf1f7_58%,#e6ebf3_100%)] opacity-95" />
          <h1 className="absolute left-[88px] top-[138px] z-10 max-w-[545px] text-[82px] font-black uppercase leading-[0.84] tracking-[-0.045em] text-slate-600 max-lg:static max-lg:mb-6 max-lg:w-full max-lg:text-5xl">
            TOP
            <br />
            SCORER TO
            <br />
            THE FINAL
            <br />
            MATCH
          </h1>
          <img
            className="absolute left-[208px] top-[42px] z-20 w-[612px] max-lg:static max-lg:mx-auto max-lg:mb-6 max-lg:w-full max-lg:max-w-xl"
            src="/assets/basmen.svg"
            alt="Basketball player"
          />
          <div className="absolute left-[475px] top-[515px] z-30 w-[370px] max-lg:static max-lg:w-full max-lg:max-w-xl">
            <p className="mb-5 text-lg leading-[1.38] text-slate-700">
              The EuroLeague Finals Top Scorer is the individual award for the player that gained the highest points in the EuroLeague Finals
            </p>
            <button className="rounded-xl bg-slate-900 px-7 py-4 text-lg font-bold tracking-[0.12em] text-white transition hover:bg-slate-800">
              CONTINUE READING
            </button>
          </div>
        </article>

        <aside className="grid gap-6 pt-[82px] max-xl:pt-0">
          <span className="w-max rounded-md bg-slate-100 px-5 py-2 text-[23px] font-bold text-slate-400">Today</span>
          <article className="overflow-hidden rounded-lg bg-slate-100">
            <img className="h-[210px] w-full object-cover" src="/assets/women.svg" alt="Running race" />
            <p className="mt-3 px-4 text-[10px] font-semibold uppercase text-slate-400">Race98 - 03 June 2023</p>
            <h3 className="px-4 pb-4 pt-2 text-base font-medium leading-[1.28] text-slate-800">Ethiopian runners took the top four spots.</h3>
            <Link href="/sports-article" className="mx-4 mb-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">
              News page
            </Link>
          </article>
          <article className="overflow-hidden rounded-lg bg-slate-100">
            <img className="h-[210px] w-full object-cover" src="/assets/formula1.svg" alt="IndyCar track" />
            <p className="mt-3 px-4 text-[10px] font-semibold uppercase text-slate-400">IndyCar - 03 June 2023</p>
            <h3 className="px-4 pb-4 pt-2 text-base font-medium leading-[1.28] text-slate-800">IndyCar Detroit: Dixon quickest in second practice</h3>
            <Link href="/sports-article" className="mx-4 mb-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">
              News page
            </Link>
          </article>
        </aside>
      </div>
    </section>
  );
}

export function CategorySection() {
  return (
    <section id="category" className="scroll-mt-28 pt-12">
      <h2 className="mb-6 text-[34px] font-bold text-slate-900">Category</h2>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <div className="grid gap-6">
          <div className="flex min-h-[170px] items-center rounded-[10px] bg-slate-100 p-6 text-[42px] font-black leading-none tracking-[-0.045em] text-slate-600">FOOTBALL</div>
          <img className="h-[420px] rounded-[10px] object-cover" src="https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80" alt="Football" />
        </div>
        <div className="grid gap-6">
          <img className="h-[416px] rounded-[10px] object-cover" src="https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80" alt="Basketball" />
          <div className="flex min-h-[174px] items-center justify-center rounded-[10px] bg-slate-100 p-6 text-center text-[42px] font-black leading-none tracking-[-0.045em] text-slate-600">BASCKET<br />BALL</div>
        </div>
        <div className="grid gap-6">
          <div className="flex min-h-[170px] items-center rounded-[10px] bg-slate-100 p-6 text-[42px] font-black leading-none tracking-[-0.045em] text-slate-600">CAR SPORT</div>
          <img className="h-[420px] rounded-[10px] object-cover" src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80" alt="Car sport" />
        </div>
        <div className="grid gap-6">
          <img className="h-[416px] rounded-[10px] object-cover" src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=80" alt="Table tennis" />
          <div className="flex min-h-[174px] items-center justify-center rounded-[10px] bg-slate-100 p-6 text-center text-[42px] font-black leading-none tracking-[-0.045em] text-slate-600">TABLE<br />TENNIS</div>
        </div>
      </div>
    </section>
  );
}

export function TrendingSection() {
  return (
    <section id="trending-news" className="scroll-mt-28 pt-12">
      <div className="grid gap-8 xl:grid-cols-[1fr_648px]">
        <div className="rounded-[10px] bg-slate-100 px-8 py-8">
          <h2 className="mb-6 text-[31px] font-bold text-slate-900">Trending News</h2>
          <div className="grid">
            {trendingItems.map((item, index) => (
              <article key={item.title} className={`grid gap-5 pb-6 md:grid-cols-[266px_1fr] ${index !== trendingItems.length - 1 ? "mb-6 border-b border-slate-300" : ""}`}>
                <img className="h-[168px] w-full rounded-md object-cover" src={item.image} alt={item.title} />
                <div className="pt-2">
                  <p className="mb-2 text-xs text-slate-400">{item.meta}</p>
                  <h3 className="mb-3 text-[25px] font-medium leading-[1.28] text-slate-900">{item.title}</h3>
                  <p className="max-w-[330px] text-base leading-[1.38] text-slate-500">{item.excerpt}</p>
                  <Link href="/sports-article" className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800">
                    News page
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        <article className="relative overflow-hidden rounded-[10px]">
          <img className="h-full min-h-[690px] w-full object-cover" src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80" alt="Cycling" />
          <div className="absolute inset-0 bg-linear-to-b from-black/35 to-black/60" />
          <div className="absolute inset-0 flex flex-col justify-between p-10 text-white">
            <span className="w-max rounded-md border-2 border-white/70 px-5 py-2 text-base">Cycling</span>
            <div>
              <p className="mb-3 text-lg">Debits - 03 June 2023</p>
              <h3 className="max-w-[525px] text-[33px] font-extrabold leading-[1.06] tracking-[-0.025em]">DISCOVER THE MEMBER BENEFITS OF USA CYCLING!</h3>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export function SportsArticleSection() {
  return (
    <section id="sports-article" className="scroll-mt-28 pt-12">
      <article className="relative overflow-hidden rounded-[20px]">
        <img className="h-[470px] w-full object-cover" src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=1400&q=80" alt="Sports article" />
        <div className="absolute inset-0 bg-linear-to-r from-black/55 via-black/35 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white md:p-10">
          <span className="w-max rounded-md border border-white/80 px-4 py-2 text-sm">Football</span>
          <div className="max-w-3xl">
            <p className="mb-4 text-sm text-slate-100">Agence France-Presse - 04 June 2023</p>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight md:text-5xl">LIONEL MESSI LEAVING LIGUE 1 TEAM PARIS SAINT-GERMAIN, CLUB CONFIRMS</h2>
            <p className="mb-6 max-w-xl text-base text-slate-100">The EuroLeague Finals Top Scorer is the individual award for the player that gained the highest points in the EuroLeague Finals</p>
            <Link href="/sports-article" className="inline-flex rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">News page</Link>
          </div>
        </div>
      </article>
    </section>
  );
}

export async function RecentNewsSection() {
  const data = await getRecentDashboardData();

  return (
    <section id="recent-news" className="scroll-mt-28 pt-12">
      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <section className="rounded-3xl bg-slate-100 p-6 md:p-7">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-[30px] font-bold text-slate-900">Yangiliklar</h2>
              <p className="text-sm text-slate-500">So‘nggi sport xabarlari</p>
            </div>
          </div>
          <div className="grid gap-5">
            {data.news.map((item, index) => (
              <article key={item.id} className={`pb-5 ${index !== data.news.length - 1 ? "border-b border-slate-300" : ""}`}>
                <p className="mb-2 text-xs text-slate-400">{item.category} · {item.date}</p>
                <h3 className="mb-3 text-2xl font-semibold leading-[1.28] text-slate-900">{item.title}</h3>
                <p className="text-base leading-7 text-slate-500">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>

        <aside className="grid gap-6">
          <section className="rounded-3xl bg-slate-100 p-6 md:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-slate-900">Valyuta kurslari</h3>
              <span className="text-xs text-slate-500">{data.rates[0]?.date ?? "Live"}</span>
            </div>
            <div className="grid gap-3">
              {data.rates.map((rate) => (
                <div key={rate.code} className="flex flex-wrap items-center gap-3 rounded-2xl bg-white px-4 py-3">
                  <strong className="text-base text-slate-900">{rate.code}</strong>
                  <span className="text-sm text-slate-500">{rate.rate} so‘m</span>
                  <span className={`ml-auto rounded-full px-3 py-1 text-xs font-bold ${rate.isUp ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-500"}`}>
                    {rate.isUp ? "+" : ""}
                    {rate.diff}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-3xl bg-slate-100 p-6 md:p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-slate-900">Ob-havo</h3>
              <span className="text-xs text-slate-500">{data.weather.updatedAt}</span>
            </div>
            <p className="mb-1 text-5xl font-bold text-slate-900">{data.weather.temperature}</p>
            <p className="mb-5 text-base text-slate-500">{data.weather.description}</p>
            <div className="grid gap-3">
              <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">Namlik: {data.weather.humidity}</div>
              <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">Shamol: {data.weather.wind}</div>
              <div className="rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">His etilishi: {data.weather.feelsLike}</div>
            </div>
          </section>
        </aside>
      </div>

      <section id="clubs-ranking" className="scroll-mt-28 mt-6 rounded-3xl bg-slate-100 p-6 md:p-7">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[30px] font-bold text-slate-900">Clubs Ranking</h2>
            <p className="text-sm text-slate-500">Joriy turnir jadvali</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-white">
          <div className="grid grid-cols-[56px_minmax(180px,1.8fr)_repeat(7,minmax(32px,1fr))] gap-2 border-b border-slate-200 px-5 py-4 text-sm font-semibold text-slate-500 max-md:hidden">
            <span>#</span><span>Club</span><span>GP</span><span>W</span><span>D</span><span>L</span><span>F</span><span>A</span><span>GD</span>
          </div>
          {clubs.map((club, index) => (
            <div key={club[0]} className={`grid items-center gap-2 px-5 py-4 text-sm text-slate-800 md:grid-cols-[56px_minmax(180px,1.8fr)_repeat(7,minmax(32px,1fr))] ${index !== clubs.length - 1 ? "border-b border-slate-200" : ""}`}>
              <span className="font-semibold">{club[0]}</span>
              <span className="font-semibold">{club[1]}</span>
              <span>{club[2]}</span><span>{club[3]}</span><span>{club[4]}</span><span>{club[5]}</span><span>{club[6]}</span><span>{club[7]}</span><span>{club[8]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="scroll-mt-28 mt-6 rounded-3xl bg-slate-100 p-6 md:p-7">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-[30px] font-bold text-slate-900">FIDE рейтинг</h2>
            <p className="text-sm text-slate-500">Jonli rapid reyting</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl bg-white">
          <div className="grid grid-cols-[50px_minmax(0,2fr)_minmax(80px,1fr)_80px] gap-3 border-b border-slate-200 px-4 py-4 text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
            <span>#</span><span>Shaxmatchi</span><span>Davlat</span><span>Reyting</span>
          </div>
          {data.rankings.map((player, index) => (
            <div key={`${player.rank}-${player.name}`} className={`grid grid-cols-[50px_minmax(0,2fr)_minmax(80px,1fr)_80px] gap-3 px-4 py-4 text-sm text-slate-800 ${index !== data.rankings.length - 1 ? "border-b border-slate-200" : ""}`}>
              <span>{player.rank}</span>
              <span className="font-medium">{player.name}</span>
              <span>{player.country}</span>
              <span>{player.rating}</span>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
