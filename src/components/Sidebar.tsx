import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.scss";
import Logo from "../../public/logo (3).png";
import UserImg from "../../public/user-friends 1.png";
import UserGuarantorsImg from "../../public/users 1.png";
import LoansImg from "../../public/sack 1.png";
import DecisionMImg from "../../public/handshake-regular 1.png";
import SavingImg from "../../public/piggy-bank 1.png";
import LoanReqImg from "../../public/Group 104.png";
import WhiteListImg from "../../public/user-check 1.png";
import KarmaImg from "../../public/user-times 1.png";
import LogoutImg from "../../public/sign-out 1.png";
import OrgImg from "../../public/briefcase 1.png";
import LoanPImg from "../../public/Group 104 (1).png";
import SavingPImg from "../../public/np_bank_148501_000000 1.png";
import FeesAndChargesImg from "../../public/coins-solid 1.png";
import TransactionsImg from "../../public/icon (9).png";
import ServicesImg from "../../public/galaxy 1.png";
import ServicesAccImg from "../../public/user-cog 1.png";
import SettlementsImg from "../../public/scroll 1.png";
import ReportsImg from "../../public/chart-bar 2.png";
import PreferencesImg from "../../public/sliders-h 1.png";
import FeesAndPriceImg from "../../public/badge-percent 1.png";
import AuditImg from "../../public/clipboard-list 1.png";
import SwitchOrg from "../../public/briefcase 1 (1).png";
import DashboardImg from "../../public/home 1 (1).png";
interface NavItem {
  icon: string;
  label: string;
  path?: string;
}

const customers: NavItem[] = [
  { icon: UserImg, label: "Users", path: "/dashboard/users" },
  { icon: UserGuarantorsImg, label: "Guarantors" },
  { icon: LoansImg, label: "Loans" },
  { icon: DecisionMImg, label: "Decision Models" },
  { icon: SavingImg, label: "Savings" },
  { icon: LoanReqImg, label: "Loan Requests" },
  { icon: WhiteListImg, label: "Whitelist" },
  { icon: KarmaImg, label: "Karma" },
];

const businesses: NavItem[] = [
  { icon: OrgImg, label: "Organization" },
  { icon: LoanPImg, label: "Loan Products" },
  { icon: SavingPImg, label: "Savings Products" },
  { icon: FeesAndChargesImg, label: "Fees and Charges" },
  { icon: TransactionsImg, label: "Transactions" },
  { icon: ServicesImg, label: "Services" },
  { icon: ServicesAccImg, label: "Service Account" },
  { icon: SettlementsImg, label: "Settlements" },
  { icon: ReportsImg, label: "Reports" },
];

const settings: NavItem[] = [
  { icon: PreferencesImg, label: "Preferences" },
  { icon: FeesAndPriceImg, label: "Fees and Pricing" },
  { icon: AuditImg, label: "Audit Logs" },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<Props> = ({ open, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const NavItemComp: React.FC<{ item: NavItem }> = ({ item }) => (
    <div
      className={`nav-item ${location.pathname === item.path ? "active" : ""}`}
      onClick={() => {
        if (item.path) {
          navigate(item.path);
          onClose();
        }
      }}
    >
      {/* <img className="nav-icon">{item.icon} /> */}
      <img src={item.icon} alt="" className="nav-icon" />
      <span>{item.label}</span>
    </div>
  );

  return (
    <>
      <div
        className={`sidebar-overlay ${open ? "visible" : ""}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-logo">
          <img src={Logo} alt="" />
        </div>

        <div className="org-switcher">
          {/* <span className="org-icon">🏬</span> */}
          <img src={SwitchOrg} alt="" />
          <span>Switch Organization</span>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path
              d="M1 1L5 5L9 1"
              stroke="#213F7D"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <NavItemComp
          item={{ icon: DashboardImg, label: "Dashboard", path: "/dashboard" }}
        />

        <div className="nav-section">
          <div className="nav-label">Customers</div>
          {customers.map((item) => (
            <NavItemComp key={item.label} item={item} />
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-label">Businesses</div>
          {businesses.map((item) => (
            <NavItemComp key={item.label} item={item} />
          ))}
        </div>

        <div className="nav-section">
          <div className="nav-label">Settings</div>
          {settings.map((item) => (
            <NavItemComp key={item.label} item={item} />
          ))}
        </div>

        <div className="sidebar-footer">
          <div
            className="nav-item"
            onClick={() => {
              navigate("/");
              onClose();
            }}
          >
            {/* <span className="nav-icon"></span> */}
            <img src={LogoutImg} alt="" />
            <span>Logout</span>
          </div>
          <div className="version">v1.2.0</div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
