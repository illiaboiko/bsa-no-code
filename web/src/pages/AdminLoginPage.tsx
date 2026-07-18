import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { adminApi } from "../api/admin";
import { ApiError } from "../api/client";
import { useAdminSession } from "../hooks/useAdminSession";
import { LoadingSpinner } from "../components/LoadingSpinner";
import styles from "./AdminLoginPage.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AdminLoginPage() {
  const session = useAdminSession();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (session === null) {
    return <LoadingSpinner label="Checking session..." />;
  }

  if (session.isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: { email?: string; password?: string } = {};
    if (!EMAIL_PATTERN.test(email)) nextErrors.email = "Enter a valid email address";
    if (password.length < 1) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await adminApi.login(email.trim(), password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit} noValidate>
        <img src="/logo.svg" alt="StayFinder" className={styles.logo} />
        <h1 className={styles.title}>Admin login</h1>
        <p className={styles.subtitle}>Sign in to manage StayFinder bookings.</p>

        <div className={`field ${errors.email ? "has-error" : ""}`}>
          <label htmlFor="admin-email">Email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            placeholder="admin@mail.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className={`field ${errors.password ? "has-error" : ""}`}>
          <label htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          {errors.password && <span className="field-error">{errors.password}</span>}
        </div>

        {submitError && <p className={styles.submitError}>{submitError}</p>}

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
