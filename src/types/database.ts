export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone_number: string | null;
  role: 'customer' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  parent_id: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  medicine_name: string;
  generic_name: string | null;
  brand_name: string | null;
  manufacturer: string | null;
  salt_composition: string | null;
  strength: string | null;
  dosage_form: string | null;
  pack_size: string | null;
  category_id: string | null;
  subcategory: string | null;
  disease_category: string | null;
  prescription_required: boolean;
  description: string | null;
  uses: string[] | null;
  benefits: string[] | null;
  dosage_information: string | null;
  side_effects: string[] | null;
  warnings: string[] | null;
  contraindications: string[] | null;
  drug_interactions: string[] | null;
  pregnancy_information: string | null;
  breastfeeding_information: string | null;
  kidney_warning: string | null;
  liver_warning: string | null;
  driving_warning: string | null;
  alcohol_warning: string | null;
  storage_information: string | null;
  ingredients: string[] | null;
  alternative_medicines: string[] | null;
  similar_products: string[] | null;
  search_keywords: string[] | null;
  seo_title: string | null;
  seo_description: string | null;
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductBatch {
  id: string;
  product_id: string;
  sku: string;
  batch_number: string;
  manufacturing_date: string | null;
  expiry_date: string | null;
  mrp: number;
  selling_price: number;
  discount_percentage: number;
  stock_quantity: number;
  minimum_order_quantity: number;
  maximum_order_quantity: number;
  supplier_name: string | null;
  supplier_invoice: string | null;
  purchase_price: number | null;
  gst_percentage: number | null;
  hsn_code: string | null;
  warehouse_location: string | null;
  availability: string;
  low_stock_threshold: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductWithBatch {
  product: Product;
  batch: ProductBatch;
}

export interface Address {
  id: string;
  user_id: string;
  name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  postal_code: string;
  is_default: boolean;
  created_at: string;
}

export interface Prescription {
  id: string;
  user_id: string;
  file_url: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected' | 'Fulfilled';
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  order_number: string;
  user_id: string;
  prescription_id: string | null;
  status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'READY_FOR_DISPATCH' | 'SHIPPED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'REFUND_PENDING' | 'REFUNDED';
  payment_method: string;
  payment_status: 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  subtotal: number;
  delivery_charge: number;
  discount: number;
  grand_total: number;
  shipping_name: string;
  shipping_phone: string;
  shipping_address: string;
  shipping_city: string;
  shipping_state: string;
  shipping_postal_code: string;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  batch_id: string;
  quantity: number;
  mrp: number;
  selling_price: number;
  total_price: number;
  created_at: string;
}

export interface OrderStatusHistory {
  id: string;
  order_id: string;
  status: string;
  notes: string | null;
  created_by: string | null;
  created_at: string;
}

export interface WebsiteSettings {
  id: string;
  setting_key: string;
  setting_value: any;
  updated_at: string;
}
