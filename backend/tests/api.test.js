// CareerTrack MERN Backend API Integration Tests
// Node.js built-in test runner + native fetch (Node 22+)
// CommonJS require — no extra dependencies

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

// ----- Test configuration ---------------------------------------------

const BASE_URL = "http://localhost:5000";

// Generate unique credentials that persist for the test run
const TEST_RUN_ID = crypto.randomUUID().slice(0, 8);
const USER1_EMAIL = `user1-${TEST_RUN_ID}@careertest.local`;
const USER2_EMAIL = `user2-${TEST_RUN_ID}@careertest.local`;
const TEST_PASSWORD = `Pass${crypto.randomUUID().slice(-6)}!`;

// ----- HTTP helpers ---------------------------------------------------

function post(path, body, token = null) {
  return fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });
}

function get(path, token = null) {
  return fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

function put(path, body, token) {
  return fetch(`${BASE_URL}${path}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
  });
}

function del(path, token) {
  return fetch(`${BASE_URL}${path}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
}

// Parse JSON response safely
async function parseJSON(res) {
  const text = await res.text();
  return text ? JSON.parse(text) : {};
}

// Create application via API and track it for cleanup
async function createAndTrack(token, data) {
  const res = await post("/api/applications", data, token);
  const json = await parseJSON(res);
  if (res.status === 201 && json.application?._id) {
    createdApps.push({ id: json.application._id, ownerToken: token });
  }
  return { res, json };
}

// Delete a tracked application
async function deleteTracked(app) {
  return del(`/api/applications/${app.id}`, app.ownerToken);
}

// ----- State ----------------------------------------------------------

let user1Token = null;
let user2Token = null;
// Track all created apps: { id, ownerToken }
const createdApps = [];

// ----- Setup: register two dedicated users once -----------------------

before(async () => {
  // Register user 1
  const reg1 = await post("/api/auth/register", {
    name: "Auth User One",
    email: USER1_EMAIL,
    password: TEST_PASSWORD,
  });
  assert.strictEqual(reg1.status, 201, "User 1 registration failed");
  const data1 = await parseJSON(reg1);
  assert.ok(data1.token, "User 1 should receive token");
  user1Token = data1.token;

  // Register user 2
  const reg2 = await post("/api/auth/register", {
    name: "Auth User Two",
    email: USER2_EMAIL,
    password: TEST_PASSWORD,
  });
  assert.strictEqual(reg2.status, 201, "User 2 registration failed");
  const data2 = await parseJSON(reg2);
  assert.ok(data2.token, "User 2 should receive token");
  user2Token = data2.token;
});

// ----- Test suite -----------------------------------------------------

describe("CareerTrack API", () => {
  // ---- 1. Registration & duplicate email -----------------------------

  describe("User Registration", () => {
    it("should register user one successfully", () => {
      assert.ok(user1Token, "user1Token should be set after before()");
    });

    it("should register user two successfully", () => {
      assert.ok(user2Token, "user2Token should be set after before()");
    });

    it("should reject duplicate email", async () => {
      const res = await post("/api/auth/register", {
        name: "Duplicate Attempt",
        email: USER1_EMAIL,
        password: "DifferentPass123!",
      });
      assert.strictEqual(res.status, 409, "Duplicate email should return 409");
      const json = await parseJSON(res);
      assert.strictEqual(json.success, false);
      assert.ok(json.message.includes("already registered"));
    });
  });

  // ---- 2. Login ------------------------------------------------------

  describe("User Login", () => {
    it("should login user one with valid credentials", async () => {
      const res = await post("/api/auth/login", {
        email: USER1_EMAIL,
        password: TEST_PASSWORD,
      });
      assert.strictEqual(res.status, 200);
      const json = await parseJSON(res);
      assert.strictEqual(json.success, true);
      assert.ok(json.token);
    });

    it("should reject login with invalid password", async () => {
      const res = await post("/api/auth/login", {
        email: USER1_EMAIL,
        password: "WrongPassword123!",
      });
      assert.strictEqual(res.status, 401);
      const json = await parseJSON(res);
      assert.strictEqual(json.success, false);
      assert.ok(json.message.toLowerCase().includes("invalid"));
    });

    it("should reject login with missing fields", async () => {
      const res = await post("/api/auth/login", { email: USER1_EMAIL });
      assert.strictEqual(res.status, 400);
    });
  });

  // ---- 3. JWT Authentication -----------------------------------------

  describe("JWT Authentication", () => {
    it("should allow authenticated access to /api/auth/me", async () => {
      const res = await get("/api/auth/me", user1Token);
      assert.strictEqual(res.status, 200);
      const json = await parseJSON(res);
      assert.strictEqual(json.success, true);
      assert.ok(json.user.id);
      assert.strictEqual(json.user.email, USER1_EMAIL);
    });

    it("should reject access without token", async () => {
      const res = await get("/api/auth/me");
      assert.strictEqual(res.status, 401);
    });

    it("should reject access with invalid token", async () => {
      const res = await get("/api/auth/me", "Bearer invalid.token.here");
      assert.strictEqual(res.status, 401);
    });
  });

  // ---- 4. Application CRUD -------------------------------------------

  describe("Application CRUD", () => {
    let app1, app2;

    beforeEach(async () => {
      // Create one app per user
      const r1 = await createAndTrack(user1Token, {
        company: "User1Corp",
        position: "Dev",
        status: "Applied",
        jobType: "Internship",
      });
      app1 = r1.json.application;

      const r2 = await createAndTrack(user2Token, {
        company: "User2Corp",
        position: "Designer",
        status: "Interview",
        jobType: "Full-time",
      });
      app2 = r2.json.application;
    });

    it("user one can create an application", async () => {
      const { res, json } = await createAndTrack(user1Token, {
        company: "NewCorp",
        position: "Tester",
        status: "Applied",
      });
      assert.strictEqual(res.status, 201);
      assert.ok(json.application._id);
      assert.strictEqual(json.application.company, "NewCorp");
    });

    it("should retrieve all applications for authenticated user", async () => {
      const res = await get("/api/applications", user1Token);
      assert.strictEqual(res.status, 200);
      const json = await parseJSON(res);
      assert.ok(json.success);
      assert.ok(Array.isArray(json.applications));
      // Should only see user1's apps (at least the one from beforeEach)
      assert.ok(json.applications.length >= 1);
    });

    it("should return 404 for another user's application GET", async () => {
      const res = await get(`/api/applications/${app2._id}`, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("should return 404 for another user's application PUT", async () => {
      const res = await put(`/api/applications/${app2._id}`, { status: "Interview" }, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("should return 404 for another user's application DELETE", async () => {
      const res = await del(`/api/applications/${app2._id}`, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("should update only the original owner's application", async () => {
      const res = await put(`/api/applications/${app1._id}`, { status: "Interview", location: "NYC" }, user1Token);
      assert.strictEqual(res.status, 200);
      const json = await parseJSON(res);
      assert.strictEqual(json.application.status, "Interview");
      assert.strictEqual(json.application.location, "NYC");
    });

    it("should return 400 for invalid application ID", async () => {
      const res = await get("/api/applications/invalid-id", user1Token);
      assert.strictEqual(res.status, 400);
    });

    it("should delete application by owner", async () => {
      const { res, json } = await createAndTrack(user1Token, {
        company: "ToDelete",
        position: "Role",
        status: "Applied",
      });
      assert.strictEqual(res.status, 201);
      const appId = json.application._id;

      const delRes = await del(`/api/applications/${appId}`, user1Token);
      assert.strictEqual(delRes.status, 200);

      // Verify deletion
      const getRes = await get(`/api/applications/${appId}`, user1Token);
      assert.strictEqual(getRes.status, 404);
    });
  });

  // ---- 5. Search, filtering & sorting --------------------------------

  describe("Search, Filtering and Sorting", () => {
    beforeEach(async () => {
      // Create known test data for user1
      await createAndTrack(user1Token, { company: "Alpha Corp", position: "Dev A", status: "Applied", jobType: "Internship" });
      await createAndTrack(user1Token, { company: "Beta Inc", position: "Dev B", status: "Interview", jobType: "Full-time" });
      await createAndTrack(user1Token, { company: "Gamma LLC", position: "Dev C", status: "Applied", jobType: "Part-time" });
    });

    it("should search by company name (case-insensitive)", async () => {
      const res = await get("/api/applications?search=alpha", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.count, 1);
      assert.strictEqual(json.applications[0].company, "Alpha Corp");
    });

    it("should search by position", async () => {
      const res = await get("/api/applications?search=Dev B", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.count, 1);
    });

    it("should filter by status", async () => {
      const res = await get("/api/applications?status=Applied", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.count, 2); // Alpha and Gamma are Applied
      for (const a of json.applications) {
        assert.strictEqual(a.status, "Applied");
      }
    });

    it("should filter by job type", async () => {
      const res = await get("/api/applications?jobType=Full-time", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.count, 1);
      assert.strictEqual(json.applications[0].jobType, "Full-time");
    });

    it("should sort by oldest (ascending createdAt)", async () => {
      const res = await get("/api/applications?sort=oldest", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      // First created should be Alpha Corp
      assert.strictEqual(json.applications[0].company, "Alpha Corp");
    });

    it("should sort by newest (descending createdAt)", async () => {
      const res = await get("/api/applications?sort=newest", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      // Last created should be Gamma LLC
      assert.strictEqual(json.applications[0].company, "Gamma LLC");
    });

    it("should sort by company name alphabetically", async () => {
      const res = await get("/api/applications?sort=company", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.applications[0].company, "Alpha Corp");
      assert.strictEqual(json.applications[1].company, "Beta Inc");
      assert.strictEqual(json.applications[2].company, "Gamma LLC");
    });

    it("should sort by deadline", async () => {
      const res = await get("/api/applications?sort=deadline", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      // All have same deadline (default), just verify it doesn't error
      assert.strictEqual(json.count, 3);
    });
  });

  // ---- 6. Dashboard statistics ---------------------------------------

  describe("Dashboard Statistics", () => {
    beforeEach(async () => {
      // Create exactly 5 apps with known statuses for user1
      await createAndTrack(user1Token, { company: "Stats1", position: "P1", status: "Applied" });
      await createAndTrack(user1Token, { company: "Stats2", position: "P2", status: "Applied" });
      await createAndTrack(user1Token, { company: "Stats3", position: "P3", status: "Interview" });
      await createAndTrack(user1Token, { company: "Stats4", position: "P4", status: "Selected" });
      await createAndTrack(user1Token, { company: "Stats5", position: "P5", status: "Rejected" });
    });

    it("should return exact total and status counts", async () => {
      const res = await get("/api/applications/stats", user1Token);
      assert.strictEqual(res.status, 200);
      const json = await parseJSON(res);
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.totalApplications, 5);
      assert.strictEqual(json.statusCounts.Applied, 2);
      assert.strictEqual(json.statusCounts.Interview, 1);
      assert.strictEqual(json.statusCounts.Selected, 1);
      assert.strictEqual(json.statusCounts.Rejected, 1);
      assert.strictEqual(json.statusCounts.Shortlisted, 0);
    });
  });

  // ---- 7. Invalid input validation -----------------------------------

  describe("Input Validation", () => {
    it("should reject application with invalid job link returning 400", async () => {
      const res = await post("/api/applications", {
        company: "BadLink Corp",
        position: "Tester",
        jobLink: "not-a-valid-url",
      }, user1Token);
      assert.strictEqual(res.status, 400, `Expected 400 for invalid job link, got ${res.status}`);
    });

    it("should reject application with missing required fields (company, position)", async () => {
      const res = await post("/api/applications", {}, user1Token);
      assert.strictEqual(res.status, 400);
    });

    it("should reject invalid status value in filter", async () => {
      const res = await get("/api/applications?status=NotAValidStatus", user1Token);
      // Server may return 200 with empty results or 400; accept either but not 500
      assert.ok(res.status >= 200 && res.status < 500);
    });
  });

  // ---- 8. Cross-user data isolation ----------------------------------

  describe("Cross-user Data Isolation", () => {
    let user1App, user2App;

    beforeEach(async () => {
      const r1 = await createAndTrack(user1Token, { company: "User1Only", position: "Role1" });
      user1App = r1.json.application;
      const r2 = await createAndTrack(user2Token, { company: "User2Only", position: "Role2" });
      user2App = r2.json.application;
    });

    it("user1 should not see user2's applications in list", async () => {
      const res = await get("/api/applications", user1Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      // User1 should see only their own apps (at least 1, but NOT user2's)
      const user2Ids = json.applications.map(a => a._id);
      assert.ok(!user2Ids.includes(user2App._id), "User1 should not see User2's app");
    });

    it("user1 GET /:id for user2's app returns 404", async () => {
      const res = await get(`/api/applications/${user2App._id}`, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("user1 PUT /:id for user2's app returns 404", async () => {
      const res = await put(`/api/applications/${user2App._id}`, { status: "Interview" }, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("user1 DELETE /:id for user2's app returns 404", async () => {
      const res = await del(`/api/applications/${user2App._id}`, user1Token);
      assert.strictEqual(res.status, 404);
    });

    it("user2's application remains unchanged after unauthorized operations", async () => {
      // Attempt unauthorized update
      await put(`/api/applications/${user2App._id}`, { status: "Interview" }, user1Token);
      // Verify user2 still sees original status
      const res = await get(`/api/applications/${user2App._id}`, user2Token);
      const json = await parseJSON(res);
      assert.strictEqual(res.status, 200);
      assert.strictEqual(json.application.status, "Applied"); // original status
    });
  });
});

// ----- Cleanup after each test ----------------------------------------

afterEach(async () => {
  // Delete all tracked applications created during tests
  const failures = [];
  for (const app of createdApps) {
    const res = await deleteTracked(app);
    if (res.status !== 200 && res.status !== 404) {
      failures.push({ id: app.id, status: res.status });
    }
  }
  if (failures.length > 0) {
    console.error("Cleanup failures:", failures);
    // Fail the test run if cleanup had unexpected errors
    assert.fail(`Failed to clean up ${failures.length} applications`);
  }
  createdApps.length = 0;
});

// ----- Final cleanup after entire suite -------------------------------

after(async () => {
  // Double-check: clean any stragglers
  for (const app of createdApps) {
    await deleteTracked(app);
  }
  createdApps.length = 0;
});