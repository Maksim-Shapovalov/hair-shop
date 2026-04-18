"use client";

import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import { Container, Title } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  type CartLine,
  selectTotalPrice,
  useCartStore,
} from "@/src/store/cart";
import * as React from "react";

function formatMoney(n: number): string {
  return n.toLocaleString("ru-RU", {
    minimumFractionDigits: n % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function kindLabel(kind: CartLine["kind"]): string {
  return kind === "hair" ? "Волосы" : "Продукт";
}

function itemHref(line: CartLine): string {
  return line.kind === "hair"
    ? `/hair/${line.id}`
    : `/product/${line.id}`;
}

const deliveryInputClassName = cn(
  "w-full rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none transition-colors",
  "placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
);

type DeliveryFields = {
  city: string;
  street: string;
  house: string;
  block: string;
  entrance: string;
  phone: string;
  fullName: string;
};

const emptyDelivery: DeliveryFields = {
  city: "",
  street: "",
  house: "",
  block: "",
  entrance: "",
  phone: "",
  fullName: "",
};

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const removeLine = useCartStore((s) => s.removeLine);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const totalPrice = useCartStore(selectTotalPrice);

  const [delivery, setDelivery] =
    React.useState<DeliveryFields>(emptyDelivery);

  const deliveryFilled =
    delivery.city.trim().length > 0 &&
    delivery.street.trim().length > 0 &&
    delivery.house.trim().length > 0 &&
    delivery.phone.trim().length > 0 &&
    delivery.fullName.trim().length > 0;

  const canCheckout = lines.length > 0 && deliveryFilled;

  const handleCheckout = () => {
    if (!canCheckout) return;
    const { city, street, house, block, entrance, phone, fullName } =
      delivery;
    const addressLines = [
      `Город: ${city.trim()}`,
      `Улица: ${street.trim()}`,
      `Дом: ${house.trim()}`,
      block.trim() ? `Корпус: ${block.trim()}` : null,
      entrance.trim() ? `Подъезд: ${entrance.trim()}` : null,
      `Телефон: ${phone.trim()}`,
      `ФИО: ${fullName.trim()}`,
    ].filter(Boolean);
    // Заглушка до API заказа
    alert(
      `Заказ оформлен.\n${addressLines.join("\n")}\nСумма: ${formatMoney(totalPrice)} ₽`,
    );
  };

  return (
    <Container className="mt-10 pb-14">
      <Title text="Корзина" size="lg" className="mb-8 font-extrabold" />

      {lines.length === 0 ? (
        <div className="rounded-xl border border-border bg-muted/30 px-8 py-14 text-center">
          <p className="mb-6 text-muted-foreground">
            В корзине пока ничего нет — добавьте товары из каталогов.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="outline" asChild>
              <Link href="/">Волосы</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/products">Продукты</Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="flex flex-col gap-4">
            <ul className="flex flex-col gap-4">
              {lines.map((line) => (
                <li
                  key={`${line.kind}-${line.id}`}
                  className="flex gap-4 rounded-xl border border-border bg-card p-4 shadow-sm"
                >
                  <Link
                    href={itemHref(line)}
                    className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-28"
                  >
                    {line.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- remote URLs from API
                      <img
                        src={line.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full items-center justify-center text-xs text-muted-foreground">
                        Фото
                      </span>
                    )}
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {kindLabel(line.kind)}
                      </span>
                    </div>
                    <Link
                      href={itemHref(line)}
                      className="font-semibold text-foreground hover:text-primary hover:underline"
                    >
                      {line.name}
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {formatMoney(line.unitPrice)} ₽ за шт.
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-1 rounded-lg border border-input bg-background">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="rounded-r-none"
                          aria-label="Уменьшить количество"
                          onClick={() =>
                            setQuantity(
                              line.kind,
                              line.id,
                              line.quantity - 1,
                            )
                          }
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="min-w-[2ch] text-center text-sm tabular-nums">
                          {line.quantity}
                        </span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="rounded-l-none"
                          aria-label="Увеличить количество"
                          onClick={() =>
                            setQuantity(
                              line.kind,
                              line.id,
                              line.quantity + 1,
                            )
                          }
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>
                      <span className="font-semibold tabular-nums">
                        {formatMoney(line.unitPrice * line.quantity)} ₽
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => removeLine(line.kind, line.id)}
                      >
                        <Trash2 className="mr-1 size-4" />
                        Удалить
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside
            className={cn(
              "h-fit rounded-xl border border-border bg-muted/30 p-6",
              "lg:sticky lg:top-24",
            )}
          >
            <h2 className="mb-4 text-lg font-bold">Доставка и контакты</h2>
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-3">
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    ФИО <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="text"
                    name="deliveryFullName"
                    autoComplete="name"
                    value={delivery.fullName}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, fullName: e.target.value }))
                    }
                    placeholder="Иванов Иван Иванович"
                    className={deliveryInputClassName}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Телефон <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="tel"
                    name="deliveryPhone"
                    autoComplete="tel"
                    inputMode="tel"
                    value={delivery.phone}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, phone: e.target.value }))
                    }
                    placeholder="+7 …"
                    className={deliveryInputClassName}
                  />
                </label>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Город <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="text"
                    name="deliveryCity"
                    autoComplete="address-level2"
                    value={delivery.city}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, city: e.target.value }))
                    }
                    placeholder="Москва"
                    className={deliveryInputClassName}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Улица <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="text"
                    name="deliveryStreet"
                    autoComplete="street-address"
                    value={delivery.street}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, street: e.target.value }))
                    }
                    placeholder="ул. Ленина"
                    className={deliveryInputClassName}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Дом <span className="text-destructive">*</span>
                  </span>
                  <input
                    type="text"
                    name="deliveryHouse"
                    autoComplete="address-line2"
                    value={delivery.house}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, house: e.target.value }))
                    }
                    placeholder="12"
                    className={deliveryInputClassName}
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Корпус
                  </span>
                  <input
                    type="text"
                    name="deliveryBlock"
                    value={delivery.block}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, block: e.target.value }))
                    }
                    placeholder="корп. 2"
                    className={deliveryInputClassName}
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm text-muted-foreground">
                    Подъезд
                  </span>
                  <input
                    type="text"
                    name="deliveryEntrance"
                    value={delivery.entrance}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, entrance: e.target.value }))
                    }
                    placeholder="3"
                    className={deliveryInputClassName}
                  />
                </label>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <span className="text-muted-foreground">Итого</span>
              <span className="text-xl font-bold tabular-nums">
                {formatMoney(totalPrice)} ₽
              </span>
            </div>

            <Button
              type="button"
              className="mt-6 w-full"
              disabled={!canCheckout}
              onClick={handleCheckout}
            >
              Оформить заказ
            </Button>
            {!deliveryFilled && lines.length > 0 ? (
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Заполните обязательные поля (ФИО, телефон, город, улица, дом)
              </p>
            ) : null}
          </aside>
        </div>
      )}
    </Container>
  );
}
