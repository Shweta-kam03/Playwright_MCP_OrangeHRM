import { test, expect } from '../../fixtures/testFixtures';

test('[TC24] verifies a unique post and its logged-in author', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  const message = `Playwright MCP unique post ${Date.now()}`;
  await navigation.openBuzz();
  await buzzPage.createPost(message);

  const post = buzzPage.postCard(message);
  await expect(post).toBeVisible();
  await expect(post.getByText(message, { exact: true })).toBeVisible();
  const author = post.locator('.orangehrm-buzz-post-emp-name');
  await expect(author).toBeVisible();
  await expect(author).not.toHaveText('');
});
