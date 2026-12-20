# CareerTrack — Job Application Tracker

A full-stack MERN application designed to help students and job seekers efficiently organize, monitor and manage their job applications through a centralized dashboard.

CareerTrack provides secure authentication, application management, real-time dashboard statistics based on stored application data, search, filtering and sorting through a responsive user interface.

Developed as part of the **Frigga Cloud — Software Developer Intern Practical Assessment**.

---

## Features

### Authentication and Authorization

- User registration and login.
- JWT-based authentication.
- Secure password hashing using bcryptjs.
- Protected routes and persistent login sessions.
- User-specific application management.
- Cross-user data isolation.

### Job Application Management

- Create, view, update and delete job applications.
- Track company name, position, location and job type.
- Manage application dates and deadlines.
- Store job posting links and additional notes.
- Track applications across five stages:
  - Applied
  - Shortlisted
  - Interview
  - Selected
  - Rejected

### Dashboard and Analytics

- Total application count.
- Status-wise application statistics.
- Search applications by company or position.
- Filter by application status and job type.
- Sort by newest, oldest, company name or deadline.
- Reset filters and view all applications.

### User Experience

- Responsive dashboard layout.
- Interactive application cards.
- Modal-based application creation and editing.
- Form validation and error messages.
- Loading and empty states.
- Delete confirmation.
- Password visibility controls.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Routing | React Router DOM |
| UI Icons | Lucide React |
| Testing | Node.js Test Runner, Native Fetch API |
| Development Tools | VS Code, Git, GitHub, Nodemon |
| AI-Assisted Development | Code0 VS Code Extension |

---

## System Architecture

CareerTrack follows a modular client-server architecture with separate frontend, backend and database layers.

```text
User
  |
  v
React Frontend
  |
  | Axios / HTTP / JSON / JWT
  v
Express REST API
  |
  v
Routes and Authentication Middleware
  |
  v
Controllers and Business Logic
  |
  v
Mongoose Models
  |
  v
MongoDB Atlas
```

### Architecture Principles

- Separation of frontend and backend responsibilities.
- Modular routing and controller-based business logic.
- Reusable React components.
- Centralized frontend API communication.
- Authentication middleware for protected resources.
- Database schema validation.
- Environment-based configuration.
- Consistent API response structures.

---

## Project Structure

