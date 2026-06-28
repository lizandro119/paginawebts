export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  images: string[];
  category: string;
  features: string[];
  price: number;
}

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export interface PaymentMethod {
  name: string;
  description: string;
  iconName: string;
  color: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}
