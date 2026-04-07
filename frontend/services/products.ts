import { ApiRoutes } from "./constants";
import { axiosInstance } from "./instance";

type RawSearchItem = {
  id: string;
  name: string;
  photo?: {
    fileUrl?: string;
  };
};

export type SearchResultItem = {
  id: string;
  name: string;
  imageUrl: string;
  type: "hair" | "product";
};

const mapResult = (item: RawSearchItem, type: "hair" | "product"): SearchResultItem => ({
  id: item.id,
  name: item.name,
  imageUrl: item.photo?.fileUrl ?? "",
  type,
});

const normalizeQuery = (query: string) => query.trim();

export const searchHairs = async (query: string): Promise<SearchResultItem[]> => {
  const trimmedQuery = normalizeQuery(query);

  if (!trimmedQuery) {
    return [];
  }

  const { data } = await axiosInstance.get<RawSearchItem[]>(ApiRoutes.HAIRS_SEARCH, {
    params: { query: trimmedQuery },
  });

  return (data ?? []).map((item) => mapResult(item, "hair"));
};

export const searchProducts = async (query: string): Promise<SearchResultItem[]> => {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const { data } = await axiosInstance.get<RawSearchItem[]>(ApiRoutes.PRODUCTS_SEARCH, {
    params: { query: trimmedQuery },
  });

  return (data ?? []).map((item) => mapResult(item, "product"));
};
