"use client";
import { cn } from "@/lib/utils";
import { ProductCard } from "./Product-card";
import { useIntersection } from "react-use";
import { Title } from "./Title";
import React from "react";
import { useCategoryStore } from "@/src/store/category";

interface Props {
  title: string;
  items: {
    id: string | number;
    name: string;
    price: number;
    imageUrl?: string;
    description?: string;
  }[];
  category: {
    id: string;
    name: string;
  };
  itemType?: "hair" | "product";
  viewMode?: "grid" | "list";
  listClassName?: string;
  className?: string;
}

export const ProductsGroupList: React.FC<Props> = ({
  title = "",
  items,
  category,
  itemType = "product",
  viewMode = "grid",
  listClassName,
  className,
}) => {
  const setActiveId = useCategoryStore((state) => state.setActiveId);
  const intersectionRef = React.useRef<HTMLDivElement>(null);
  const intersection = useIntersection(
    intersectionRef as React.RefObject<HTMLElement>,
    { threshold: 0.4 },
  );

  React.useEffect(() => {
    if (intersection?.isIntersecting) {
      setActiveId(category.name);
    }
  }, [category.name, intersection?.isIntersecting, setActiveId, title]);

  return (
    <div ref={intersectionRef} className={className} id={title}>
      <Title text={title} size="lg" className="font-extrabold mb-5" />
      <div className={cn("grid grid-cols-3 gap-[50px]", listClassName)}>
        {items.map((item) => (
          <ProductCard
            key={item.id}
            id={item.id}
            type={itemType}
            viewMode={viewMode}
            name={item.name}
            imageUrl={item.imageUrl}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};
