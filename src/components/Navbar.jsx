import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Home, PlusCircle, LogOut, LogIn, LayoutGrid } from "lucide-react";

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          🏠 Room Finder
        </Link>

        <div className="navbar-nav">
          <Link to="/" className="nav-link">
            <Home size={18} />
            <span className="hide-mobile">Browse</span>
          </Link>

          {user ? (
            <>
              <Link to="/add-room" className="btn btn-outline btn-sm">
                <PlusCircle size={16} />
                <span className="hide-mobile">Add Room</span>
              </Link>

              <Link to="/my-rooms" className="nav-link">
                <LayoutGrid size={18} />
                <span className="hide-mobile">My Rooms</span>
              </Link>

              <button onClick={handleSignOut} className="btn btn-danger btn-sm">
                <LogOut size={16} />
                <span className="hide-mobile">Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                <LogIn size={18} />
                Login
              </Link>

              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
