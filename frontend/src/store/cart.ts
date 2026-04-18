import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

/** Тип позиции в каталоге — совпадает с `ProductCard`. */
export type CartLineKind = "hair" | "product";

export type CartLine = {
  kind: CartLineKind;
  id: string;
  name: string;
  /** Цена за единицу на момент добавления (снимок). */
  unitPrice: number;
  quantity: number;
  imageUrl?: string;
};

export const cartLineKey = (kind: CartLineKind, id: string) => `${kind}:${id}`;

type CartStore = {
  lines: CartLine[];
  /** Добавить или увеличить количество той же позиции (один товар / те же волосы). */
  addLine: (input: {
    kind: CartLineKind;
    id: string | number;
    name: string;
    unitPrice: number;
    quantity?: number;
    imageUrl?: string;
  }) => void;
  removeLine: (kind: CartLineKind, id: string) => void;
  setQuantity: (kind: CartLineKind, id: string, quantity: number) => void;
  clear: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      lines: [],
      addLine: (input) => {
        const id = String(input.id);
        const qty = input.quantity ?? 1;
        const key = cartLineKey(input.kind, id);
        set((state) => {
          const idx = state.lines.findIndex(
            (l) => cartLineKey(l.kind, l.id) === key,
          );
          if (idx >= 0) {
            const next = [...state.lines];
            const prev = next[idx];
            next[idx] = {
              ...prev,
              quantity: prev.quantity + qty,
              unitPrice: input.unitPrice,
              name: input.name,
              imageUrl: input.imageUrl ?? prev.imageUrl,
            };
            return { lines: next };
          }
          return {
            lines: [
              ...state.lines,
              {
                kind: input.kind,
                id,
                name: input.name,
                unitPrice: input.unitPrice,
                quantity: qty,
                imageUrl: input.imageUrl,
              },
            ],
          };
        });
      },
      removeLine: (kind, id) =>
        set((state) => ({
          lines: state.lines.filter(
            (l) => !(l.kind === kind && l.id === String(id)),
          ),
        })),
      setQuantity: (kind, id, quantity) =>
        set((state) => {
          const sid = String(id);
          if (quantity <= 0) {
            return {
              lines: state.lines.filter(
                (l) => !(l.kind === kind && l.id === sid),
              ),
            };
          }
          return {
            lines: state.lines.map((l) =>
              l.kind === kind && l.id === sid
                ? { ...l, quantity }
                : l,
            ),
          };
        }),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "lavanda-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
);

/** Селекторы примитивов — меньше лишних перерисовок. */
export function selectTotalQuantity(state: CartStore): number {
  return state.lines.reduce((s, l) => s + l.quantity, 0);
}

export function selectTotalPrice(state: CartStore): number {
  return state.lines.reduce((s, l) => s + l.unitPrice * l.quantity, 0);
}
