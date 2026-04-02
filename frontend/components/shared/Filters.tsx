import { CheckboxFilterGroup, FilterCheckbox, RangeSlider } from ".";
import { Input } from "../ui";
import { Title } from "./Title";

interface Props {
  className?: string;
}

export const Filters: React.FC<Props> = ({ className }) => {
  return (
    <div className={className}>
      <Title text="Фильтрация" size="xs" className="mb-5 font-bold" />
      <div className="flex flex-col gap-4">
        <FilterCheckbox text="Светлые оттенки" value="1" />
        <FilterCheckbox text="Темные оттенки" value="2" />
      </div>
      <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
        <p className="font-bold mb-3">Цена от и до:</p>
        <div className="flex gap-3 mb-5">
          <Input
            type="number"
            placeholder="0"
            min={0}
            max={1000}
            defaultValue={0}
          />
          <Input type="number" placeholder="1000" min={100} max={1000} />
        </div>

        <RangeSlider min={0} max={1000} step={1} value={[0, 1000]} />
      </div>
      <CheckboxFilterGroup
        title="Стили"
        className="mt-5"
        limit={5}
        defaultItems={[
          { text: "Классика", value: "1" },
          { text: "Модерн", value: "2" },
          { text: "Минимализм", value: "3" },
          { text: "Хай-тек", value: "4" },
          { text: "Лофт", value: "5" },
        ]}
        items={[
          { text: "Классика", value: "1" },
          { text: "Модерн", value: "2" },
          { text: "Минимализм", value: "3" },
          { text: "Хай-тек", value: "4" },
          { text: "Лофт", value: "5" },
          { text: "Классика", value: "6 " },
          { text: "Модерн", value: "7" },
          { text: "Минимализм", value: "8" },
          { text: "Хай-тек", value: "9" },
          { text: "Лофт", value: "10" },
          { text: "Классика", value: "11" },
          { text: "Модерн", value: "12" },
          { text: "Минимализм", value: "13" },
          { text: "Хай-тек", value: "14" },
          { text: "Лофт", value: "15" },
          { text: "Классика", value: "16" },
          { text: "Модерн", value: "17" },
          { text: "Минимализм", value: "18" },
          { text: "Хай-тек", value: "19" },
          { text: "Лофт", value: "20" },
        ]}
      />
    </div>
  );
};
