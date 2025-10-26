import { MenuItem } from '@/types/menu';

export const menuItems: MenuItem[] = [
  // Main Dishes
  {
    id: 'main-1',
    category: 'Main Dish',
    item: 'Fried Rice',
    description: 'Rice, mixed vegetables, eggs',
    availability: 'Both',
    allergens: ['Non-vegan']
  },
  {
    id: 'main-2',
    category: 'Main Dish',
    item: 'Chicken Wings',
    description: 'Fried chicken wings',
    availability: 'Both',
    allergens: ['Non-vegan']
  },
  {
    id: 'main-3',
    category: 'Main Dish',
    item: 'Pasta',
    description: 'Pasta, tomato marinara sauce',
    availability: 'Business Class',
    allergens: ['Gluten']
  },
  {
    id: 'main-4',
    category: 'Main Dish',
    item: 'Stir Fry Beef with Vegetables',
    description: 'Sliced beef, assorted vegetables, soy-based sauce',
    availability: 'First Class Only',
    allergens: ['Dairy', 'Soy', 'Non-vegan']
  },
  
  // Soups
  {
    id: 'soup-1',
    category: 'Soup',
    item: 'Broccoli Cream Soup',
    description: 'Broccoli, cream, seasoning',
    availability: 'Both',
    allergens: ['Dairy']
  },
  {
    id: 'soup-2',
    category: 'Soup',
    item: 'Korean Pumpkin Soup',
    description: 'Korean pumpkin (hobak), cream, seasoning',
    availability: 'Both',
    allergens: ['Dairy']
  },
  
  // Snacks & Appetizers
  {
    id: 'snack-1',
    category: 'Snack & Appetizer',
    item: 'Cheese & Crackers',
    description: 'Cheddar, Gouda, Pepper Jack cheeses, crackers',
    availability: 'First Class Only',
    allergens: ['Dairy', 'Gluten']
  },
  {
    id: 'snack-2',
    category: 'Snack & Appetizer',
    item: 'Black Olives',
    description: 'Black olives (served with cheese & crackers)',
    availability: 'First Class Only',
    allergens: ['Dairy', 'Gluten']
  },
  
  // Instant Noodles
  {
    id: 'noodles-1',
    category: 'Instant Noodles',
    item: 'Shin Ramyun',
    description: 'Wheat noodles, beef',
    availability: 'Both',
    allergens: ['Non-vegan', 'Gluten']
  },
  {
    id: 'noodles-2',
    category: 'Instant Noodles',
    item: 'Udon Noodles',
    description: 'Instant udon noodle cup',
    availability: 'Both',
    allergens: ['Gluten']
  },
  
  // Fruit & Salad
  {
    id: 'fruit-1',
    category: 'Fruit & Salad',
    item: 'Mixed Fruits',
    description: 'Grapes, watermelon, orange, honeydew, cantaloupe, pineapple',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'salad-1',
    category: 'Fruit & Salad',
    item: 'Spring Mix Salad',
    description: 'Carrots, celery, cherry tomatoes, beets, ranch dressing',
    availability: 'Both',
    allergens: ['Dairy']
  },
  
  // Sandwiches
  {
    id: 'sandwich-1',
    category: 'Sandwich',
    item: 'Ham & Cheddar Cheese Sandwich',
    description: 'Ham, cheddar cheese, sandwich bread',
    availability: 'Both',
    allergens: ['Non-vegan', 'Dairy']
  },
  {
    id: 'sandwich-2',
    category: 'Sandwich',
    item: 'Roast Beef Sandwich',
    description: 'Roast beef, onions, peppers, sandwich bread',
    availability: 'Both',
    allergens: ['Non-vegan']
  },
  {
    id: 'sandwich-3',
    category: 'Sandwich',
    item: 'Egg Salad Sandwich',
    description: 'Egg, mayonnaise, seasoning, sandwich bread',
    availability: 'Both',
    allergens: ['Dairy', 'Gluten']
  },
  
  // Soft Drinks
  {
    id: 'soft-1',
    category: 'Beverage - Soft Drinks',
    item: 'Coke',
    description: 'Carbonated cola drink',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'soft-2',
    category: 'Beverage - Soft Drinks',
    item: 'Diet Coke',
    description: 'Carbonated diet cola drink',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'soft-3',
    category: 'Beverage - Soft Drinks',
    item: 'Sprite',
    description: 'Carbonated lemon-lime drink',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'soft-4',
    category: 'Beverage - Soft Drinks',
    item: 'Ginger Ale',
    description: 'Carbonated ginger flavored drink',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'soft-5',
    category: 'Beverage - Soft Drinks',
    item: 'Seltzer Water',
    description: 'Carbonated water',
    availability: 'Both',
    allergens: []
  },
  
  // Juices
  {
    id: 'juice-1',
    category: 'Beverage - Juice',
    item: 'Apple Juice',
    description: 'Fresh apple juice',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'juice-2',
    category: 'Beverage - Juice',
    item: 'Orange Juice',
    description: 'Fresh orange juice',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'juice-3',
    category: 'Beverage - Juice',
    item: 'Tomato Juice',
    description: 'Fresh tomato juice',
    availability: 'Both',
    allergens: []
  },
  
  // Other Beverages
  {
    id: 'bev-1',
    category: 'Beverage - Other',
    item: 'Tonic Water',
    description: 'Carbonated tonic water',
    availability: 'Both',
    allergens: []
  },
  
  // Alcohol - Liquor
  {
    id: 'liquor-1',
    category: 'Alcohol',
    item: 'Red Wine',
    description: 'Premium red wine',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-2',
    category: 'Alcohol',
    item: 'White Wine',
    description: 'Premium white wine',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-3',
    category: 'Alcohol',
    item: 'Champagne',
    description: 'Premium champagne',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-4',
    category: 'Alcohol',
    item: 'Whiskey',
    description: 'Premium whiskey',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-5',
    category: 'Alcohol',
    item: 'Vodka',
    description: 'Premium vodka',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-6',
    category: 'Alcohol',
    item: 'Gin',
    description: 'Premium gin',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-7',
    category: 'Alcohol',
    item: 'Tequila',
    description: 'Premium tequila',
    availability: 'Both',
    allergens: []
  },
  {
    id: 'liquor-8',
    category: 'Alcohol',
    item: 'Rum',
    description: 'Premium rum',
    availability: 'Both',
    allergens: []
  },
  
  // Alcohol - Beers
  {
    id: 'beer-1',
    category: 'Alcohol',
    item: 'Goose Island IPA',
    description: 'Craft IPA beer',
    availability: 'First Class Only',
    allergens: ['Gluten']
  },
  {
    id: 'beer-2',
    category: 'Alcohol',
    item: 'Guinness',
    description: 'Irish stout',
    availability: 'First Class Only',
    allergens: ['Gluten']
  },
  {
    id: 'beer-3',
    category: 'Alcohol',
    item: 'Heineken',
    description: 'Premium lager',
    availability: 'Both',
    allergens: ['Gluten']
  },
  {
    id: 'beer-4',
    category: 'Alcohol',
    item: 'Coors Light',
    description: 'Light beer',
    availability: 'Business Class',
    allergens: ['Gluten']
  },
];
