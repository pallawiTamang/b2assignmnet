const API_URL = 'http://localhost:3000/api/recipes';
let currentDeleteId = null;
let currentDetailRecipe = null;
let allRecipes = []; // Store all recipes for filtering
let currentSearchTerm = '';
let currentCategoryFilter = '';

// Load all recipes
async function loadRecipes() {
    try {
        const response = await fetch(API_URL);
        allRecipes = await response.json();
        filterRecipes(); // Apply any existing filters
    } catch (error) {
        console.error('Error loading recipes:', error);
        document.getElementById('recipes-container').innerHTML = 
            '<div class="loading">⚠️ Error loading recipes. Make sure API is running on port 3000</div>';
        updateStats(0, 0);
    }
}

// Filter recipes based on search and category
function filterRecipes() {
    currentSearchTerm = document.getElementById('searchInput').value.toLowerCase();
    currentCategoryFilter = document.getElementById('categoryFilter').value;
    
    // Show/hide clear button
    const clearBtn = document.getElementById('clearSearchBtn');
    if (currentSearchTerm) {
        clearBtn.style.display = 'block';
    } else {
        clearBtn.style.display = 'none';
    }
    
    let filtered = [...allRecipes];
    
    // Apply category filter
    if (currentCategoryFilter) {
        filtered = filtered.filter(recipe => 
            recipe.category && recipe.category.toLowerCase() === currentCategoryFilter.toLowerCase()
        );
    }
    
    // Apply search filter (title, ingredients, category)
    if (currentSearchTerm) {
        filtered = filtered.filter(recipe => 
            recipe.title.toLowerCase().includes(currentSearchTerm) ||
            (recipe.ingredients && recipe.ingredients.toLowerCase().includes(currentSearchTerm)) ||
            (recipe.category && recipe.category.toLowerCase().includes(currentSearchTerm))
        );
    }
    
    // Update stats
    updateStats(filtered.length, allRecipes.length);
    
    // Display filtered recipes
    displayRecipes(filtered);
}

// Update statistics display
function updateStats(displayed, total) {
    const statsBox = document.getElementById('statsBox');
    if (displayed === total) {
        statsBox.innerHTML = `📊 ${total} recipe${total !== 1 ? 's' : ''}`;
    } else {
        statsBox.innerHTML = `📊 Showing ${displayed} of ${total} recipe${total !== 1 ? 's' : ''}`;
    }
}

// Clear search input
function clearSearch() {
    document.getElementById('searchInput').value = '';
    filterRecipes();
}

// Reset all filters
function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    filterRecipes();
}

// Display recipes in grid
function displayRecipes(recipes) {
    const container = document.getElementById('recipes-container');
    if (!recipes || recipes.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <div class="emoji">🔍</div>
                <h3>No recipes found</h3>
                <p>Try adjusting your search or filters</p>
                <button class="btn-primary" onclick="resetFilters()" style="margin-top: 20px;">Clear Filters</button>
            </div>
        `;
        return;
    }

    // Emoji mapping based on title
    function getEmoji(title) {
        const emojiMap = {
            'burger': '🍔', 'pizza': '🍕', 'pasta': '🍝', 
            'salad': '🥗', 'sushi': '🍣', 'cake': '🍰',
            'curry': '🍛', 'taco': '🌮', 'soup': '🥣',
            'chicken': '🍗', 'beef': '🥩', 'fish': '🐟'
        };
        const lowerTitle = title.toLowerCase();
        for (const [key, emoji] of Object.entries(emojiMap)) {
            if (lowerTitle.includes(key)) return emoji;
        }
        return '🍽️';
    }
    
    function getCategoryEmoji(category) {
        const categoryMap = {
            'italian': '🇮🇹', 'mexican': '🌮', 'chinese': '🥢',
            'indian': '🍛', 'japanese': '🍣', 'thai': '🥘',
            'french': '🥖', 'american': '🍔', 'dessert': '🍰',
            'vegetarian': '🥗', 'seafood': '🐟', 'breakfast': '🍳'
        };
        if (!category) return '';
        const lowerCat = category.toLowerCase();
        for (const [key, emoji] of Object.entries(categoryMap)) {
            if (lowerCat.includes(key)) return emoji + ' ';
        }
        return '';
    }

    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="showRecipeDetail(${recipe.id})">
            <div class="card-emoji">${getEmoji(recipe.title)}</div>
            <div class="card-content">
                <div class="card-title">${escapeHtml(recipe.title)}</div>
                ${recipe.category ? `<div class="card-category">${getCategoryEmoji(recipe.category)}${escapeHtml(recipe.category)}</div>` : ''}
                <div class="card-description">${escapeHtml(recipe.description || 'No description')}</div>
                <div class="card-rating">${getStars(recipe.rating)}</div>
                <div class="card-time">⏱️ ${recipe.prep_time || 'N/A'} min | 🍽️ ${recipe.servings || 'N/A'} servings</div>
            </div>
        </div>
    `).join('');
}

