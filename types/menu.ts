export type Availability = 'Both' | 'First Class Only' | 'Business Class';

export type Allergen = 
  | 'Dairy' 
  | 'Gluten' 
  | 'Soy' 
  | 'Non-vegan'
  | '';

export type Category = 
  | 'Main Dish'
  | 'Soup'
  | 'Snack & Appetizer'
  | 'Instant Noodles'
  | 'Fruit & Salad'
  | 'Sandwich'
  | 'Beverage - Soft Drinks'
  | 'Beverage - Juice'
  | 'Beverage - Other'
  | 'Alcohol';

export interface MenuItem {
  id: string;
  category: Category;
  item: string;
  description: string;
  availability: Availability;
  allergens: Allergen[];
}

export interface UserPreferences {
  allergens: Allergen[];
  includeAlcohol: boolean;
  cabinClass: 'First Class' | 'Business Class';
}
