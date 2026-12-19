# Code0 Activity 01 — Project Architecture and Planning

## 1. Activity Overview

- **Project:** CareerTrack — Job Application Tracker
- **AI Tool:** Code0 VS Code Extension
- **Development Stack:** MERN
- **Activity Type:** Architecture Design and Development Planning

## 2. Objective

To design a modular, maintainable and scalable MERN stack application architecture that could be implemented within the 72-hour assessment deadline.

The objective was to establish clear separation of concerns, organize frontend and backend components, identify required dependencies and define an achievable development roadmap.

## 3. Prompt Provided to Code0

*Reconstructed prompt summary based on the original interaction:*

> Design a professional MERN stack architecture for CareerTrack, a job application tracking system. Suggest a modular folder structure, explain frontend and backend responsibilities, recommend coding conventions and provide a practical development plan within a 72-hour implementation deadline.

## 4. Code0 Response Summary

Code0 recommended a modular architecture with separate frontend and backend directories.

### Backend Architecture

| Directory | Responsibility |
|---|---|
| config | Database connection and configuration |
| controllers | Business logic and request handling |
| models | Mongoose schemas and database models |
| routes | REST API endpoint definitions |
| middleware | Authentication and error handling |
| utils | Reusable helper functions |
| server.js | Express application entry point |

### Frontend Architecture

| Directory | Responsibility |
|---|---|
| components | Reusable UI components |
| pages | Route-level application pages |
| context | Authentication and application state |
| hooks | Reusable React hooks |
| styles | Application styling |
| utils | Helper functions and API configuration |

### Recommended Development Practices

- Separate frontend and backend responsibilities.
- Use JWT-based authentication.
- Hash user passwords using bcrypt.
- Organize REST API endpoints under the `/api` prefix.
- Validate input on both the frontend and backend.
- Store sensitive configuration in environment variables.
- Exclude environment files and dependencies from Git.
- Implement consistent error handling.
- Perform functional testing before submission.

### Proposed Development Roadmap

| Phase | Deliverables | Estimated Time |
|---|---|---|
| Phase 1 | Project setup and authentication | 16 hours |
| Phase 2 | Application CRUD and dashboard | 24 hours |
| Phase 3 | Testing, refinement and final checks | 32 hours |
| **Total** | | **72 hours** |

## 5. Independent Technical Review

The architecture proposed by Code0 was reviewed with additional technical guidance before implementation.

Although the suggested architecture provided a useful foundation, some components were unnecessary for the assessment scope and could increase development complexity.

The architecture was therefore simplified while retaining modularity, security and maintainability.

| Code0 Recommendation | Final Decision | Reason |
|---|---|---|
| Initialize frontend using npm init | Use Vite with React | Faster setup and development |
| Separate common and feature component directories | Use a single components directory | Avoid unnecessary nesting |
| ThemeContext | Not implemented | Outside project requirements |
| Email utility | Not implemented | Not required for core functionality |
| User roles | Not implemented | Application uses individual user accounts |
| Service worker | Not implemented | Unnecessary for the assessment |
| API configuration in utils | Dedicated api directory | Clear separation of API services |
| Jest and Supertest | Node.js built-in test runner and native fetch | Reduce external dependencies |
| Application table | Responsive application cards | Improve usability and presentation |

## 6. Final Implemented Architecture

### Backend

- `config/db.js`
- `controllers/authController.js`
- `controllers/applicationController.js`
- `models/User.js`
- `models/Application.js`
- `routes/auth