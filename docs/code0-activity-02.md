# Code0 Activity 02 — MongoDB Integration and Connection Debugging

## 1. Activity Overview

- **Project:** CareerTrack — Job Application Tracker
- **AI Tool:** Code0 VS Code Extension
- **Activity Type:** Database Integration, Error Handling and Debugging
- **Technologies:** MongoDB Atlas, Mongoose, Node.js, Express.js, dotenv

## 2. Objective

To establish a reliable MongoDB Atlas connection for the CareerTrack backend, implement database connection error handling and ensure that the Express server starts only after a successful database connection.

## 3. Prompt Provided to Code0

*Reconstructed prompt summary based on the original interaction:*

> Review the existing CareerTrack backend structure and implement a modular MongoDB connection using Mongoose. Provide the database configuration file, integrate it with the existing Express server, implement appropriate connection error handling and explain how to independently verify the database connection. Use CommonJS syntax and environment variables for sensitive configuration. Do not modify files without approval.

## 4. Code0 Response Summary

Code0 inspected the existing backend directory, configuration folder, `server.js` and `package.json` before recommending an implementation.

### Recommended Implementation

Code0 suggested:

- Creating a dedicated `backend/config/db.js` file.
- Using `mongoose.connect()` with the MongoDB connection URI.
- Loading configuration through dotenv.
- Implementing asynchronous database connectivity.
- Registering runtime error and disconnection listeners.
- Starting the Express server only after MongoDB connects successfully.
- Preserving the existing health-check endpoint.
- Terminating the server startup process if database connectivity fails.

### Suggested Verification Methods

| Method | Purpose |
|---|---|
| Terminal output | Confirm successful database connection |
| Mongoose readyState | Programmatically verify connection status |
| Health-check endpoint | Confirm Express API availability |
| MongoDB Atlas dashboard | Verify network access and connection configuration |

## 5. Independent Technical Review

The generated implementation was reviewed before integration. Several improvements were identified to make the database configuration more predictable and secure.

| Code0 Recommendation | Final Implementation | Reason |
|---|---|---|
| Load dotenv in both server.js and db.js | Load dotenv in server.js | Avoid redundant configuration loading |
| Connect using the URI alone | Explicitly specify the careertrack database | Ensure consistent database selection |
| Rely on Mongoose to detect a missing URI | Explicitly validate MONGODB_URI | Provide clearer configuration errors |
| Log complete error messages | Log error names for runtime failures | Reduce accidental exposure of sensitive information |
| Allow all IP addresses as a development option | Use specific IP allowlisting | Reduce unnecessary database exposure |
| Promise-based server initialization | Async/await startup function | Improve readability and maintainability |

## 6. Final Database Implementation

**File:** `backend/config/db.js`

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing");
    }

    const conn = await mongoose.connect(
        process.env.MONGODB_URI,
        {
            dbName: "careertrack"
        }
    );

    console.log(
        `MongoDB Connected: ${conn.connection.host}`
    );

    mongoose.connection.on("error", (err) => {
        console.error("MongoDB runtime error:", err.name);
    });

    mongoose.connection.on("disconnected", () => {
        console.warn("MongoDB disconnected");
    });

    return conn;
};

module.exports = connectDB;
```

### Server Integration

The database connection was integrated into the Express server startup process.

The server waits for MongoDB connectivity before accepting API requests. If initialization fails, the startup process terminates instead of running an API without database access.

## 7. Practical Debugging Challenge

During implementation, the MongoDB Atlas connection initially failed with the following authentication error:

```text
MongoServerError: bad auth : authentication failed
Error code: 8000
```

This prevented the backend server from starting successfully.

### Troubleshooting Process

The following areas were investigated with additional technical guidance:

1. MongoDB Atlas database user configuration.
2. Database username and password accuracy.
3. MongoDB connection URI formatting.
4. Password rotation and credential configuration.
5. MongoDB Atlas network access settings.
6. Environment variable loading.
7. Potential authentication database configuration issues.
8. Restarting the backend after configuration changes.

The connection eventually succeeded after troubleshooting the authentication configuration.

The exact individual configuration change responsible for resolving the authentication error was not isolated.

## 8. Security Considerations

The following security practices were incorporated:

- Database credentials stored in the backend `.env` file.
- Environment files excluded from Git using `.gitignore`.
- Database connection URI accessed through `process.env`.
- No hardcoded database credentials in application source code.
- Explicit validation of required environment variables.
- Restricted database network access during development.
- Reduced exposure of detailed runtime error messages.

## 9. Independent Testing and Verification

### Backend Startup

The backend was started using:

```bash
cd backend
npm run dev
```

Successful terminal output was observed:

```text
MongoDB Connected: [MongoDB Atlas host]
Server running on port 5000
```

The actual database hostname has been omitted from this documentation.

### Functional Verification

Database connectivity was further verified through the subsequent implementation and testing of authentication and job application APIs.

| Verification | Result |
|---|---|
| MongoDB Atlas connection | Successful |
| Express server startup | Successful |
| Database-backed user registration | Successful |
| Database-backed user authentication | Successful |
| Application creation and retrieval | Successful |
| Application update and deletion | Successful |
| Automated backend integration tests | 34 passed, 0 failed |

The automated integration tests were executed later during Activity 04 and provided additional verification of database-backed functionality.

## 10. Final Outcome

A working Mongo