import type { Locator, Page } from '@playwright/test';

export class BuzzPage {
  readonly heading: Locator;
  readonly postInput: Locator;
  readonly postButton: Locator;
  readonly postCards: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { name: 'Buzz', exact: true });
    this.postInput = page.getByRole('textbox', {
      name: "What's on your mind?",
    });
    this.postButton = page.getByRole('button', { name: 'Post', exact: true });
    this.postCards = page.locator('.orangehrm-buzz');
  }

  post(message: string): Locator {
    return this.postCard(message)
      .locator('.orangehrm-buzz-post-body-text')
      .filter({ hasText: message })
      .first();
  }

  postCard(message: string): Locator {
    return this.postCards.filter({ hasText: message }).first();
  }

  async createPost(message: string): Promise<void> {
    await this.postInput.fill(message);
    await this.postButton.click();
  }

  async likePost(message: string): Promise<void> {
    await this.postCard(message)
      .locator('.orangehrm-heart-icon')
      .click();
  }

  async addComment(message: string, comment: string): Promise<void> {
    const post = this.postCard(message);
    await post.getByText(/^\d+ Comments$/).click();
    const commentInput = post.getByPlaceholder('Write your comment...');
    await commentInput.fill(comment);
    await commentInput.press('Enter');
  }
}
