"use client";

import React from "react";
import {
  Container,
  Filters,
  ProductsGroupList,
  SortPopupLoader,
  TopBar,
} from "@/components/shared";
import { cn } from "@/lib/utils";

const demoProducts = [
  {
    id: 1,
    name: "Каштан",
    price: 100,
    imageUrl:
      "https://lovebeautyandplanet.in/cdn/shop/articles/520-x-373-An_Easy_Wavy_Hair_Routine_For_Beginners_a.jpg?v=1704775483",
  },
  {
    id: 2,
    name: "Блонд",
    price: 100,
    imageUrl: "https://best-master.by/image/catalog/16.ottenkiblonda1.jpg",
  },
  {
    id: 3,
    name: "Рыжие",
    price: 100,
    imageUrl:
      "https://s0.tchkcdn.com/g-Z_oKS7a2JvLZxAzCUo-pcg/13/602080/680x0/w/0/3ad_0e418e8a73fcbd34606be035de88532e.jpg",
  },
  {
    id: 4,
    name: "Черные",
    price: 100,
    imageUrl:
      "https://avatars.mds.yandex.net/i?id=6a5314a25ea4610238f6e2f89f55e6b915669ff7-4077743-images-thumbs&n=13",
  },
  {
    id: 5,
    name: "Розовые",
    price: 100,
    imageUrl:
      "https://makeup.ru/storage/articles/109340/conversions/tB5WtHwwoAGxAsQGwBqOap9L7GEQ4SzCIVs1fIWG-content_front.jpg?resized",
  },
  {
    id: 6,
    name: "Розовые",
    price: 100,
    imageUrl:
      "https://makeup.ru/storage/articles/109340/conversions/tB5WtHwwoAGxAsQGwBqOap9L7GEQ4SzCIVs1fIWG-content_front.jpg?resized",
  },
];

export default function ProductsPage() {
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const listClassName = cn(
    "gap-[50px]",
    viewMode === "grid" ? "grid-cols-3" : "grid-cols-1",
  );

  return (
    <>
      <TopBar />

      <Container className="mt-10 pb-14">
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Filters />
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
              <ProductsGroupList
                title="Кератин"
                items={demoProducts}
                categoryId={1}
                viewMode={viewMode}
                listClassName={listClassName}
              />
              <ProductsGroupList
                title="Масло"
                items={demoProducts}
                categoryId={2}
                viewMode={viewMode}
                listClassName={listClassName}
              />
              <ProductsGroupList
                title="Сыворотки"
                items={demoProducts}
                categoryId={3}
                viewMode={viewMode}
                listClassName={listClassName}
              />
              <ProductsGroupList
                title="Термозащита"
                items={demoProducts}
                categoryId={4}
                viewMode={viewMode}
                listClassName={listClassName}
              />
              <ProductsGroupList
                title="Маски"
                items={demoProducts}
                categoryId={5}
                viewMode={viewMode}
                listClassName={listClassName}
              />
              <ProductsGroupList
                title="Инструменты"
                items={demoProducts}
                categoryId={6}
                viewMode={viewMode}
                listClassName={listClassName}
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
