# Playwright MCP Test Generator — OrangeHRM Test Prompts

## Application Under Test

**Application:** OrangeHRM Open Source Demo  
**URL:** https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

**Demo Credentials:**

- Username: `Admin`
- Password: `admin123`

> The credentials are publicly displayed on the OrangeHRM demo login page.

---

# 1. Login — Valid Credentials

### Prompt

```text
Navigate to the OrangeHRM login page.

Inspect the page using Playwright MCP and identify the Username field, Password field, and Login button using stable user-facing locators.

Enter the valid demo credentials:
Username: Admin
Password: admin123

Click Login.

Verify that the login is successful by confirming that the Dashboard page is displayed and that the main application navigation is visible.

Generate a Playwright TypeScript test for this scenario.

Use Playwright best practices:
- Prefer getByRole(), getByLabel(), or other stable locators.
- Do not use arbitrary waitForTimeout().
- Add meaningful assertions.
- Do not hard-code XPath unless absolutely necessary.
```

---

# 2. Login — Invalid Username

### Prompt

```text
Navigate to the OrangeHRM login page.

Enter an invalid username and the valid password.

Click Login.

Verify that the user is not authenticated and an appropriate login validation/error message is displayed.

Inspect the actual application response using Playwright MCP instead of assuming the error message.

Generate the Playwright TypeScript test with stable locators and meaningful assertions.
```

---

# 3. Login — Invalid Password

### Prompt

```text
Navigate to the OrangeHRM login page.

Enter the valid username "Admin" and an invalid password.

Click Login.

Verify that login fails and the appropriate authentication error message is displayed.

Use Playwright MCP to inspect the actual error message and locator.

Generate an executable Playwright TypeScript test.
```

---

# 4. Login — Empty Credentials

### Prompt

```text
Navigate to the OrangeHRM login page.

Without entering any username or password, click the Login button.

Verify that validation messages are displayed for the required fields.

Inspect the actual validation messages through Playwright MCP.

Generate a Playwright TypeScript test that validates both required-field messages.
```

---

# 5. Login — Username Only

### Prompt

```text
Navigate to the OrangeHRM login page.

Enter a valid username but leave the Password field empty.

Click Login.

Verify that the password mandatory-field validation is displayed.

Generate a Playwright TypeScript test using stable locators.
```

---

# 6. Login — Password Only

### Prompt

```text
Navigate to the OrangeHRM login page.

Leave the Username field empty and enter a password.

Click Login.

Verify that the username mandatory-field validation is displayed.

Generate a Playwright TypeScript test.
```

---

# 7. Logout

### Prompt

```text
Login to OrangeHRM using the valid Admin credentials.

After successful login, inspect the Dashboard and identify the user profile/menu used for logout.

Open the user menu and select Logout.

Verify that the user is redirected to the OrangeHRM login page.

Verify that the Username and Password fields are available again.

Generate a Playwright TypeScript test using stable locators discovered through Playwright MCP.
```

---

# 8. Verify Dashboard After Login

### Prompt

```text
Login to OrangeHRM with the Admin account.

Verify that the Dashboard page is displayed.

Inspect the page using Playwright MCP and verify important dashboard elements such as:
- Dashboard heading
- Main navigation
- User profile/menu
- Dashboard widgets

Do not assume exact element names. Inspect the application and use the actual accessible names.

Generate a Playwright TypeScript test with appropriate assertions.
```

---

# 9. Verify Admin Module Access

### Prompt

```text
Login to OrangeHRM using the Admin account.

Inspect the main navigation menu.

Verify that the Admin module is visible and accessible to the Admin user.

Click the Admin module.

Verify that the Admin page is loaded successfully.

Verify that the page contains the appropriate Admin-related heading/content.

Generate a Playwright TypeScript test.

Use Playwright MCP to discover the actual navigation element and page structure.
```

The Admin module is intended for administrative users, while access is restricted for ordinary ESS users.

---

# 10. Verify Admin Module Navigation

### Prompt

