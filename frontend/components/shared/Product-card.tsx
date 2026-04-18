import { cn } from "@/lib/utils";
import Link from "next/link";
import { Title } from "./Title";
import { AddToCartButton } from "./add-to-cart-button";

const DESCRIPTION_PREVIEW_LENGTH = 100;

function truncateDescription(text: string, maxChars: number): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars).trimEnd()}…`;
}

interface Props {
  id: string | number;
  type?: "hair" | "product";
  viewMode?: "grid" | "list";
  name: string;
  price: number;
  imageUrl?: string;
  description?: string;
  className?: string;
}

export const ProductCard: React.FC<Props> = ({
  id,
  type = "product",
  viewMode = "grid",
  name,
  price,
  description,
  imageUrl,
  className,
}) => {
  const href = type === "hair" ? `/hair/${id}` : `/product/${id}`;
  const kind = type === "hair" ? "hair" : "product";
  const isListMode = viewMode === "list";

  return (
    <div className={cn(className)}>
      {isListMode ? (
        <div className="rounded-2xl border border-gray-100 p-4 hover:bg-gray-50">
          <div className="flex items-start gap-6">
            <Link href={href} className="flex min-w-0 flex-1 gap-6">
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-lg bg-gray-200 p-3",
                  "h-[190px] w-[190px]",
                )}
              >
                <img
                  className="h-full w-full rounded-md object-cover object-center"
                  src={imageUrl}
                  alt=""
                />
              </div>
              <div className="flex min-h-[190px] min-w-0 flex-1 flex-col pt-1">
                <Title text={name} size="sm" className="mb-1 font-bold" />
                {description?.trim() ? (
                  <p className="text-sm text-gray-400">
                    {truncateDescription(
                      description,
                      DESCRIPTION_PREVIEW_LENGTH,
                    )}
                  </p>
                ) : null}
              </div>
            </Link>
            <div className="flex h-[190px] shrink-0 flex-col justify-end gap-3">
              <span className="text-[20px] whitespace-nowrap">
                <b>{price} бел.руб.</b>
              </span>
              <AddToCartButton
                kind={kind}
                id={id}
                name={name}
                unitPrice={Number(price)}
                imageUrl={imageUrl}
              />
            </div>
          </div>
        </div>
      ) : (
        <>
          <Link href={href} className="block">
            <div
              className={cn(
                "flex items-center justify-center rounded-lg bg-gray-200 p-2",
                "h-[260px] w-[260px]",
              )}
            >
              <img
                className="h-[250px] w-[250px] rounded-md object-cover object-center"
                src={imageUrl}
                alt=""
              />
            </div>
            <Title text={name} size="sm" className="mt-3 mb-1 font-bold" />
          </Link>
          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-[20px]">
              <b>{price} бел.руб.</b>
            </span>
            <AddToCartButton
              kind={kind}
              id={id}
              name={name}
              unitPrice={Number(price)}
              imageUrl={imageUrl}
            />
          </div>
        </>
      )}
    </div>
  );
};
