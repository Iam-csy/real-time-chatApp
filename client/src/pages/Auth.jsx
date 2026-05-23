import { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./auth.css";

const features = [
  { icon: "⚡", text: "Real-time private messaging" },
  { icon: "🟢", text: "See who's online instantly" },
  { icon: "🔒", text: "Secure login with HTTP-only cookies" },
];

const Auth = () => {
  const { user, login, signup } = useContext(AuthContext);
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      navigate("/chatpage");
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (isLogin) {
        await login(username, password);
      } else {
        await signup(name, username, password);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    setError("");
  };

  return (
    <div className="auth-page">
      <div className="auth-bg" aria-hidden="true">
        <div className="auth-orb auth-orb-1" />
        <div className="auth-orb auth-orb-2" />
        <div className="auth-grid" />
      </div>

      <div className="auth-layout">
        <section className="auth-landing">
          <div className="auth-landing-brand">
            <span className="auth-logo">◉</span>
            <span>PulseChat</span>
          </div>
          <p className="auth-badge">Real-time · Private · Simple</p>
          <h1>
            Chat with anyone,
            <span className="auth-gradient-text"> instantly.</span>
          </h1>
          <p className="auth-landing-desc">
            Connect with friends in real time. Private messages, live online
            status, and a clean experience.
          </p>
          <ul className="auth-features">
            {features.map((f) => (
              <li key={f.text}>
                <span>{f.icon}</span>
                {f.text}
              </li>
            ))}
          </ul>
        </section>

        <section className="auth-panel">
          <div className="auth-container">
            <h2 className="auth-panel-title">
              {isLogin ? "Welcome back" : "Create account"}
            </h2>

            <div className="auth-tabs">
              <button
                type="button"
                className={`auth-tab ${isLogin ? "active" : ""}`}
                onClick={() => switchMode(true)}
              >
                Login
              </button>
              <button
                type="button"
                className={`auth-tab ${!isLogin ? "active" : ""}`}
                onClick={() => switchMode(false)}
              >
                Sign up
              </button>
            </div>

            <p className="auth-subtitle">
              {isLogin
                ? "Sign in to start chatting"
                : "Join PulseChat in seconds"}
            </p>

            <form onSubmit={handleSubmit} className="auth-form">
              {!isLogin && (
                <div className="auth-field">
                  <label htmlFor="name">Full name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  placeholder="johndoe"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>

              {error && <p className="auth-error">{error}</p>}

              <button type="submit" className="auth-submit">
                {isLogin ? "Sign in" : "Create account"}
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Auth;
