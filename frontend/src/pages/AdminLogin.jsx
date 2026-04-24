import React, { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { toast } from "sonner";
import { Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LangContext";
import { formatApiError } from "@/lib/api";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function AdminLogin() {
  const { user, login, ready } = useAuth();
  const { tr } = useLang();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  if (!ready) return null;
  if (user) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-dark)] text-white px-4">
      <div className="absolute top-6 right-6">
        <LanguageSwitcher />
      </div>
      <form
        onSubmit={submit}
        data-testid="admin-login-form"
        className="w-full max-w-md glass-dark p-8 md:p-10"
      >
        <Lock className="text-[color:var(--primary)] mb-6" />
        <div className="overline mb-3">PENZIÓN ŠTRBA</div>
        <h1 className="font-display text-3xl tracking-tight">{tr("admin.login")}</h1>
        <p className="mt-2 text-white/55 text-sm">admin@penzion-strba.sk</p>

        <div className="mt-8 space-y-4">
          <div>
            <label className="overline block mb-2">{tr("admin.email")}</label>
            <input
              type="email"
              className="input-dark"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="admin-email-input"
            />
          </div>
          <div>
            <label className="overline block mb-2">{tr("admin.password")}</label>
            <input
              type="password"
              className="input-dark"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-testid="admin-password-input"
            />
          </div>
        </div>

        <button
          disabled={loading}
          type="submit"
          data-testid="admin-login-btn"
          className="btn-primary w-full mt-8 disabled:opacity-60"
        >
          {loading ? "..." : tr("admin.signIn")}
        </button>
      </form>
    </div>
  );
}
