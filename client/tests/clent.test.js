import { Selector } from 'testcafe';

fixture`Recipe Book Client Tests`
    .page`../index.html`;

test('Page loads successfully', async t => {
    await t
        .expect(Selector('.header h1').innerText).contains('Recipe Book')
        .expect(Selector('.search-box').exists).ok();
});

test('Add recipe button opens modal', async t => {
    await t
        .click('.add-btn')
        .expect(Selector('#recipeModal').hasClass('active')).ok()
        .click('.close-btn')
        .expect(Selector('#recipeModal').hasClass('active')).notOk();
});

test('Search input exists', async t => {
    await t
        .expect(Selector('#searchInput').exists).ok()
        .typeText('#searchInput', 'pizza')
        .expect(Selector('#searchInput').value).eql('pizza');
});

test('Category filter exists', async t => {
    await t
        .expect(Selector('#categoryFilter').exists).ok()
        .expect(Selector('#categoryFilter option').count).gt(1);
});

test('Reset filters button works', async t => {
    await t
        .typeText('#searchInput', 'burger')
        .click('.reset-filters')
        .expect(Selector('#searchInput').value).eql('');
});