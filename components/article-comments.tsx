"use client";

import { useMemo, useState } from "react";

type CommentItem = {
  id: number;
  name: string;
  text: string;
};

const initialComments: CommentItem[] = [
  {
    id: 1,
    name: "Aziz",
    text: "Maqola juda foydali ekan, ayniqsa statistikalar qismi yoqdi."
  },
  {
    id: 2,
    name: "Madina",
    text: "Keyingi o‘yinlar bo‘yicha ham shunaqa tahlillar kutamiz."
  }
];

export function ArticleComments() {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const isDisabled = useMemo(() => !name.trim() || !text.trim(), [name, text]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isDisabled) {
      return;
    }

    setComments((current) => [
      ...current,
      {
        id: Date.now(),
        name: name.trim(),
        text: text.trim()
      }
    ]);
    setName("");
    setText("");
  }

  return (
    <section className="rounded-[24px] bg-slate-100 p-6 shadow-sm md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Komentlar</h2>
          <p className="text-sm text-slate-500">Fikr qoldiring va muhokamaga qo‘shiling.</p>
        </div>
        <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-500">
          {comments.length} ta izoh
        </span>
      </div>

      <div className="mb-8 space-y-4">
        {comments.map((comment) => (
          <article key={comment.id} className="rounded-2xl bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-base font-semibold text-slate-900">{comment.name}</h3>
            <p className="text-sm leading-6 text-slate-600">{comment.text}</p>
          </article>
        ))}
      </div>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-slate-400"
          placeholder="Ismingiz"
        />
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="min-h-32 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          placeholder="Izoh yozing"
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Yuborish
        </button>
      </form>
    </section>
  );
}
