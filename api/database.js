const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// Create database file
const db = new sqlite3.Database(path.join(__dirname, "recipes.db"), (err) => {
  if (err) {
    console.error("Database connection error:", err);
  } else {
    console.log("Connected to SQLite database");
  }
});

// Create table
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS recipes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      ingredients TEXT,
      instructions TEXT,
      category TEXT,
      prep_time INTEGER,
      servings INTEGER,
      rating REAL
    )
  `);

  // Insert sample data
  const stmt = db.prepare(`
    INSERT INTO recipes 
    (title, description, ingredients, instructions, category, prep_time, servings, rating)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const recipes = [
    ["Spaghetti Bolognese", "Classic Italian pasta dish", "pasta, beef, tomato", "Cook pasta, add sauce", "Dinner", 30, 4, 4.5],
    ["Chicken Curry", "Spicy chicken curry", "chicken, curry powder", "Cook chicken, add spices", "Dinner", 40, 4, 4.7],
    ["Pancakes", "Fluffy breakfast pancakes", "flour, milk, eggs", "Mix & fry", "Breakfast", 15, 2, 4.3],
    ["Omelette", "Simple egg omelette", "eggs, salt, butter", "Beat eggs & cook", "Breakfast", 10, 1, 4.2],
    ["Salad", "Fresh vegetable salad", "lettuce, tomato", "Mix all", "Lunch", 10, 2, 4.0],
    ["Fried Rice", "Quick fried rice", "rice, veggies, soy sauce", "Stir fry", "Lunch", 20, 3, 4.4],
    ["Grilled Cheese", "Toasted cheese sandwich", "bread, cheese", "Grill sandwich", "Snack", 10, 1, 4.1],
    ["Burger", "Juicy beef burger", "beef, bun, lettuce", "Grill & assemble", "Dinner", 25, 2, 4.6],
    ["Pizza", "Homemade pizza", "dough, cheese, tomato", "Bake pizza", "Dinner", 45, 4, 4.8],
    ["Soup", "Warm vegetable soup", "veggies, water", "Boil ingredients", "Dinner", 30, 3, 4.2],
    ["Smoothie", "Fruit smoothie", "banana, milk", "Blend all", "Drink", 5, 1, 4.5],
    ["Sandwich", "Simple sandwich", "bread, ham", "Assemble", "Snack", 5, 1, 4.0],
    ["Pasta Alfredo", "Creamy pasta", "pasta, cream", "Cook & mix", "Dinner", 25, 3, 4.6],
    ["Steak", "Grilled steak", "beef, salt", "Grill meat", "Dinner", 35, 2, 4.7],
    ["Tacos", "Mexican tacos", "tortilla, beef", "Fill & serve", "Dinner", 20, 3, 4.4],
    ["Sushi", "Japanese sushi rolls", "rice, fish", "Roll sushi", "Lunch", 50, 2, 4.8],
    ["Noodles", "Stir-fried noodles", "noodles, veggies", "Cook & stir fry", "Dinner", 20, 3, 4.3],
    ["Ice Cream", "Vanilla ice cream", "milk, sugar", "Freeze mix", "Dessert", 60, 4, 4.9],
    ["Cake", "Chocolate cake", "flour, cocoa", "Bake cake", "Dessert", 50, 6, 4.7],
    ["Cookies", "Crunchy cookies", "flour, sugar", "Bake cookies", "Dessert", 30, 5, 4.6]
  ];

  recipes.forEach(recipe => stmt.run(recipe));

  stmt.finalize();
});

module.exports = db;