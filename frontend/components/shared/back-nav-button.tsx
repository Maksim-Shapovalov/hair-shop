"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  /** Если в истории браузера некуда шагнуть назад — открыть этот маршрут */
  fallbackHref: string;
};

export function BackNavButton({ fallbackHref }: Props) {
  const router = useRouter();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="mb-4 gap-1.5"
      aria-label="Вернуться к списку"
      onClick={() => {
        if (typeof window === "undefined") {
          router.push(fallbackHref);
          return;
        }
        if (window.history.length > 1) {
          router.back();
        } else {
          router.push(fallbackHref);
        }
      }}
    >
      <ArrowLeft className="size-4 shrink-0" aria-hidden />
      Назад
    </Button>
  );
}
