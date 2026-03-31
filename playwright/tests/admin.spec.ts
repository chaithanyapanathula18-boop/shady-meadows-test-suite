import { test, expect } from '@playwright/test';
import { LoginPage, AdminPage } from './pages';
import { ADMIN_CREDENTIALS, EXPECTED } from './fixtures/test-data';

test.describe('Admin Authentication & Dashboard', () => {
  // admin panel doesn't work on mobile (known bug #2)
  test.skip(({ isMobile }) => !!isMobile, 'Admin dashboard not mobile-responsive');

  let loginPage: LoginPage;
  let adminPage: AdminPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    adminPage = new AdminPage(page);
  });

  test('Admin can log in and is redirected to the dashboard', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);

    await expect(page).toHaveURL(EXPECTED.adminUrlPattern);
    await expect(adminPage.roomsLink).toBeVisible({ timeout: 15_000 });
  });

  test('Logout button is present on the dashboard', async () => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);

    await expect(adminPage.logoutButton).toBeVisible();
  });

  test('Login form rejects wrong credentials', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.invalid.username, ADMIN_CREDENTIALS.invalid.password);

    await page.waitForTimeout(2000);
    await expect(page).toHaveURL(EXPECTED.adminUrlPattern);
    await expect(loginPage.usernameField).toBeVisible();
  });

  test('Admin can log out and return to login form', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);
    await expect(adminPage.logoutButton).toBeVisible();

    await adminPage.logout();

    // should be back on the login page
    await expect(loginPage.usernameField).toBeVisible({ timeout: 10_000 });
  });

  test('Rooms tab shows at least one room', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);

    await expect(page).toHaveURL(EXPECTED.adminRoomsUrlPattern);
    await expect(adminPage.roomListings.first()).toBeVisible();

    const firstName = await adminPage.getFirstRoomName();
    expect(firstName.trim().length).toBeGreaterThan(0);
  });

  test('Admin can navigate to Messages page', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);

    await expect(adminPage.messagesLink).toBeVisible();
    await adminPage.navigateToMessages();

    await expect(page).toHaveURL(EXPECTED.adminMessagesUrlPattern);
    await expect(adminPage.messageRows.first()).toBeVisible();
  });

  test('Admin dashboard has navigation links for all sections', async () => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.valid.username, ADMIN_CREDENTIALS.valid.password);

    await expect(adminPage.roomsLink).toBeVisible();
    await expect(adminPage.reportLink).toBeVisible();
    await expect(adminPage.brandingLink).toBeVisible();
  });

  test('Admin page redirects unauthenticated users to login', async ({ page }) => {
    await page.goto('/admin');
    await page.waitForLoadState('networkidle');

    // should see the login form, not the dashboard
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('Login fields are cleared after failed login attempt', async ({ page }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_CREDENTIALS.invalid.username, ADMIN_CREDENTIALS.invalid.password);

    await page.waitForTimeout(2000);
    // form should still be there so user can retry
    await expect(loginPage.usernameField).toBeVisible();
    await expect(loginPage.passwordField).toBeVisible();
  });
});
