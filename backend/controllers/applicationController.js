
const Application = require("../models/Application");
const mongoose = require("mongoose");

// Allow only supported application fields
const allowedFields = [
    "company",
    "position",
    "status",
    "location",
    "jobType",
    "applicationDate",
    "deadline",
    "jobLink",
    "notes"
];

// Extract allowed fields from request body
const getApplicationData = (body) => {
    const data = {};

    for (const field of allowedFields) {
        if (Object.prototype.hasOwnProperty.call(body || {}, field)) {
            data[field] = body[field];
        }
    }

    return data;
};

// Handle database and validation errors
const handleError = (res, error) => {
    if (
        error.name === "ValidationError" ||
        error.name === "CastError"
    ) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    console.error("Application error:", error.name);

    return res.status(500).json({
        success: false,
        message: "Something went wrong"
    });
};

// ==========================================
// CREATE APPLICATION
// ==========================================

const createApplication = async (req, res) => {
    try {
        const application = await Application.create({
            ...getApplicationData(req.body),
            user: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Application created successfully",
            application
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// GET ALL APPLICATIONS
// Search, Filtering and Sorting
// ==========================================

const getApplications = async (req, res) => {
    try {
        const { search, status, jobType, sort } = req.query;

        // Only retrieve logged-in user's applications
        const query = {
            user: req.user._id
        };

        // Search by company or position
        if (typeof search === "string" && search.trim()) {
            const safeSearch = search.trim()
                .slice(0, 100)
                .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

            query.$or = [
                {
                    company: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                },
                {
                    position: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                }
            ];
        }

        // Filter by application status
        if (typeof status === "string" && status !== "All") {
            query.status = status;
        }

        // Filter by job type
        if (typeof jobType === "string" && jobType !== "All") {
            query.jobType = jobType;
        }

        // Default sorting: newest first
        let sortOption = { createdAt: -1 };

        switch (sort) {
            case "oldest":
                sortOption = { createdAt: 1 };
                break;

            case "company":
                sortOption = { company: 1 };
                break;

            case "deadline":
                sortOption = { deadline: 1 };
                break;

            case "newest":
            default:
                sortOption = { createdAt: -1 };
        }

        const applications = await Application.find(query)
            .sort(sortOption);

        return res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// GET SINGLE APPLICATION
// ==========================================

const getApplicationById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            application
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// UPDATE APPLICATION
// ==========================================

const updateApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const updates = getApplicationData(req.body);

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields to update"
            });
        }

        const application = await Application.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                $set: updates
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application updated successfully",
            application
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// DELETE APPLICATION
// ==========================================

const deleteApplication = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully"
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// GET DASHBOARD STATISTICS
// ==========================================

const getDashboardStats = async (req, res) => {
    try {
        const stats = await Application.aggregate([
            {
                $match: {
                    user: req.user._id
                }
            },
            {
                $group: {
                    _id: "$status",
                    count: { $sum: 1 }
                }
            }
        ]);

        // Default statistics
        const statusCounts = {
            Applied: 0,
            Shortlisted: 0,
            Interview: 0,
            Selected: 0,
            Rejected: 0
        };

        let totalApplications = 0;

        // Process aggregation results
        stats.forEach((item) => {
            if (
                Object.prototype.hasOwnProperty.call(
                    statusCounts,
                    item._id
                )
            ) {
                statusCounts[item._id] = item.count;
            }

            totalApplications += item.count;
        });

        return res.status(200).json({
            success: true,
            totalApplications,
            statusCounts
        });

    } catch (error) {
        return handleError(res, error);
    }
};

// ==========================================
// EXPORT CONTROLLER FUNCTIONS
// ==========================================

module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    getDashboardStats
};
