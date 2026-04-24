const clubs = [
  [1, "Manchester City", 38, 29, 6, 3, 99, 26, 73],
  [2, "Liverpool", 38, 28, 8, 2, 94, 26, 68],
  [3, "Chelsea", 38, 21, 11, 6, 76, 33, 43],
  [4, "Tottenham Hotspur", 38, 22, 5, 11, 69, 40, 29],
  [5, "Arsenal", 38, 22, 3, 13, 61, 48, 13],
  [6, "Manchester United", 38, 16, 10, 12, 57, 57, 0]
] as const;

export default function ClubsRankingPage() {
  return (
    <section id="clubs-ranking" className="scroll-mt-28 pt-2">
      <div className="rounded-3xl bg-slate-100 p-6 md:p-7">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-[30px] font-bold text-slate-900">Clubs Ranking</h1>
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
      </div>
    </section>
  );
}