function getStars(rating) {
    if (!rating) return '☆☆☆☆☆';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    let stars = '★'.repeat(full);
    if (half) stars += '½';
    stars += '☆'.repeat(5 - Math.ceil(rating));
    return stars + ` (${rating})`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Show recipe detail
async function showRecipeDetail(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const recipe = await response.json();
        currentDetailRecipe = recipe;
        
        const detailContent = document.getElementById('detailContent');
        detailContent.innerHTML = `
            <div class="detail-emoji">${getEmojiByTitle(recipe.title)}</div>
            <div class="detail-section">
                <h3>📝 ${escapeHtml(recipe.title)}</h3>
                ${recipe.category ? `<p>📁 Category: ${escapeHtml(recipe.category)}</p>` : ''}
                <p>${getStars(recipe.rating)}</p>
                <p>⏱️ ${recipe.prep_time || 'N/A'} minutes | 🍽️ ${recipe.servings || 'N/A'} servings</p>
            </div>
            <div class="detail-section">
                <h3>📖 Description</h3>
                <p>${escapeHtml(recipe.description || 'No description')}</p>
            </div>
            <div class="detail-section">
                <h3>🥘 Ingredients</h3>
                <p>${escapeHtml(recipe.ingredients || 'No ingredients listed')}</p>
            </div>
            <div class="detail-section">
                <h3>👨‍🍳 Instructions</h3>
                <p>${escapeHtml(recipe.instructions || 'No instructions')}</p>
            </div>
        `;
        
        document.getElementById('detailModal').classList.add('active');
    } catch (error) {
        console.error('Error loading recipe detail:', error);
        alert('Error loading recipe details');
    }
}

function getEmojiByTitle(title) {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('burger')) return '🍔';
    if (lowerTitle.includes('pizza')) return '🍕';
    if (lowerTitle.includes('pasta')) return '🍝';
    if (lowerTitle.includes('salad')) return '🥗';
    if (lowerTitle.includes('sushi')) return '🍣';
    if (lowerTitle.includes('cake')) return '🍰';
    if (lowerTitle.includes('curry')) return '🍛';
    return '🍽️';
}

// Open Add Modal
function openAddModal() {
    document.getElementById('modalTitle').innerText = 'Add New Recipe';
    document.getElementById('recipeForm').reset();
    document.getElementById('recipeId').value = '';
    document.getElementById('submitBtn').innerText = 'SAVE';
    document.getElementById('recipeModal').classList.add('active');
}

// Open Edit Modal
async function editFromDetail() {
    if (!currentDetailRecipe) return;
    closeDetailModal();
    
    document.getElementById('modalTitle').innerText = 'Edit Recipe';
    document.getElementById('recipeId').value = currentDetailRecipe.id;
    document.getElementById('title').value = currentDetailRecipe.title || '';
    document.getElementById('description').value = currentDetailRecipe.description || '';
    document.getElementById('ingredients').value = currentDetailRecipe.ingredients || '';
    document.getElementById('instructions').value = currentDetailRecipe.instructions || '';
    document.getElementById('category').value = currentDetailRecipe.category || '';
    document.getElementById('prep_time').value = currentDetailRecipe.prep_time || '';
    document.getElementById('servings').value = currentDetailRecipe.servings || '';
    document.getElementById('rating').value = currentDetailRecipe.rating || '';
    document.getElementById('submitBtn').innerText = 'UPDATE';
    document.getElementById('recipeModal').classList.add('active');
}

// Delete from detail
function deleteFromDetail() {
    if (!currentDetailRecipe) return;
    closeDetailModal();
    currentDeleteId = currentDetailRecipe.id;
    document.getElementById('deleteRecipeName').innerText = currentDetailRecipe.title;
    document.getElementById('deleteModal').classList.add('active');
}

// Confirm delete
async function confirmDelete() {
    if (!currentDeleteId) return;
    try {
        const response = await fetch(`${API_URL}/${currentDeleteId}`, {
            method: 'DELETE'
        });
        if (response.ok) {
            closeDeleteModal();
            loadRecipes();
        } else {
            alert('Error deleting recipe');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error deleting recipe');
    }
}

// Save or Update recipe
document.getElementById('recipeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('recipeId').value;
    const recipe = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        ingredients: document.getElementById('ingredients').value,
        instructions: document.getElementById('instructions').value,
        category: document.getElementById('category').value,
        prep_time: parseInt(document.getElementById('prep_time').value) || null,
        servings: parseInt(document.getElementById('servings').value) || null,
        rating: parseFloat(document.getElementById('rating').value) || null
    };

    try {
        let response;
        if (id) {
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipe)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(recipe)
            });
        }

        if (response.ok) {
            closeModal();
            loadRecipes();
        } else {
            const error = await response.json();
            alert('Error: ' + error.error);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Error saving recipe');
    }
});

// Modal functions
function closeModal() {
    document.getElementById('recipeModal').classList.remove('active');
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.remove('active');
    currentDetailRecipe = null;
}

function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    currentDeleteId = null;
}

document.getElementById('confirmDeleteBtn').onclick = confirmDelete;

// Load recipes on page load
loadRecipes();