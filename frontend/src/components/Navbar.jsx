
import { BriefcaseBusiness, UserCircle, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">

                <div className="navbar-brand">
                    <BriefcaseBusiness size={28} />
                    <span>CareerTrack</span>
                </div>

                <div className="navbar-actions">

                    <div className="navbar-user">
                        <UserCircle size={22} />
                        <span>{user?.name}</span>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;
