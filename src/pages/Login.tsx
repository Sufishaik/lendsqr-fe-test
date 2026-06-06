import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.scss";
import LoginIconImg from "../../public/pablo-sign-in 1.svg";
import LogoImg from "../../public/Union (1).png";
const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setLoginError("");

    const demoEmail = "admin@lendsqr.com";
    const demoPassword = "password123";

    let hasError = false;

    if (!email.trim()) {
      setEmailError("Email address is required.");
      hasError = true;
    }

    if (!password.trim()) {
      setPasswordError("Password is required.");
      hasError = true;
    }

    if (hasError) return;

    if (email !== demoEmail || password !== demoPassword) {
      setLoginError(
        "Invalid credentials. Use Email: admin@lendsqr.com and Password: password123",
      );
      return;
    }

    navigate("/dashboard/users");
  };
  return (
    <div className="login-page">
      <div className="login-logo">
        <div className="logo-text">
          {/* <div className="logo-icon">Lq</div> */}
          <img className="logo-icon" src={LogoImg} alt="" />
          <span>lendsqr</span>
        </div>
      </div>

      <div className="login-content">
        <img src={LoginIconImg} alt="" />

        <div className="login-form-wrapper">
          <h1>Welcome!</h1>
          <p>Enter details to login.</p>
          {emailError && <div className="login-error">{emailError}</div>}
          {passwordError && <div className="login-error">{passwordError}</div>}
          {loginError && <div className="login-error">{loginError}</div>}
          <form onSubmit={(e) => handleLogin(e)}>
            <div className="form-group">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="show-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            <a href="#forgot" className="forgot-password">
              Forgot Password?
            </a>

            <button type="submit" className="login-btn">
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
