import Link from "next/link";
import { ArticleComments } from "@/components/article-comments";
import { NewsSubmitForm } from "@/components/news-submit-form";

export default function SportsArticlePage() {
  const articleUrl = "https://sportnews.local/sports-article";
  const articleTitle = "Lionel Messi leaving Ligue 1 team Paris Saint-Germain";

  const telegramShare = `https://t.me/share/url?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(articleTitle)}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`;

  return (
    <section className="space-y-8 pt-2">
      <article className="relative overflow-hidden rounded-3xl">
        <img
          className="h-115 w-full object-cover"
          src="https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1600&q=80"
          alt="Sports article cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/45 to-black/30" />
        <div className="absolute inset-0 flex flex-col justify-between p-6 text-white md:p-10">
          <span className="w-max rounded-md border border-white/80 px-4 py-2 text-sm">Football</span>

          <div className="max-w-4xl">
            <p className="mb-3 text-sm text-slate-100">Agence France-Presse · 04 June 2023</p>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight md:text-5xl">
              LIONEL MESSI LEAVING LIGUE 1 TEAM PARIS SAINT-GERMAIN, CLUB CONFIRMS
            </h1>
            <p className="max-w-2xl text-base text-slate-100 md:text-lg">
              The EuroLeague Finals Top Scorer is the individual award for the player that gained the highest points in the EuroLeague Finals.
            </p>
          </div>
        </div>
      </article>

      <section className="grid gap-6 lg:grid-cols-[1fr_280px]">
        <article className="rounded-3xl bg-slate-100 p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-bold text-slate-900">News page</h2>
          <p className="mb-5 leading-7 text-slate-600">
            Messi transfer voqeasi mavsumning eng muhim yangiliklaridan biri bo‘ldi. Klub rasmiy bayonotida o‘yinchi ketishini tasdiqladi,
            muxlislar esa keyingi jamoa haqida faol muhokama qilmoqda.
          </p>
          <p className="leading-7 text-slate-600">
            Ushbu sahifada yangilik tafsilotlari, izohlar va ijtimoiy tarmoqqa ulashish tugmalari mavjud. Yangiliklar bo‘limiga qaytish uchun
            quyidagi tugmadan foydalaning.
          </p>
          <Link href="/#trending-news" className="mt-6 inline-flex rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            Trending News ga qaytish
          </Link>
        </article>

        <aside className="rounded-3xl bg-slate-100 p-6 md:p-7">
          <h3 className="mb-4 text-xl font-semibold text-slate-900">Share</h3>
          <div className="grid gap-3">
            <a
              href={telegramShare}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-sky-500 px-4 text-sm font-semibold text-white transition hover:bg-sky-600"
            >
              Telegram ga ulashish
            </a>
            <a
              href={facebookShare}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-700 px-4 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Facebook ga ulashish
            </a>
          </div>
        </aside>
      </section>

      <ArticleComments />
      <NewsSubmitForm />
    </section>
  );
}
