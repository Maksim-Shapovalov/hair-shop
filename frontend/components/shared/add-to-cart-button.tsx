"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type CartLineKind, useCartStore } from "@/src/store/cart";
import { Plus } from "lucide-react";

type Props = {
  kind: CartLineKind;
  id: string | number;
  name: string;
  unitPrice: number;
  imageUrl?: string;
  className?: string;
};

/**
 * Клиентская кнопка: пишет в Zustand + persist в localStorage.
 * Не кладём внутрь <Link>, чтобы не было вложенной интерактивности.
 */
export function AddToCartButton({
  kind,
  id,
  name,
  unitPrice,
  imageUrl,
  className,
}: Props) {
  const addLine = useCartStore((s) => s.addLine);

  return (
    <Button
      type="button"
      variant="secondary"
      className={cn(
        "group transition-all duration-200 ease-out will-change-transform",
        "hover:-translate-y-px hover:shadow-md",
        "hover:ring-2 hover:ring-primary/35 hover:ring-offset-2 hover:ring-offset-background",
        "active:translate-y-0 active:shadow-sm active:scale-[0.98]",
        className,
      )}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        addLine({ kind, id, name, unitPrice, imageUrl, quantity: 1 });
      }}
    >
      <Plus className="mr-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:text-primary" />
      Добавить
    </Button>
  );
}
