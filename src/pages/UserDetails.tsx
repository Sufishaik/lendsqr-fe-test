import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import "./UserDetails.scss";
import UserIcon from "../../public/avatar (1).png";
import BackBtnImg from "../../public/np_back_3007750_000000 1.png";
const tabs = [
  "General Details",
  "Documents",
  "Bank Details",
  "Loans",
  "Savings",
  "App and System",
];

const StarRating: React.FC<{ tier: number }> = ({ tier }) => (
  <div className="stars">
    {[1, 2, 3].map((s) => (
      // <span
      //   key={s}
      //   style={{ color: s <= tier ? "#E9B200" : "#DDE2E8", fontSize: 20 }}
      // >
      //   ★
      // </span>
      <span
        style={{
          color: "#E9B200",
          fontSize: 20,
        }}
      >
        {s <= tier ? "★" : "☆"}
      </span>
    ))}
  </div>
);

const DetailsSkeleton: React.FC = () => (
  <div className="details-skeleton">
    <div className="skeleton-profile-card">
      <div className="sk-avatar" />
      <div className="sk-lines">
        <div className="sk-line w60" />
        <div className="sk-line w40" />
      </div>
    </div>
    <div className="skeleton-grid">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="sk-item">
          <div className="sk-line w30" />
          <div className="sk-line w70" />
        </div>
      ))}
    </div>
  </div>
);

const ErrorState: React.FC<{
  message: string;
  onRetry: () => void;
  onBack: () => void;
}> = ({ message, onRetry, onBack }) => (
  <div className="fetch-error">
    <div className="fetch-error-icon">⚠️</div>
    <div className="fetch-error-text">{message}</div>
    <div className="fetch-error-actions">
      <button className="fetch-error-retry" onClick={onRetry}>
        Retry
      </button>
      <button className="fetch-error-back" onClick={onBack}>
        ← Back to Users
      </button>
    </div>
  </div>
);

const UserDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const { user, loading, error, refetch } = useUser(id);

  if (loading)
    return (
      <div className="user-details-page">
        <div className="back-link" onClick={() => navigate("/dashboard/users")}>
          <img src={BackBtnImg} alt="" />
          Back to Users
        </div>
        <DetailsSkeleton />
      </div>
    );

  if (error)
    return (
      <div className="user-details-page">
        <ErrorState
          message={error}
          onRetry={refetch}
          onBack={() => navigate("/dashboard/users")}
        />
      </div>
    );

  if (!user)
    return (
      <div className="user-details-page">
        <div className="fetch-error">
          <div className="fetch-error-icon">🔍</div>
          <div className="fetch-error-text">User not found.</div>
          <button
            className="fetch-error-back"
            onClick={() => navigate("/dashboard/users")}
          >
            ← Back to Users
          </button>
        </div>
      </div>
    );

  return (
    <div className="user-details-page">
      <div className="back-link" onClick={() => navigate("/dashboard/users")}>
        <img src={BackBtnImg} alt="" />
        Back to Users
      </div>

      <div className="details-header">
        <h1>User Details</h1>
        <div className="header-actions">
          <button className="blacklist-btn">Blacklist User</button>
          <button className="activate-btn">Activate User</button>
        </div>
      </div>

      <div className="user-profile-card">
        <div className="profile-top">
          <div className="avatar">
            <img src={UserIcon} alt="" />
          </div>

          <div className="profile-info">
            <h2>{user.username}</h2>
            <div className="user-id">
              {user.id.replace("user-", "LSQFf") + "g90"}
            </div>
          </div>

          <div className="divider" />

          <div className="tier-section">
            <div className="tier-label">User's Tier</div>
            <StarRating tier={user.tier} />
          </div>

          <div className="divider" />

          <div className="balance-section">
            <div className="balance-amount">{user.accountBalance}</div>
            <div className="bank-info">{user.bankAccount}</div>
          </div>
        </div>

        <div className="profile-tabs">
          {tabs.map((tab, i) => (
            <div
              key={tab}
              className={`tab ${activeTab === i ? "active" : ""}`}
              onClick={() => setActiveTab(i)}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      <div className="details-content">
        {activeTab === 0 && (
          <>
            <div className="info-section">
              <h3>Personal Information</h3>
              <div className="info-grid">
                {[
                  { label: "Full Name", value: user.personalInfo.fullName },
                  {
                    label: "Phone Number",
                    value: user.personalInfo.phoneNumber,
                  },
                  {
                    label: "Email Address",
                    value: user.personalInfo.emailAddress,
                  },
                  { label: "BVN", value: user.personalInfo.bvn },
                  { label: "Gender", value: user.personalInfo.gender },
                  {
                    label: "Marital Status",
                    value: user.personalInfo.maritalStatus,
                  },
                  { label: "Children", value: user.personalInfo.children },
                  {
                    label: "Type of Residence",
                    value: user.personalInfo.typeOfResidence,
                  },
                ].map(({ label, value }) => (
                  <div key={label} className="info-item">
                    <label>{label}</label>
                    <div className="info-value">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Education and Employment</h3>
              <div className="info-grid grid-4">
                {[
                  {
                    label: "Level of Education",
                    value: user.education.levelOfEducation,
                  },
                  {
                    label: "Employment Status",
                    value: user.education.employmentStatus,
                  },
                  {
                    label: "Sector of Employment",
                    value: user.education.sectorOfEmployment,
                  },
                  {
                    label: "Duration of Employment",
                    value: user.education.durationOfEmployment,
                  },
                  { label: "Office Email", value: user.education.officeEmail },
                  {
                    label: "Monthly Income",
                    value: user.education.monthlyIncome,
                  },
                  {
                    label: "Loan Repayment",
                    value: user.education.loanRepayment,
                  },
                ].map(({ label, value }) => (
                  <div key={label} className="info-item">
                    <label>{label}</label>
                    <div className="info-value">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Socials</h3>
              <div className="info-grid grid-3">
                {[
                  { label: "Twitter", value: user.socials.twitter },
                  { label: "Facebook", value: user.socials.facebook },
                  { label: "Instagram", value: user.socials.instagram },
                ].map(({ label, value }) => (
                  <div key={label} className="info-item">
                    <label>{label}</label>
                    <div className="info-value">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-section">
              <h3>Guarantor</h3>
              {user.guarantors.map((g, i) => (
                <div key={i}>
                  <div className="info-grid grid-4">
                    {[
                      { label: "Full Name", value: g.fullName },
                      { label: "Phone Number", value: g.phoneNumber },
                      { label: "Email Address", value: g.emailAddress },
                      { label: "Relationship", value: g.relationship },
                    ].map(({ label, value }) => (
                      <div key={label} className="info-item">
                        <label>{label}</label>
                        <div className="info-value">{value}</div>
                      </div>
                    ))}
                  </div>
                  {i < user.guarantors.length - 1 && (
                    <div
                      style={{
                        height: 1,
                        background: "#E0E5F2",
                        margin: "24px 0",
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab !== 0 && (
          <div className="empty-tab">
            <div className="empty-tab-icon">📄</div>
            <div>No {tabs[activeTab]} data available</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetails;
