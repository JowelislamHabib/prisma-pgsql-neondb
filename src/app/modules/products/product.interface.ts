export interface IProductPayload {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  image?: string;
  categoryId: string;
}

export interface IProductUpdatePayload {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  image?: string;
  categoryId?: string;
}