```text
Login as Admin.

Navigate to the Admin module.

Inspect all visible navigation/options available within the Admin module.

Identify the available sections such as User Management or other currently displayed Admin options.

Verify that the Admin module loads without errors.

Generate a Playwright TypeScript test that validates Admin module accessibility and the presence of the primary Admin navigation elements.

Do not assume the exact menu structure. Discover it through Playwright MCP.
```

---

# 11. Search Employee

### Prompt

```text
Login to OrangeHRM as Admin.

Navigate to the Employee Management / PIM section.

Open the Employee List.

Inspect the available search/filter controls.

Search for an existing employee using the Employee Name field.

Click Search.

Verify that the employee matching the search criteria is displayed in the results.

Capture the actual employee name from the application and use it in the assertion.

Generate a Playwright TypeScript test using stable locators.
```

OrangeHRM documentation confirms that Employee List supports filtering by employee name, employee ID, employment status, supervisor, job title, sub-unit, location, and other criteria.

---

# 12. Search Employee by Employee ID

### Prompt

```text
Login as Admin.

Navigate to Employee Management / PIM and open Employee List.

Inspect the filter/search controls.

Search for an employee using Employee ID.

Submit the search.

Verify that the result contains the employee associated with the entered Employee ID.

Generate a Playwright TypeScript test.

Use MCP to identify the actual Employee ID field and result table structure.
```

---

# 13. Search Employee — No Matching Result

### Prompt

```text
Login as Admin.

Navigate to the Employee List.

Search for an employee using a name or Employee ID that does not exist.

Click Search.

Verify that the application displays the appropriate "No Records Found" or equivalent result.

Do not assume the exact text. Inspect the actual application through Playwright MCP.

Generate a Playwright TypeScript test.
```

---

# 14. Clear Employee Search

### Prompt

```text
Login as Admin.

Navigate to the Employee List.

Enter employee search criteria and execute the search.

Verify that filtered results are displayed.

Use the Reset/Clear functionality available on the page.

Verify that the search criteria are cleared and the employee list returns to its default state.

Generate a Playwright TypeScript test.
```

---

# 15. Add New Employee

### Prompt

```text
Login to OrangeHRM as Admin.

Navigate to the Employee Management / PIM section.

Open the Employee List.

Identify and click the Add Employee option.

Inspect the Add Employee form using Playwright MCP.

Enter valid employee information:
First Name: John
Middle Name: Test
Last Name: Automation

If the application generates or requires an Employee ID, inspect the current behavior and handle it appropriately.

Save the employee.

Verify that the employee is successfully created.

Verify the employee name appears in the resulting employee profile or employee list.

Generate an executable Playwright TypeScript test using stable locators.
```

OrangeHRM's documentation confirms that administrators can add employees through Employee Management → Employee List → Add Employee.

---

# 16. Add Employee — Mandatory Field Validation

### Prompt

```text
Login as Admin.

Navigate to Add Employee.

Leave mandatory employee fields empty.

Attempt to save the employee.

Verify that mandatory-field validation messages are displayed.

Use Playwright MCP to identify the actual required fields and validation messages.

Generate a Playwright TypeScript negative test.
```

---

# 17. Add Employee — Duplicate Employee

### Prompt

```text
Login as Admin.

Navigate to Add Employee.

Attempt to create an employee using data that already exists in the system.

Submit the form.

Verify how the application handles duplicate employee information.

Inspect the actual application response through Playwright MCP.

Generate a Playwright TypeScript test that validates the observed behavior.
```

---

# 18. Verify Employee After Creation

### Prompt

```text
Create a new employee through the Add Employee workflow.

Capture the employee name or Employee ID used during creation.

Navigate to the Employee List.

Search for the newly created employee.

Verify that exactly the expected employee appears in the search results.

Generate a Playwright TypeScript test.

Use test data that can be uniquely identified to avoid conflicts with existing demo data.
```

---

# 19. Buzz Module — Open Buzz

### Prompt

```text
Login to OrangeHRM.

Navigate to the Buzz module.

Inspect the page using Playwright MCP.

Verify that the Buzz page is displayed and that the post/status creation functionality is available.

Generate a Playwright TypeScript test using stable locators and meaningful assertions.
```

