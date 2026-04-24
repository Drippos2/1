import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { LogOut, Calendar, MessageSquare, Trash2, Check, X } from "lucide-react";
import { api, formatApiError } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { useLang } from "@/contexts/LangContext";

const STATUS_BADGE = {
  pending: "bg-yellow-400/10 text-yellow-300 border-yellow-400/30",
  confirmed: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
  cancelled: "bg-red-400/10 text-red-300 border-red-400/30",
};

export default function AdminDashboard() {
  const { user, ready, logout } = useAuth();
  const { tr } = useLang();
  const [tab, setTab] = useState("reservations");
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, cancelled: 0, revenue: 0 });
  const [reservations, setReservations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const [s, r, c] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/reservations"),
        api.get("/contact"),
      ]);
      setStats(s.data);
      setReservations(r.data);
      setMessages(c.data);
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (ready && user) load();
  }, [ready, user]);

  if (!ready) return null;
  if (!user) return <Navigate to="/admin/login" replace />;

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/reservations/${id}`, { status });
      await load();
      toast.success("Status updated");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete reservation?")) return;
    try {
      await api.delete(`/reservations/${id}`);
      await load();
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f14] text-white">
      <header className="border-b border-white/10 bg-[#0d1115]">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3" data-testid="admin-home-link">
            <div className="w-8 h-8 rounded-sm border border-[color:var(--primary)] flex items-center justify-center text-[color:var(--primary)] font-display text-xs">
              PŠ
            </div>
            <div>
              <div className="font-display tracking-tight">Penzión Štrba</div>
              <div className="text-[10px] tracking-[0.3em] text-white/50">ADMIN</div>
            </div>
          </Link>
          <div className="flex items-center gap-4 text-sm text-white/70">
            <span className="hidden sm:block">{user.email}</span>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-3 py-2 border border-white/15 hover:border-white/35"
              data-testid="admin-logout-btn"
            >
              <LogOut size={14} /> {tr("admin.logout")}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto p-6 md:p-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-white/10 border border-white/10 mb-8">
          <Stat title={tr("admin.total")} value={stats.total} testid="stat-total" />
          <Stat title={tr("admin.pending")} value={stats.pending} testid="stat-pending" />
          <Stat title={tr("admin.confirmed")} value={stats.confirmed} testid="stat-confirmed" />
          <Stat title={tr("admin.cancelled")} value={stats.cancelled} testid="stat-cancelled" />
          <Stat title={tr("admin.revenue")} value={`€${stats.revenue.toFixed(0)}`} testid="stat-revenue" accent />
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <TabBtn active={tab === "reservations"} onClick={() => setTab("reservations")} icon={Calendar} testid="tab-reservations">
            {tr("admin.reservations")} ({reservations.length})
          </TabBtn>
          <TabBtn active={tab === "messages"} onClick={() => setTab("messages")} icon={MessageSquare} testid="tab-messages">
            {tr("admin.messages")} ({messages.length})
          </TabBtn>
        </div>

        {loading ? (
          <div className="text-white/50 p-6">Loading…</div>
        ) : tab === "reservations" ? (
          <div className="border border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm" data-testid="reservations-table">
                <thead className="bg-white/5 text-left text-xs tracking-[0.15em] uppercase text-white/60">
                  <tr>
                    <th className="p-4">{tr("admin.guest")}</th>
                    <th className="p-4">{tr("admin.dates")}</th>
                    <th className="p-4">Room</th>
                    <th className="p-4">{tr("admin.price")}</th>
                    <th className="p-4">{tr("admin.status")}</th>
                    <th className="p-4 text-right">{tr("admin.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.length === 0 && (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-white/40">No reservations yet.</td>
                    </tr>
                  )}
                  {reservations.map((r) => (
                    <tr key={r.id} className="border-t border-white/5 hover:bg-white/[0.02]" data-testid={`reservation-row-${r.id}`}>
                      <td className="p-4">
                        <div className="font-display">{r.first_name} {r.last_name}</div>
                        <div className="text-white/50 text-xs">{r.email}</div>
                        <div className="text-white/50 text-xs">{r.phone}</div>
                      </td>
                      <td className="p-4 text-white/80">
                        <div>{r.check_in}</div>
                        <div className="text-white/50">→ {r.check_out}</div>
                        <div className="text-white/40 text-xs">{r.nights} nights</div>
                      </td>
                      <td className="p-4 text-white/80">
                        {r.room_name}
                        <div className="text-white/50 text-xs">{r.guests_adults} + {r.guests_children}</div>
                      </td>
                      <td className="p-4 font-display text-[color:var(--primary)]">€{r.total_price.toFixed(2)}</td>
                      <td className="p-4">
                        <span className={`inline-block text-xs px-2 py-1 border uppercase tracking-wider ${STATUS_BADGE[r.status] || ""}`}>
                          {r.status}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        {r.status !== "confirmed" && (
                          <button
                            onClick={() => updateStatus(r.id, "confirmed")}
                            className="inline-flex items-center gap-1 px-2 py-1.5 border border-emerald-400/30 text-emerald-300 hover:bg-emerald-400/10 text-xs"
                            data-testid={`confirm-${r.id}`}
                          >
                            <Check size={12} /> {tr("admin.markConfirmed")}
                          </button>
                        )}
                        {r.status !== "cancelled" && (
                          <button
                            onClick={() => updateStatus(r.id, "cancelled")}
                            className="inline-flex items-center gap-1 px-2 py-1.5 border border-red-400/30 text-red-300 hover:bg-red-400/10 text-xs"
                            data-testid={`cancel-${r.id}`}
                          >
                            <X size={12} /> {tr("admin.markCancelled")}
                          </button>
                        )}
                        <button
                          onClick={() => remove(r.id)}
                          className="inline-flex items-center gap-1 px-2 py-1.5 border border-white/15 text-white/70 hover:bg-white/5 text-xs"
                          data-testid={`delete-${r.id}`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4" data-testid="messages-list">
            {messages.length === 0 && <div className="text-white/40 p-6">No messages.</div>}
            {messages.map((m) => (
              <div key={m.id} className="border border-white/10 p-5 bg-white/[0.02]" data-testid={`message-${m.id}`}>
                <div className="flex justify-between">
                  <div className="font-display">{m.name}</div>
                  <div className="text-xs text-white/40">{new Date(m.created_at).toLocaleString()}</div>
                </div>
                <div className="text-white/60 text-xs mt-1">{m.email} · {m.phone || "—"}</div>
                {m.subject && <div className="text-[color:var(--primary)] text-sm mt-3">{m.subject}</div>}
                <p className="mt-3 text-white/80 leading-relaxed text-sm">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ title, value, testid, accent }) {
  return (
    <div className="bg-[#0d1115] p-5 md:p-6" data-testid={testid}>
      <div className="text-xs tracking-[0.2em] uppercase text-white/50">{title}</div>
      <div className={`mt-2 font-display text-2xl md:text-3xl ${accent ? "text-[color:var(--primary)]" : ""}`}>
        {value}
      </div>
    </div>
  );
}

function TabBtn({ active, onClick, icon: Icon, children, testid }) {
  return (
    <button
      data-testid={testid}
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2.5 text-sm border transition ${
        active
          ? "bg-[color:var(--primary)] text-black border-[color:var(--primary)]"
          : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
      }`}
    >
      <Icon size={15} />
      {children}
    </button>
  );
}
