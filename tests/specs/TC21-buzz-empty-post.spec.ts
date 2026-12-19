import { test, expect } from '../../fixtures/testFixtures';

test('[TC21] does not create a post when the composer is empty', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  await navigation.openBuzz();
  const initialPostCount = await buzzPage.postCards.count();

  await buzzPage.postButton.click();

  await expect(buzzPage.postInput).toHaveValue('');
  await expect(buzzPage.postCards).toHaveCount(initialPostCount);
});