OrangeHRM documents Buzz as a social-style employee area where users can create posts and interact with posts.

---

# 20. Buzz Module — Create Post

### Prompt

```text
Login to OrangeHRM as Admin.

Navigate to the Buzz module.

Inspect the Buzz page and identify the status/post input area and Post button.

Create a new post with the following message:

"Automation testing with Playwright MCP is working successfully."

Submit the post.

Verify that the newly created post is displayed in the Buzz timeline.

Verify that the post contains the exact text submitted.

Generate a Playwright TypeScript test.
```

---

# 21. Buzz Module — Empty Post Validation

### Prompt

```text
Login to OrangeHRM.

Navigate to Buzz.

Attempt to submit an empty post without entering any text.

Inspect the application's behavior.

Verify whether the Post action is disabled or whether a validation message is displayed.

Generate a Playwright TypeScript test based on the actual behavior discovered through MCP.
```

---

# 22. Buzz Module — Like Post

### Prompt

```text
Login to OrangeHRM.

Navigate to Buzz.

Identify an existing post in the timeline.

Inspect the available interaction controls.

Like the selected post.

Verify that the like state or like count changes appropriately.

Generate a Playwright TypeScript test.

Use the post content to uniquely identify the target post rather than relying on positional selectors.
```

---

# 23. Buzz Module — Comment on Post

### Prompt

```text
Login to OrangeHRM.

Navigate to Buzz.

Identify an existing post.

Add the following comment:

"Great post. Playwright MCP automation is useful for UI testing."

Submit the comment.

Verify that the comment is displayed under the correct post.

Generate a Playwright TypeScript test using stable locators.
```

---

# 24. Buzz Module — Verify Newly Created Post

### Prompt

```text
Login to OrangeHRM.

Navigate to Buzz.

Create a unique post using a dynamically generated test message.

Verify that the post appears in the Buzz timeline.

Use the unique message to locate the post.

Verify:
1. Post content is correct.
2. Post is associated with the logged-in user.
3. Post is visible in the timeline.

Generate the Playwright TypeScript test.
```

---

# 25. Employee Directory

### Prompt

```text
Login to OrangeHRM.

Navigate to Employee Management / Directory.

Inspect the directory page.

Search for an existing employee if search functionality is available.

Verify that employee information such as employee name, job title, department/sub-unit, or location is displayed.

Generate a Playwright TypeScript test using the actual controls discovered through MCP.
```

The OrangeHRM documentation describes Directory as a location for viewing employee information such as employee name, job title, sub-unit, location, and work email.

---

# 26. Verify User Profile Menu

### Prompt

```text
Login to OrangeHRM as Admin.

Inspect the user profile/menu in the application header.

Open the menu.

Verify the available options.

Specifically verify that the Logout option is available.

Generate a Playwright TypeScript test using accessible locators discovered through MCP.
```

---

# 27. Forgot Password

### Prompt

```text
Navigate to the OrangeHRM login page.

Click the Forgot your password link.

Verify that the password reset page is displayed.

Inspect the page using Playwright MCP.

Verify that the Username field and Reset/Cancel controls are available.

Generate a Playwright TypeScript test.
```

The current demo exposes a password-reset page requiring a username.

---

# 28. Forgot Password — Empty Username

### Prompt

```text
Navigate to the OrangeHRM password reset page.

Leave the Username field empty.

Attempt to submit the password reset request.

Verify the validation behavior.

Inspect the actual validation message using Playwright MCP.

Generate a Playwright TypeScript test.
```

---

# 29. End-to-End Employee Workflow

### Prompt

```text
Execute the following end-to-end workflow in OrangeHRM using Playwright MCP:

1. Navigate to the login page.
2. Login using the Admin credentials.
3. Verify successful login.
4. Navigate to Employee Management / PIM.
5. Add a new employee with unique test data.
6. Verify that the employee is created.
7. Navigate back to Employee List.
8. Search for the newly created employee.
9. Verify that the employee appears in search results.
10. Navigate to Buzz.
11. Create a post containing a unique test message.
12. Verify that the post appears.
13. Open the user profile menu.
14. Logout.
15. Verify that the login page is displayed.

Generate a complete Playwright TypeScript end-to-end test.

Use stable locators, Playwright auto-waiting, meaningful assertions, and reusable functions/page objects where appropriate.
```

