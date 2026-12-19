# Code0 Activity 03 — Authentication and Authorization

## 1. Activity Overview

- **Project:** CareerTrack — Job Application Tracker
- **AI Tool:** Code0 VS Code Extension
- **Activity Type:** Authentication, Authorization and API Security
- **Technologies:** Node.js, Express.js, Mongoose, bcryptjs, JSON Web Token (JWT)

## 2. Objective

To implement secure user registration, login and JWT-based authentication for CareerTrack.

The primary objective was to ensure that only authenticated users could access protected application endpoints and that sensitive user information remained protected.

## 3. Prompt Provided to Code0

*Reconstructed prompt summary based on the original interaction:*

> Implement secure user authentication for the existing CareerTrack MERN backend. Provide a Mongoose User model, registration and login controllers, password hashing using bcryptjs, JWT generation, authentication middleware, protected routes and server integration. Include input validation, duplicate email handling, appropriate HTTP status codes and independent testing instructions. Use CommonJS syntax and avoid exposing sensitive information. Do not modify existing files without approval.

## 4. Code0 Response Summary

Code0 generated a modular authentication implementation consisting of the following components:

| Component | Purpose |
|---|---|
| User Model | Store user information and hashed passwords |
| Registration Controller | Validate input and create user accounts |
| Login Controller | Verify credentials and generate JWT tokens |
| Authentication Middleware | Verify JWT tokens and protect API routes |
| Authentication Routes | Define registration, login and profile endpoints |
| Server Integration | Mount authentication routes in Express |
| Testing Instructions | Verify authentication functionality using API requests |

### Initial Recommendations

- Use Mongoose schemas for user data.
- Enforce unique email addresses.
- Hash passwords using a Mongoose pre-save hook.
- Use bcryptjs with 10 salt rounds.
- Require a minimum password length of six characters.
- Generate JWT tokens with a seven-day expiration.
- Include user ID and email in the JWT payload.
- Extract authentication tokens from the Authorization header.
- Return appropriate responses for invalid credentials.
- Verify protected endpoints using cURL commands.

## 5. Independent Technical Review

The generated authentication implementation was reviewed with additional technical guidance before integration.

Several improvements were made to strengthen input validation, password handling, token management and authorization.

| Code0 Recommendation | Final Implementation | Reason |
|---|---|---|
| Minimum password length of 6 | Minimum 8 characters | Stronger password requirements |
| No explicit bcrypt byte limit | Maximum 72 UTF-8 bytes | Prevent silent bcrypt password truncation |
| bcrypt with 10 salt rounds | bcrypt with 12 salt rounds | Increase password hashing cost |
| Password hashing in pre-save hook | Explicit hashing in controller | Clear and predictable hashing flow |
| Password included in default queries | Password excluded using select: false | Reduce accidental password exposure |
| Duplicate email returns 400 | Returns 409 Conflict | More appropriate HTTP status code |
| Fixed seven-day JWT expiration | Configurable expiration, default one day | Improve token configuration |
| User ID and email in JWT | User ID only | Minimize token payload |
| Default JWT algorithm handling | Explicit HS256 algorithm | Restrict accepted signing algorithm |
| Middleware attaches decoded payload | Middleware retrieves existing user | Verify that the authenticated account exists |
| Registration returns user details only | Registration returns safe user details and JWT | Support immediate authenticated access |
| cURL testing | PowerShell and automated integration tests | Match the development environment |

## 6. Final Implemented Components

### User Model

**File:** `backend/models/User.js`

Responsibilities:

- Store user name, email and hashed password.
- Normalize email addresses.
- Enforce unique email addresses.
- Exclude passwords from default database queries.
- Automatically maintain creation and modification timestamps.

### Authentication Controller

**File:** `backend/controllers/authController.js`

Responsibilities:

- Validate registration and login request bodies.
- Normalize and validate email addresses.
- Enforce password length requirements.
- Detect duplicate email addresses.
- Hash passwords using bcryptjs.
- Verify login credentials.
- Generate signed JWT tokens.
- Return user information without password hashes.
- Handle authentication and database errors.

