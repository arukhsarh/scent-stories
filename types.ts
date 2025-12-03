export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  notes: string[];
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface RecommendationResponse {
  recommendedProductId: string;
  story: string;
}
