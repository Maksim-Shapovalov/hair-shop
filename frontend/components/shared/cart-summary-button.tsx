"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  selectTotalPrice,
  selectTotalQuantity,
  useCartStore,
} from "@/src/store/cart";
import { ArrowRight, ShoppingCart } from "lucide-react";

/**
 * Считывает корзину из Zustand (после гидрации — из localStorage).
 * Ведёт на страницу `/cart`.
 */
export function CartSummaryButton() {
  const totalQty = useCartStore(selectTotalQuantity);
  const totalPrice = useCartStore(selectTotalPrice);

  const formatted =
    totalPrice % 1 === 0
      ? Math.round(totalPrice).toLocaleString("ru-RU")
      : totalPrice.toLocaleString("ru-RU", {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        });

  return (
    <Button
      className="group relative h-12 rounded-full"
      asChild
      aria-label={`Корзина: ${totalQty} позиций, ${formatted} ₽`}
    >
      <Link href="/cart">
        <b>{formatted} ₽</b>
        <span
          className="mx-3 h-[70%] w-px shrink-0 self-center bg-white"
          aria-hidden
        />
        <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
          <ShoppingCart className="relative size-4" strokeWidth={2} />
          <b>{totalQty}</b>
        </div>
        <ArrowRight
          className="absolute right-5 size-5 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          aria-hidden
        />
      </Link>
    </Button>
  );
}
