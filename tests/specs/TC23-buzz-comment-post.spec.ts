import { test, expect } from '../../fixtures/testFixtures';

test('[TC23] adds a comment to the selected post', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  const message = `Playwright comment test ${Date.now()}`;
  const comment =
    'Great post. Playwright MCP automation is useful for UI testing.';
  await navigation.openBuzz();
  await buzzPage.createPost(message);
  await expect(buzzPage.post(message)).toBeVisible();

  await buzzPage.addComment(message, comment);

  await expect(buzzPage.postCard(message).getByText(comment)).toBeVisible();
});
