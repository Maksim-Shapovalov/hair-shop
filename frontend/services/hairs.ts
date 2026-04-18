import { ApiRoutes } from "./constants";
import { axiosInstance } from "./instance";

type RawSearchItem = {
  id: string;
  name: string;
  photo?: {
    fileUrl?: string;
  };
  color: string;
  shade: string;
  baseColor: string;
  price: number;
  description?: string;
  photos?: {
    fileUrl: string;
  }[];
};

export type AllHairsResultItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: "hair";
  price: number;
  description: string;
  color: string;
  shade: string;
  baseColor: string;
  photos: {
    fileUrl: string;
  }[];
};

export const searchAllHairs = async (): Promise<AllHairsResultItem[]> => {
  const { data } = await axiosInstance.get<RawSearchItem[]>(
    ApiRoutes.HAIRS_SEARCH,
  );

  return (data ?? []).map((item) => mapAllHairsResult(item));
};

/** Порядок секций на главной: тёмные → средние → светлые → цветные (как в BaseColor на бэкенде). */
const BASE_COLOR_ORDER = ["dark", "medium", "light", "colored"] as const;

const BASE_COLOR_LABELS: Record<string, string> = {
  dark: "Тёмные",
  medium: "Средние",
  light: "Светлые",
  colored: "Цветные",
};

export type HairsByBaseColorGroup = {
  baseColor: string;
  title: string;
  items: {
    id: string;
    name: string;
    price: number;
    imageUrl?: string;
    description?: string;
  }[];
};

export function groupHairsByBaseColor(
  hairs: AllHairsResultItem[],
): HairsByBaseColorGroup[] {
  const map = new Map<string, AllHairsResultItem[]>();

  for (const h of hairs) {
    const key = (h.baseColor ?? "").trim().toLowerCase() || "unknown";
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(h);
  }

  for (const items of map.values()) {
    items.sort((a, b) =>
      a.name.localeCompare(b.name, "ru", { sensitivity: "base" }),
    );
  }

  const orderIndex = (bc: string) => {
    const idx = (BASE_COLOR_ORDER as readonly string[]).indexOf(bc);
    return idx === -1 ? 999 : idx;
  };

  return [...map.entries()]
    .sort(([a], [b]) => orderIndex(a) - orderIndex(b))
    .map(([baseColor, items]) => ({
      baseColor,
      title: BASE_COLOR_LABELS[baseColor] ?? baseColor,
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        price: Number(i.price),
        imageUrl: i.imageUrl,
        description: i.description,
      })),
    }));
}

export const getHairById = async (id: string): Promise<AllHairsResultItem> => {
  const { data } = await axiosInstance.get<RawSearchItem>(`hairs/${id}`);
  return mapAllHairsResult(data ?? {});
};

const mapAllHairsResult = (item: RawSearchItem): AllHairsResultItem => ({
  id: item.id,
  name: item.name,
  imageUrl: item.photo?.fileUrl ?? "",
  type: "hair",
  price: item.price,
  description: item.description ?? "",
  photos: item.photos ?? [],
  color: item.color,
  shade: item.shade,
  baseColor: item.baseColor,
});

export function collectHairImageUrls(hair: AllHairsResultItem): string[] {
  const urls: string[] = [];
  const add = (u: string | undefined) => {
    const s = u?.trim();
    if (!s) return;
    urls.push(s);
  };
  add(hair.imageUrl);
  return urls;
}
