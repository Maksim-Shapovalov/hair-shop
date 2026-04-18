"use client";

import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Title } from "./Title";

const THUMB_GAP_PX = 12;
const THUMB_SIZE_PX = 112;

type Props = {
  name: string;
  description: string;
  price: number;
  imageUrls: string[];
  /** Кнопка «Добавить» и др. — передаётся с страницы карточки */
  cartSlot?: ReactNode;
};

export function ProductPhotosSection({
  name,
  description,
  price,
  imageUrls,
  cartSlot,
}: Props) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  /** Один индекс для героя, ленты и лайтбокса — без синхронизации через effect */
  const [selectedIndex, setSelectedIndex] = useState(0);

  const stripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const count = imageUrls.length;
  const currentIndex =
    count === 0 ? 0 : Math.min(Math.max(0, selectedIndex), count - 1);
  const heroSrc = imageUrls[currentIndex] ?? imageUrls[0];

  const openAt = useCallback(
    (i: number) => {
      const idx = Math.max(0, Math.min(i, count - 1));
      setSelectedIndex(idx);
      setLightboxOpen(true);
    },
    [count],
  );

  const goPrevLightbox = useCallback(() => {
    setSelectedIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const goNextLightbox = useCallback(() => {
    setSelectedIndex((i) => (i + 1) % count);
  }, [count]);

  const scrollStrip = useCallback((direction: -1 | 1) => {
    const el = stripRef.current;
    if (!el) return;
    const step = THUMB_SIZE_PX + THUMB_GAP_PX;
    el.scrollBy({ left: direction * step * 2, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const el = thumbRefs.current[currentIndex];
    el?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [currentIndex]);

  const onStripWheel = useCallback((e: React.WheelEvent) => {
    const el = stripRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }, []);

  useEffect(() => {
    if (!lightboxOpen || count <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrevLightbox();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNextLightbox();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, count, goPrevLightbox, goNextLightbox]);

  return (
    <>
      <div className="flex gap-1">
        <div className="flex h-[500px] w-[500px] shrink-0 items-center justify-center rounded-lg bg-gray-200 p-2">
          {heroSrc ? (
            <button
              type="button"
              onClick={() => openAt(currentIndex)}
              className={cn(
                "relative block h-full w-full min-h-0 cursor-zoom-in overflow-hidden rounded-md border-0 bg-transparent p-0 text-left",
                "touch-manipulation",
                "transition-opacity hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              )}
              aria-label={`Открыть фото: ${name}`}
            >
              <Image
                src={heroSrc}
                alt={name}
                width={500}
                height={500}
                className="h-full w-full rounded-md object-cover object-center"
                sizes="500px"
                quality={100}
                priority
                unoptimized
              />
            </button>
          ) : (
            <span className="text-sm text-muted-foreground">Нет фото</span>
          )}
        </div>
        <div className="flex min-h-[500px] min-w-0 flex-1 flex-col rounded-lg bg-gray-100 p-4">
          <p className="flex-1 break-words">{description}</p>
          <div className="mt-auto flex flex-col items-end gap-4 self-stretch sm:items-end">
            <p className="self-end text-2xl font-bold tabular-nums">
              {price} бел.руб.
            </p>
            {cartSlot ? (
              <div className="w-full sm:flex sm:w-auto sm:justify-end">
                {cartSlot}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-10">
          <Title
            text="Дополнительные фото"
            size="lg"
            className="font-extrabold mb-5"
          />
          <div className="relative">
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="absolute top-1/2 left-0 z-10 h-10 w-10 -translate-y-1/2 rounded-full shadow-md max-sm:hidden"
              aria-label="Прокрутить ленту назад"
              onClick={() => scrollStrip(-1)}
            >
              <ChevronLeft className="size-5" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="icon"
              className="absolute top-1/2 right-0 z-10 h-10 w-10 -translate-y-1/2 rounded-full shadow-md max-sm:hidden"
              aria-label="Прокрутить ленту вперёд"
              onClick={() => scrollStrip(1)}
            >
              <ChevronRight className="size-5" />
            </Button>

            <div
              ref={stripRef}
              onWheel={onStripWheel}
              className={cn(
                "flex gap-3 overflow-x-auto scroll-smooth px-1 py-2",
                "snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:thin]",
                "sm:px-12",
              )}
              style={{ gap: THUMB_GAP_PX }}
            >
              {imageUrls.map((url, i) => (
                <button
                  key={`${url}-${i}`}
                  ref={(el) => {
                    thumbRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={() => openAt(i)}
                  className={cn(
                    "relative h-28 w-28 shrink-0 snap-center overflow-hidden rounded-xl border-2 bg-muted/30 p-0 transition-all",
                    "cursor-zoom-in touch-manipulation",
                    i === currentIndex
                      ? "z-[1] border-primary shadow-md ring-2 ring-primary/30"
                      : "border-transparent opacity-85 hover:opacity-100",
                  )}
                  aria-label={`Раскрыть фото ${i + 1} из ${count}`}
                  aria-current={i === currentIndex ? "true" : undefined}
                >
                  <Image
                    src={url}
                    alt=""
                    width={THUMB_SIZE_PX}
                    height={THUMB_SIZE_PX}
                    className="h-full w-full object-cover"
                    sizes="112px"
                    quality={100}
                    unoptimized
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          showCloseButton
          className="max-h-[90vh] max-w-[min(100vw-2rem,56rem)] border-0 bg-transparent p-2 shadow-none ring-0 sm:max-w-4xl"
        >
          <DialogTitle className="sr-only">
            {name} — фото {currentIndex + 1} из {Math.max(count, 1)}
          </DialogTitle>
          {count > 0 && (
            <div className="relative flex min-h-[min(85vh,900px)] w-full items-center justify-center px-10 sm:px-14">
              {count > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute left-0 z-10 h-10 w-10 rounded-full shadow-md sm:left-1"
                  onClick={goPrevLightbox}
                  aria-label="Предыдущее фото"
                >
                  <ChevronLeft className="size-6" />
                </Button>
              )}
              <div className="relative h-[min(85vh,900px)] w-full max-w-[min(100vw-8rem,56rem)]">
                <Image
                  src={imageUrls[currentIndex]}
                  alt=""
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 896px"
                  quality={100}
                  unoptimized
                />
              </div>
              {count > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="absolute right-0 z-10 h-10 w-10 rounded-full shadow-md sm:right-1"
                  onClick={goNextLightbox}
                  aria-label="Следующее фото"
                >
                  <ChevronRight className="size-6" />
                </Button>
              )}
            </div>
          )}
          {count > 1 && (
            <p className="text-center text-sm text-muted-foreground">
              {currentIndex + 1} / {count}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
