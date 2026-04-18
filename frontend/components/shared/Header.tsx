import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CartSummaryButton } from "./cart-summary-button";
import { Container, SearchInput } from ".";
import { cn } from "@/lib/utils";
interface Props {
  className?: string;
}

export const Header: React.FC<Props> = ({ className }) => {
  return (
    <header className={cn("border-b border-gray-100", className)}>
      <Container className="flex items-center justify-between py-8">
        <Link href="/">
          <div className="flex items-center gap-4">
            <Image src="/logo.svg" width={50} height={50} alt="Logo" />
            <div>
              <h1 className="text-2xl uppercase font-black">Lavanda hair</h1>
              <p className="text-sm text-gray-400 leading-3">
                Место, где красоту можно купить
              </p>
            </div>
          </div>
        </Link>

        <div className="mx-10 flex-1">
          <SearchInput />
        </div>

        <div className="mr-6 flex flex-wrap items-center gap-3">
          <Button variant="outline" asChild>
            <Link href="/">Волосы</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/products">Продукты</Link>
          </Button>
        </div>

        <div className="flex items-center gap-3">
          {/* <Button variant="outline" className="rounded-full gap-1">
            <User size={16} />
            Войти
          </Button> */}

          <div>
            <CartSummaryButton />
          </div>
          {/* 
        <CartDrawer>
          <Button className="group relative">
            <b>520 ₽</b>
            <span className="h-full w-[1px] bg-white mx-3" />
            <div className="flex items-center gap-1 transition duration-300 group-hover:opacity-0">
              <ShoppingCart className="h-4 w-4 relative" strokeWidth={2} />
              <b>3</b>
            </div>
            <ArrowRight className="w-5 absolute right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0" />
          </Button>
        </CartDrawer> */}
        </div>
      </Container>
    </header>
  );
};
