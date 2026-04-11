const request = require('supertest');
const app = require('../server');

describe('Recipes API Tests - Complete Suite', () => {
    
    let testRecipeId;

    describe('GET /api/recipes', () => {
        it('should return all recipes with status 200', async () => {
            const res = await request(app)
                .get('/api/recipes')
                .expect(200);
            expect(Array.isArray(res.body)).toBe(true);
            expect(res.body.length).toBeGreaterThan(0);
        });
    });

    describe('GET /api/recipes/:id', () => {
        it('should return a single recipe by ID', async () => {
            const allRecipes = await request(app)
                .get('/api/recipes')
                .expect(200);
            expect(allRecipes.body.length).toBeGreaterThan(0);
            const firstRecipeId = allRecipes.body[0].id;
            const res = await request(app)
                .get(`/api/recipes/${firstRecipeId}`)
                .expect(200);
            expect(res.body).toHaveProperty('id');
            expect(res.body).toHaveProperty('title');
        });

        it('should return 404 for non-existent recipe ID', async () => {
            const res = await request(app)
                .get('/api/recipes/99999')
                .expect(404);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('POST /api/recipes', () => {
        it('should create a new recipe with valid data', async () => {
            const newRecipe = {
                title: 'Jest Test Recipe',
                description: 'Created by automated test'
            };
            const res = await request(app)
                .post('/api/recipes')
                .send(newRecipe)
                .expect(201);
            expect(res.body).toHaveProperty('id');
            testRecipeId = res.body.id;
        });

        it('should return 400 if title is missing', async () => {
            const res = await request(app)
                .post('/api/recipes')
                .send({ description: 'Missing title' })
                .expect(400);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('PUT /api/recipes/:id', () => {
        it('should update an existing recipe', async () => {
            const updatedData = { title: 'Updated Recipe Title' };
            const res = await request(app)
                .put(`/api/recipes/${testRecipeId}`)
                .send(updatedData)
                .expect(200);
            expect(res.body).toHaveProperty('message');
        });

        it('should return 404 for updating non-existent recipe', async () => {
            const res = await request(app)
                .put('/api/recipes/99999')
                .send({ title: 'Test' })
                .expect(404);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('DELETE /api/recipes/:id', () => {
        it('should delete an existing recipe', async () => {
            const newRecipe = { title: 'To Be Deleted', description: 'Delete me' };
            const createRes = await request(app)
                .post('/api/recipes')
                .send(newRecipe)
                .expect(201);
            const deleteRes = await request(app)
                .delete(`/api/recipes/${createRes.body.id}`)
                .expect(200);
            expect(deleteRes.body).toHaveProperty('message');
        });

        it('should return 404 for deleting non-existent recipe', async () => {
            const res = await request(app)
                .delete('/api/recipes/99999')
                .expect(404);
            expect(res.body).toHaveProperty('error');
        });
    });

    describe('Edge Cases and Error Handling', () => {
        it('should handle special characters in inputs', async () => {
            const recipe = {
                title: 'Recipe with @#$% special characters!',
                description: 'Test description'
            };
            const res = await request(app)
                .post('/api/recipes')
                .send(recipe)
                .expect(201);
            expect(res.body).toHaveProperty('id');
        });
    });
});

afterAll(async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
});