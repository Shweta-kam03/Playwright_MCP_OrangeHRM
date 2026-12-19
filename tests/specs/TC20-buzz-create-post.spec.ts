import { test, expect } from '../../fixtures/testFixtures';

test('[TC20] creates the specified Buzz post', async ({
  authenticatedPage,
  navigation,
  buzzPage,
}) => {
  const message =
    'Automation testing with Playwright MCP is working successfully.';
  await navigation.openBuzz();
  await buzzPage.createPost(message);

  await expect(buzzPage.post(message)).toBeVisible();
});
