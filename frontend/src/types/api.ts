// Mirrors backend Read schemas exactly.
// Dates arrive as ISO strings — parse with new Date() where needed.

export interface Item {
  id: number;
  name: string;
  barcode: string | null;
  brand: string | null;
  image_url: string | null;
  category_id: number | null;
  unit: string;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Batch {
  id: number;
  item_id: number;
  quantity: number;
  expiry_date: string; // YYYY-MM-DD
  location_id: number;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface Location {
  id: number;
  name: string;
}
