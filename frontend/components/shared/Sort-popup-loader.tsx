"use client";

import dynamic from "next/dynamic";

const SortPopup = dynamic(
  () => import("./Sort-popup").then((m) => m.SortPopup),
  {
    ssr: false,
    loading: () => (
      <div
        className="inline-flex h-[52px] items-center gap-1 rounded-2xl bg-gray-50 px-5"
        aria-hidden
      >
        <span className="inline-block size-4 shrink-0 rounded bg-gray-200" />
        <b>Сортировка:</b>
        <b className="text-primary">популярное</b>
      </div>
    ),
  },
);

export function SortPopupLoader() {
  return <SortPopup />;
}
