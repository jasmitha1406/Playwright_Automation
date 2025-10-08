import { test, expect } from '@playwright/test';

test('Signin existing user', async ({ page }) => {
  const ACCESS_CODE = process.env.ACCESS_CODE ?? 'Cats_and_dogs_4ever!'; 
  const EMAIL = process.env.TEST_EMAIL ?? 'vjasmitha@stratapps.com';
  const PASSWORD = process.env.TEST_PASSWORD ?? 'password';

  await page.goto('https://release.animalbiome.com/', { waitUntil: 'domcontentloaded' });

  // wait for the in-page access-code modal, fill it and submit
  const accessInput = page.getByPlaceholder('Access Code');
  await accessInput.waitFor({ state: 'visible', timeout: 5000 });
  await accessInput.fill(ACCESS_CODE);
  await page.getByRole('button', { name: 'Access' }).click();
  await page.waitForTimeout(2000); // wait a bit for the modal to close

  // wait for the login form to appear and fill credentials
  await page.click('text=sign in manually instead', { timeout: 4000 });
  await page.waitForTimeout(2000);
  const emailInput = page.getByPlaceholder('Enter your email');
  await emailInput.waitFor({ state: 'visible', timeout: 5000 });
  await emailInput.fill(EMAIL);

  await page.waitForTimeout(2000);
  const passwordInput = page.getByPlaceholder('Enter your password');
  await passwordInput.fill(PASSWORD);

  // click Sign In and wait for navigation to finish
    page.getByRole('button', { name: /sign in/i }).click();

  await page.waitForTimeout(5000);
  await expect(page).toHaveURL('https://release.animalbiome.com/home/dashboard', { timeout: 10000 });
  console.log('✅ Logged in successfully');
});


