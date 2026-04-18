import { ApiRoutes } from "./constants";
import { axiosInstance } from "./instance";

type RawSearchItem = {
  id: string;
  name: string;
  photo?: {
    fileUrl?: string;
  };
  category?: {
    id?: string;
    name: string;
  };
  price: number;
  description?: string;
  photos?: {
    fileUrl: string;
    isMainPic?: boolean;
  }[];
};

export type SearchResultItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: "hair" | "product";
};

export type ProductCategoryRef = {
  id: string;
  name: string;
};

export type AllProductsResultItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: "product";
  category?: ProductCategoryRef;
  price: number;
  description: string;
  photos: {
    fileUrl: string;
  }[];
};

/** Товары, сгруппированные по категории: категории по алфавиту, внутри — товары по алфавиту. */
export type ProductCategoryGroup = {
  category: ProductCategoryRef;
  items: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
    description?: string;
  }[];
};

export function groupProductsByCategory(
  products: AllProductsResultItem[],
): ProductCategoryGroup[] {
  const map = new Map<
    string,
    { category: ProductCategoryRef; items: AllProductsResultItem[] }
  >();

  for (const p of products) {
    const raw = p.category;
    const name = String(raw?.name ?? "Без категории");
    const id =
      raw?.id != null && String(raw.id).trim().length > 0
        ? String(raw.id)
        : `__name__:${name}`;

    if (!map.has(id)) {
      map.set(id, { category: { id, name }, items: [] });
    }
    map.get(id)!.items.push(p);
  }

  for (const g of map.values()) {
    g.items.sort((a, b) =>
      a.name.localeCompare(b.name, "ru", { sensitivity: "base" }),
    );
  }

  return [...map.values()]
    .sort((a, b) =>
      a.category.name.localeCompare(b.category.name, "ru", {
        sensitivity: "base",
      }),
    )
    .map((g) => ({
      category: g.category,
      items: g.items.map((i) => ({
        id: i.id,
        name: i.name,
        price: Number(i.price),
        imageUrl: i.imageUrl,
        description: i.description,
      })),
    }));
}

const mapResult = (
  item: RawSearchItem,
  type: "hair" | "product",
): SearchResultItem => ({
  id: item.id,
  name: item.name,
  imageUrl: item.photo?.fileUrl ?? "",
  type,
});

const mapAllProductsResult = (item: RawSearchItem): AllProductsResultItem => {
  const photos = item.photos ?? [];
  /** Список с API: `photo` (поиск), у GET /products/:id — только `photos`. */
  const imageUrl =
    item.photo?.fileUrl ??
    photos.find((p) => p.isMainPic)?.fileUrl ??
    photos[0]?.fileUrl ??
    "";
  return {
    id: item.id,
    name: item.name,
    imageUrl,
    type: "product",
    category: item.category
      ? {
          id: item.category.id ?? "",
          name: item.category.name,
        }
      : undefined,
    price: item.price,
    description: item.description ?? "",
    photos,
  };
};

/** Главное фото и `photos`, порядок: основное, затем остальные. */
export function collectProductImageUrls(product: AllProductsResultItem): string[] {
  const urls: string[] = [];
  // const seen = new Set<string>();
  const add = (u: string | undefined) => {
    const s = u?.trim();
    if (!s) return;
    // if (seen.has(s)) return;
    // seen.add(s);
    urls.push(s);
  };
  add(product.imageUrl);
  for (const p of product.photos ?? []) {
    add(p.fileUrl);
  }
  return urls;
}

const normalizeQuery = (query: string) => query.trim();

export const searchHairs = async (
  query: string,
): Promise<SearchResultItem[]> => {
  const trimmedQuery = normalizeQuery(query);

  if (!trimmedQuery) {
    return [];
  }

  const { data } = await axiosInstance.get<RawSearchItem[]>(
    ApiRoutes.HAIRS_SEARCH,
    {
      params: { query: trimmedQuery },
    },
  );

  return (data ?? []).map((item) => mapResult(item, "hair"));
};

export const searchProducts = async (
  query: string,
): Promise<SearchResultItem[]> => {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const { data } = await axiosInstance.get<RawSearchItem[]>(
    ApiRoutes.PRODUCTS_SEARCH,
    {
      params: { query: trimmedQuery },
    },
  );

  return (data ?? []).map((item) => mapResult(item, "product"));
};

export const searchAllProducts = async (): Promise<AllProductsResultItem[]> => {
  const { data } = await axiosInstance.get<RawSearchItem[]>(
    ApiRoutes.PRODUCTS_SEARCH,
  );

  return (data ?? []).map((item) => mapAllProductsResult(item));
};

export const getProductById = async (
  id: string,
): Promise<AllProductsResultItem> => {
  // Путь без ведущего «/», чтобы baseURL вида .../api склеивался в .../api/products/:id
  const { data } = await axiosInstance.get<RawSearchItem>(
    `products/${id}`,
  );
  return mapAllProductsResult(data ?? {});
};