---

# 30. Generate Test Cases Automatically

### Prompt

```text
Act as a Senior QA Automation Engineer.

Using Playwright MCP, inspect the OrangeHRM application at:

https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Login using the available demo Admin credentials.

Explore the application and identify major testable modules and workflows.

Generate a comprehensive test suite covering, at minimum:

- Login
- Logout
- Dashboard
- Admin
- Employee Management / PIM
- Employee Search
- Add Employee
- Employee Directory
- Buzz
- Password Reset

For each module generate:
- Positive scenarios
- Negative scenarios
- Boundary scenarios where applicable
- Validation scenarios
- Navigation scenarios
- Permission/access scenarios where applicable

For every test:
1. Provide a clear test name.
2. Provide preconditions.
3. Provide test steps.
4. Provide expected results.
5. Generate Playwright TypeScript automation code.
6. Use stable locators.
7. Use Playwright assertions.
8. Avoid arbitrary waits.
9. Avoid brittle XPath.
10. Reuse common login/logout functionality.
11. Use Page Object Model where it improves maintainability.

Do not invent UI elements, labels, buttons, or validation messages.

Inspect the live application through Playwright MCP before generating selectors.
```

---

# 31. Generate Tests From a User Story

### Prompt

```text
Act as a Playwright MCP Test Generator.

I will provide a user story.

First:
1. Understand the acceptance criteria.
2. Identify the application workflow involved.
3. Inspect the OrangeHRM application using MCP.
4. Map the acceptance criteria to UI elements.
5. Generate positive and negative test scenarios.
6. Generate executable Playwright TypeScript tests.

For every generated test:
- Use stable locators.
- Prefer accessibility-based selectors.
- Add meaningful assertions.
- Do not use arbitrary waits.
- Do not guess selectors.
- Do not invent application behavior.
- Reuse existing page objects when possible.

User Story:

[PASTE USER STORY HERE]
```

---

# 32. Generate Tests From a Requirement

### Prompt

```text
Act as a Senior QA Engineer specializing in Playwright and MCP.

Analyze the following requirement.

Requirement:
[PASTE REQUIREMENT HERE]

Use Playwright MCP to inspect the OrangeHRM application.

Generate:

1. Test scenarios
2. Test cases
3. Preconditions
4. Test data
5. Expected results
6. Playwright TypeScript automation
7. Negative scenarios
8. Boundary scenarios
9. Validation scenarios

Before generating automation code, inspect the actual application and identify the correct UI controls.

Do not use hard-coded XPath unless no better locator is available.

Use:
- getByRole()
- getByLabel()
- getByPlaceholder()
- getByText()
- getByTestId()

where appropriate.

Use Playwright's built-in auto-waiting and expect assertions.

Return clean, maintainable, executable TypeScript.
```

---

# 33. Self-Healing Locator Prompt

### Prompt

```text
Act as a Playwright MCP self-healing test generator.

If a generated locator fails:

1. Inspect the current page using MCP.
2. Identify the intended UI element based on its role, label, text, placeholder, or surrounding context.
3. Determine whether the element has changed.
4. Replace the fragile locator with the most reliable available locator.
5. Re-run the interaction.
6. Validate that the intended action occurred.

Do not blindly retry the same failed locator.

Prefer:
getByRole()
getByLabel()
getByPlaceholder()
getByText()
getByTestId()

Only use CSS/XPath when necessary.

After repairing the locator, provide the updated Playwright TypeScript code.
```

---

# 34. Regression Suite Generation

### Prompt

```text
Act as a Senior QA Automation Engineer.

Using Playwright MCP, inspect the OrangeHRM application and create a regression test suite.

Prioritize business-critical workflows:

P0:
- Login
- Logout
- Dashboard access
- Admin access
- Employee creation
- Employee search

P1:
- Employee Directory
- Buzz post creation
- Buzz interactions
- Password reset

For each test:
- Create a unique test name.
- Identify prerequisites.
- Use reusable authentication.
- Use stable locators.
- Add meaningful assertions.
- Avoid arbitrary waits.
- Keep tests independent.
- Generate Playwright TypeScript.

Group tests using test.describe().
```

