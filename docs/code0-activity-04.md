# Code0 Activity 04 — Automated API Testing and Debugging

## 1. Activity Overview

- **Project:** CareerTrack — Job Application Tracker
- **AI Tool:** Code0 VS Code Extension
- **Activity Type:** Automated Integration Testing, Code Review and Debugging
- **Technologies:** Node.js, node:test, node:assert/strict, Native Fetch API
- **Test File:** `backend/tests/api.test.js`

## 2. Objective

To develop an automated integration test suite for the CareerTrack backend and verify the functionality, validation, authentication, authorization and reliability of its REST API endpoints.

The objective was to test the running application without introducing unnecessary external testing dependencies or modifying existing application records.

## 3. Prompt Provided to Code0

*Reconstructed prompt summary based on the original interaction:*

> Review my CareerTrack MERN backend architecture, models, controllers, middleware and API routes. Generate an automated integration test script for backend/tests/api.test.js using Node.js built-in node:test, node:assert/strict and fetch.
>
> The backend runs at http://localhost:5000.
>
> Cover user registration, duplicate email validation, successful and unsuccessful login, JWT authentication, unauthorized access, application CRUD, search, filtering, sorting, dashboard statistics, invalid input and cross-user data isolation.
>
> Use existing API endpoints and response structures, unique test accounts and application records. Clean up application records created during testing without modifying existing user data.
>
> Do not install additional dependencies, access environment secrets or modify existing application source files. Explain the script and execution process.

## 4. Initial Code0 Response

Code0 inspected the existing backend architecture before generating the automated test implementation.

The initial inspection included:

- Backend directory structure.
- Database configuration.
- Existing backend models and controllers.
- Authentication middleware.
- API routes and response structures.

Code0 subsequently generated an initial test script containing approximately 886 lines of code.

### Proposed Test Coverage

| Category | Functionality |
|---|---|
| Registration | Account creation and duplicate email handling |
| Login | Valid and invalid credentials |
| Authentication | JWT verification and protected endpoints |
| Application CRUD | Create, retrieve, update and delete operations |
| Search | Company and position-based search |
| Filtering | Application status and job type |
| Sorting | Newest, oldest, company and deadline |
| Dashboard | Application totals and status counts |
| Validation | Invalid request data |
| Authorization | Cross-user data isolation |

## 5. Independent Review of Generated Code

The initial generated test script was reviewed with additional technical guidance before execution.

Several compatibility, reliability and test-quality issues were identified.

| Identified Issue | Required Improvement |
|---|---|
| ES module imports | Use CommonJS to match the backend |
| External node-fetch dependency | Use Node.js native fetch |
| Hardcoded test credentials | Generate unique credentials for each run |
| Inconsistent authentication tokens | Maintain separate tokens for two test users |
| Insufficient registration verification | Validate registration before using tokens |
| Incomplete application cleanup | Track created application IDs and owner tokens |
| Incorrect JSON assertion | Compare actual response objects correctly |
| Weak invalid URL assertion | Strictly require HTTP 400 |
| Incomplete cross-user testing | Verify unauthorized GET, PUT and DELETE operations |
| Weak dashboard assertions | Compare statistics against known test records |
| Repetitive request logic | Introduce reusable request helpers |
| Brittle error message assertions | Prioritize status codes and response structure |

These issues demonstrated that generated test code required review before it could be considered reliable.

## 6. Correction Prompt Provided to Code0

The following correction prompt was submitted after reviewing the initial implementation:

> I independently reviewed your generated api.test.js and identified several issues. Revise the complete test script with the following corrections:
>
> 1. Use CommonJS require() instead of ES module imports.
> 2. Remove the node-fetch import. Use Node.js 22 native global fetch.
> 3. Generate unique test emails and passwords for every test run using crypto.randomUUID().
> 4. Register two dedicated test users once and maintain separate, consistent authentication tokens.
> 5. Verify successful registration before using any token.
> 6. Track every successfully created application ID together with its owner's token.
> 7. Implement reliable cleanup without silently ignoring unexpected cleanup failures.
> 8. Remove the incorrect assertion comparing an object with JSON.stringify(data).
> 9. Invalid job links must strictly return HTTP 400.
> 10. Add invalid status and invalid application ID tests.
> 11. Verify cross-user GET, PUT and DELETE operations return HTTP 404.
> 12. Verify the original owner's application remains unchanged after unauthorized operations.
> 13. Test all four sorting options with meaningful assertions.
> 14. Use exact dashboard statistics based on known test records.
> 15. Remove repetitive code using reusable API request and application creation helper functions.
> 16. Avoid brittle assertions on exact response messages unless verified against the existing controller.
>
> Keep the code concise, readable and maintainable. Do not install dependencies, access .env secrets or modify existing application source files.
>
> Only revise backend/tests/api.test.js. Do not execute the tests without my approval.

