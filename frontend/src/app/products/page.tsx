"use client";

import React, { Suspense, useEffect } from "react";
import {
  Container,
  Filters,
  ProductsGroupList,
  SortPopupLoader,
  TopBar,
} from "@/components/shared";
import { cn } from "@/lib/utils";
import {
  groupProductsByCategory,
  type ProductCategoryGroup,
} from "@/services/products";
import { Api } from "@/services/api-client";

export default function ProductsPage() {
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const [results, setResults] = React.useState<ProductCategoryGroup[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      const flat = await Api.products.searchAllProducts();
      setResults(groupProductsByCategory(flat));
    };
    fetchResults();
  }, []);

  const listClassName = cn(
    viewMode === "grid"
      ? "grid-cols-3 gap-[50px]"
      : "grid-cols-1 gap-4",
  );

  return (
    <>
      <TopBar />

      <Container className="mt-10 pb-14">
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Suspense fallback={<div className="min-h-[200px]" aria-hidden />}>
              <Filters />
            </Suspense>
          </div>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-end gap-3">
              <SortPopupLoader />
              <div className="inline-flex items-center rounded-2xl bg-gray-50 p-1">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm font-medium",
                    viewMode === "grid" && "bg-white shadow text-primary",
                  )}
                >
                  Сетка
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm font-medium",
                    viewMode === "list" && "bg-white shadow text-primary",
                  )}
                >
                  По одному
                </button>
              </div>
            </div>
            <div className="flex flex-col gap-16">
              {results.map((group) => (
                <ProductsGroupList
                  key={group.category.id}
                  title={group.category.name}
                  items={group.items}
                  category={group.category}
                  viewMode={viewMode}
                  listClassName={listClassName}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
