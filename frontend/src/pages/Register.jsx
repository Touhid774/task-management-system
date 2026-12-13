import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const inputClass = (hasError) =>
  `h-12 w-full rounded-lg border bg-white px-3.5 text-[15px] text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-600 focus:ring-red-600/40"
      : "border-slate-400 focus:border-indigo-600 focus:ring-indigo-600/40"
  }`;

// Reusable input component
function Field({
  id,
  name,
  label,
  type = "text",
  autoComplete,
  placeholder,
  error,
  value,
  onChange,
  children,
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>

      {children || (
        <input
          id={id}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={inputClass(!!error)}
        />
      )}

      {error && (
        <p id={`${id}-error`} className="text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function RegisterPage() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear previous field error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
      general: "",
    }));
  };

  // Client-side validation
  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = "Enter your full name.";
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }

    if (form.password.length < 8) {
      next.password = "Use at least 8 characters.";
    }

    if (form.password_confirmation !== form.password) {
      next.password_confirmation = "Passwords don't match.";
    }

    if (!agree) {
      next.agree = "Accept the terms to continue.";
    }

    return next;
  };

  // Submit registration form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    // Stop if validation fails
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await register(
        form.name.trim(),
        form.email.trim(),
        form.password,
        form.password_confirmation,
      );

      // Automatically login after registration
      await login(form.email.trim(), form.password);

      navigate("/");
    } catch (error) {
      const backendErrors = error.response?.data?.errors;

      if (backendErrors) {
        setErrors(backendErrors);
      } else {
        setErrors({
          general:
            error.response?.data?.message ||
            error.message ||
            "Registration failed.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900 lg:flex-row">
      {/* Left Brand Panel */}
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
            Start organizing your work today.
          </h2>

          <p className="max-w-md text-base leading-relaxed text-indigo-200">
            Create a free account and set up your first project in minutes.
          </p>

          <ul className="hidden max-w-sm flex-col gap-3.5 rounded-2xl bg-indigo-900 p-5 text-sm lg:flex">
            <li className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-md bg-white" />
              Create unlimited projects
            </li>

            <li className="flex items-center gap-3">
              <span className="h-5 w-5 rounded-md bg-white" />
              Assign tasks to teammates
            </li>

            <li className="flex items-center gap-3 text-indigo-200">
              <span className="h-5 w-5 rounded-md border-2 border-indigo-200" />
              Track deadlines in one place
            </li>
          </ul>
        </div>

        <p className="hidden text-sm text-indigo-200 lg:block">© TaskFlow</p>
      </aside>

      {/* Right Form Panel */}
      <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-6 sm:py-12">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-sm flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold sm:text-3xl">
              Create your account
            </h1>

            <p className="text-[15px] text-slate-600">
              Fill in your details to get started.
            </p>
          </div>

          <Field
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            label="Full name"
            autoComplete="name"
            placeholder="Your full name"
            error={errors.name?.[0] || errors.name}
          />

          <Field
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.[0] || errors.email}
          />

          <Field
            id="password"
            name="password"
            label="Password"
            error={errors.password?.[0] || errors.password}
          >
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={form.password}
                onChange={handleChange}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? "password-error" : undefined
                }
                className={`${inputClass(!!errors.password)} pr-16`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 px-3.5 text-sm font-medium text-indigo-700 hover:text-indigo-950"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </Field>

          <Field
            id="confirm"
            name="password_confirmation"
            value={form.password_confirmation}
            onChange={handleChange}
            label="Confirm password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Re-enter your password"
            error={
              errors.password_confirmation?.[0] || errors.password_confirmation
            }
          />

          {/* Terms and Conditions */}
          <div className="flex flex-col gap-2">
            <label className="flex items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => {
                  setAgree(e.target.checked);
                  setErrors((prev) => ({
                    ...prev,
                    agree: "",
                  }));
                }}
                aria-invalid={!!errors.agree}
                className="mt-0.5 h-[18px] w-[18px] shrink-0 rounded border-slate-400 accent-indigo-700"
              />

              <span>
                I agree to the{" "}
                <a
                  href="/terms"
                  className="font-medium text-indigo-700 hover:text-indigo-950 hover:underline"
                >
                  Terms
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  className="font-medium text-indigo-700 hover:text-indigo-950 hover:underline"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            {errors.agree && (
              <p className="text-sm text-red-700">{errors.agree}</p>
            )}
          </div>

          {/* General API Error */}
          {errors.general && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errors.general}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="h-12 rounded-lg bg-indigo-700 text-base font-semibold text-white transition-colors hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
          >
            {loading ? "Creating Account..." : "Create account"}
          </button>

          <p className="text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-indigo-700 hover:text-indigo-950 hover:underline"
            >
              Sign in
            </Link>
          </p>
        </form>
      </main>
    </div>
  );
}
