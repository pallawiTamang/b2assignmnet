const cors = require('cors');
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
app.use(cors());
const PORT = 3000;

// Middleware
app.use(express.json());

// Connect to database
const db = new sqlite3.Database(path.join(__dirname, 'recipes.db'));

// Create table if it doesn't exist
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
});

// ============ API ENDPOINTS ============

/**
 * @api {get} /api/recipes Get all recipes
 * @apiName GetRecipes
 * @apiGroup Recipes
 * @apiQuery {Number} [rating] Filter by minimum rating
 * @apiSuccess {Object[]} recipes List of recipes
 */
app.get('/api/recipes', (req, res) => {
    const { rating } = req.query;
    let sql = 'SELECT * FROM recipes';
    let params = [];
    
    if (rating) {
        sql += ' WHERE rating >= ?';
        params.push(rating);
    }
    
    db.all(sql, params, (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

/**
 * @api {get} /api/recipes/top/rated Get top rated recipes
 * @apiName GetTopRated
 * @apiGroup Recipes
 * @apiSuccess {Object[]} recipes Top 5 highest rated recipes
 */
app.get('/api/recipes/top/rated', (req, res) => {
    db.all('SELECT * FROM recipes ORDER BY rating DESC LIMIT 5', [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

/**
 * @api {get} /api/recipes/category/:category Get recipes by category
 * @apiName GetRecipesByCategory
 * @apiGroup Recipes
 * @apiParam {String} category Category name (e.g. Italian, Indian)
 * @apiSuccess {Object[]} recipes List of recipes in that category
 * @apiError {String} error No recipes found for this category
 */
app.get('/api/recipes/category/:category', (req, res) => {
    const category = req.params.category;
    db.all('SELECT * FROM recipes WHERE category LIKE ?', [`%${category}%`], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (rows.length === 0) {
            res.status(404).json({ error: 'No recipes found for this category' });
            return;
        }
        res.json(rows);
    });
});

/**
 * @api {get} /api/recipes/:id Get single recipe
 * @apiName GetRecipe
 * @apiGroup Recipes
 * @apiParam {Number} id Recipe ID
 * @apiSuccess {Object} recipe Recipe object
 * @apiError {String} error Recipe not found
 */
app.get('/api/recipes/:id', (req, res) => {
    const id = req.params.id;
    db.get('SELECT * FROM recipes WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Recipe not found' });
            return;
        }
        res.json(row);
    });
});

/**
 * @api {post} /api/recipes Create new recipe
 * @apiName CreateRecipe
 * @apiGroup Recipes
 * @apiBody {String} title Recipe title (required)
 * @apiBody {String} description Recipe description (required)
 * @apiBody {String} [ingredients] Ingredients list
 * @apiBody {String} [instructions] Cooking instructions
 * @apiBody {String} [category] Recipe category
 * @apiBody {Number} [prep_time] Preparation time in minutes
 * @apiBody {Number} [servings] Number of servings
 * @apiBody {Number} [rating] Rating between 1-5
 * @apiSuccess {Number} id New recipe ID
 * @apiSuccess {String} message Success message
 * @apiError {String} error Title and description are required
 */
app.post('/api/recipes', (req, res) => {
    const { title, description, ingredients, instructions, category, prep_time, servings, rating } = req.body;
    
    if (!title || !description) {
        res.status(400).json({ error: 'Title and description are required' });
        return;
    }
    
    const sql = `INSERT INTO recipes (title, description, ingredients, instructions, category, prep_time, servings, rating) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [title, description, ingredients, instructions, category, prep_time, servings, rating], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ id: this.lastID, message: 'Recipe created successfully' });
    });
});

/**
 * @api {put} /api/recipes/:id Update recipe
 * @apiName UpdateRecipe
 * @apiGroup Recipes
 * @apiParam {Number} id Recipe ID
 * @apiBody {String} title Recipe title
 * @apiBody {String} description Recipe description
 * @apiBody {String} [ingredients] Ingredients list
 * @apiBody {String} [instructions] Cooking instructions
 * @apiBody {String} [category] Recipe category
 * @apiBody {Number} [prep_time] Preparation time in minutes
 * @apiBody {Number} [servings] Number of servings
 * @apiBody {Number} [rating] Rating between 1-5
 * @apiSuccess {String} message Success message
 * @apiError {String} error Recipe not found
 */
app.put('/api/recipes/:id', (req, res) => {
    const id = req.params.id;
    const { title, description, ingredients, instructions, category, prep_time, servings, rating } = req.body;
    
    const sql = `UPDATE recipes SET title=?, description=?, ingredients=?, instructions=?, 
                 category=?, prep_time=?, servings=?, rating=? WHERE id=?`;
    
    db.run(sql, [title, description, ingredients, instructions, category, prep_time, servings, rating, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Recipe not found' });
            return;
        }
        res.json({ message: 'Recipe updated successfully' });
    });
});

/**
 * @api {delete} /api/recipes/:id Delete recipe
 * @apiName DeleteRecipe
 * @apiGroup Recipes
 * @apiParam {Number} id Recipe ID
 * @apiSuccess {String} message Success message
 * @apiError {String} error Recipe not found
 */
app.delete('/api/recipes/:id', (req, res) => {
    const id = req.params.id;
    
    db.run('DELETE FROM recipes WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Recipe not found' });
            return;
        }
        res.json({ message: 'Recipe deleted successfully' });
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🍜 Recipe API running on http://localhost:${PORT}`);
});

module.exports = app; 