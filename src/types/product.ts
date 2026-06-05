export interface ProductPrice {
  regularPrice: number | null;
  regularPriceNote: string;
  subscriptionPrice: number | null;
  subscriptionNote: string;
  firstOrderDiscount: string | null;
}

export interface Product {
  id: number;
  rank: number;
  category: string;
  productName: string;
  brand: string;
  manufacturer: string;
  officialUrl: string;
  price: ProductPrice;
  keyIngredients: string[];
  features: string[];
  rating: number;
  reviewSummary: string;
  subscriptionRestriction: string;
  dosage: string;
  certification: string;
  pros: string[];
  cons: string[];
}
