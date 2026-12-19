import { test, expect } from '../../fixtures/testFixtures';

test('[TC22] likes a post in the timeline', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  const message = `Playwright like test ${Date.now()}`;
  await navigation.openBuzz();
  await buzzPage.createPost(message);
  await expect(buzzPage.post(message)).toBeVisible();

  await buzzPage.likePost(message);

  await expect(
    buzzPage.postCard(message).locator('.orangehrm-buzz-stats'),
  ).toContainText(/1 Likes?/);
});
