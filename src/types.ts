export interface PriceHistory {
  month: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviews: number;
  dosages?: string[];
  condition?: string;
  stockCount: number;
  priceHistory?: PriceHistory[];
  prescriptionRequired?: boolean;
  medicineRecord?: any;
  inventoryRecord?: any; // To hold the full MedicineRecord
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  color: string;
}
