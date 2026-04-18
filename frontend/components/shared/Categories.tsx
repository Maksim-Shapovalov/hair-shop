"use client";
import { cn } from "@/lib/utils";
import { Api } from "@/services/api-client";
import { category, searchAllCategories } from "@/services/category";
import { useCategoryStore } from "@/src/store/category";
import React, { useEffect } from "react";

interface Props {
  className?: string;
}

export const Categories: React.FC<Props> = ({ className }) => {
  const activeId = useCategoryStore((state) => state.activeId);
  const [mounted, setMounted] = React.useState(false);

  const [results, setResults] = React.useState<category[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      const flat = await searchAllCategories();
      setResults(flat ?? []);
    };
    fetchResults();
  }, []);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className={cn("inline-flex gap-1 bg-gray-50 p-1 rounded-2xl", className)}
    >
      {results.map(({ id, name }) => (
        <a
          key={id}
          href={`#${name}`}
          className={cn(
            "flex items-center font-bold h-11 rounded-2xl px-5",
            mounted &&
              activeId === name &&
              "bg-white shadow-md shadow-gray-200 text-primary",
          )}
        >
          {name}
        </a>
      ))}
    </div>
  );
};
