"use client";

import React, { Suspense, useEffect } from "react";
import {
  Container,
  FilterCheckbox,
  Filters,
  ProductsGroupList,
  RangeSlider,
  SortPopupLoader,
  Title,
} from "@/components/shared";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  groupHairsByBaseColor,
  searchAllHairs,
  type HairsByBaseColorGroup,
} from "@/services/hairs";

interface PropsPrice {
  priceFrom: number;
  priceTo: number;
}

const DEFAULT_PRICES: PropsPrice = {
  priceFrom: 0,
  priceTo: 1000,
};

function HomeContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [prices, setPrice] = React.useState<PropsPrice>(DEFAULT_PRICES);
  const [hairGroups, setHairGroups] = React.useState<HairsByBaseColorGroup[]>(
    [],
  );
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const listClassName = cn(
    viewMode === "grid"
      ? "grid-cols-3 gap-[50px]"
      : "grid-cols-1 gap-4",
  );

  useEffect(() => {
    const fetchResults = async () => {
      const flat = await searchAllHairs();
      setHairGroups(groupHairsByBaseColor(flat ?? []));
    };
    fetchResults();
  }, []);

  const writePricesToQuery = React.useCallback(
    (next: PropsPrice) => {
      const params = new URLSearchParams(searchParams?.toString() ?? "");
      params.set("priceFrom", String(next.priceFrom));
      params.set("priceTo", String(next.priceTo));
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  React.useEffect(() => {
    const from = searchParams?.get("priceFrom");
    const to = searchParams?.get("priceTo");
    if (from === null || to === null) return;
    const priceFrom = Number(from);
    const priceTo = Number(to);
    if (Number.isNaN(priceFrom) || Number.isNaN(priceTo)) return;
    setPrice({ priceFrom, priceTo });
  }, [searchParams]);

  const onChangePriceFrom = (name: keyof PropsPrice, value: number) => {
    const next = { ...prices, [name]: value };
    setPrice(next);
    writePricesToQuery(next);
  };

  const onRangeChange = (priceFrom: number, priceTo: number) => {
    const next = { priceFrom, priceTo };
    setPrice(next);
    writePricesToQuery(next);
  };

  return (
    <>
      {/* <Container className="mt-10">
        <Title text="Волосы" size="lg" className="font-extrabold" />
      </Container> */}

      <Container className="mt-10 pb-14">
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Title text="Фильтрация" size="xs" className="mb-5 font-bold" />
            <div className="flex flex-col gap-4">
              <FilterCheckbox text="Светлые оттенки" value="1" />
              <FilterCheckbox text="Темные оттенки" value="2" />
            </div>
            <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
              <p className="font-bold mb-3">Цена от и до:</p>
              <div className="flex gap-3 mb-5">
                <Input
                  type="number"
                  placeholder="0"
                  min={0}
                  max={1000}
                  value={String(prices.priceFrom)}
                  onChange={(e) =>
                    onChangePriceFrom("priceFrom", Number(e.target.value))
                  }
                />
                <Input
                  type="number"
                  placeholder="1000"
                  min={100}
                  max={1000}
                  value={String(prices.priceTo)}
                  onChange={(e) =>
                    onChangePriceFrom("priceTo", Number(e.target.value))
                  }
                />
              </div>

              <RangeSlider
                min={0}
                max={1000}
                step={1}
                value={[prices.priceFrom, prices.priceTo]}
                onValueChange={([priceFrom, priceTo]) =>
                  onRangeChange(priceFrom, priceTo)
                }
              />
            </div>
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
              {hairGroups.map((group) => (
                <ProductsGroupList
                  key={group.baseColor}
                  title={group.title}
                  items={group.items}
                  category={{
                    id: `hair-base-${group.baseColor}`,
                    name: group.title,
                  }}
                  itemType="hair"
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

export default function Home() {
  return (
    <Suspense
      fallback={<Container className="mt-10 pb-14">Загрузка…</Container>}
    >
      <HomeContent />
    </Suspense>
  );
}
