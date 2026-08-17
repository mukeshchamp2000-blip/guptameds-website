export interface MedicineFAQ {
  question: string;
  answer: string;
}

export interface MedicineSEO {
  url: string;
  title: string;
  description: string;
}

export interface MedicineInventory {
  stock: number;
  availability: string;
  minimum_order: number;
  maximum_order: number;
}

export interface MedicinePricing {
  mrp: number;
  selling_price: number;
  discount_percentage: number;
}

export interface MedicineShipping {
  weight: string;
  delivery_type: string;
}

export interface MedicineRating {
  average: number;
  review_count: number;
}

export interface MedicineRecord {
  product_id: string;
  sku: string;
  medicine_name: string;
  generic_name: string;
  brand_name: string;
  manufacturer: string;
  salt_composition: string;
  strength: string;
  dosage_form: string;
  pack_size: string;
  category: string;
  subcategory: string;
  disease_category: string;
  prescription_required: string;
  description: string;
  uses: string[];
  benefits: string[];
  dosage: string;
  side_effects: string[];
  warnings: string[];
  contraindications: string[];
  drug_interactions: string[];
  pregnancy: string;
  breastfeeding: string;
  kidney_warning: string;
  liver_warning: string;
  driving_warning: string;
  alcohol_warning: string;
  storage: string;
  ingredients: string[];
  alternative_medicines: string[];
  similar_products: string[];
  search_keywords: string[];
  faq: MedicineFAQ[];
  seo: MedicineSEO;
  inventory: MedicineInventory;
  pricing: MedicinePricing;
  shipping: MedicineShipping;
  rating: MedicineRating;
  image_url: string;
  gallery: string[];
  thumbnail: string;
  alt_text: string;
  gst?: string;
  hsn?: string;
  batch_number?: string;
  expiry_date?: string;
  is_featured?: boolean;
  is_bestseller?: boolean;
  is_trending?: boolean;
}
