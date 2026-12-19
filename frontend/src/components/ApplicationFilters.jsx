
import { Search, RotateCcw } from "lucide-react";

function ApplicationFilters({ filters, onChange, onReset }) {

    const handleChange = (e) => {
        onChange({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="application-filters">

            <div className="search-wrapper">
                <Search size={19} />

                <input
                    type="search"
                    name="search"
                    placeholder="Search company or position..."
                    aria-label="Search applications"
                    value={filters.search}
                    onChange={handleChange}
                />
            </div>

            <select
                name="status"
                aria-label="Filter by status"
                value={filters.status}
                onChange={handleChange}
            >
                <option value="All">All Statuses</option>
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
            </select>

            <select
                name="jobType"
                aria-label="Filter by job type"
                value={filters.jobType}
                onChange={handleChange}
            >
                <option value="All">All Job Types</option>
                <option value="Internship">Internship</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
            </select>

            <select
                name="sort"
                aria-label="Sort applications"
                value={filters.sort}
                onChange={handleChange}
            >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="company">Company Name (A-Z)</option>
                <option value="deadline">Deadline</option>
            </select>

            <button
                type="button"
                className="reset-button"
                onClick={onReset}
            >
                <RotateCcw size={16} />
                Reset
            </button>

        </div>
    );
}

export default ApplicationFilters;
