import { NavLink } from "react-router-dom";
import { FaSpotify } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="spotify-logo">
        <FaSpotify className="spotify-icon" />
        <span>Spotify</span>
      </div>

      <nav className="navigation">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span className="nav-icon">⌂</span>
          Home
        </NavLink>

        <NavLink
          to="/search"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span className="nav-icon">⌕</span>
          Search
        </NavLink>

        <NavLink
          to="/library"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span className="nav-icon">▥</span>
          Your Library
        </NavLink>
      </nav>

      <div className="playlist-links">
        <NavLink
          to="/create-playlist"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span className="create-icon">+</span>
          Create Playlist
        </NavLink>

        <NavLink
          to="/liked-songs"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <span className="liked-icon">♥</span>
          Liked Songs
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="small-links">
          <a href="#">Legal</a>
          <a href="#">Privacy Center</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Cookies</a>
          <a href="#">About Ads</a>
        </div>

        <button className="language-button">🌐 English</button>
      </div>
    </aside>
  );
}

export default Sidebar;