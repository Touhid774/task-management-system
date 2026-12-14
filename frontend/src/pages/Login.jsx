import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { data, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await login(email, password);

      if (response?.success) {
        toast.success(response?.message);
      }
      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message || "Login failed",
      );
      setError(
        error.response?.data?.message || error.message || "Login failed",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "h-12 w-full rounded-lg border border-slate-400 bg-white px-3.5 text-[15px] text-slate-900 placeholder:text-slate-500 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/40";

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900 lg:flex-row">
      {/* Left brand panel */}
      <aside className="flex flex-col justify-between gap-6 bg-indigo-950 px-5 py-5 text-white sm:gap-8 sm:p-10 lg:flex-1 lg:gap-10 lg:p-16">
        <div className="flex items-center gap-3 text-lg font-bold sm:text-xl">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <path d="M8 12.5l3 3 5-6" />
          </svg>
          TaskFlow
        </div>

        <div className="hidden flex-col gap-4 sm:flex lg:gap-6">
          <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
            Plan it. Track it. Finish it.
          </h2>
          <p className="max-w-md text-base leading-relaxed text-indigo-200">
            Keep every project, deadline and teammate in one clear workspace.
          </p>

          <ul className="hidden max-w-sm flex-col gap-3.5 rounded-2xl bg-indigo-900 p-5 text-sm lg:flex">
            <li className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-md bg-white" />
              Design landing page
            </li>
            <li className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-md bg-white" />
              Review pull requests
            </li>
            <li className="flex items-center gap-3 text-indigo-200">
              <span className="h-5 w-5 rounded-md border-2 border-indigo-200" />
              Send weekly report
            </li>
          </ul>
        </div>

        <p className="hidden text-sm text-indigo-200 lg:block">© TaskFlow</p>
      </aside>

      {/* Right form panel */}
      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-6 sm:py-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-sm flex-col gap-5 sm:gap-6"
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold sm:text-3xl">Welcome back</h1>
            <p className="text-[15px] text-slate-600">
              Sign in to manage your tasks.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`${inputClass} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 px-3.5 text-sm font-medium text-indigo-700 hover:text-indigo-950"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-[18px] w-[18px] rounded border-slate-400 accent-indigo-700"
              />
              Remember me
            </label>
            <a
              href="/forgot-password"
              className="text-indigo-700 hover:text-indigo-950 hover:underline"
            >
              Forgot password?
            </a>
          </div>
          {error && <p style={{ color: "red" }}>{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="h-12 rounded-lg bg-indigo-700 text-base font-semibold text-white transition-colors hover:bg-indigo-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
          >
            {loading ? "Signing in" : " Sign in"}
          </button>

          <p className="text-center text-sm text-slate-600">
            New here?{" "}
            <Link
              to="/register"
              className="font-semibold text-indigo-700 hover:text-indigo-950 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