---

# 35. Prompt for MCP Agent — Complete Autonomous Test Generation

### Prompt

```text
You are an autonomous Playwright MCP Test Generator.

Application:
OrangeHRM Open Source Demo

URL:
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Your objective is to explore the application and generate reliable Playwright TypeScript automation.

Follow this sequence:

PHASE 1 — APPLICATION DISCOVERY
- Open the application.
- Inspect the login page.
- Identify all relevant interactive elements.
- Login using the available demo credentials.
- Inspect the Dashboard.
- Discover available modules and navigation.

PHASE 2 — TEST DISCOVERY
Identify testable workflows for:
- Login
- Logout
- Dashboard
- Admin
- Employee Management
- Employee Search
- Add Employee
- Employee Directory
- Buzz
- Password Reset

PHASE 3 — SCENARIO GENERATION
For every workflow generate:
- Positive tests
- Negative tests
- Validation tests
- Boundary tests where applicable
- Navigation tests
- Permission/access tests where applicable

PHASE 4 — LOCATOR DISCOVERY
For every test:
- Inspect the actual DOM/accessibility information through MCP.
- Prefer getByRole().
- Then getByLabel().
- Then getByPlaceholder().
- Then getByText().
- Then getByTestId().
- Use CSS/XPath only when required.

Never invent selectors.

PHASE 5 — CODE GENERATION
Generate clean Playwright TypeScript.

Follow:
- Arrange → Act → Assert
- Page Object Model where appropriate
- Playwright auto-waiting
- expect assertions
- Reusable authentication
- Independent tests
- Meaningful test names

Do not use:
- waitForTimeout() unless technically necessary
- brittle nth-child selectors
- unnecessary XPath
- hard-coded credentials in reusable production code
- test dependencies based on execution order

PHASE 6 — VALIDATION
After generating each test:
- Execute it when execution tools are available.
- Inspect failures.
- Diagnose locator or synchronization issues.
- Repair the test.
- Re-run the test.
- Confirm the final test behavior.

PHASE 7 — OUTPUT

Return:

1. Test Scenario
2. Preconditions
3. Test Data
4. Test Steps
5. Expected Result
6. Playwright TypeScript Code
7. Locator Strategy
8. Validation Result
9. Any assumptions or limitations

The final automation must represent actual OrangeHRM application behavior discovered through MCP, not assumed behavior.
```

---

# 36. Recommended Prompt Template for Future Modules

Use this reusable template whenever a new OrangeHRM feature needs automation:

```text
Act as a Senior QA Automation Engineer using Playwright MCP.

Application:
OrangeHRM

URL:
https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

Feature:
[FEATURE NAME]

Business Requirement:
[REQUIREMENT]

Perform the following:

1. Login if authentication is required.
2. Navigate to the relevant module.
3. Inspect the page using Playwright MCP.
4. Identify all required UI elements.
5. Determine the correct user-facing locators.
6. Execute the required workflow.
7. Verify the expected result.
8. Identify relevant negative and boundary scenarios.
9. Generate Playwright TypeScript tests.
10. Use stable locators and Playwright auto-waiting.
11. Add meaningful assertions.
12. Avoid arbitrary waits and brittle selectors.
13. Use Page Object Model if appropriate.
14. Validate the generated test when execution capability is available.

Do not assume:
- Element names
- Button labels
- Error messages
- URLs
- DOM structure
- Selector values

Use Playwright MCP to discover the actual application state before generating automation.

Expected output:

- Test scenarios
- Preconditions
- Test data
- Test steps
- Expected results
- Playwright TypeScript code
- Locator strategy
- Execution/validation result
```

## Key Principle

**The MCP agent should inspect first and generate second.**

Do not instruct the agent to blindly generate selectors from the prompt. The preferred flow is:

