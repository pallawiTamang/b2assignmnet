const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'recipes.db'));

const recipes = [
    {
        title: 'Classic Margherita Pizza',
        description: 'A traditional Italian pizza with fresh tomatoes, mozzarella and basil.',
        ingredients: 'Pizza dough, tomato sauce, fresh mozzarella, basil leaves, olive oil, salt',
        instructions: '1. Preheat oven to 250°C. 2. Roll out dough. 3. Spread tomato sauce. 4. Add mozzarella. 5. Bake 10-12 mins. 6. Top with fresh basil.',
        category: 'Italian',
        prep_time: 20,
        servings: 4,
        rating: 4.8
    },
    {
        title: 'Spaghetti Carbonara',
        description: 'Creamy Roman pasta with eggs, pancetta and parmesan.',
        ingredients: 'Spaghetti, pancetta, eggs, parmesan, black pepper, salt',
        instructions: '1. Cook spaghetti. 2. Fry pancetta. 3. Mix eggs and parmesan. 4. Combine pasta with pancetta. 5. Add egg mixture off heat. 6. Season with pepper.',
        category: 'Italian',
        prep_time: 25,
        servings: 2,
        rating: 4.7
    },
    {
        title: 'Chicken Tikka Masala',
        description: 'Tender chicken in a rich, spiced tomato cream sauce.',
        ingredients: 'Chicken breast, yogurt, tomatoes, cream, onion, garlic, ginger, garam masala, cumin, coriander',
        instructions: '1. Marinate chicken in yogurt and spices. 2. Grill chicken. 3. Make sauce with onion, garlic, tomatoes. 4. Add cream. 5. Combine chicken with sauce.',
        category: 'Indian',
        prep_time: 45,
        servings: 4,
        rating: 4.9
    },
    {
        title: 'Classic Beef Burger',
        description: 'Juicy homemade beef burger with all the toppings.',
        ingredients: 'Beef mince, burger buns, lettuce, tomato, cheese, onion, ketchup, mustard',
        instructions: '1. Form beef into patties. 2. Season with salt and pepper. 3. Grill 4 mins each side. 4. Toast buns. 5. Assemble with toppings.',
        category: 'American',
        prep_time: 20,
        servings: 4,
        rating: 4.6
    },
    {
        title: 'Caesar Salad',
        description: 'Crisp romaine lettuce with classic Caesar dressing and croutons.',
        ingredients: 'Romaine lettuce, parmesan, croutons, Caesar dressing, lemon, black pepper',
        instructions: '1. Wash and chop lettuce. 2. Make dressing with anchovies, garlic, lemon, parmesan. 3. Toss lettuce with dressing. 4. Top with croutons and parmesan.',
        category: 'Salad',
        prep_time: 15,
        servings: 2,
        rating: 4.3
    },
    {
        title: 'Vegetable Stir Fry',
        description: 'Quick and healthy stir fry with fresh vegetables and soy sauce.',
        ingredients: 'Broccoli, carrots, bell peppers, snap peas, soy sauce, garlic, ginger, sesame oil, cornstarch',
        instructions: '1. Chop all vegetables. 2. Heat wok with oil. 3. Add garlic and ginger. 4. Add vegetables and stir fry 5 mins. 5. Add soy sauce mixture. 6. Serve with rice.',
        category: 'Asian',
        prep_time: 20,
        servings: 3,
        rating: 4.2
    },
    {
        title: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with a gooey molten centre.',
        ingredients: 'Dark chocolate, butter, eggs, sugar, flour, cocoa powder, vanilla extract',
        instructions: '1. Melt chocolate and butter. 2. Whisk eggs and sugar. 3. Combine all ingredients. 4. Pour into ramekins. 5. Bake at 200°C for 12 mins. 6. Serve immediately.',
        category: 'Dessert',
        prep_time: 25,
        servings: 4,
        rating: 4.9
    },
    {
        title: 'Greek Salad',
        description: 'Fresh Mediterranean salad with feta cheese and olives.',
        ingredients: 'Tomatoes, cucumber, red onion, feta cheese, olives, olive oil, oregano, lemon',
        instructions: '1. Chop tomatoes, cucumber and onion. 2. Add olives and feta. 3. Drizzle with olive oil. 4. Season with oregano and lemon juice.',
        category: 'Salad',
        prep_time: 10,
        servings: 2,
        rating: 4.4
    },
    {
        title: 'Beef Tacos',
        description: 'Mexican street-style tacos with seasoned beef and fresh toppings.',
        ingredients: 'Beef mince, taco shells, lettuce, tomato, cheese, sour cream, taco seasoning, lime',
        instructions: '1. Brown beef with taco seasoning. 2. Warm taco shells. 3. Fill with beef. 4. Top with lettuce, tomato, cheese and sour cream. 5. Squeeze lime.',
        category: 'Mexican',
        prep_time: 25,
        servings: 4,
        rating: 4.5
    },
    {
        title: 'Tomato Soup',
        description: 'Creamy homemade tomato soup perfect for cold days.',
        ingredients: 'Tomatoes, onion, garlic, cream, vegetable stock, butter, basil, salt, pepper',
        instructions: '1. Sauté onion and garlic. 2. Add tomatoes and stock. 3. Simmer 20 mins. 4. Blend until smooth. 5. Stir in cream. 6. Season and garnish with basil.',
        category: 'Soup',
        prep_time: 35,
        servings: 4,
        rating: 4.3
    },
    {
        title: 'Salmon Teriyaki',
        description: 'Glazed salmon fillet with homemade teriyaki sauce.',
        ingredients: 'Salmon fillets, soy sauce, mirin, sake, sugar, garlic, ginger, sesame seeds',
        instructions: '1. Make teriyaki sauce with soy, mirin, sake and sugar. 2. Marinate salmon 30 mins. 3. Pan fry salmon 4 mins each side. 4. Glaze with sauce. 5. Garnish with sesame seeds.',
        category: 'Japanese',
        prep_time: 40,
        servings: 2,
        rating: 4.7
    },
    {
        title: 'Pancakes',
        description: 'Fluffy American-style pancakes served with maple syrup.',
        ingredients: 'Flour, eggs, milk, butter, sugar, baking powder, salt, maple syrup, berries',
        instructions: '1. Mix dry ingredients. 2. Whisk wet ingredients. 3. Combine until just mixed. 4. Cook on griddle 2-3 mins each side. 5. Serve with syrup and berries.',
        category: 'Breakfast',
        prep_time: 20,
        servings: 4,
        rating: 4.6
    },
    {
        title: 'Mushroom Risotto',
        description: 'Creamy Italian risotto with mixed mushrooms and parmesan.',
        ingredients: 'Arborio rice, mushrooms, onion, garlic, white wine, vegetable stock, parmesan, butter, thyme',
        instructions: '1. Sauté onion and garlic. 2. Add rice and toast. 3. Add wine. 4. Add stock ladle by ladle. 5. Stir in mushrooms. 6. Finish with parmesan and butter.',
        category: 'Italian',
        prep_time: 40,
        servings: 3,
        rating: 4.5
    },
    {
        title: 'Chicken Noodle Soup',
        description: 'Comforting homemade chicken soup with egg noodles.',
        ingredients: 'Chicken breast, egg noodles, carrots, celery, onion, garlic, chicken stock, thyme, parsley',
        instructions: '1. Cook chicken in stock. 2. Remove and shred chicken. 3. Add vegetables to stock. 4. Add noodles and cook. 5. Return chicken. 6. Season and garnish.',
        category: 'Soup',
        prep_time: 45,
        servings: 6,
        rating: 4.4
    },
    {
        title: 'Avocado Toast',
        description: 'Trendy brunch toast with smashed avocado and poached egg.',
        ingredients: 'Sourdough bread, avocado, eggs, lemon, chilli flakes, salt, pepper, olive oil',
        instructions: '1. Toast sourdough. 2. Smash avocado with lemon and seasoning. 3. Poach eggs. 4. Spread avocado on toast. 5. Top with poached egg and chilli flakes.',
        category: 'Breakfast',
        prep_time: 15,
        servings: 2,
        rating: 4.2
    },
    {
        title: 'Lamb Curry',
        description: 'Slow cooked lamb in aromatic Indian spices.',
        ingredients: 'Lamb shoulder, onions, tomatoes, garlic, ginger, cumin, coriander, turmeric, garam masala, yogurt',
        instructions: '1. Brown lamb pieces. 2. Fry onions, garlic, ginger. 3. Add spices. 4. Add tomatoes and lamb. 5. Slow cook 1.5 hours. 6. Finish with yogurt.',
        category: 'Indian',
        prep_time: 100,
        servings: 6,
        rating: 4.8
    },
    {
        title: 'Banana Bread',
        description: 'Moist and sweet banana bread perfect for using overripe bananas.',
        ingredients: 'Ripe bananas, flour, sugar, eggs, butter, baking soda, salt, vanilla, walnuts',
        instructions: '1. Mash bananas. 2. Mix wet ingredients. 3. Fold in dry ingredients. 4. Add walnuts. 5. Pour into loaf tin. 6. Bake at 175°C for 60 mins.',
        category: 'Dessert',
        prep_time: 70,
        servings: 8,
        rating: 4.6
    },
    {
        title: 'Prawn Fried Rice',
        description: 'Quick and tasty fried rice with prawns and vegetables.',
        ingredients: 'Cooked rice, prawns, eggs, peas, carrots, soy sauce, sesame oil, garlic, spring onions',
        instructions: '1. Fry garlic in oil. 2. Add prawns and cook. 3. Push aside and scramble eggs. 4. Add rice and vegetables. 5. Add soy sauce and sesame oil. 6. Garnish with spring onions.',
        category: 'Asian',
        prep_time: 25,
        servings: 3,
        rating: 4.4
    },
    {
        title: 'French Omelette',
        description: 'Classic French omelette with herbs and cheese filling.',
        ingredients: 'Eggs, butter, chives, parsley, gruyere cheese, salt, pepper',
        instructions: '1. Beat eggs with seasoning. 2. Melt butter in pan. 3. Add eggs and stir gently. 4. Add cheese and herbs when almost set. 5. Fold and serve immediately.',
        category: 'Breakfast',
        prep_time: 10,
        servings: 1,
        rating: 4.3
    },
    {
        title: 'Tiramisu',
        description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone.',
        ingredients: 'Ladyfingers, mascarpone, eggs, sugar, espresso, marsala wine, cocoa powder',
        instructions: '1. Make espresso and cool. 2. Whisk egg yolks with sugar. 3. Fold in mascarpone. 4. Whip egg whites and fold in. 5. Dip ladyfingers in coffee. 6. Layer and refrigerate overnight.',
        category: 'Dessert',
        prep_time: 30,
        servings: 6,
        rating: 4.9
    },
    {
        title: 'Vegetable Curry',
        description: 'Hearty vegan curry packed with seasonal vegetables.',
        ingredients: 'Chickpeas, spinach, tomatoes, onion, garlic, ginger, coconut milk, curry powder, cumin, turmeric',
        instructions: '1. Fry onion, garlic, ginger. 2. Add spices. 3. Add tomatoes and coconut milk. 4. Add chickpeas. 5. Simmer 20 mins. 6. Stir in spinach.',
        category: 'Indian',
        prep_time: 35,
        servings: 4,
        rating: 4.5
    },
    {
        title: 'Fish and Chips',
        description: 'British classic with crispy battered fish and chunky chips.',
        ingredients: 'Cod fillets, potatoes, flour, beer, baking powder, salt, pepper, oil, mushy peas',
        instructions: '1. Cut potatoes into chips and fry. 2. Make batter with flour, beer and baking powder. 3. Coat fish in batter. 4. Deep fry fish until golden. 5. Serve with chips and mushy peas.',
        category: 'British',
        prep_time: 40,
        servings: 2,
        rating: 4.6
    }
];

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS recipes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        ingredients TEXT,
        instructions TEXT,
        category TEXT,
        prep_time INTEGER,
        servings INTEGER,
        rating REAL
    )`);

    const stmt = db.prepare(`INSERT INTO recipes 
        (title, description, ingredients, instructions, category, prep_time, servings, rating) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`);

    recipes.forEach(recipe => {
        stmt.run(
            recipe.title,
            recipe.description,
            recipe.ingredients,
            recipe.instructions,
            recipe.category,
            recipe.prep_time,
            recipe.servings,
            recipe.rating
        );
    });

    stmt.finalize();
    console.log('✅ 22 recipes added to database successfully!');
});

db.close();