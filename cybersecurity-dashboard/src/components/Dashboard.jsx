import React, { useEffect, useMemo, useState } from "react";
import Resources from "./Resources";
import resourcesData from "../data/ResourcesData.json";

const Sun = () => (
  <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M6.76 4.84L5.34 3.42L3.92 4.84l1.42 1.42zM1 13h3v-2H1zm10-8h2V1h-2zm7.66 2.42l1.42-1.42l-1.42-1.42l-1.42 1.42zM20 13h3v-2h-3zM11 23h2v-3h-2zM4.84 19.16l1.42-1.42L4.84 16.3l-1.42 1.42zM18.58 19.16l1.42-1.42l-1.42-1.42l-1.42 1.42zM12 6a6 6 0 1 0 0 12a6 6 0 0 0 0-12"/></svg>
);

const Moon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M20.742 13.045A8 8 0 0 1 10.955 3.258a1 1 0 0 0-1.21-1.21A10 10 0 1 0 21.952 14.255a1 1 0 0 0-1.21-1.21z"/></svg>
);

export default function Dashboard() {
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(() => {
    // prefer saved theme; otherwise, OS preference
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  // Put/remove "dark" class on <html>
  useEffect(() => {
    const root = document.documentElement;
    dark ? root.classList.add("dark") : root.classList.remove("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Unique categories from data (sorted)
  const categories = useMemo(() => {
    const set = new Set(resourcesData.map(r => r.category));
    return Array.from(set).sort();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-gray-200/60 dark:border-gray-800 bg-gradient-to-r from-white/80 to-white/60 dark:from-gray-900/80 dark:to-gray-900/60 backdrop-blur">
        <div className="app-container py-4 flex items-center justify-between">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Cybersecurity Learning Resources
          </h1>
          <button className="btn" onClick={() => setDark(d => !d)} aria-label="Toggle theme">
            {dark ? <Sun /> : <Moon />}
            <span className="hidden sm:inline">{dark ? "Light" : "Dark"} mode</span>
          </button>
        </div>
      </header>

      {/* Controls */}
      <section className="app-container py-6 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            className="input"
            placeholder="Search title, description, or category…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {/* Optional: keep a traditional select as well */}
          <select
            className="select sm:w-60"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategory("")}
            className={`pill ${category === "" ? "pill-active" : ""}`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`pill ${category === c ? "pill-active" : ""}`}
            >
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <main className="app-container pb-12">
        <Resources
          resources={resourcesData}
          categoryFilter={category}
          searchTerm={search}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200/60 dark:border-gray-800">
        <div className="app-container py-6 text-sm opacity-70">
          Built with React + Tailwind. Toggle dark mode to see theme styles ✨
          <div className="p-6 bg-red-500 text-white rounded">If this is red, Tailwind works</div>

        </div>
      </footer>
    </div>
  );
}
