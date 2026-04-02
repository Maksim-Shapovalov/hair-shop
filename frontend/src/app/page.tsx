import {
  Container,
  Filters,
  ProductCard,
  ProductsGroupList,
  Title,
  TopBar,
} from "@/components/shared";

export default function Home() {
  return (
    <>
      <Container className="mt-10">
        <Title text="Главная" size="lg" className="font-extrabold" />
      </Container>
      <TopBar />

      <Container className="mt-10 pb-14">
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Filters />
          </div>

          <div className="flex-1">
            <div className="flex flex-col gap-16">
              Список товаров
              <ProductsGroupList
                title="Волосы"
                items={[
                  {
                    id: 1,
                    name: "Каштан",
                    price: 100,
                    imageUrl:
                      "https://lovebeautyandplanet.in/cdn/shop/articles/520-x-373-An_Easy_Wavy_Hair_Routine_For_Beginners_a.jpg?v=1704775483",
                  },
                  {
                    id: 2,
                    name: "Блонд",
                    price: 100,
                    imageUrl:
                      "https://best-master.by/image/catalog/16.ottenkiblonda1.jpg",
                  },
                  {
                    id: 3,
                    name: "Рыжие",
                    price: 100,
                    imageUrl:
                      "https://s0.tchkcdn.com/g-Z_oKS7a2JvLZxAzCUo-pcg/13/602080/680x0/w/0/3ad_0e418e8a73fcbd34606be035de88532e.jpg",
                  },
                  {
                    id: 4,
                    name: "Черные",
                    price: 100,
                    imageUrl:
                      "https://avatars.mds.yandex.net/i?id=6a5314a25ea4610238f6e2f89f55e6b915669ff7-4077743-images-thumbs&n=13",
                  },
                  {
                    id: 5,
                    name: "Розовые",
                    price: 100,
                    imageUrl:
                      "https://makeup.ru/storage/articles/109340/conversions/tB5WtHwwoAGxAsQGwBqOap9L7GEQ4SzCIVs1fIWG-content_front.jpg?resized",
                  },
                ]}
                categoryId={1}
                listClassName="grid-cols-3 gap-[50px]"
              />
              {/* <ProductCard
                name="Пицца"
                price={100}
                imageUrl="https://lovebeautyandplanet.in/cdn/shop/articles/520-x-373-An_Easy_Wavy_Hair_Routine_For_Beginners_a.jpg?v=1704775483"
              /> */}
              {/* <ProductsGroupList title="Пиццы" items={[1, 2, 3, 4, 5]} />
              <ProductsGroupList title="Комбо" items={[1, 2, 3, 4, 5]} /> */}
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
