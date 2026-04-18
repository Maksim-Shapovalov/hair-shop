"use client";

import React from "react";
import { CheckboxFilterGroup, FilterCheckbox, RangeSlider } from ".";
import { Input } from "../ui";
import { Title } from "./Title";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

interface Props {
  className?: string;
}

interface PropsPrice {
  priceFrom: number;
  priceTo: number;
}

const DEFAULT_PRICES: PropsPrice = {
  priceFrom: 0,
  priceTo: 1000,
};

export const Filters: React.FC<Props> = ({ className }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [prices, setPrice] = React.useState<PropsPrice>(DEFAULT_PRICES);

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
    <div className={className}>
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
            value={String(prices.priceFrom || "0")}
            onChange={(e) =>
              onChangePriceFrom("priceFrom", Number(e.target.value))
            }
          />
          <Input
            type="number"
            placeholder="1000"
            min={100}
            max={1000}
            value={String(prices.priceTo || "1000")}
            onChange={(e) =>
              onChangePriceFrom("priceTo", Number(e.target.value))
            }
          />
        </div>

        <RangeSlider
          min={0}
          max={1000}
          step={1}
          value={[prices.priceFrom || 0, prices.priceTo || 1000]}
          onValueChange={([priceFrom, priceTo]) =>
            onRangeChange(priceFrom, priceTo)
          }
        />
      </div>
      <CheckboxFilterGroup
        title="Стили"
        className="mt-5"
        limit={5}
        defaultItems={[
          { text: "Классика", value: "1" },
          { text: "Модерн", value: "2" },
          { text: "Минимализм", value: "3" },
          { text: "Хай-тек", value: "4" },
          { text: "Лофт", value: "5" },
        ]}
        items={[
          { text: "Классика", value: "1" },
          { text: "Модерн", value: "2" },
          { text: "Минимализм", value: "3" },
          { text: "Хай-тек", value: "4" },
          { text: "Лофт", value: "5" },
          { text: "Классика", value: "6 " },
          { text: "Модерн", value: "7" },
          { text: "Минимализм", value: "8" },
          { text: "Хай-тек", value: "9" },
          { text: "Лофт", value: "10" },
          { text: "Классика", value: "11" },
          { text: "Модерн", value: "12" },
          { text: "Минимализм", value: "13" },
          { text: "Хай-тек", value: "14" },
          { text: "Лофт", value: "15" },
          { text: "Классика", value: "16" },
          { text: "Модерн", value: "17" },
          { text: "Минимализм", value: "18" },
          { text: "Хай-тек", value: "19" },
          { text: "Лофт", value: "20" },
        ]}
      />
    </div>
  );
};
