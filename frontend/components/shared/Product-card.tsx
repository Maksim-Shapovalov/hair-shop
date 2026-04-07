import { cn } from "@/lib/utils";
import Link from "next/link";
import { Title } from "./Title";
import { Button } from "../ui";
import { Plus } from "lucide-react";

interface Props {
  id: string | number;
  type?: "hair" | "product";
  viewMode?: "grid" | "list";
  name: string;
  price: number;
  count?: number;
  imageUrl?: string;
  className?: string;
}
export const ProductCard: React.FC<Props> = ({
  id,
  type = "product",
  viewMode = "grid",
  name,
  price,
  count,
  imageUrl,
  className,
}) => {
  const href = type === "hair" ? `/hair/${id}` : `/product/${id}`;
  const isListMode = viewMode === "list";
  return (
    <div className={cn(className)}>
      <Link
        href={href}
        className={cn(
          "block",
          isListMode &&
            "rounded-2xl border border-gray-100 p-4 hover:bg-gray-50",
        )}
      >
        <div className={cn(isListMode && "flex items-start gap-6")}>
          <div
            className={cn(
              "flex items-center justify-center p-2 bg-gray-200 rounded-lg h-[260px] w-[260px]",
              isListMode && "h-[190px] w-[190px] shrink-0 p-3",
            )}
          >
            <img
              className={cn(
                "h-[250px] w-[250px] rounded-md object-cover object-center",
                isListMode &&
                  "h-full w-full rounded-md object-cover object-center",
              )}
              src={imageUrl}
              alt="Logo"
            />
          </div>
          <div
            className={cn(isListMode && "flex h-[190px] flex-1 flex-col pt-1")}
          >
            <Title
              text={name}
              size="sm"
              className={cn("mb-1 mt-3 font-bold", isListMode && "mt-0")}
            />
            <p className="text-sm text-gray-400">
              Натуральная текстура, мягкий блеск и комфорт в ежедневном уходе.
            </p>

            <div
              className={cn(
                "mt-4 flex items-center justify-between",
                isListMode && "mt-auto pt-4",
              )}
            >
              <span className="text-[20px]">
                от <b>{price} ₽</b>
              </span>

              <Button variant="secondary">
                <Plus className="w-4 h-4 mr-1" />
                Добавить
              </Button>
            </div>
          </div>
        </div>
        {/* {count ? (
            <CountButton value={count} size="lg" />
          ) : (
            <Button variant="secondary">
              <Plus className="w-4 h-4 mr-1" />
              Добавить
            </Button>
          )} */}
      </Link>
    </div>
  );
};
