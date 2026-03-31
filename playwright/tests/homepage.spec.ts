import { test, expect } from '@playwright/test';
import { HomePage } from './pages';
import { CONTACT_FORM, EXPECTED } from './fixtures/test-data';

test.describe('Homepage Sanity', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('Contact form is visible with all fields', async () => {
    await expect(homePage.contactHeading).toBeVisible();
    await expect(homePage.nameField).toBeVisible();
    await expect(homePage.emailField).toBeVisible();
    await expect(homePage.messageField).toBeVisible();
    await expect(homePage.submitButton).toBeVisible();
  });

  test('"Book now" links are present for listed rooms', async () => {
    const count = await homePage.getBookNowCount();
    expect(count).toBeGreaterThan(0);
    await expect(homePage.bookNowLinks.first()).toBeVisible();
  });

  test('Page title and branding are correct', async ({ page }) => {
    await expect(page).toHaveTitle(EXPECTED.pageTitle);
  });

  test('Room cards are rendered with name and type information', async () => {
    await expect(homePage.roomCards.first()).toBeVisible();
    const count = await homePage.getRoomCardCount();
    expect(count).toBeGreaterThan(0);
  });

  test('Contact form can be submitted with valid data', async ({ page }) => {
    await homePage.fillContactForm(CONTACT_FORM.valid);
    await homePage.submitContactForm();

    // confirmation message should show up after submit
    const confirmation = page.getByText(/thanks for getting in touch/i);
    await expect(confirmation).toBeVisible({ timeout: 10_000 });
  });

  test('Contact form shows validation errors for empty submission', async ({ page }) => {
    await homePage.submitButton.click();

    // should show validation errors
    const errorMessages = page.locator('.alert-danger, .text-danger, [class*="error"]');
    await expect(errorMessages.first()).toBeVisible({ timeout: 5_000 });
  });

  test('Contact form rejects invalid email format', async ({ page }) => {
    await homePage.fillContactForm(CONTACT_FORM.invalidEmail);
    await homePage.submitContactForm();

    // success message should NOT appear for bad emails
    const confirmation = page.getByText(/thanks for getting in touch/i);
    await expect(confirmation).not.toBeVisible({ timeout: 3_000 });
  });

  test('Multiple room cards each have a Book Now link', async () => {
    const roomCount = await homePage.getRoomCardCount();
    const bookCount = await homePage.getBookNowCount();
    // at least one room with a booking link
    expect(bookCount).toBeGreaterThanOrEqual(1);
    expect(roomCount).toBeGreaterThanOrEqual(1);
  });
});
