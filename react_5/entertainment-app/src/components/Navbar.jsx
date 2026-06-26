import { NavLink } from "react-router-dom";

const LogoIcon = () => (
  <svg width="25" height="20" viewBox="0 0 25 20" xmlns="http://www.w3.org/2000/svg">
    <path
      d="m26.463.408 3.2 6.4-3.2 6.4H20.8l3.2-6.4-3.2-6.4h5.663ZM15.86 0l3.2 6.4-3.2 6.4H10.2l3.2-6.4-3.2-6.4h5.66ZM5.26.408l3.2 6.4-3.2 6.4H-.4L2.8 6.808-.4.408h5.66Z"
      fill="#FC4747"
    />
  </svg>
);

const HomeIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M8 0H1C.4 0 0 .4 0 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1Zm0 11H1c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1v-7c0-.6-.4-1-1-1Zm11-11h-7c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1V1c0-.6-.4-1-1-1Zm0 11h-7c-.6 0-1 .4-1 1v7c0 .6.4 1 1 1h7c.6 0 1-.4 1-1v-7c0-.6-.4-1-1-1Z"
      fill={active ? "white" : "rgba(255,255,255,0.4)"}
    />
  </svg>
);

const MovieIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M16.956 0H3.044A3.044 3.044 0 0 0 0 3.044v13.912A3.044 3.044 0 0 0 3.044 20h13.912A3.044 3.044 0 0 0 20 16.956V3.044A3.044 3.044 0 0 0 16.956 0ZM4 9H2V7h2v2Zm-2 2h2v2H2v-2Zm16-2h-2V7h2v2Zm-2 2h2v2h-2v-2ZM10 8a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"
      fill={active ? "white" : "rgba(255,255,255,0.4)"}
    />
  </svg>
);

const TVIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path
      d="M18 3H2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM7 15H4v-2h3v2Zm9 0H9v-2h7v2Zm0-4H4V5h12v6Z"
      fill={active ? "white" : "rgba(255,255,255,0.4)"}
    />
  </svg>
);

const BookmarkIcon = ({ active }) => (
  <svg width="17" height="20" viewBox="0 0 17 20" fill="none">
    <path
      d="M15.387 0c.202 0 .396.04.581.121.291.115.522.295.694.542.172.246.258.52.258.82v17.872c0 .3-.086.575-.258.821a1.544 1.544 0 0 1-.694.542 1.544 1.544 0 0 1-.581.121c-.275 0-.548-.082-.82-.246L8.5 16.934l-6.067 3.659a1.552 1.552 0 0 1-.82.246 1.544 1.544 0 0 1-.581-.121 1.544 1.544 0 0 1-.694-.542A1.452 1.452 0 0 1 .08 19.355V1.483c0-.3.086-.574.258-.82A1.544 1.544 0 0 1 1.032.12 1.544 1.544 0 0 1 1.613 0h13.774Z"
      fill={active ? "white" : "rgba(255,255,255,0.4)"}
    />
  </svg>
);

const links = [
  { to: "/", icon: HomeIcon, label: "Home" },
  { to: "/movies", icon: MovieIcon, label: "Movies" },
  { to: "/tv-series", icon: TVIcon, label: "TV Series" },
  { to: "/bookmarks", icon: BookmarkIcon, label: "Bookmarks" },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__logo">
        <LogoIcon />
      </div>
      <ul className="navbar__links">
        {links.map(({ to, icon: Icon, label }) => (
          <li key={to}>
            <NavLink to={to} end className="navbar__link" aria-label={label}>
              {({ isActive }) => <Icon active={isActive} />}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="navbar__avatar">
        <img src="https://i.pravatar.cc/40" alt="User avatar" />
      </div>
    </nav>
  );
}