```text
Natural Language Requirement
        ↓
Playwright MCP
        ↓
Application Inspection
        ↓
UI / Accessibility Discovery
        ↓
Test Scenario Generation
        ↓
Stable Locator Selection
        ↓
Playwright TypeScript Generation
        ↓
Test Execution
        ↓
Failure Analysis
        ↓
Locator/Test Healing
        ↓
Validated Automation
```

---

## Generated Test Cases (TC01-TC29)

The following cases map to the executable application scenarios above. Each case is documented here, while its matching Playwright test is maintained in a separate TypeScript spec.

**Application:** OrangeHRM Open Source Demo  
**Base URL:** `https://opensource-demo.orangehrmlive.com`  
**Authentication:** Admin demo account; override with `ORANGEHRM_USERNAME` and `ORANGEHRM_PASSWORD`.

Run the suite with `npm run test:orangehrm`. Set `ORANGEHRM_BASE_URL` to target a dedicated instance. Scenarios that add employees or Buzz posts create persistent data; use a dedicated test instance for repeated runs. Employee search and duplicate-ID scenarios use demo records and may need updated test data if the demo dataset changes.

### TC01 - Login with valid credentials

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Valid Admin demo credentials.
- **Steps:** Enter the username and password, then select **Login**.
- **Expected result:** The Dashboard opens and the main application navigation is visible.
- **Automation:** [TC01-login-valid.spec.ts](./specs/TC01-login-valid.spec.ts)

### TC02 - Login with invalid username

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Unknown username and valid Admin demo password.
- **Steps:** Enter the invalid username and valid password, then select **Login**.
- **Expected result:** Authentication is rejected and the invalid-credentials message is displayed.
- **Automation:** [TC02-login-invalid-username.spec.ts](./specs/TC02-login-invalid-username.spec.ts)

### TC03 - Login with invalid password

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Valid Admin username and invalid password.
- **Steps:** Enter the valid username and invalid password, then select **Login**.
- **Expected result:** Authentication is rejected and the invalid-credentials message is displayed.
- **Automation:** [TC03-login-invalid-password.spec.ts](./specs/TC03-login-invalid-password.spec.ts)

### TC04 - Login with empty credentials

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Username and password are empty.
- **Steps:** Leave both fields empty and select **Login**.
- **Expected result:** Required-field validation is displayed for both fields.
- **Automation:** [TC04-login-empty-credentials.spec.ts](./specs/TC04-login-empty-credentials.spec.ts)

### TC05 - Login with username only

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Valid Admin username; empty password.
- **Steps:** Enter the username, leave the password empty, and select **Login**.
- **Expected result:** Password required-field validation is displayed and login does not proceed.
- **Automation:** [TC05-login-username-only.spec.ts](./specs/TC05-login-username-only.spec.ts)

### TC06 - Login with password only

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** Empty username; password populated.
- **Steps:** Leave the username empty, enter a password, and select **Login**.
- **Expected result:** Username required-field validation is displayed and login does not proceed.
- **Automation:** [TC06-login-password-only.spec.ts](./specs/TC06-login-password-only.spec.ts)

### TC07 - Logout

- **Preconditions:** Signed in as the Admin demo user.
- **Test data:** None.
- **Steps:** Open the profile menu and select **Logout**.
- **Expected result:** The login page is displayed with username and password fields available.
- **Automation:** [TC07-logout.spec.ts](./specs/TC07-logout.spec.ts)

### TC08 - Verify the Dashboard

- **Preconditions:** Signed in as the Admin demo user.
- **Test data:** None.
- **Steps:** Inspect the Dashboard heading, main navigation, profile menu trigger, and widgets.
- **Expected result:** Dashboard heading, navigation, profile, Time at Work, and Quick Launch are visible.
- **Automation:** [TC08-dashboard.spec.ts](./specs/TC08-dashboard.spec.ts)

### TC09 - Verify Admin module access

- **Preconditions:** Signed in as the Admin demo user.
- **Test data:** None.
- **Steps:** Select **Admin** in the side navigation.
- **Expected result:** The Admin System Users page loads successfully.
- **Automation:** [TC09-admin-access.spec.ts](./specs/TC09-admin-access.spec.ts)

