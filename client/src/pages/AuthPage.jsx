import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Heart, ArrowRight, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { authenticate } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const change = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await authenticate(mode, values);
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="auth-layout">
      <section className="auth-art">
        <div className="auth-art-inner">
          <div className="brand brand-light">
            <span className="brand-mark">
              <Heart size={19} fill="currentColor" />
            </span>
            <span>
              Wishful<span className="brand-dot">.</span>
            </span>
          </div>
          <div className="art-copy">
            <span className="eyebrow light-eyebrow">YOUR DREAMS, GATHERED</span>
            <h1>
              Good things
              <br />
              are worth <em>waiting</em>
              <br />
              for.
            </h1>
            <p>
              A thoughtful little corner for everything you’re looking forward
              to.
            </p>
          </div>
          <div className="floating-note note-one">
            <span>✳</span>
            <div>
              <b>One day, maybe.</b>
              <small>Keep the dream alive.</small>
            </div>
          </div>
          <div className="floating-note note-two">
            <Heart size={16} fill="currentColor" />
            <span>Make a wish. Keep it close.</span>
          </div>
          <div className="art-bottom">
            COLLECT MOMENTS, NOT JUST THINGS <span>✳</span>
          </div>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-mobile-brand">
          <Heart size={19} fill="currentColor" /> Wishful.
        </div>
        <div className="auth-box">
          <span className="auth-kicker">
            <Sparkles size={14} /> A SPACE THAT’S YOURS
          </span>
          <h2>{isRegister ? "Start your wishlist." : "Welcome back."}</h2>
          <p className="auth-sub">
            {isRegister
              ? "Create an account and start collecting your someday things."
              : "Your next little wish is just around the corner."}
          </p>
          <form onSubmit={submit} className="auth-form">
            {error && <div className="form-error">{error}</div>}
            {isRegister && (
              <label className="field">
                <span>Your name</span>
                <input
                  name="name"
                  value={values.name}
                  onChange={change}
                  placeholder="How should we call you?"
                  required
                  maxLength="60"
                />
              </label>
            )}
            <label className="field">
              <span>Email address</span>
              <input
                name="email"
                type="email"
                value={values.email}
                onChange={change}
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="field">
              <span>Password</span>
              <input
                name="password"
                type="password"
                value={values.password}
                onChange={change}
                placeholder="At least 8 characters"
                required
                minLength="8"
              />
            </label>
            <button className="primary-button auth-submit" disabled={busy}>
              {busy
                ? "Please wait…"
                : isRegister
                  ? "Create my account"
                  : "Sign in"}{" "}
              <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New around here?"}{" "}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <div className="auth-privacy">
            ✳ &nbsp;Your wishlist is personal, just like your dreams.
          </div>
        </div>
      </section>
    </div>
  );
}
