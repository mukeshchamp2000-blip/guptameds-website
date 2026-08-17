import { ProductWithBatch } from '../types/database';
import { Product } from '../types';

export function mapProductWithInventoryToProduct(item: ProductWithBatch): Product {
  const { product, batch } = item;
  
  return {
    id: product.id,
    name: product.medicine_name,
    brand: product.brand_name || product.manufacturer || '',
    image: product.image_url || 'https://images.unsplash.com/photo-1584308666744-24d5e4a7732a?auto=format&fit=crop&w=400&q=80',
    price: batch.selling_price || 0,
    originalPrice: batch.mrp || undefined,
    discount: batch.discount_percentage ? `${batch.discount_percentage}%` : undefined,
    rating: 0,
    reviews: 0,
    dosages: product.strength ? [product.strength] : undefined,
    condition: product.category_id || undefined,
    stockCount: batch.stock_quantity || 0,
    prescriptionRequired: product.prescription_required,
    medicineRecord: product,
    inventoryRecord: batch
  };
}
