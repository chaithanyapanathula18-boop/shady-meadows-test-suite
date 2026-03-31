import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  readonly logoutButton: Locator;
  readonly roomsLink: Locator;
  readonly messagesLink: Locator;
  readonly reportLink: Locator;
  readonly brandingLink: Locator;
  readonly roomListings: Locator;
  readonly roomListingNames: Locator;
  readonly messageRows: Locator;

  constructor(page: Page) {
    super(page);
    this.logoutButton = page.getByRole('button', { name: /logout/i });
    this.roomsLink = page.getByRole('link', { name: /rooms/i }).first();
    this.messagesLink = page.getByRole('link', { name: /messages/i });
    this.reportLink = page.getByRole('link', { name: /report/i });
    this.brandingLink = page.getByRole('link', { name: /branding/i });
    this.roomListings = page.locator('[data-testid="roomlisting"]');
    this.roomListingNames = page.locator('[data-testid="roomlisting"] p');
    this.messageRows = page.locator('.row.detail, [data-testid*="message"]');
  }

  async navigateToMessages() {
    await this.messagesLink.click();
    await this.waitForPageReady();
  }

  async navigateToRooms() {
    await this.roomsLink.click();
    await this.waitForPageReady();
  }

  async getRoomCount() {
    return this.roomListings.count();
  }

  async getFirstRoomName() {
    return this.roomListingNames.first().innerText();
  }

  async logout() {
    await this.logoutButton.click();
    await this.waitForPageReady();
  }
}
