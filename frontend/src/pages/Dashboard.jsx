
import { useState, useEffect, useCallback, useRef } from "react";

import {
    BriefcaseBusiness,
    Send,
    ListChecks,
    CalendarDays,
    CircleCheck,
    CircleX,
    Inbox,
    Plus,
    SearchX
} from "lucide-react";

import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import ApplicationCard from "../components/ApplicationCard";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationFilters from "../components/ApplicationFilters";

import { useAuth } from "../context/useAuth";

import {
    getDashboardStats,
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
} from "../api/applicationApi";

import "./Dashboard.css";
import "./Applications.css";
import "./ApplicationForm.css";
import "./ApplicationFilters.css";

const defaultFilters = {
    search: "",
    status: "All",
    jobType: "All",
    sort: "newest"
};

function Dashboard() {
    const { user } = useAuth();

    const [stats, setStats] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [filters, setFilters] = useState(defaultFilters);

    const [showForm, setShowForm] = useState(false);
    const [editingApplication, setEditingApplication] =
        useState(null);

    const [deletingId, setDeletingId] = useState(null);

    const requestId = useRef(0);

    const fetchDashboardData = useCallback(async (currentFilters) => {

        const currentRequest = ++requestId.current;

        setLoading(true);
        setError("");

        try {
            const [statsData, applicationsData] =
                await Promise.all([
                    getDashboardStats(),
                    getApplications(currentFilters)
                ]);

            if (currentRequest !== requestId.current) return;

            setStats(statsData);
            setApplications(applicationsData.applications);

        } catch (err) {

            if (currentRequest !== requestId.current) return;

            setError(
                err.response?.data?.message ||
                "Failed to load dashboard data."
            );

        } finally {

            if (currentRequest === requestId.current) {
                setLoading(false);
            }
        }

    }, []);

    useEffect(() => {

        const timer = setTimeout(() => {
            fetchDashboardData(filters);
        }, 350);

        return () => {
            clearTimeout(timer);
            requestId.current += 1;
        };

    }, [filters, fetchDashboardData]);

    const handleAdd = () => {
        setEditingApplication(null);
        setSuccess("");
        setShowForm(true);
    };

    const handleEdit = (application) => {
        setEditingApplication(application);
        setSuccess("");
        setShowForm(true);
    };

    const handleCloseForm = () => {
        setShowForm(false);
        setEditingApplication(null);
    };

    const handleSave = async (applicationData) => {

        if (editingApplication) {

            await updateApplication(
                editingApplication._id,
                applicationData
            );

            setSuccess("Application updated successfully.");

        } else {

            await createApplication(applicationData);

            setSuccess("Application added successfully.");
        }

        handleCloseForm();
        await fetchDashboardData(filters);
    };

    const handleDelete = async (application) => {

        const confirmed = window.confirm(
            `Delete your application for ${application.company}?`
        );

        if (!confirmed) return;

        setDeletingId(application._id);
        setError("");
        setSuccess("");

        try {

            await deleteApplication(application._id);

            setSuccess("Application deleted successfully.");

            await fetchDashboardData(filters);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Failed to delete application."
            );

        } finally {
            setDeletingId(null);
        }
    };

    const hasActiveFilters =
        filters.search.trim() !== "" ||
        filters.status !== "All" ||
        filters.jobType !== "All";

    const cards = [
        {
            title: "Total Applications",
            value: stats?.totalApplications ?? 0,
            icon: BriefcaseBusiness,
            color: "blue"
        },
        {
            title: "Applied",
            value: stats?.statusCounts?.Applied ?? 0,
            icon: Send,
            color: "slate"
        },
        {
            title: "Shortlisted",
            value: stats?.statusCounts?.Shortlisted ?? 0,
            icon: ListChecks,
            color: "purple"
        },
        {
            title: "Interview",
            value: stats?.statusCounts?.Interview ?? 0,
            icon: CalendarDays,
            color: "orange"
        },
        {
            title: "Selected",
            value: stats?.statusCounts?.Selected ?? 0,
            icon: CircleCheck,
            color: "green"
        },
        {
            title: "Rejected",
            value: stats?.statusCounts?.Rejected ?? 0,
            icon: CircleX,
            color: "red"
        }
    ];

    return (
        <div className="dashboard">

            <Navbar />

            <main className="dashboard-container">

                <div className="dashboard-heading">
                    <h1>Welcome, {user?.name}!</h1>
                    <p>
                        Track and manage your career opportunities
                        in one place.
                    </p>
                </div>

                {error && (
                    <div className="dashboard-error" role="alert">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="dashboard-success" role="status">
                        {success}
                    </div>
                )}

                {stats ? (
                    <div className="stats-grid">
                        {cards.map((card) => (
                            <StatsCard
                                key={card.title}
                                {...card}
                            />
                        ))}
                    </div>
                ) : loading ? (
                    <p className="dashboard-loading">
                        Loading statistics...
                    </p>
                ) : null}

                <section className="applications-section">

                    <div className="applications-heading">

                        <div>
                            <h2>My Applications</h2>

                            <span className="application-count">
                                {loading
                                    ? "Loading..."
                                    : error
                                        ? "Results unavailable"
                                        : `${applications.length} of ${
                                            stats?.totalApplications ?? 0
                                        } applications`}
                            </span>
                        </div>

                        <button
                            className="primary-button"
                            onClick={handleAdd}
                            disabled={loading || Boolean(deletingId)}
                        >
                            <Plus size={19} />
                            Add Application
                        </button>

                    </div>

                    <ApplicationFilters
                        filters={filters}
                        onChange={setFilters}
                        onReset={() => setFilters(defaultFilters)}
                    />

                    {loading ? (

                        <p className="section-placeholder">
                            Loading applications...
                        </p>

                    ) : error ? (

                        <div className="empty-state">
                            <p>Unable to load applications.</p>

                            <button
                                className="secondary-button"
                                onClick={() =>
                                    fetchDashboardData(filters)
                                }
                            >
                                Try Again
                            </button>
                        </div>

                    ) : applications.length === 0 ? (

                        <div className="empty-state">

                            {hasActiveFilters ? (
                                <>
                                    <SearchX size={48} />
                                    <h3>No matching applications</h3>
                                    <p>
                                        Try changing your search or filters.
                                    </p>

                                    <button
                                        className="secondary-button"
                                        onClick={() =>
                                            setFilters(defaultFilters)
                                        }
                                    >
                                        Clear Filters
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Inbox size={48} />
                                    <h3>No applications yet</h3>
                                    <p>Add your first job application.</p>
                                </>
                            )}

                        </div>

                    ) : (

                        <div className="applications-grid">

                            {applications.map((application) => (
                                <ApplicationCard
                                    key={application._id}
                                    application={application}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                    deleting={Boolean(deletingId)}
                                />
                            ))}

                        </div>

                    )}

                </section>

            </main>

            {showForm && (
                <ApplicationForm
                    application={editingApplication}
                    onSave={handleSave}
                    onClose={handleCloseForm}
                />
            )}

        </div>
    );
}

export default Dashboard;
