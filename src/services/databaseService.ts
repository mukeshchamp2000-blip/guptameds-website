import { Product, ProductBatch, ProductWithBatch, Order } from '../types/database';

export const getAvailableProducts = async (): Promise<ProductWithBatch[]> => {
  try {
    const res = await fetch('/api/products');
    if (!res.ok) throw new Error('Failed to fetch products');
    return await res.json();
  } catch (error) {
    console.error("Error fetching products from API, returning empty array.", error);
    return [];
  }
};

export const searchProducts = async (query: string): Promise<ProductWithBatch[]> => {
  try {
    const res = await fetch(`/api/products/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return await res.json();
  } catch (error) {
    console.error("Error searching products from API.", error);
    return [];
  }
}

export const getProductDetails = async (id: string): Promise<ProductWithBatch | null> => {
  try {
    const res = await fetch(`/api/products/${id}`);
    if (!res.ok) {
       if (res.status === 404) return null;
       throw new Error('Failed to fetch product');
    }
    return await res.json();
  } catch (error) {
    console.error("Error fetching product details.", error);
    return null;
  }
}

export const createOrder = async (order: any): Promise<void> => {
    console.warn("createOrder called in UI, but this requires backend.");
}
