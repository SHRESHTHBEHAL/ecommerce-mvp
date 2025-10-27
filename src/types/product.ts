export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock: number;
  featured: boolean;
}

export interface CreateProductInput {
  name: string;
  slug: string;
  price: number;
  description: string;
  image: string;
  category: string;
  stock?: number;
  featured?: boolean;
}

export interface UpdateProductInput {
  name?: string;
  slug?: string;
  price?: number;
  description?: string;
  image?: string;
  category?: string;
  stock?: number;
  featured?: boolean;
}