### Authentication Middleware

**File:** `backend/middleware/authMiddleware.js`

Responsibilities:

- Extract the Bearer token from the Authorization header.
- Verify the JWT signature and expiration.
- Reject missing, invalid or expired tokens.
- Retrieve the authenticated user from MongoDB.
- Attach the authenticated user to the request.
- Prevent unauthorized access to protected endpoints.

### Authentication Routes

**File:** `backend/routes/authRoutes.js`

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /api/auth/register | Public | Create a user account |
| POST | /api/auth/login | Public | Authenticate a user |
| GET | /api/auth/me | Protected | Retrieve authenticated user details |

## 7. Authentication Workflow

### Registration

1. User submits name, email and password.
2. Backend validates the submitted information.
3. Backend checks whether the email already exists.
4. Password is hashed using bcryptjs.
5. User information is stored in MongoDB.
6. A JWT token is generated.
7. Safe user information and the token are returned.

### Login

1. User submits email and password.
2. Backend retrieves the corresponding user account.
3. Submitted password is compared with the stored password hash.
4. A JWT token is generated if credentials are valid.
5. Authentication fails with an appropriate error if credentials are invalid.

### Protected API Access

1. Frontend includes the JWT in the Authorization header.
2. Authentication middleware verifies the token.
3. Middleware retrieves the authenticated user.
4. Authorized requests proceed to the corresponding controller.
5. Unauthorized requests are rejected.

## 8. Security Measures

The final implementation incorporates the following security measures:

- Password hashing using bcryptjs with 12 salt rounds.
- JWT signing using a securely generated environment secret.
- Configurable JWT expiration.
- Explicit JWT signing and verification algorithm.
- Password exclusion from default database queries.
- Server-side input validation.
- Duplicate email protection.
- Generic invalid credential responses.
- Protected application endpoints.
- User-specific database queries to prevent unauthorized access to other users' applications.
- Environment files excluded from Git.

Sensitive credentials, actual JWT tokens and database connection strings are intentionally excluded from this documentation.

### Known Limitation

The frontend stores JWT tokens in localStorage. This simplifies authentication for the assessment but requires careful protection against cross-site scripting. Secure HttpOnly cookies could be considered for a production-oriented implementation.

## 9. Independent Testing and Verification

Authentication endpoints were initially tested using PowerShell API requests and subsequently verified through automated backend integration tests.

| Test Case | Expected HTTP Status | Result |
|---|---|---|
| Valid user registration | 201 Created | Passed |
| Duplicate email registration | 409 Conflict | Passed |
| Valid login credentials | 200 OK | Passed |
| Incorrect password | 401 Unauthorized | Passed |
| Invalid registration input | 400 Bad Request | Passed |
| Protected endpoint with valid token | 200 OK | Passed |
| Protected endpoint without token | 401 Unauthorized | Passed |
| Protected endpoint with invalid token | 401 Unauthorized | Passed |
| Unauthorized access to another user's application | 404 Not Found | Passed |

### Observed Registration Result

A test user was successfully registered through the backend API.

- Success: true
- Message: User registered successfully
- User information returned without the password.

### Observed Validation Result

Registration with an insufficient password length returned HTTP 400 with an appropriate validation message.

### Automated Verification

During Activity 04, the complete backend integration test suite was executed.

- Total tests: 34
- Passed: 34
- Failed: 0

The test suite included authentication, protected API access, input validation and cross-user data isolation.

## 10. Final Outcome

Code0 provided the initial authentication architecture, implementation suggestions and testing approach.

The generated recommendations were reviewed and modified before implementation to improve password security, validation, token handling and authorization.

The final authentication system successfully supports user registration, login, protected routes and user-specific job application management.

## 11. Key Learnings

- Passwords must be hashed rather than stored as plain text.
- Authentication and authorization serve different purposes.
- JWT tokens should contain only necessary information.
- Client-side validation cannot replace server-side validation.
- Database queries must enforce resource ownership.
- AI-generated authentication code requires careful security review.
- Automated testing helps verify authentication and authorization behavior.

**Activity Status: Completed**