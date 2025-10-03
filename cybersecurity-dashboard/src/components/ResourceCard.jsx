import React from "react";

export default function ResourceCard({ item }) {
  return (
    <article className="card h-full flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold leading-tight">{item.title}</h2>
        <span className="pill text-xs whitespace-nowrap">{item.category}</span>
      </div>

      <p className="mt-3 text-sm opacity-80">
        {item.description}
      </p>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <a
          href={item.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-blue-600 hover:underline dark:text-blue-400"
        >
          Open resource
          <svg width="16" height="16" viewBox="0 0 24 24" className="-mr-1">
            <path fill="currentColor" d="M14 3h7v7h-2V6.41l-9.29 9.3l-1.42-1.42l9.3-9.29H14V3ZM5 5h6v2H7v10h10v-4h2v6H5V5Z"/>
          </svg>
        </a>
      </div>
    </article>
  );
}
