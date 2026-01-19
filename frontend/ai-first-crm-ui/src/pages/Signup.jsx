import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authStart, authSuccess, authFailure } from "../store/slices/authSlice";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const authLoading = useSelector((state) => state.auth.loading);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      dispatch(authStart());

      if (!form.username || !form.password) {
        throw new Error("Username & password required");
      }

      // 🔧 Fake signup (assignment / demo purpose)
      const user = {
        id: Date.now(),
        username: form.username,
        email: form.email,
      };

      localStorage.setItem("auth_user", JSON.stringify(user));
      dispatch(authSuccess(user));

      navigate("/");
    } catch (err) {
      dispatch(authFailure(err.message));
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-card border border-border rounded-2xl p-6 shadow-xl space-y-4"
      >
        <h2 className="text-xl font-semibold text-primary text-center">
          Create Account
        </h2>

        {error && (
          <p className="text-sm text-red-400 text-center">{error}</p>
        )}

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          className="w-full bg-bg border border-border rounded-xl p-3 text-sm"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full bg-bg border border-border rounded-xl p-3 text-sm"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full bg-bg border border-border rounded-xl p-3 text-sm"
        />

        <button
          disabled={authLoading}
          className="w-full py-3 rounded-xl bg-primary text-bg font-medium"
        >
          {authLoading ? "Creating account..." : "Signup"}
        </button>

        <p className="text-xs text-muted text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