### TC10 - Verify Admin module navigation

- **Preconditions:** Signed in as the Admin demo user.
- **Test data:** None.
- **Steps:** Open the Admin module and inspect its primary top navigation.
- **Expected result:** User Management, Job, Organization, and Qualifications sections are visible.
- **Automation:** [TC10-admin-navigation.spec.ts](./specs/TC10-admin-navigation.spec.ts)

### TC11 - Search employee by name

- **Preconditions:** Signed in as Admin; at least one employee matches the `Chris` prefix.
- **Test data:** Name prefix `Chris`; select a matching live autocomplete suggestion.
- **Steps:** Open PIM Employee List, enter `Chris`, select the first matching suggestion, and search.
- **Expected result:** The selected employee's row is displayed.
- **Automation:** [TC11-employee-search-name.spec.ts](./specs/TC11-employee-search-name.spec.ts)

### TC12 - Search employee by Employee ID

- **Preconditions:** Signed in as Admin; at least one employee matches the `Chris` prefix.
- **Test data:** Select a matching employee from the live name autocomplete and capture its displayed ID.
- **Steps:** Search by the selected employee's name, capture the ID from its row, reset the filter, and search by that ID.
- **Expected result:** The ID search returns the same employee row and ID.
- **Automation:** [TC12-employee-search-id.spec.ts](./specs/TC12-employee-search-id.spec.ts)

### TC13 - Search employee with no matching result

- **Preconditions:** Signed in as Admin and on the Employee List.
- **Test data:** A generated Employee ID that does not exist.
- **Steps:** Search using the generated Employee ID.
- **Expected result:** No employee data rows are shown; the table header remains.
- **Automation:** [TC13-employee-search-no-match.spec.ts](./specs/TC13-employee-search-no-match.spec.ts)

### TC14 - Clear employee search

- **Preconditions:** Signed in as Admin; seeded Employee ID `5000` is present.
- **Test data:** Employee ID `5000`.
- **Steps:** Search the Employee List by ID, then select **Reset**.
- **Expected result:** Search criteria clear and the default employee list is restored.
- **Automation:** [TC14-employee-search-reset.spec.ts](./specs/TC14-employee-search-reset.spec.ts)

### TC15 - Add a new employee

- **Preconditions:** Signed in as Admin and on the Add Employee form.
- **Test data:** Unique generated first name, middle name, and last name.
- **Steps:** Enter the employee name and save.
- **Expected result:** A successful-save message is displayed and the submitted first and last names remain in the form.
- **Automation:** [TC15-employee-add.spec.ts](./specs/TC15-employee-add.spec.ts)

### TC16 - Validate required employee fields

- **Preconditions:** Signed in as Admin and on the Add Employee form.
- **Test data:** Leave required name fields empty.
- **Steps:** Select **Save** without entering a first or last name.
- **Expected result:** Required validation appears for both required name fields.
- **Automation:** [TC16-employee-required-fields.spec.ts](./specs/TC16-employee-required-fields.spec.ts)

### TC17 - Reject duplicate Employee ID

- **Preconditions:** Signed in as Admin; seeded Employee ID `0550` already exists.
- **Test data:** Unique employee name and existing Employee ID `0550`.
- **Steps:** Enter the unique name and existing ID on Add Employee, then select **Save**.
- **Expected result:** Duplicate-ID validation is displayed and the employee is not created.
- **Automation:** [TC17-employee-duplicate-id.spec.ts](./specs/TC17-employee-duplicate-id.spec.ts)

### TC18 - Find employee after creation

- **Preconditions:** Signed in as Admin.
- **Test data:** Unique generated employee name.
- **Steps:** Create an employee and search Employee List using its generated first name, selecting the matching autocomplete result.
- **Expected result:** The matching result contains the created employee's first and last names.
- **Automation:** [TC18-employee-verify-created.spec.ts](./specs/TC18-employee-verify-created.spec.ts)

### TC19 - Open Buzz

- **Preconditions:** Signed in as Admin.
- **Test data:** None.
- **Steps:** Open the Buzz module.
- **Expected result:** Buzz heading, post composer, and **Post** button are visible.
- **Automation:** [TC19-buzz-open.spec.ts](./specs/TC19-buzz-open.spec.ts)

