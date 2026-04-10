// ── 20 RECIPES WITH REAL UNSPLASH IMAGES ──
const DEFAULT_RECIPES = [
  {
    id: 1,
    title: "Spaghetti Carbonara",
    description: "A classic Roman pasta dish with silky egg-based sauce, crispy pancetta, and aged Pecorino Romano.",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&auto=format&fit=crop",
    category: "Italian",
    ingredients: "400g spaghetti, 200g pancetta, 4 egg yolks, 100g Pecorino Romano, black pepper, salt",
    instructions: "Cook pasta al dente.\nFry pancetta until crispy.\nWhisk egg yolks with cheese.\nCombine hot pasta with pancetta off heat.\nAdd egg mixture, toss vigorously.\nSeason generously with black pepper.",
    prep_time: 25,
    servings: 4,
    rating: 4.9
  },
  {
    id: 2,
    title: "Chicken Tikka Masala",
    description: "Tender chunks of marinated chicken in a rich, spiced tomato-cream sauce. The ultimate comfort curry.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop",
    category: "Indian",
    ingredients: "800g chicken breast, 200ml yogurt, 2 cans tomatoes, 200ml cream, onion, ginger, garlic, garam masala, cumin, coriander, turmeric, chili",
    instructions: "Marinate chicken in yogurt and spices for 2 hours.\nGrill or broil chicken until charred.\nSauté onion, ginger, garlic.\nAdd spices and tomatoes, simmer 20 min.\nBlend sauce smooth, add cream.\nAdd chicken, simmer 10 min.\nGarnish with coriander.",
    prep_time: 45,
    servings: 4,
    rating: 4.8
  },
  {
    id: 3,
    title: "Avocado Toast",
    description: "Creamy smashed avocado on sourdough, topped with poached egg, chili flakes, and everything bagel seasoning.",
    image: "https://images.pexels.com/photos/1640777/avocado-toast-1640777.jpg?w=400&h=300&auto=compress",
    category: "Breakfast",
    ingredients: "2 slices sourdough, 1 ripe avocado, 2 eggs, lemon juice, chili flakes, everything bagel seasoning, salt, olive oil",
    instructions: "Toast sourdough until golden.\nMash avocado with lemon juice and salt.\nPoach eggs in simmering water 3 min.\nSpread avocado on toast.\nTop with poached egg.\nSprinkle chili flakes and seasoning.",
    prep_time: 15,
    servings: 2,
    rating: 4.5
},
  {
    id: 4,
    title: "Beef Tacos",
    description: "Crispy corn tortillas packed with seasoned ground beef, fresh salsa, guacamole, and tangy crema.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&auto=format&fit=crop",
    category: "Mexican",
    ingredients: "500g ground beef, 12 corn tortillas, taco seasoning, tomatoes, onion, cilantro, lime, avocado, sour cream, cheddar cheese",
    instructions: "Season beef with taco spices.\nCook beef until browned.\nWarm tortillas on dry pan.\nMake guacamole: mash avocado with lime, salt, onion.\nChop tomatoes, onion, cilantro for salsa.\nAssemble tacos with all toppings.",
    prep_time: 30,
    servings: 4,
    rating: 4.7
  },
  {
    id: 5,
    title: "Miso Ramen",
    description: "Rich pork and miso broth with chewy noodles, soft-boiled eggs, chashu pork, nori and corn.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&auto=format&fit=crop",
    category: "Japanese",
    ingredients: "200g ramen noodles, 1L pork broth, 3 tbsp white miso, chashu pork, 2 soft-boiled eggs, nori, corn, green onions, sesame oil, bamboo shoots",
    instructions: "Simmer broth with miso paste.\nCook noodles separately.\nSlice chashu pork thinly.\nHalve the soft-boiled eggs.\nDivide noodles into bowls.\nLadle hot broth over.\nArrange toppings artfully.",
    prep_time: 40,
    servings: 2,
    rating: 4.9
  },
  {
    id: 6,
    title: "Crème Brûlée",
    description: "Silky vanilla custard beneath a perfectly caramelised sugar crust. The French classic that never fails.",
    image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&auto=format&fit=crop",
    category: "Dessert",
    ingredients: "500ml heavy cream, 5 egg yolks, 100g sugar, 1 vanilla bean, extra sugar for brûléeing",
    instructions: "Heat cream with vanilla until simmering.\nWhisk yolks with sugar until pale.\nTemper eggs with warm cream slowly.\nStrain into ramekins.\nBake in water bath at 150°C for 35 min.\nChill 4 hours or overnight.\nSprinkle sugar and torch until amber.",
    prep_time: 60,
    servings: 4,
    rating: 4.8
  },
  {
    id: 7,
    title: "Pad Thai",
    description: "Stir-fried rice noodles with shrimp, tofu, bean sprouts, peanuts, and a tangy tamarind sauce.",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&auto=format&fit=crop",
    category: "Thai",
    ingredients: "300g rice noodles, 200g shrimp, 150g firm tofu, 2 eggs, bean sprouts, green onions, peanuts, tamarind paste, fish sauce, sugar, lime",
    instructions: "Soak noodles in warm water 20 min.\nMake sauce: tamarind, fish sauce, sugar.\nHeat wok until smoking.\nFry tofu until golden, set aside.\nCook shrimp, push to side, scramble eggs.\nAdd noodles and sauce, toss.\nAdd tofu and bean sprouts.\nGarnish with peanuts and lime.",
    prep_time: 35,
    servings: 2,
    rating: 4.6
  },
  {
    id: 8,
    title: "Margherita Pizza",
    description: "Wood-fired style pizza with San Marzano tomato sauce, fresh mozzarella, and fragrant basil leaves.",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop",
    category: "Italian",
    ingredients: "400g pizza dough, San Marzano tomatoes, 250g fresh mozzarella, fresh basil, extra virgin olive oil, salt",
    instructions: "Preheat oven to 250°C with pizza stone.\nStretch dough into a round.\nCrush tomatoes, season, spread on dough.\nTear mozzarella over sauce.\nBake 8-10 min until blistered.\nTop with fresh basil and olive oil.",
    prep_time: 20,
    servings: 2,
    rating: 4.7
  },
  {
    id: 9,
    title: "French Onion Soup",
    description: "Deeply caramelised onions in a rich beef broth, topped with crusty croutons and melted Gruyère cheese.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop",
    category: "French",
    ingredients: "1kg onions, 1L beef broth, 200ml dry white wine, 4 slices baguette, 150g Gruyère, butter, thyme, bay leaf, salt, pepper",
    instructions: "Caramelise onions in butter 45 min until deep brown.\nDeglaze with wine, add broth.\nAdd thyme and bay, simmer 20 min.\nToast baguette slices.\nLadle soup into oven-safe bowls.\nPlace crouton on top, cover with Gruyère.\nBroil until bubbly and golden.",
    prep_time: 75,
    servings: 4,
    rating: 4.8
  },
  {
    id: 10,
    title: "Smash Burgers",
    description: "Crispy-edged beef patties smashed on a griddle, with American cheese, special sauce, pickles and onions.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop",
    category: "American",
    ingredients: "600g 80/20 ground beef, 4 brioche buns, American cheese, pickles, onion, mayonnaise, ketchup, mustard, iceberg lettuce",
    instructions: "Divide beef into 150g balls.\nHeat cast iron until smoking hot.\nPlace beef balls, smash flat.\nSeason with salt and pepper.\nCook 2 min, flip, add cheese.\nMake special sauce with mayo, ketchup, mustard.\nAssemble with all toppings.",
    prep_time: 20,
    servings: 4,
    rating: 4.9
  },
  {
    id: 11,
    title: "Salmon Teriyaki",
    description: "Glazed salmon fillets with a sweet-savoury teriyaki sauce, served over steamed rice and broccolini.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&auto=format&fit=crop",
    category: "Japanese",
    ingredients: "4 salmon fillets, 4 tbsp soy sauce, 2 tbsp mirin, 2 tbsp sake, 1 tbsp sugar, sesame seeds, green onions, steamed rice, broccolini",
    instructions: "Mix soy, mirin, sake and sugar for teriyaki sauce.\nMarinate salmon 15 min.\nHeat pan over medium-high.\nCook salmon skin-side down 4 min.\nFlip, add sauce, cook 3 min until glazed.\nSteam broccolini.\nServe over rice, garnish with sesame.",
    prep_time: 25,
    servings: 4,
    rating: 4.7
  },
  {
    id: 12,
    title: "Shakshuka",
    description: "Eggs poached in a smoky tomato and pepper sauce with warm spices, served with crusty bread for dipping.",
    image: "https://images.unsplash.com/photo-1600628421055-4d30de868b8f?w=800&auto=format&fit=crop",
    category: "Vegetarian",
    ingredients: "6 eggs, 2 cans crushed tomatoes, 2 red peppers, 1 onion, 4 garlic cloves, cumin, paprika, cayenne, olive oil, feta, fresh parsley",
    instructions: "Sauté onion and peppers until soft.\nAdd garlic, cumin, paprika, cayenne.\nAdd tomatoes, simmer 15 min.\nMake wells in sauce.\nCrack eggs into wells.\nCover and cook 5-8 min until set.\nTop with feta and parsley.\nServe directly from pan.",
    prep_time: 30,
    servings: 4,
    rating: 4.6
  },
  {
    id: 13,
    title: "Beef Pho",
    description: "Vietnamese star anise and cinnamon-scented broth with rice noodles, rare beef slices and fresh herbs.",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&auto=format&fit=crop",
    category: "Asian",
    ingredients: "1.5L beef broth, 300g rice noodles, 300g beef sirloin, star anise, cinnamon, ginger, onion, fish sauce, lime, bean sprouts, Thai basil, hoisin, sriracha",
    instructions: "Char ginger and onion until blackened.\nSimmer broth with spices 30 min.\nStrain and season with fish sauce.\nCook noodles, divide into bowls.\nSlice beef paper thin.\nLadle boiling broth over beef to cook it.\nServe with bean sprouts, basil, lime.",
    prep_time: 50,
    servings: 2,
    rating: 4.8
  },
  {
    id: 14,
    title: "Lobster Bisque",
    description: "A velvety, deeply flavoured shellfish soup with cognac, cream and herbs. Restaurant luxury at home.",
    image: "https://images.unsplash.com/photo-1608835291093-394b0c943a75?w=800&auto=format&fit=crop",
    category: "Seafood",
    ingredients: "2 lobster tails, shallots, garlic, butter, tomato paste, cognac, white wine, fish stock, heavy cream, tarragon, cayenne, salt",
    instructions: "Cook lobster, remove meat, save shells.\nSauté shallots and garlic in butter.\nAdd tomato paste, cook 2 min.\nFlambé with cognac.\nAdd shells, wine, stock, simmer 25 min.\nStrain and blend until smooth.\nAdd cream and lobster meat.\nSeason with cayenne and tarragon.",
    prep_time: 55,
    servings: 4,
    rating: 4.9
  },
  {
    id: 15,
    title: "Chocolate Lava Cake",
    description: "Warm chocolate cake with a flowing molten centre, served with vanilla ice cream and raspberry coulis.",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&auto=format&fit=crop",
    category: "Dessert",
    ingredients: "200g dark chocolate (70%), 100g butter, 3 eggs, 3 egg yolks, 80g sugar, 40g flour, cocoa powder, vanilla ice cream",
    instructions: "Melt chocolate and butter together.\nWhisk eggs, yolks, and sugar until thick.\nFold chocolate into egg mixture.\nFold in flour gently.\nButter and cocoa-dust ramekins.\nFill 3/4 full, refrigerate 30 min.\nBake at 200°C for exactly 12 min.\nRest 1 min, invert onto plate.",
    prep_time: 25,
    servings: 4,
    rating: 4.9
  },
  {
    id: 16,
    title: "Greek Salad",
    description: "Chunky tomatoes, cucumbers, Kalamata olives, and slab feta with oregano and the finest olive oil.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&auto=format&fit=crop",
    category: "Vegetarian",
    ingredients: "4 tomatoes, 1 cucumber, red onion, Kalamata olives, 200g block feta, green pepper, oregano, extra virgin olive oil, red wine vinegar",
    instructions: "Cut tomatoes into wedges.\nSlice cucumber thickly.\nSlice onion into rings.\nCombine with peppers and olives.\nDrizzle with olive oil and vinegar.\nPlace slab of feta on top.\nSprinkle oregano over everything.\nDo not toss — serve as is.",
    prep_time: 10,
    servings: 4,
    rating: 4.5
  },
  {
    id: 17,
    title: "Kung Pao Chicken",
    description: "Wok-fried chicken with dried chilies, peanuts and Sichuan peppercorns in a glossy sweet-spicy sauce.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop",
    category: "Chinese",
    ingredients: "600g chicken thigh, dried red chilies, roasted peanuts, Sichuan peppercorns, soy sauce, Shaoxing wine, black vinegar, sugar, cornstarch, green onions, garlic, ginger",
    instructions: "Cube chicken, marinate with soy and cornstarch.\nMix sauce ingredients together.\nHeat wok until smoking.\nFry chilies and Sichuan pepper briefly.\nAdd chicken, stir-fry until golden.\nAdd garlic and ginger.\nPour in sauce, toss until glossy.\nFinish with peanuts and green onions.",
    prep_time: 30,
    servings: 3,
    rating: 4.7
  },
  {
    id: 18,
    title: "Eggs Benedict",
    description: "Perfectly poached eggs on Canadian bacon and English muffins, draped in luscious hollandaise sauce.",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=800&auto=format&fit=crop",
    category: "Breakfast",
    ingredients: "4 eggs, 4 slices Canadian bacon, 2 English muffins, 3 egg yolks, 150g butter, lemon juice, cayenne, white wine vinegar, chives",
    instructions: "Make hollandaise: whisk yolks over gentle heat.\nSlowly add melted butter until thick.\nSeason with lemon, cayenne.\nPoach eggs in vinegared simmering water 3 min.\nToast and butter muffins.\nTop with ham, poached egg.\nSpoon hollandaise generously over.\nGarnish with chives and paprika.",
    prep_time: 35,
    servings: 2,
    rating: 4.8
  },
  {
    id: 19,
    title: "Prawn Linguine",
    description: "Juicy king prawns with garlic, white wine, cherry tomatoes and chili in a light olive oil sauce.",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800&auto=format&fit=crop",
    category: "Seafood",
    ingredients: "400g linguine, 500g king prawns, 4 garlic cloves, cherry tomatoes, dry white wine, chili flakes, lemon, flat-leaf parsley, extra virgin olive oil, salt",
    instructions: "Cook linguine until al dente, save pasta water.\nSauté garlic in olive oil until golden.\nAdd chili and prawns, cook 2 min per side.\nAdd white wine, reduce by half.\nAdd cherry tomatoes, cook until burst.\nToss in drained pasta with pasta water.\nFinish with lemon juice and parsley.",
    prep_time: 20,
    servings: 4,
    rating: 4.7
  },
  {
    id: 20,
    title: "Tiramisu",
    description: "Classic Italian dessert with espresso-soaked ladyfingers, mascarpone cream and a dusting of cocoa.",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop",
    category: "Dessert",
    ingredients: "24 ladyfingers (savoiardi), 500g mascarpone, 4 eggs, 100g sugar, 300ml strong espresso, 4 tbsp coffee liqueur, cocoa powder",
    instructions: "Separate eggs, whisk yolks with sugar until pale.\nFold in mascarpone until smooth.\nWhip egg whites to stiff peaks, fold in.\nMix espresso with liqueur in a shallow dish.\nDip ladyfingers briefly in espresso.\nLayer in dish: fingers, cream, repeat.\nDust generously with cocoa.\nRefrigerate overnight.",
    prep_time: 30,
    servings: 8,
    rating: 4.9
  }
];

