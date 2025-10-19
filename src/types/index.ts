export type MenuItem = {
  id: string;
  name: string;
  price: number;
  category: string;
  subCategory: string;
  meal: string | null;
  available: boolean;
  special: boolean;
  name_lower: string;
};
