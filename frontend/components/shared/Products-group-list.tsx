"use client";
import { cn } from "@/lib/utils";
import { ProductCard } from "./Product-card";
import { useIntersection } from "react-use";
import { Title } from "./Title";
import React from "react";

interface Props {
  title: string;
  items: any[];
  categoryId: number;
  listClassName?: string;
  className?: string;
}

export const ProductsGroupList: React.FC<Props> = ({
  title,
  items,
  categoryId,
  listClassName,
  className,
}) => {
  const intersectionRef = React.useRef<HTMLDivElement>(null);
  const intersection = useIntersection(
    intersectionRef as React.RefObject<HTMLElement>,
    { threshold: 0.4 },
  );

  React.useEffect(() => {
    if (intersection?.isIntersecting) {
      console.log(title, categoryId);
    }
  }, [categoryId, intersection?.isIntersecting, title]);

  return (
    <div ref={intersectionRef} className={className} id={title}>
      <Title text={title} size="lg" className="font-extrabold mb-5" />
      <div className={cn("grid grid-cols-3 gap-[50px]", listClassName)}>
        {items.map((item, i) => (
          <ProductCard
            key={item.id}
            // id={item.id}
            name={item.name}
            imageUrl={item.imageUrl}
            price={item.price}
            count={i % 2}
          />
        ))}
      </div>
    </div>
  );
};