// ── STATE ──
let recipes = [];
let currentRecipeId = null;
let deleteRecipeId = null;

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('flavour_recipes');
  recipes = saved ? JSON.parse(saved) : [...DEFAULT_RECIPES];
  renderRecipes(recipes);
  updateStats(recipes.length);
});

// ── SAVE ──
function save() {
  localStorage.setItem('flavour_recipes', JSON.stringify(recipes));
}

// ── RENDER ──
function renderRecipes(list) {
  const container = document.getElementById('recipes-container');

  if (!list.length) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-emoji">🍽</div>
        <h3>No recipes found</h3>
        <p>Try a different search or reset your filters.</p>
      </div>`;
    return;
  }

  container.innerHTML = list.map((r, i) => {
    const stars = getStars(r.rating || 0);
    const imgHtml = r.image
      ? `<img class="card-img" src="${escHtml(r.image)}" alt="${escHtml(r.title)}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=card-img-fallback>${getCategoryEmoji(r.category)}</div>'">`
      : `<div class="card-img-fallback">${getCategoryEmoji(r.category)}</div>`;

    return `
      <article class="recipe-card" onclick="openDetail(${r.id})" style="animation-delay:${i * 0.04}s">
        <div class="card-img-wrap">
          ${imgHtml}
          ${r.category ? `<span class="card-badge">${escHtml(r.category)}</span>` : ''}
          ${r.prep_time ? `<span class="card-time-badge">${r.prep_time} min</span>` : ''}
        </div>
        <div class="card-body">
          <h3 class="card-title">${escHtml(r.title)}</h3>
          <p class="card-desc">${escHtml(r.description)}</p>
          <div class="card-meta">
            <div class="card-rating">
              <span class="stars">${stars}</span>
              <span class="rating-val">${r.rating ? r.rating.toFixed(1) : '—'}</span>
            </div>
            ${r.servings ? `<span class="card-servings">${r.servings} servings</span>` : ''}
          </div>
        </div>
      </article>`;
  }).join('');

  updateStats(list.length);
}

// ── STARS ──
function getStars(rating) {
  const full = Math.floor(rating);
  const half = (rating % 1) >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ── EMOJI ──
function getCategoryEmoji(cat) {
  const map = { Italian:'🍝', Mexican:'🌮', Chinese:'🥢', Indian:'🍛', Japanese:'🍣',
    Thai:'🥘', French:'🥖', American:'🍔', Dessert:'🍰', Vegetarian:'🥗',
    Seafood:'🐟', Breakfast:'🍳', Asian:'🍜' };
  return map[cat] || '🍽';
}

// ── STATS ──
function updateStats(count) {
  document.getElementById('statsBox').textContent = `${count} recipe${count !== 1 ? 's' : ''}`;
}

// ── FILTER ──
function filterRecipes() {
  const q = document.getElementById('searchInput').value.toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const clearBtn = document.getElementById('clearBtn');

  clearBtn.style.display = q ? 'flex' : 'none';

  const filtered = recipes.filter(r => {
    const matchQ = !q || r.title.toLowerCase().includes(q)
      || (r.description && r.description.toLowerCase().includes(q))
      || (r.ingredients && r.ingredients.toLowerCase().includes(q))
      || (r.category && r.category.toLowerCase().includes(q));
    const matchCat = !cat || r.category === cat;
    return matchQ && matchCat;
  });

  renderRecipes(filtered);
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  filterRecipes();
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('categoryFilter').value = '';
  document.getElementById('clearBtn').style.display = 'none';
  renderRecipes(recipes);
}

// ── ADD MODAL ──
function openAddModal() {
  currentRecipeId = null;
  document.getElementById('modalTitle').textContent = 'Add New Recipe';
  document.getElementById('recipeForm').reset();
  document.getElementById('recipeId').value = '';
  openModal('recipeModal');
}

// ── DETAIL ──
function openDetail(id) {
  const r = recipes.find(x => x.id === id);
  if (!r) return;
  currentRecipeId = id;

  const imgHtml = r.image
    ? `<img src="${escHtml(r.image)}" alt="${escHtml(r.title)}" style="width:100%;height:100%;object-fit:cover" onerror="this.parentElement.innerHTML='<div class=detail-hero-fallback>${getCategoryEmoji(r.category)}</div>'">`
    : `<div class="detail-hero-fallback">${getCategoryEmoji(r.category)}</div>`;

  const ingList = r.ingredients
    ? r.ingredients.split(',').map(i => `<li>${escHtml(i.trim())}</li>`).join('')
    : '<li>No ingredients listed.</li>';

  const instrList = r.instructions
    ? r.instructions.split('\n').filter(Boolean).map(s => `<li>${escHtml(s.trim())}</li>`).join('')
    : '<li>No instructions listed.</li>';

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-hero">
      ${imgHtml}
      <div class="detail-hero-overlay"></div>
      <div class="detail-hero-info">
        ${r.category ? `<p class="detail-cat">${escHtml(r.category)}</p>` : ''}
        <h2>${escHtml(r.title)}</h2>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-chips">
        ${r.rating ? `<div class="detail-chip">⭐ <span>${r.rating.toFixed(1)}</span> Rating</div>` : ''}
        ${r.prep_time ? `<div class="detail-chip">⏱ <span>${r.prep_time} min</span> Prep</div>` : ''}
        ${r.servings ? `<div class="detail-chip">🍽 <span>${r.servings}</span> Servings</div>` : ''}
      </div>
      <div class="detail-section">
        <h4>About</h4>
        <p>${escHtml(r.description)}</p>
      </div>
      <div class="detail-section">
        <h4>Ingredients</h4>
        <ul class="ingredients-list">${ingList}</ul>
      </div>
      <div class="detail-section">
        <h4>Instructions</h4>
        <ol class="instructions-list">${instrList}</ol>
      </div>
    </div>`;

  openModal('detailModal');
}

