"use client";

import { useMemo, useState } from "react";

export function NewsSubmitForm() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [sent, setSent] = useState(false);

  const isDisabled = useMemo(() => {
    return !title.trim() || !category.trim() || !description.trim();
  }, [title, category, description]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isDisabled) {
      return;
    }

    setSent(true);
    setTitle("");
    setCategory("");
    setDescription("");

    window.setTimeout(() => setSent(false), 2500);
  }

  return (
    <section className="rounded-3xl bg-slate-100 p-6 shadow-sm md:p-8">
      <h2 className="mb-2 text-2xl font-semibold text-slate-900">News yuborish</h2>
      <p className="mb-6 text-sm text-slate-500">Yangi news/product ma’lumotini yuboring.</p>

      <form className="grid gap-4" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-slate-400"
          placeholder="Sarlavha"
        />
        <input
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-slate-400"
          placeholder="Kategoriya"
        />
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-slate-400"
          placeholder="Qisqa tavsif"
        />
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Yuborish
        </button>
      </form>

      {sent ? <p className="mt-4 text-sm font-medium text-emerald-600">Ma’lumot yuborildi ✅</p> : null}
    </section>
  );
}