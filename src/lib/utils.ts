import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import {
  Utensils,
  Flame,
  CupSoda,
  Cookie,
  Salad,
  IceCream,
  Soup,
  Beef,
  LucideIcon,
  ShoppingBasket
} from 'lucide-react';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getCategoryIcon(category: string): LucideIcon {
  switch (category) {
    case 'South Indian':
      return Utensils;
    case 'Chinese':
      return Flame;
    case 'Beverages':
      return CupSoda;
    case 'North Indian':
      return Beef;
    case 'Chaat Items':
      return Salad;
    case 'Desserts':
      return IceCream;
    case 'Thalis':
      return Soup;
    default:
      return ShoppingBasket;
  }
}
