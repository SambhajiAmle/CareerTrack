
import { useState } from "react";
import { X } from "lucide-react";

const statuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
];

const jobTypes = [
    "Internship",
    "Full-time",
    "Part-time",
    "Contract"
];

const today = () => {
    const date = new Date();

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");
};

function ApplicationForm({ application, onSave, onClose }) {

    const [formData, setFormData] = useState({
        company: application?.company || "",
        position: application?.position || "",
        status: application?.status || "Applied",
        location: application?.location || "",
        jobType: application?.jobType || "Internship",
        applicationDate:
            application?.applicationDate?.slice(0, 10) || today(),
        deadline: application?.deadline?.slice(0, 10) || "",
        jobLink: application?.jobLink || "",
        notes: application?.notes || ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.company.trim() ||
            !formData.position.trim()) {
            setError("Company and position are required.");
            return;
        }

        if (formData.jobLink.trim()) {
            try {
                const url = new URL(formData.jobLink.trim());

                if (!["http:", "https:"].includes(url.protocol)) {
                    throw new Error("Invalid URL");
                }
            } catch {
                setError("Enter a valid HTTP or HTTPS job link.");
                return;
            }
        }

        setSubmitting(true);

        try {
            await onSave({
                ...formData,
                company: formData.company.trim(),
                position: formData.position.trim(),
                location: formData.location.trim(),
                jobLink: formData.jobLink.trim(),
                deadline: formData.deadline || null
            });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to save application. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">

            <div
                className="application-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="application-form-title"
            >

                <div className="modal-header">

                    <h2 id="application-form-title">
                        {application
                            ? "Edit Application"
                            : "Add Application"}
                    </h2>

                    <button
                        type="button"
                        className="modal-close"
                        aria-label="Close form"
                        onClick={onClose}
                        disabled={submitting}
                    >
                        <X size={23} />
                    </button>

                </div>

                {error && (
                    <div className="dashboard-error" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="application-form-grid">

                        <div className="app-form-group">
                            <label htmlFor="company">Company *</label>
                            <input
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="e.g. Google"
                                maxLength={100}
                                required
                                autoFocus
                            />
                        </div>

                        <div className="app-form-group">
                            <label htmlFor="position">Position *</label>
                            <input
                                id="position"
                                name="position"
                                value={formData.position}
                                onChange={handleChange}
                                placeholder="e.g. Software Developer"
                                maxLength={100}
                                required
                            />
                        </div>

                        <div className="app-form-group">
                            <label htmlFor="status">Status</label>
                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                {statuses.map((status) => (
                                    <option key={status} value={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="app-form-group">
                            <label htmlFor="jobType">Job Type</label>
                            <select
                                id="jobType"
                                name="jobType"
                                value={formData.jobType}
                                onChange={handleChange}
                            >
                                {jobTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="app-form-group full-width">
                            <label htmlFor="location">Location</label>
                            <input
                                id="location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g. Pune or Remote"
                                maxLength={100}
                            />
                        </div>

                        <div className="app-form-group">
                            <label htmlFor="applicationDate">
                                Application Date *
                            </label>
                            <input
                                id="applicationDate"
                                type="date"
                                name="applicationDate"
                                value={formData.applicationDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="app-form-group">
                            <label htmlFor="deadline">Deadline</label>
                            <input
                                id="deadline"
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="app-form-group full-width">
                            <label htmlFor="jobLink">Job Link</label>
                            <input
                                id="jobLink"
                                type="url"
                                name="jobLink"
                                value={formData.jobLink}
                                onChange={handleChange}
                                placeholder="https://..."
                                maxLength={2048}
                            />
                        </div>

                        <div className="app-form-group full-width">
                            <label htmlFor="notes">Notes</label>
                            <textarea
                                id="notes"
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Interview details, preparation, etc."
                                rows={3}
                                maxLength={2000}
                            />
                        </div>

                    </div>

                    <div className="modal-actions">

                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={submitting}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={submitting}
                        >
                            {submitting
                                ? "Saving..."
                                : application
                                    ? "Save Changes"
                                    : "Add Application"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default ApplicationForm;
