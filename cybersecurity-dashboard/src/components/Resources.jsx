import React from "react";
import ResourceCard from "./ResourceCard";

export default function Resources({ resources, categoryFilter, searchTerm }) {
  const filtered = resources.filter((r) => {
    const byCategory = !categoryFilter || r.category === categoryFilter;
    const haystack = `${r.title} ${r.description} ${r.category}`.toLowerCase();
    const bySearch = !searchTerm || haystack.includes(searchTerm.toLowerCase());
    return byCategory && bySearch;
  });

  if (filtered.length === 0) {
    return (
      <div className="card text-center py-10">
        <div className="text-lg font-medium">No resources match your filters.</div>
        <p className="text-sm opacity-70 mt-1">Try clearing the search or choosing a different category.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((item, idx) => (
        <ResourceCard key={idx} item={item} />
      ))}
    </div>
  );
}
