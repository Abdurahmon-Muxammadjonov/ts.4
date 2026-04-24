import Link from "next/link";

const navigationLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#category", label: "Category" },
  { href: "/#trending-news", label: "Trending News" },
  { href: "/#recent-news", label: "Recent News" },
  { href: "/#clubs-ranking", label: "Clubs Ranking" },
  { href: "/#sports-article", label: "Sports Article" }
];

type LandingNavProps = {
  brandClassName?: string;
};

export function LandingNav({ brandClassName }: LandingNavProps) {
  return (
    <header className="sticky top-0 z-50 mb-6 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-white/85 px-4 py-3 shadow-sm backdrop-blur md:px-6">
      <Link href="/#home" className={`text-3xl font-semibold italic text-slate-900 ${brandClassName ?? ""}`.trim()}>
        Sport News
      </Link>

      <nav className="flex flex-wrap items-center gap-6 text-[13px] font-medium text-slate-400" aria-label="Primary">
        {navigationLinks.map((item) => (
          <Link key={item.href} href={item.href} className="transition hover:text-slate-900 focus-visible:text-slate-900">
            {item.label}
          </Link>
        ))}
      </nav>

      <Link
        href="/sports-article"
        className="inline-flex items-center gap-2 rounded-lg bg-slate-300 px-4 py-2 text-xs font-medium text-white transition hover:bg-slate-400"
      >
        <span aria-hidden="true">⌕</span>
        Search
      </Link>
    </header>
  );
}
