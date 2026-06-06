import React, { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../hooks/useUsers";
import { User, UserStatus } from "../types";
import "./Users.scss";
import UsersImg from "../../public/icon (5).png";
import ActiveUsers from "../../public/icon (6).png";
import UsersLoans from "../../public/icon (7).png";
import UsersSaving from "../../public/icon (8).png";
import TableTHImg from "../../public/filter-results-button.png";
import NextImg from "../../public/next btn.png";
import PrevImg from "../../public/prev btn.png";
import ViewDetailsImg from "../../public/np_view_1214519_000000 1.png";
import BlackListImg from "../../public/np_delete-friend_3248001_000000 1.png";
import ActiveUserImg from "../../public/np_user_2995993_000000 1.png";
const ROWS_PER_PAGE_OPTIONS = [10, 20, 50, 100];
const statusClass = (s: UserStatus) => s.toLowerCase();

interface FilterState {
  org: string;
  username: string;
  email: string;
  date: string;
  phone: string;
  status: string;
}

const FilterPopover: React.FC<{
  anchorRect: DOMRect | null;
  onClose: () => void;
  onFilter: (f: Partial<FilterState>) => void;
}> = ({ anchorRect, onClose, onFilter }) => {
  const [org, setOrg] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState("");
  const isMobile = window.innerWidth <= 1024;
  const POPUP_WIDTH = 270;
  // const POPUP_HEIGHT = 600; // approximate full height of popover
  const PADDING = 12;
  const popoverRef = useRef<HTMLDivElement>(null);

  const style: React.CSSProperties = {};
  if (!isMobile && anchorRect) {
    const actualHeight = popoverRef.current?.offsetHeight ?? 600;

    const left = Math.min(
      anchorRect.left + window.scrollX,
      window.scrollX + window.innerWidth - POPUP_WIDTH - PADDING,
    );

    const desiredTop = anchorRect.bottom + window.scrollY + 8;
    const maxTop = window.scrollY + window.innerHeight - actualHeight - PADDING;

    style.left = left;
    style.top = Math.min(desiredTop, maxTop);
  }

  const apply = () => {
    onFilter({ org, username, email, date, phone, status });
    onClose();
  };
  const reset = () => {
    setOrg("");
    setUsername("");
    setEmail("");
    setDate("");
    setPhone("");
    setStatus("");
    onFilter({});
    onClose();
  };

  return createPortal(
    <>
      {isMobile ? (
        <div className="filter-popover-backdrop" onClick={onClose} />
      ) : (
        <div className="filter-popover-overlay" onClick={onClose} />
      )}
      <div
        className="filter-popover"
        style={style}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="filter-field">
          <label>Organization</label>
          <select value={org} onChange={(e) => setOrg(e.target.value)}>
            <option value="">Select</option>
            {["Lendsqr", "Irorun", "Lendstar", "Paystack", "Flutterwave"].map(
              (o) => (
                <option key={o}>{o}</option>
              ),
            )}
          </select>
        </div>
        <div className="filter-field">
          <label>Username</label>
          <input
            placeholder="User"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label>Email</label>
          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label>Date</label>
          <div className="date-input-wrapper">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={date ? "has-value" : ""}
            />
            {!date && <span className="date-placeholder">Date</span>}
          </div>
        </div>
        <div className="filter-field">
          <label>Phone Number</label>
          <input
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="filter-field">
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Select</option>
            {["Active", "Inactive", "Pending", "Blacklisted"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="filter-actions">
          <button className="reset-btn" onClick={reset}>
            Reset
          </button>
          <button className="filter-btn" onClick={apply}>
            Filter
          </button>
        </div>
      </div>
    </>,
    document.body,
  );
};

const ActionMenu: React.FC<{ onView: () => void }> = ({ onView }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  return (
    <div className="action-menu" ref={ref} onClick={(e) => e.stopPropagation()}>
      <button
        className="action-trigger"
        onClick={() => setOpen(!open)}
        aria-label="Actions"
      >
        ⋮
      </button>
      {open && (
        <div className="action-dropdown">
          <div
            className="action-item"
            onClick={() => {
              onView();
              setOpen(false);
            }}
          >
            <img src={ViewDetailsImg} alt="" />
            View Details
          </div>
          <div className="action-item">
            <img src={BlackListImg} alt="" />
            Blacklist User
          </div>
          <div className="action-item">
            <img src={ActiveUserImg} alt="" />
            Activate User
          </div>
        </div>
      )}
    </div>
  );
};

const UserCard: React.FC<{ user: User; onView: () => void }> = ({
  user,
  onView,
}) => (
  <div
    className="user-card"
    onClick={onView}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === "Enter" && onView()}
  >
    <div className="user-card-header">
      <div className="user-card-name">{user.username}</div>
      <span className={`status-badge ${statusClass(user.status)}`}>
        {user.status}
      </span>
    </div>
    <div className="user-card-grid">
      <div className="user-card-detail">
        <span className="detail-label">Org</span>
        <span className="detail-value">{user.organization}</span>
      </div>
      <div className="user-card-detail">
        <span className="detail-label">Phone</span>
        <span className="detail-value">{user.phoneNumber}</span>
      </div>
      <div className="user-card-detail">
        <span className="detail-label">Email</span>
        <span className="detail-value">{user.email}</span>
      </div>
      <div className="user-card-detail">
        <span className="detail-label">Joined</span>
        <span className="detail-value">{user.dateJoined}</span>
      </div>
    </div>
  </div>
);

const TableSkeleton: React.FC = () => (
  <div className="table-skeleton">
    {Array.from({ length: 8 }).map((_, i) => (
      <div key={i} className="skeleton-row">
        {Array.from({ length: 6 }).map((__, j) => (
          <div key={j} className="skeleton-cell" />
        ))}
      </div>
    ))}
  </div>
);

const ErrorState: React.FC<{ message: string; onRetry: () => void }> = ({
  message,
  onRetry,
}) => (
  <div className="fetch-error">
    <div className="fetch-error-icon">⚠️</div>
    <div className="fetch-error-text">{message}</div>
    <button className="fetch-error-retry" onClick={onRetry}>
      Retry
    </button>
  </div>
);

const TABLE_COLUMNS = [
  "Organization",
  "Username",
  "Email",
  "Phone Number",
  "Date Joined",
  "Status",
  "",
];

const STATS = [
  { label: "Users", icon: UsersImg, colorClass: "purple" },
  { label: "Active Users", icon: ActiveUsers, colorClass: "red" },
  { label: "Users with Loans", icon: UsersLoans, colorClass: "orange" },
  { label: "Users with Savings", icon: UsersSaving, colorClass: "pink" },
];

const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const { users, loading, error, refetch } = useUsers();
  const tableScrollRef = useRef<HTMLDivElement>(null);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [openFilterCol, setOpenFilterCol] = useState<number | null>(null);
  const [anchorRect, setAnchorRect] = useState<DOMRect | null>(null);
  const [filters, setFilters] = useState<Partial<FilterState>>({});

  // useEffect(() => {
  //   if (openFilterCol === null || !anchorRect) return;
  //   const handleScroll = () => {
  //     const th = document.querySelectorAll(".th-inner")[openFilterCol];

  //     if (th) {
  //       setAnchorRect(th.getBoundingClientRect());
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll, true);

  //   return () => window.removeEventListener("scroll", handleScroll, true);
  // }, [openFilterCol]);
  // useEffect(() => {
  //   const tableEl = tableScrollRef.current;

  //   if (!tableEl) return;

  //   const handleScroll = () => {
  //     setOpenFilterCol(null);
  //     setAnchorRect(null);
  //   };

  //   tableEl.addEventListener("scroll", handleScroll);

  //   return () => {
  //     tableEl.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  const handleThClick = useCallback(
    (i: number, e: React.MouseEvent<HTMLDivElement>) => {
      if (openFilterCol === i) {
        setOpenFilterCol(null);
        setAnchorRect(null);
      } else {
        setOpenFilterCol(i);
        setAnchorRect(e.currentTarget.getBoundingClientRect());
      }
    },
    [openFilterCol],
  );

  const stats = [
    { ...STATS[0], value: users.length.toLocaleString() },
    {
      ...STATS[1],
      value: users.filter((u) => u.status === "Active").length.toLocaleString(),
    },
    { ...STATS[2], value: Math.round(users.length * 0.6).toLocaleString() },
    { ...STATS[3], value: Math.round(users.length * 0.8).toLocaleString() },
  ];

  const filtered = users.filter((u) => {
    if (filters.org && u.organization !== filters.org) return false;
    if (
      filters.username &&
      !u.username.toLowerCase().includes(filters.username.toLowerCase())
    )
      return false;
    if (
      filters.email &&
      !u.email.toLowerCase().includes(filters.email.toLowerCase())
    )
      return false;
    if (filters.phone && !u.phoneNumber.includes(filters.phone)) return false;
    if (filters.status && u.status !== filters.status) return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const start = (currentPage - 1) * rowsPerPage;
  const pageData = filtered.slice(start, start + rowsPerPage);

  const getPageNumbers = (): (number | "...")[] => {
    if (totalPages <= 5)
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    const narrow = window.innerWidth <= 480;
    if (narrow) {
      const pages: (number | "...")[] = [1];
      if (currentPage > 3) pages.push("...");
      if (currentPage > 2) pages.push(currentPage - 1);
      if (currentPage !== 1 && currentPage !== totalPages)
        pages.push(currentPage);
      if (currentPage < totalPages - 1) pages.push(currentPage + 1);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
      return pages.filter((p, i, a) => a.indexOf(p) === i);
    }
    return [1, 2, 3, "...", totalPages - 1, totalPages];
  };

  const handleFilter = (f: Partial<FilterState>) => {
    setFilters(f);
    setCurrentPage(1);
  };

  return (
    <div className="users-page">
      <h1>Users</h1>

      {/* Stats */}
      <div className="stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            {/* <div className={`stat-icon ${s.colorClass}`}>{s.icon}</div> */}
            <img src={s.icon} alt="" className={`stat-icon ${s.colorClass}`} />
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">
              {loading ? <span className="skeleton-text" /> : s.value}
            </div>
          </div>
        ))}
      </div>

      <div className="table-container">
        {loading && <TableSkeleton />}
        {error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            <div className="table-scroll" ref={tableScrollRef}>
              <table className="users-table">
                <thead>
                  <tr>
                    {TABLE_COLUMNS.map((col, i) => (
                      <th
                        key={col || "actions"}
                        style={{ position: "relative" }}
                      >
                        {col && (
                          <div
                            className={`th-inner ${openFilterCol === i ? "active" : ""}`}
                            onClick={(e) => handleThClick(i, e)}
                          >
                            {col}
                            <img
                              src={TableTHImg}
                              alt=""
                              className="filter-icon"
                            />
                          </div>
                        )}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pageData.map((user) => (
                    <tr
                      key={user.id}
                      onClick={() => navigate(`/dashboard/users/${user.id}`)}
                    >
                      <td>{user.organization}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.phoneNumber}</td>
                      <td>{user.dateJoined}</td>
                      <td>
                        <span
                          className={`status-badge ${statusClass(user.status)}`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td>
                        <ActionMenu
                          onView={() => navigate(`/dashboard/users/${user.id}`)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="users-card-list">
              {pageData.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onView={() => navigate(`/dashboard/users/${user.id}`)}
                />
              ))}
            </div>
          </>
        )}
      </div>
      <div className="table-footer">
        <div className="showing">
          Showing
          <select
            value={rowsPerPage}
            onChange={(e) => {
              setRowsPerPage(Number(e.target.value));
              setCurrentPage(1);
            }}
          >
            {ROWS_PER_PAGE_OPTIONS.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          out of {filtered.length}
        </div>

        <div className="pagination">
          <button
            aria-label="Previous"
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
          >
            <img src={PrevImg} alt="" />
          </button>
          {getPageNumbers().map((p, idx) =>
            p === "..." ? (
              <span key={`e${idx}`} className="ellipsis">
                …
              </span>
            ) : (
              <button
                key={p}
                aria-current={currentPage === p ? "page" : undefined}
                className={`button-num ${currentPage === p ? "active" : ""}`}
                onClick={() => setCurrentPage(p as number)}
              >
                {p}
              </button>
            ),
          )}
          <button
            aria-label="Next"
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
          >
            <img src={NextImg} alt="" />
          </button>
        </div>
      </div>
      {openFilterCol !== null && (
        <FilterPopover
          anchorRect={anchorRect}
          onClose={() => {
            setOpenFilterCol(null);
            setAnchorRect(null);
          }}
          onFilter={handleFilter}
        />
      )}
    </div>
  );
};

export default UsersPage;
