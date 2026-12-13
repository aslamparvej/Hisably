export interface CategoryPayload {
  name: string;
  description: string;
  parentCategoryId?: string;
  color: string;
}

export interface Category {
  _id: string,
  storeId: string;
  name: string;
  slug: string;
  description: string;
  parentCategory: string;
  isActive: boolean;
  color: string;
  productCount?: number;
}
