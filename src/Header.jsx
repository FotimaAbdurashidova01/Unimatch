import { NavLink, Link } from 'react-router-dom';
import { useUser } from './UserContext';
import './Header.css'

export default function Header() {
  const { isAuth, isAdmin, user } = useUser();

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : '?';

  return (
    <nav className="global-header">
      <div className="logo-text">UniMatch</div>
      <div className="nav-links">
        <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Home</NavLink>

        {isAuth && !isAdmin && (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Universities</NavLink>
            <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Favorites</NavLink>
          </>
        )}

        {isAuth && isAdmin && (
          <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>Admin Panel</NavLink>
        )}
      </div>

      {isAuth && !isAdmin && (
        <Link to="/profile" style={{ textDecoration: 'none' }}>
          <div className="user-avatar">{initial}</div>
        </Link>
      )}

      {isAuth && isAdmin && (
        <div className="user-avatar" style={{ background: '#ef4444' }}>{initial}</div>
      )}
    </nav>
  );
}