function closeDetailModal() { closeModal('detailModal'); }

function editFromDetail() {
  closeModal('detailModal');
  openEditModal(currentRecipeId);
}

function deleteFromDetail() {
  const r = recipes.find(x => x.id === currentRecipeId);
  if (!r) return;
  closeModal('detailModal');
  openDeleteModal(r.id, r.title);
}

// ── EDIT ──
function openEditModal(id) {
  const r = recipes.find(x => x.id === id);
  if (!r) return;
  currentRecipeId = id;

  document.getElementById('modalTitle').textContent = 'Edit Recipe';
  document.getElementById('recipeId').value = r.id;
  document.getElementById('title').value = r.title || '';
  document.getElementById('description').value = r.description || '';
  document.getElementById('imageUrl').value = r.image || '';
  document.getElementById('ingredients').value = r.ingredients || '';
  document.getElementById('instructions').value = r.instructions || '';
  document.getElementById('category').value = r.category || '';
  document.getElementById('prep_time').value = r.prep_time || '';
  document.getElementById('servings').value = r.servings || '';
  document.getElementById('rating').value = r.rating || '';

  openModal('recipeModal');
}

// ── SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const id = document.getElementById('recipeId').value;

  const data = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    image: document.getElementById('imageUrl').value,
    ingredients: document.getElementById('ingredients').value,
    instructions: document.getElementById('instructions').value,
    category: document.getElementById('category').value,
    prep_time: parseInt(document.getElementById('prep_time').value) || null,
    servings: parseInt(document.getElementById('servings').value) || null,
    rating: parseFloat(document.getElementById('rating').value) || null
  };

  if (id) {
    const idx = recipes.findIndex(r => r.id === parseInt(id));
    if (idx > -1) recipes[idx] = { ...recipes[idx], ...data };
  } else {
    const newId = recipes.length ? Math.max(...recipes.map(r => r.id)) + 1 : 1;
    recipes.push({ id: newId, ...data });
  }

  save();
  filterRecipes();
  closeModal('recipeModal');
}

// ── DELETE ──
function openDeleteModal(id, name) {
  deleteRecipeId = id;
  document.getElementById('deleteRecipeName').textContent = name;
  document.getElementById('confirmDeleteBtn').onclick = () => {
    recipes = recipes.filter(r => r.id !== deleteRecipeId);
    save();
    filterRecipes();
    closeDeleteModal();
  };
  openModal('deleteModal');
}

function closeDeleteModal() { closeModal('deleteModal'); }

// ── MODAL UTILS ──
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  if (id) {
    document.getElementById(id).classList.remove('active');
  } else {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
  }
  document.body.style.overflow = '';
}

// ── ESCAPE ──
function escHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}