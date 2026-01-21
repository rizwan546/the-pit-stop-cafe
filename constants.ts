
import { MenuItem, Category } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // 2.1 Coffee & Espresso Drinks
  { id: 'c1', name: 'Espresso', category: Category.COFFEE, size: '30 ml', ingredients: '100% Arabica beans', price: 250, notes: 'Single shot' },
  { id: 'c2', name: 'Double Espresso', category: Category.COFFEE, size: '60 ml', ingredients: '100% Arabica beans', price: 400, notes: 'Double shot' },
  { id: 'c3', name: 'Latte', category: Category.COFFEE, size: '250 ml', ingredients: 'Espresso + Steamed Milk', price: 450, notes: 'Microfoam on top' },
  { id: 'c4', name: 'Cappuccino', category: Category.COFFEE, size: '200 ml', ingredients: 'Espresso + Milk Foam', price: 450, notes: 'Classic foam' },
  { id: 'c5', name: 'Flat White', category: Category.COFFEE, size: '180 ml', ingredients: 'Double Espresso + Microfoam', price: 500, notes: 'Smooth & velvety' },
  { id: 'c6', name: 'Mocha', category: Category.COFFEE, size: '250 ml', ingredients: 'Espresso + Chocolate Syrup + Milk', price: 550, notes: 'Optional whipped cream' },
  { id: 'c7', name: 'Macchiato', category: Category.COFFEE, size: '60 ml', ingredients: 'Espresso + Milk Foam', price: 350, notes: 'Short & strong' },
  { id: 'c8', name: 'Cortado', category: Category.COFFEE, size: '100 ml', ingredients: 'Espresso + Equal Milk', price: 400, notes: 'Balanced strength' },
  { id: 'c9', name: 'Iced Latte', category: Category.COFFEE, size: '300 ml', ingredients: 'Espresso + Milk + Ice', price: 500, notes: 'Cold beverage' },
  { id: 'c10', name: 'Cold Brew', category: Category.COFFEE, size: '300 ml', ingredients: 'Coarse ground coffee + Cold Water', price: 550, notes: 'Steeped 12 hrs' },
  { id: 'c11', name: 'Caramel Latte', category: Category.COFFEE, size: '250 ml', ingredients: 'Espresso + Milk + Caramel Syrup', price: 550, notes: 'Sweet & creamy' },

  // 2.2 Tea & Other Beverages
  { id: 't1', name: 'Classic Black Tea', category: Category.TEA, size: '200 ml', ingredients: 'Tea leaves + Water + Sugar', price: 200, notes: 'Traditional' },
  { id: 't2', name: 'Green Tea', category: Category.TEA, size: '200 ml', ingredients: 'Green Tea Leaves', price: 250, notes: 'Health boost' },
  { id: 't3', name: 'Masala Chai', category: Category.TEA, size: '250 ml', ingredients: 'Black Tea + Spices + Milk', price: 300, notes: 'Spiced Karachi style' },
  { id: 't4', name: 'Lemon Tea', category: Category.TEA, size: '250 ml', ingredients: 'Tea + Lemon + Sugar', price: 250, notes: 'Refreshing' },
  { id: 't5', name: 'Iced Tea', category: Category.TEA, size: '300 ml', ingredients: 'Tea + Ice + Lemon', price: 350, notes: 'Cold beverage' },
  { id: 't6', name: 'Fresh Lemonade', category: Category.TEA, size: '300 ml', ingredients: 'Lemon Juice + Sugar + Water', price: 300, notes: 'Refreshing' },
  { id: 't7', name: 'Hot Chocolate', category: Category.TEA, size: '250 ml', ingredients: 'Cocoa + Milk + Sugar', price: 400, notes: 'Kids favorite' },
  { id: 't8', name: 'Matcha Latte', category: Category.TEA, size: '250 ml', ingredients: 'Matcha Powder + Milk', price: 550, notes: 'Healthy & trendy' },
  { id: 't9', name: 'Smoothies', category: Category.TEA, size: '300 ml', ingredients: 'Banana / Mango / Strawberry + Yogurt', price: 550, notes: 'Seasonal fruits' },

  // 2.3 Bakery Items
  { id: 'b1', name: 'Croissant', category: Category.BAKERY, portion: '1 pc', ingredients: 'Butter, Flour, Yeast', price: 250, notes: 'Flaky & buttery' },
  { id: 'b2', name: 'Chocolate Croissant', category: Category.BAKERY, portion: '1 pc', ingredients: 'Chocolate, Butter, Flour', price: 300, notes: 'Sweet filling' },
  { id: 'b3', name: 'Muffins', category: Category.BAKERY, portion: '1 pc', ingredients: 'Flour, Eggs, Butter, Chocolate/Blueberry', price: 250, notes: 'Soft & fresh' },
  { id: 'b4', name: 'Danish Pastry', category: Category.BAKERY, portion: '1 pc', ingredients: 'Cream Cheese, Fruit', price: 300, notes: 'Sweet topping' },
  { id: 'b5', name: 'Brownie', category: Category.BAKERY, portion: '100 g', ingredients: 'Cocoa, Butter, Sugar, Eggs', price: 300, notes: 'Rich & chocolaty' },
  { id: 'b6', name: 'Cake Slice', category: Category.BAKERY, portion: '100 g', ingredients: 'Sponge Cake + Frosting', price: 350, notes: 'Chocolate / Vanilla / Red Velvet' },
  { id: 'b7', name: 'Bun Kebab', category: Category.BAKERY, portion: '1 pc', ingredients: 'Bun, Minced Meat, Egg, Sauce', price: 400, notes: 'Popular local snack' },

  // 2.4 Sandwiches & Wraps
  { id: 's1', name: 'Club Sandwich', category: Category.SANDWICHES, portion: '1 pc', ingredients: 'Chicken, Egg, Lettuce, Tomato, Mayo', price: 500, notes: 'Toasted' },
  { id: 's2', name: 'Veggie Sandwich', category: Category.SANDWICHES, portion: '1 pc', ingredients: 'Lettuce, Tomato, Cucumber, Cheese', price: 400, notes: 'Fresh & light' },
  { id: 's3', name: 'Chicken Wrap', category: Category.SANDWICHES, portion: '1 pc', ingredients: 'Chicken, Lettuce, Mayo, Tortilla', price: 450, notes: 'Grilled' },
  { id: 's4', name: 'Beef Wrap', category: Category.SANDWICHES, portion: '1 pc', ingredients: 'Minced Beef, Lettuce, Cheese', price: 500, notes: 'Hot & filling' },
  { id: 's5', name: 'Breakfast Sandwich', category: Category.SANDWICHES, portion: '1 pc', ingredients: 'Egg, Cheese, Sausage', price: 400, notes: 'Morning favorite' },

  // 2.5 Combo Meals / Breakfast Sets
  { id: 'cb1', name: 'Breakfast Set', category: Category.COMBOS, ingredients: '1 Bun Kebab + Tea / Coffee + Juice', price: 700, notes: 'Popular morning set' },
  { id: 'cb2', name: 'Lunch Set', category: Category.COMBOS, ingredients: 'Sandwich + Drink + Side Salad', price: 900, notes: 'Quick lunch option' },
  { id: 'cb3', name: 'High Tea Set', category: Category.COMBOS, ingredients: '2 Pastries + 1 Cake Slice + Tea / Coffee', price: 1200, notes: 'Elegant snack' },

  // 2.6 Dessert & Sweet Treats
  { id: 'd1', name: 'Chocolate Cake', category: Category.DESSERTS, portion: '100 g', ingredients: 'Cocoa, Butter, Sugar', price: 400, notes: 'Rich & moist' },
  { id: 'd2', name: 'Red Velvet Cake', category: Category.DESSERTS, portion: '100 g', ingredients: 'Cocoa, Cream Cheese Frosting', price: 450, notes: 'Velvety' },
  { id: 'd3', name: 'Cheesecake', category: Category.DESSERTS, portion: '100 g', ingredients: 'Cream Cheese, Sugar, Biscuit Base', price: 500, notes: 'Smooth texture' },
  { id: 'd4', name: 'Brownie Sundae', category: Category.DESSERTS, portion: '150 g', ingredients: 'Brownie + Ice Cream + Chocolate Sauce', price: 550, notes: 'Special treat' },
  { id: 'd5', name: 'Cookies', category: Category.DESSERTS, portion: '1 pc', ingredients: 'Flour, Butter, Chocolate Chips', price: 150, notes: 'Fresh baked' },

  // 3. Seasonal Menu - Winter Specials
  { id: 'sw1', name: 'Winter Spice Latte', category: Category.SEASONAL, size: '250 ml', ingredients: 'Espresso + Steamed Milk + Cinnamon + Nutmeg', price: 550, notes: 'Winter Special' },
  { id: 'sw2', name: 'Hot Chocolate Deluxe', category: Category.SEASONAL, size: '250 ml', ingredients: 'Cocoa + Milk + Whipped Cream + Marshmallows', price: 450, notes: 'Winter Special' },
  { id: 'sw3', name: 'Gingerbread Muffin', category: Category.SEASONAL, portion: '1 pc', ingredients: 'Flour, Butter, Ginger, Spices', price: 300, notes: 'Winter Special' },
  { id: 'sw4', name: 'Pumpkin Spice Latte', category: Category.SEASONAL, size: '250 ml', ingredients: 'Espresso + Pumpkin Syrup + Milk', price: 550, notes: 'Winter Special' },
  { id: 'sw5', name: 'Apple Cinnamon Tart', category: Category.SEASONAL, portion: '100 g', ingredients: 'Apples, Cinnamon, Pastry Base', price: 400, notes: 'Winter Special' },

  // 3. Seasonal Menu - Summer Specials
  { id: 'ss1', name: 'Iced Nitro Latte', category: Category.SEASONAL, size: '300 ml', ingredients: 'Cold Brew + Ice + Milk', price: 600, notes: 'Summer Special' },
  { id: 'ss2', name: 'Mango Smoothie', category: Category.SEASONAL, size: '300 ml', ingredients: 'Mango + Yogurt + Ice', price: 550, notes: 'Summer Special' },
  { id: 'ss3', name: 'Lemon Mint Cooler', category: Category.SEASONAL, size: '300 ml', ingredients: 'Lemon, Mint, Sugar, Water', price: 350, notes: 'Summer Special' },
  { id: 'ss4', name: 'Summer Berry Tart', category: Category.SEASONAL, portion: '100 g', ingredients: 'Berries, Pastry Base, Cream', price: 450, notes: 'Summer Special' },
  { id: 'ss5', name: 'Cold Brew Float', category: Category.SEASONAL, size: '300 ml', ingredients: 'Cold Brew + Ice Cream + Chocolate Drizzle', price: 650, notes: 'Summer Special' },
];