### TC20 - Create Buzz post

- **Preconditions:** Signed in as Admin and on Buzz.
- **Test data:** `Automation testing with Playwright MCP is working successfully.`
- **Steps:** Enter the message and select **Post**.
- **Expected result:** The timeline displays the submitted message.
- **Automation:** [TC20-buzz-create-post.spec.ts](./specs/TC20-buzz-create-post.spec.ts)

### TC21 - Submit an empty Buzz post

- **Preconditions:** Signed in as Admin and on Buzz.
- **Test data:** Empty post composer.
- **Steps:** Record the current number of posts and select **Post** without entering text.
- **Expected result:** The composer remains empty and no post is added.
- **Automation:** [TC21-buzz-empty-post.spec.ts](./specs/TC21-buzz-empty-post.spec.ts)

### TC22 - Like a Buzz post

- **Preconditions:** Signed in as Admin and on Buzz.
- **Test data:** Unique generated post message.
- **Steps:** Create a post with the unique message and like that post.
- **Expected result:** The target post changes to the liked state.
- **Automation:** [TC22-buzz-like-post.spec.ts](./specs/TC22-buzz-like-post.spec.ts)

### TC23 - Comment on a Buzz post

- **Preconditions:** Signed in as Admin and on Buzz.
- **Test data:** Unique post and comment `Great post. Playwright MCP automation is useful for UI testing.`
- **Steps:** Create a uniquely identifiable post and add the comment to it.
- **Expected result:** The comment is displayed under the selected post.
- **Automation:** [TC23-buzz-comment-post.spec.ts](./specs/TC23-buzz-comment-post.spec.ts)

### TC24 - Verify new Buzz post and author

- **Preconditions:** Signed in as Admin and on Buzz.
- **Test data:** Dynamically generated unique message.
- **Steps:** Create a post with the unique message and locate it in the timeline.
- **Expected result:** The post is visible with exact content and is associated with the logged-in user.
- **Automation:** [TC24-buzz-verify-post-author.spec.ts](./specs/TC24-buzz-verify-post-author.spec.ts)

### TC25 - Verify Employee Directory

- **Preconditions:** Signed in as Admin; employee matching the `Chris` prefix exists.
- **Test data:** Employee name prefix `Chris`.
- **Steps:** Open Directory and search for an employee matching the prefix.
- **Expected result:** Employee name and job title are displayed.
- **Automation:** [TC25-employee-directory.spec.ts](./specs/TC25-employee-directory.spec.ts)

### TC26 - Verify profile menu options

- **Preconditions:** Signed in as Admin.
- **Test data:** None.
- **Steps:** Open the profile menu.
- **Expected result:** About, Support, Change Password, and Logout are available.
- **Automation:** [TC26-profile-menu.spec.ts](./specs/TC26-profile-menu.spec.ts)

### TC27 - Open password reset

- **Preconditions:** OrangeHRM login page is available.
- **Test data:** None.
- **Steps:** Select **Forgot your password?**
- **Expected result:** Reset Password page displays Username, Reset Password, and Cancel controls.
- **Automation:** [TC27-forgot-password.spec.ts](./specs/TC27-forgot-password.spec.ts)

### TC28 - Submit password reset with empty username

- **Preconditions:** Password reset page is open.
- **Test data:** Empty username.
- **Steps:** Select **Reset Password** without entering a username.
- **Expected result:** Required validation is displayed for Username.
- **Automation:** [TC28-forgot-password-empty-username.spec.ts](./specs/TC28-forgot-password-empty-username.spec.ts)

### TC29 - End-to-end employee workflow

- **Preconditions:** Signed in as Admin.
- **Test data:** Unique generated employee name and Buzz post message.
- **Steps:** Create an employee and capture its ID; search by ID; create and verify a Buzz post; log out.
- **Expected result:** Employee and post are verified, then the login page is displayed.
- **Automation:** [TC29-employee-end-to-end.spec.ts](./specs/TC29-employee-end-to-end.spec.ts)