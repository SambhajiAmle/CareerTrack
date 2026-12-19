
import {
    Building2,
    MapPin,
    Briefcase,
    CalendarDays,
    Clock,
    ExternalLink,
    Pencil,
    Trash2
} from "lucide-react";

import { formatDate } from "../utils/formatDate";

function ApplicationCard({
    application,
    onEdit,
    onDelete,
    deleting
}) {

    const statusClass =
        application.status?.toLowerCase() || "";

    const safeJobLink = (() => {
        try {
            const url = new URL(application.jobLink);

            return ["http:", "https:"].includes(url.protocol)
                ? url.href
                : null;
        } catch {
            return null;
        }
    })();

    return (
        <article className="application-card">

            <div className="application-card-header">

                <div className="company-icon">
                    <Building2 size={24} />
                </div>

                <div className="company-info">
                    <h3>{application.company}</h3>
                    <p>{application.position}</p>
                </div>

                <span className={`status-badge ${statusClass}`}>
                    {application.status}
                </span>

            </div>

            <div className="application-details">

                <div>
                    <MapPin size={16} />
                    <span>
                        {application.location || "Not specified"}
                    </span>
                </div>

                <div>
                    <Briefcase size={16} />
                    <span>{application.jobType}</span>
                </div>

                <div>
                    <CalendarDays size={16} />
                    <span>
                        Applied: {formatDate(application.applicationDate)}
                    </span>
                </div>

                <div>
                    <Clock size={16} />
                    <span>
                        Deadline: {formatDate(application.deadline)}
                    </span>
                </div>

            </div>

            {application.notes && (
                <div className="application-notes">
                    <strong>Notes</strong>
                    <p>{application.notes}</p>
                </div>
            )}

            {safeJobLink && (
                <a
                    className="job-link"
                    href={safeJobLink}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <ExternalLink size={16} />
                    View Job Posting
                </a>
            )}

            <div className="card-actions">

                <button
                    className="edit-button"
                    onClick={() => onEdit(application)}
                    disabled={deleting}
                >
                    <Pencil size={16} />
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => onDelete(application)}
                    disabled={deleting}
                >
                    <Trash2 size={16} />
                    {deleting ? "Deleting..." : "Delete"}
                </button>

            </div>

        </article>
    );
}

export default ApplicationCard;
    