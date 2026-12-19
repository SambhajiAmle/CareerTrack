
const express = require("express");

const {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getDashboardStats
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all application routes
router.use(protect);

// Dashboard statistics
router.get("/stats", getDashboardStats);

// Create and retrieve applications
router.post("/", createApplication);
router.get("/", getApplications);

// Retrieve, update and delete individual applications
router.get("/:id", getApplicationById);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

module.exports = router;
