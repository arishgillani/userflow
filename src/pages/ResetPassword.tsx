import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { AlertCircle, ArrowRight, Loader2, Lock } from "lucide-react";
import AuthLayout from "../components/AuthLayout";
import InputField from "../components/InputField";
import { useAuth } from "../context/authContext";
import { supabase } from "../lib/supabase";

function ResetPassword() {
  const navigate = useNavigate();
  const { session, loading: checking } = useAuth();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    const next: typeof errors = {};
    if (password.length < 8) next.password = "Password must be at least 8 characters.";
    if (confirm !== password) next.confirm = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);

    if (error) {
      setFormError(error.message);
      return;
    }
    navigate("/dashboard");
  };

  // Still working out whether the link in the email was valid
  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-blue-600">
        <Loader2 size={32} className="animate-spin" aria-label="Loading" />
      </div>
    );
  }

  // The link was opened without a valid recovery session
  if (!session) {
    return (
      <AuthLayout
        title="This link has expired"
        subtitle="Reset links only work once and for a short time."
        footer={
          <Link to="/login" className="font-semibold text-blue-600 hover:underline">
            Back to sign in
          </Link>
        }
      >
        <Link
          to="/forgot-password"
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-700"
        >
          Request a new link <ArrowRight size={16} />
        </Link>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Choose a new password"
      subtitle="Pick something you don't use anywhere else."
      footer={
        <Link to="/dashboard" className="font-semibold text-blue-600 hover:underline">
          Skip for now
        </Link>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <InputField
          label="New password"
          icon={Lock}
          type="password"
          placeholder="Min. 8 characters"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <InputField
          label="Confirm new password"
          icon={Lock}
          type="password"
          placeholder="Repeat password"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          error={errors.confirm}
        />

        {formError && (
          <p role="alert" className="flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            <AlertCircle size={18} className="shrink-0" />
            {formError}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {saving ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Saving...
            </>
          ) : (
            <>
              Update password
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </form>
    </AuthLayout>
  );
}

export default ResetPassword;