export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  description?: string;
  categoryId?: number;
};

export const products: Product[] = [];