```text
CareerTrack/
|
|-- backend/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   |-- authController.js
|   |   `-- applicationController.js
|   |-- middleware/
|   |   `-- authMiddleware.js
|   |-- models/
|   |   |-- User.js
|   |   `-- Application.js
|   |-- routes/
|   |   |-- authRoutes.js
|   |   `-- applicationRoutes.js
|   |-- tests/
|   |   `-- api.test.js
|   |-- .env.example
|   |-- package.json
|   `-- server.js
|
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- utils/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- index.css
|   |-- .env.example
|   `-- package.json
|
|-- docs/
|   |-- code0-activity-01.md
|   |-- code0-activity-02.md
|   |-- code0-activity-03.md
|   `-- code0-activity-04.md
|
|-- .gitignore
`-- README.md
```

---

## Database Design

### User Collection

| Field | Type | Description |
|---|---|---|
| name | String | User's name |
| email | String | Unique normalized email address |
| password | String | bcrypt password hash |
| createdAt | Date | Account creation timestamp |
| updatedAt | Date | Account modification timestamp |

### Application Collection

| Field | Type | Description |
|---|---|---|
| user | ObjectId | Reference to application owner |
| company | String | Company name |
| position | String | Job position |
| status | String | Current application stage |
| location | String | Job location |
| jobType | String | Employment type |
| applicationDate | Date | Date of application |
| deadline | Date | Optional application deadline |
| jobLink | String | Optional job posting URL |
| notes | String | Additional information |
| createdAt | Date | Record creation timestamp |
| updatedAt | Date | Record modification timestamp |

Each application belongs to a specific user. Protected database queries enforce application ownership.

Compound indexes support user-specific retrieval and status filtering.

---

## REST API Documentation

### Authentication Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Authenticate a user |
| GET | /api/auth/me | Protected | Retrieve authenticated user details |

### Application Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/applications | Protected | Create an application |
| GET | /api/applications | Protected | Retrieve user applications |
| GET | /api/applications/stats | Protected | Retrieve dashboard statistics |
| GET | /api/applications/:id | Protected | Retrieve a specific application |
| PUT | /api/applications/:id | Protected | Update an application |
| DELETE | /api/applications/:id | Protected | Delete an application |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Verify API availability |

### Query Parameters

The application listing endpoint supports the following optional query parameters:

| Parameter | Description | Example |
|---|---|---|
| search | Search company or position | search=developer |
| status | Filter application status | status=Interview |
| jobType | Filter employment type | jobType=Internship |
| sort | Sort application records | sort=newest |

Supported sorting values:

- newest
- oldest
- company
- deadline

### Authentication Header

Protected endpoints require a valid JWT token.

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Example Application Request

```json
{
  "company": "Example Company",
  "position": "Software Developer Intern",
  "status": "Applied",
  "location": "Pune",
  "jobType": "Internship",
  "applicationDate": "2026-12-19",
  "deadline": "2026-12-25",
  "jobLink": "https://example.com",
  "notes": "Prepare for technical interview"
}
```

---

## Installation and Local Setup

### Prerequisites

- Node.js 22.13 or later in the Node.js 22 release line, or a compatible newer version.
- npm.
- Git.
- MongoDB Atlas account and database cluster.
- MongoDB database user with appropriate permissions.
- Configured MongoDB Atlas network access.

### 1. Obtain the Project

Clone this repository using its GitHub clone URL or download the source code.

Navigate to the project root:

```bash
cd CareerTrack
```

### 2. Backend Setup

```bash
cd backend
npm ci
```

Create a `.env` file using the provided `.env.example` template.

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

For Linux or macOS:

```bash
cp .env.example .env
```

Configure the following environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_uri
JWT_SECRET=your_secure_random_secret
JWT_EXPIRE=1d
```

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Add the generated value to the backend `.env` file.

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open a separate terminal from the project root.

```bash
cd frontend
npm ci
```

Create a `.env` file using the provided `.env.example` template.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Open the following URL in a browser:

```text
http://localhost:5173
```

Register a new account to begin using CareerTrack.

---

## Automated Testing

CareerTrack includes automated backend integration tests implemented using the built-in Node.js test runner.

The test suite communicates with the running Express API and verifies database-backed functionality.

### Test Coverage

- User registration and duplicate email validation.
- Successful and unsuccessful login.
- JWT authentication.
- Unauthorized API access.
- Application CRUD operations.
- Search and filtering.
- Sorting endpoint requests.
- Dashboard statistics.
- Invalid input handling.
- Cross-user resource isolation.

### Running the Tests

Ensure the backend server is running at `http://localhost:5000`.

Use a dedicated development or testing database rather than a production database.

Open another terminal:

```bash
cd backend
node --test tests/api.test.js
```

### Verified Test Results

| Metric | Result |
|---|---:|
| Test suites | 9 |
| Total tests | 34 |
| Passed | 34 |
| Failed | 0 |
| Skipped | 0 |
| Pass rate | 100% |
| Execution time | Approximately 7.37 seconds |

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

The tests generate unique test accounts and attempt to clean up application records created during execution. Test accounts remain in the database because account deletion is not implemented.

### Frontend Quality Checks

```bash
cd frontend
npm run lint
npm run build
```

These commands perform ESLint validation and generate the frontend production build.

---
### Quality Verification Results

| Quality Check | Result |
|---|---|
| Automated Integration Tests | 34/34 Passed |
| ESLint Validation | Passed |
| Frontend Production Build | Successful |
| Backend Production Dependency Audit | 0 Known Vulnerabilities |
| Frontend Build Time | 639 ms |

## Security and Validation

The application incorporates the following security measures:

