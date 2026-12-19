import { test, expect } from '../../fixtures/testFixtures';

test('[TC19] opens Buzz and displays its post composer', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  await navigation.openBuzz();

  await expect(buzzPage.heading).toBeVisible();
  await expect(buzzPage.postInput).toBeVisible();
  await expect(buzzPage.postButton).toBeVisible();
});
