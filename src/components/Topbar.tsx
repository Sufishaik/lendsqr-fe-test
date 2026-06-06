import React from "react";
import "./Topbar.scss";
import Logo from "../../public/logo (3).png";
import UserImg from "../../public/avatar.png";
import Notifi from "../../public/np_notification_2425223_000000 1.png";
import DropDown from "../../public/np_dropdown_615120_000000 1.png";
interface Props {
  onMenuToggle: () => void;
}

const Topbar: React.FC<Props> = ({ onMenuToggle }) => (
  <header className="topbar">
    <button
      className="hamburger"
      onClick={onMenuToggle}
      aria-label="Toggle menu"
    >
      <span />
      <span />
      <span />
    </button>

    <div className="topbar-logo">
      <img src={Logo} alt="" className="logo-icon" />
    </div>

    <div className="search-bar">
      <input type="text" placeholder="Search for anything" />
      <button aria-label="Search">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </button>
    </div>

    <button className="search-icon-btn" aria-label="Search">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    </button>

    <div className="topbar-right">
      <span className="docs-link">Docs</span>

      <div className="notification-bell">
        <img src={Notifi} alt="" className="logo-icon" />
      </div>

      <div className="user-profile">
        <img src={UserImg} alt="" className="logo-icon" />

        <span className="username">Adedeji</span>
        {/* <span className="caret">▾</span> */}
        <img src={DropDown} alt="" />
      </div>
    </div>
  </header>
);

export default Topbar;
