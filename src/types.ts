/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DietaryTag = 'Healthy' | 'Vegetarian' | 'High Protein' | 'Gluten Free' | 'Vegan Safe' | 'Halal' | 'Spicy';

export type Allergy = 'Nuts' | 'Dairy' | 'Gluten' | 'Seafood' | 'Egg' | 'Soy';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  image: string;
  calories: number;
  protein: number;
  allergies: Allergy[];
  tags: DietaryTag[];
  isPopular?: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  banner: string;
  logo: string;
  deliveryTime: string;
  rating: number;
  dietaryTags: DietaryTag[];
  menu: MenuItem[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  avatar?: string;
  savedAllergies: Allergy[];
  dietaryPreference: DietaryTag[];
}

export interface Order {
  id: string;
  date: string;
  restaurantId: string;
  restaurantName: string;
  mealId: string;
  mealName: string;
  customizations: Record<string, string>;
  quantity: number;
  price: number;
  status: 'upcoming' | 'delivered' | 'cancelled';
  rating?: number;
  comment?: string;
}
