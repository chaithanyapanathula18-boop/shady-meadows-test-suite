import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly contactHeading: Locator;
  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly phoneField: Locator;
  readonly subjectField: Locator;
  readonly messageField: Locator;
  readonly submitButton: Locator;
  readonly bookNowLinks: Locator;
  readonly roomCards: Locator;
  readonly logo: Locator;
  readonly hotelName: Locator;

  constructor(page: Page) {
    super(page);

    this.contactHeading = page.getByRole('heading', { name: /send us a message/i });
    this.nameField = page.locator('#name');
    this.emailField = page.locator('#email');
    this.phoneField = page.locator('#phone');
    this.subjectField = page.locator('#subject');
    this.messageField = page.locator('#description');
    this.submitButton = page.getByRole('button', { name: /submit/i });

    this.bookNowLinks = page.getByRole('link', { name: /book now/i });
    this.roomCards = page.locator('.hotel-room-info, .room-details, [class*="room"]');

    this.logo = page.locator('.hotel-logoUrl img, img[alt*="logo"]').first();
    this.hotelName = page.getByRole('heading', { level: 1 }).first();
  }

  async goto() {
    await this.navigateTo('/');
  }

  async fillContactForm(data: { name: string; email: string; phone: string; subject: string; message: string }) {
    await this.nameField.fill(data.name);
    await this.emailField.fill(data.email);
    await this.phoneField.fill(data.phone);
    await this.subjectField.fill(data.subject);
    await this.messageField.fill(data.message);
  }

  async submitContactForm() {
    await this.submitButton.click();
  }

  async getBookNowCount() {
    return this.bookNowLinks.count();
  }

  async getRoomCardCount() {
    return this.roomCards.count();
  }
}