- Password hashing using bcryptjs with 12 salt rounds.
- JWT signature and expiration verification.
- Explicit JWT signing algorithm.
- Protected API endpoints.
- User-specific database queries.
- Password exclusion from default database queries.
- Server-side input validation.
- Duplicate email protection.
- HTTP and HTTPS job link validation.
- Escaped search expressions.
- Invalid MongoDB ObjectId handling.
- Environment-based credential management.
- Sensitive environment files excluded from Git.

Actual database credentials and JWT secrets are not included in the repository.

---

## AI-Assisted Development Using Code0

The Code0 VS Code Extension was used during selected development activities to assist with architecture planning, implementation suggestions and automated testing.

Generated recommendations were reviewed, adapted and independently tested with additional technical guidance.

| Activity | Description | Outcome |
|---|---|---|
| Activity 01 | Architecture Planning | Modular MERN architecture established |
| Activity 02 | MongoDB Integration and Debugging | Successful database connectivity |
| Activity 03 | Authentication and Authorization | Working JWT authentication and protected APIs |
| Activity 04 | Automated Testing and Debugging | 34 integration tests passed |

### Detailed Activity Documentation

- [Activity 01 — Architecture Planning](docs/code0-activity-01.md)
- [Activity 02 — MongoDB Integration and Debugging](docs/code0-activity-02.md)
- [Activity 03 — Authentication and Authorization](docs/code0-activity-03.md)
- [Activity 04 — Automated API Testing and Debugging](docs/code0-activity-04.md)

The documentation describes the prompts, generated recommendations, technical review, modifications, debugging process and verification results.

Reconstructed prompts and summarized AI responses are identified accordingly.

---

## Challenges and Solutions

### MongoDB Authentication Failure

During database integration, MongoDB Atlas returned an authentication error.

Database credentials, connection URI formatting, environment configuration and network access settings were investigated. Connectivity was subsequently restored, although the exact configuration change responsible was not isolated.

### Authentication and Data Isolation

The initial authentication recommendations were adapted to strengthen password validation, JWT handling and resource ownership checks.

Protected application queries include the authenticated user's ID to prevent unauthorized access to other users' records.

### Automated Test Initialization Failure

The AI-generated test script initially failed with a `ReferenceError` because Node.js test lifecycle functions had not been imported.

The missing imports were identified and corrected. The revised test suite subsequently completed with 34 passing tests and zero failures.

---

## Known Limitations and Future Enhancements

CareerTrack is designed as a functional assessment application rather than a fully hardened production service.

Potential improvements include:

- HttpOnly cookie-based authentication instead of localStorage.
- Production-specific CORS restrictions and API rate limiting.
- Email reminders for application deadlines.
- Password recovery and email verification.
- Pagination for large application collections.
- Improved deadline sorting and handling of unspecified deadlines.
- Additional frontend and end-to-end automated tests.
- Automated deployment and CI/CD integration.

---

## Screenshots and Demo

## Screenshots and Demo

### 1. Login Page

JWT-based user authentication with a clean and responsive login interface.

![Login Page](docs/screenshots/login.png)

### 2. Registration Page

User account creation with input validation and password confirmation.

![Registration Page](docs/screenshots/register.png)

### 3. Application Dashboard

Centralized dashboard displaying application statistics, status-wise counts and job application cards.

![Application Dashboard](docs/screenshots/dashboard.png)

### 4. Add Application

Interactive form for creating job applications with company details, employment type, status and deadlines.

![Add Application](docs/screenshots/add-application.png)

### 5. Edit Application

Update existing application details and track changes in recruitment status.

![Edit Application](docs/screenshots/edit-application.png)

### 6. Search and Filtering

Search, filter and sort job applications by company, position, status, job type and date.

![Search and Filtering](docs/screenshots/filters.png)

### Demo Video

[Watch CareerTrack Application Demo](https://drive.google.com/file/d/1eYEQ5ttm0GRgu-xinGSRRoAuom_rdg6k/view?usp=sharing)

## Author

**Sambhaji Amle**

Developed for the Frigga Cloud Software Developer Intern Practical Assessment.

---

CareerTrack demonstrates full-stack MERN development, REST API design, database integration, authentication, responsive frontend development, automated testing and responsible AI-assisted software engineering.