## 7. Revised Code0 Response

After receiving the correction prompt, Code0 generated a revised test script containing 487 lines.

The revised implementation introduced:

- CommonJS-compatible syntax.
- Native Node.js fetch requests.
- UUID-based unique test credentials.
- Separate authentication tokens for two test users.
- Reusable HTTP request helper functions.
- Application ID and owner-token tracking.
- Test application cleanup hooks.
- Improved input validation assertions.
- Cross-user authorization tests.
- Dashboard statistics assertions.
- Search, filtering and sorting tests.

The revised implementation was subsequently inspected and executed rather than assuming that all requested corrections had been implemented successfully.

## 8. Practical Debugging Challenge

### Syntax Verification

The generated test file was initially checked using:

```bash
node --check tests/api.test.js
```

The syntax check completed without errors.

### Initial Test Execution

The test suite was then executed using:

```bash
node --test tests/api.test.js
```

However, the test suite failed during initialization.

Further investigation using:

```bash
node tests/api.test.js
```

revealed the following runtime error:

```text
ReferenceError: before is not defined
```

The error occurred because Code0 had used Node.js test lifecycle functions without importing them from the built-in test module.

### Manual Correction

The missing imports were identified with additional technical guidance and corrected manually.

The following imports were added at the beginning of the test file:

```javascript
const {
    describe,
    it,
    before,
    after,
    beforeEach,
    afterEach
} = require("node:test");

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
```

The remaining test implementation was retained.

This correction resolved the runtime initialization failure.

## 9. Final Test Execution

After correcting the missing imports, the backend integration test suite was executed again.

### Execution Command

```bash
cd backend
node --test tests/api.test.js
```

### Actual Test Results

| Metric | Result |
|---|---:|
| Total tests | 34 |
| Test suites | 9 |
| Passed | 34 |
| Failed | 0 |
| Cancelled | 0 |
| Skipped | 0 |
| Todo | 0 |
| Pass rate | 100% |
| Execution time | Approximately 7.37 seconds |

### Observed Terminal Summary

```text
tests 34
suites 9
pass 34
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 7371.1006
```

The results above were recorded from the successful test execution in the development environment.

## 10. Functional Verification

The successful test run exercised the following backend functionality:

| Functionality | Result |
|---|---|
| User registration | Passed |
| Duplicate email handling | Passed |
| User login | Passed |
| Invalid credential handling | Passed |
| JWT authentication | Passed |
| Unauthorized request handling | Passed |
| Application creation | Passed |
| Application retrieval | Passed |
| Application update | Passed |
| Application deletion | Passed |
| Search and filtering | Passed |
| Sorting endpoint requests | Passed |
| Dashboard statistics | Passed |
| Input validation | Passed |
| Cross-user resource isolation | Passed |

## 11. Test Data Management

The test suite uses dynamically generated credentials to reduce conflicts with existing accounts and previous test runs.

Application records created by the tests are tracked using their IDs and corresponding authentication tokens.

Cleanup hooks attempt to remove tracked test applications after execution.

Existing application records are not intentionally modified or deleted.

### Known Testing Limitations

- Test user accounts remain in the database because the application does not expose an account deletion endpoint.
- The deadline sorting test verifies successful retrieval but does not fully establish chronological ordering.
- The test suite verifies backend API functionality but does not replace frontend, performance or comprehensive security testing.
- Passing all current tests does not guarantee the absence of undiscovered defects.

## 12. Final Outcome

Code0 accelerated the development of an automated backend integration test suite.

However, the initial generated implementation required independent review, a detailed correction prompt and manual debugging before successful execution.

The final test suite completed with 34 passing tests across nine suites and zero failures.

This activity demonstrates the practical use of AI-assisted development combined with technical evaluation, debugging and independent verification.

## 13. Key Learnings

- AI-generated code must be reviewed before execution.
- Syntax checks do not identify every runtime error.
- Node.js provides built-in testing tools without requiring external dependencies.
- Unique test data improves repeatability.
- Authentication and authorization require both positive and negative test cases.
- Cross-user isolation is essential for applications containing private user data.
- Test cleanup must be designed carefully to protect existing records.
- Automated integration tests improve confidence in backend functionality.
- A passing test suite should be interpreted within the limits of its actual coverage.

**Activity Status: Completed**

**