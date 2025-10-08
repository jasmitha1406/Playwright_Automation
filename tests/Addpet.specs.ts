import { test, expect } from '@playwright/test';

test('Add a new pet', async ({ page }) => {
  const ACCESS_CODE = process.env.ACCESS_CODE ?? 'Cats_and_dogs_4ever!';
  const PET_NAME = process.env.PET_NAME ?? 'Fido';
  const PET_TYPE = process.env.PET_TYPE ?? 'Dog';
  const PET_BREED = process.env.PET_BREED ?? 'Border Collie';
  const PET_DOB = process.env.PET_DOB ?? '2020-01-01';

  // open site and handle access-code modal if present
  await page.goto('https://release.animalbiome.com/', { waitUntil: 'domcontentloaded' });
  const accessInput = page.getByPlaceholder('Access Code');
  if (await accessInput.count()) {
    await accessInput.fill(ACCESS_CODE);
    await page.getByRole('button', { name: 'Access' }).click();
    await page.getByText('WELCOME BACK').waitFor({ state: 'visible', timeout: 10000 });
  }

  // navigate to Pet Portal -> Add Pet (adjust selectors to your app)
  await page.click('text=Pet Portal', { timeout: 8000 });
  // If your app has a direct "Add Pet" link/button, replace the selector below
  await page.click('text=Add Pet', { timeout: 8000 });

  // fill the add-pet form (adjust placeholders/labels to match the real form)
  const nameInput = page.getByPlaceholder('Pet name');
  await nameInput.waitFor({ state: 'visible', timeout: 8000 });
  await nameInput.fill(PET_NAME);

  const typeSelect = page.getByLabel('Type');
  if (await typeSelect.count()) {
    await typeSelect.selectOption({ label: PET_TYPE }).catch(() => {});
  }

  const breedInput = page.getByPlaceholder('Breed');
  if (await breedInput.count()) await breedInput.fill(PET_BREED);

  const dobInput = page.getByPlaceholder('Date of birth');
  if (await dobInput.count()) await dobInput.fill(PET_DOB);

  // submit form and wait for a reliable post-submit signal:
  // Prefer waiting for the API response that creates the pet or a UI change showing the pet
  await Promise.all([
    page.waitForResponse(resp => resp.url().includes('/api/pets') && resp.status() >= 200 && resp.status() < 300, { timeout: 15000 }),
    page.getByRole('button', { name: /add pet|save|create/i }).click()
  ]);

  // assert the pet is visible in the UI (adjust selector to match actual list)
  await expect(page.getByText(PET_NAME, { exact: false })).toBeVisible({ timeout: 10000 });
});