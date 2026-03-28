import { cn } from "@/lib/utils";
import { Categories, Container } from ".";
import { SortPopupLoader } from "./Sort-popup-loader";

interface Props {
  className?: string;
}

export const TopBar: React.FC<Props> = ({ className }) => {
  return (
    <div
      className={cn(
        "sticky top-0 bg-white py-5 shadow-lg shadow-black/5 z-10",
        className,
      )}
    >
      <Container className="flex items-center justify-between">
        <Categories />
        <SortPopupLoader />
      </Container>
    </div>
  );
};
