
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            immutable: true
        },

        company: {
            type: String,
            required: [true, "Company name is required"],
            trim: true,
            maxlength: 100
        },

        position: {
            type: String,
            required: [true, "Job position is required"],
            trim: true,
            maxlength: 100
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Shortlisted",
                "Interview",
                "Selected",
                "Rejected"
            ],
            required: true,
            default: "Applied"
        },

        location: {
            type: String,
            trim: true,
            maxlength: 100,
            default: ""
        },

        jobType: {
            type: String,
            enum: [
                "Internship",
                "Full-time",
                "Part-time",
                "Contract"
            ],
            required: true,
            default: "Internship"
        },

        applicationDate: {
            type: Date,
            required: true,
            default: Date.now
        },

        deadline: {
            type: Date,
            default: null
        },

        jobLink: {
            type: String,
            trim: true,
            maxlength: 2048,
            default: "",
            validate: {
                validator: function (value) {
                    if (value === "") return true;

                    try {
                        const url = new URL(value);

                        return (
                            url.protocol === "http:" ||
                            url.protocol === "https:"
                        );
                    } catch {
                        return false;
                    }
                },
                message: "Job link must be a valid HTTP or HTTPS URL"
            }
        },

        notes: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

// Indexes for efficient user-specific queries
applicationSchema.index({ user: 1, createdAt: -1 });
applicationSchema.index({ user: 1, status: 1 });

module.exports = mongoose.model(
    "Application",
    applicationSchema
);
