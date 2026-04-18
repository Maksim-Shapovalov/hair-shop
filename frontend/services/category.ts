import { ApiRoutes } from "./constants";
import { axiosInstance } from "./instance";
import { ProductCategoryGroup } from "./products";

export type category = {
  id: string;
  name: string;
};

export const searchAllCategories = async (): Promise<category[]> => {
  const { data } = await axiosInstance.get<category[]>(
    ApiRoutes.CATEGORIES_SEARCH,
  );
  return data;
};
