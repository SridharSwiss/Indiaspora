"use client";

import EmojiIcon from "@/components/ui/EmojiIcon";
import { useState, useEffect, useCallback, useMemo } from "react";
import CampaignComposer from "@/components/admin/CampaignComposer";
import MarketAdmin from "@/components/admin/MarketAdmin";
import SponsorAdmin from "@/components/admin/SponsorAdmin";
import ChatAdmin from "@/components/admin/ChatAdmin";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Store,
  Users, BarChart3, Globe, Eye, LogOut, RefreshCw, Download,
  MapPin, Mail, Briefcase, Calendar, CheckCircle, XCircle, Clock,
  LayoutDashboard, Search, ChevronRight, TrendingUp, UserCheck, UserX, Bell,
  CalendarPlus, ImagePlus, Sparkles, ThumbsUp, ThumbsDown, Loader2, ExternalLink, Home,
  MessageSquare, MessageCircle, ChevronDown, Megaphone, Building2,
} from "lucide-react";

type Member = {
  id: string; full_name: string; email: string; city: string;
  profession: string; interests: string[]; tier: string;
  newsletter: boolean; created_at: string;
  status: "pending" | "approved" | "rejected";
  admin_note?: string; reviewed_at?: string;
};
type Subscriber = {
  id: string; email: string; consent: boolean; consent_text: string;
  source: string; subscribed_at: string; active: boolean;
};
type AdminEvent = {
  id: string; title: string; date: string; location: string;
  category: string; description: string; organiser: string;
  url: string; image_url: string; color: string;
  event_status: "pending" | "approved" | "rejected";
  ai_summary: string; submitted_by: string; created_at: string;
};
type UserSession = {
  userId: string; email: string; sessionId: string;
  pages: string[]; pageCount: number;
  startedAt: string; lastSeen: string; totalDuration: number; country: string | null;
};
type AdviceInquiry = {
  id: string; name: string; email: string; phone?: string;
  location?: string; topic: string; query: string;
  status: "new" | "replied" | "closed"; created_at: string;
};
type AdInquiry = {
  id: string; name: string; email: string; phone?: string;
  company?: string; website?: string; ad_type: string;
  target_audience?: string; duration?: string; budget?: string;
  message?: string; status: "new" | "replied" | "closed"; created_at: string;
};
type AnalyticsData = {
  totalViews: number; todayViews: number;
  topPages: { path: string; views: number }[];
  byCountry: { country: string; views: number }[];
  userSessions?: UserSession[];
  uniqueVisitors?: number; newVisitors?: number; returningVisitors?: number;
  loggedInVisitors?: number; registeredUsers?: number; totalLogins?: number;
  byDevice?: { name: string; views: number }[];
  byBrowser?: { name: string; views: number }[];
  byOs?: { name: string; views: number }[];
  daily?: { date: string; views: number; visitors: number }[];
  users?: {
    userId: string; email: string | null; name: string | null; firstSeen: string; lastSeen: string;
    visits: number; pageViews: number; viewsInPeriod: number; timeSpentSeconds: number; logins: number;
    country: string | null; device: string | null; browser: string | null; os: string | null;
    lastPath: string | null; topPages: { path: string; views: number }[];
  }[];
  recentLogins?: { user_id: string; email: string | null; provider: string | null; country: string | null; device: string | null; browser: string | null; created_at: string }[];
};

const TIER_COLORS: Record<string, string> = {
  Community: "#059669", Member: "#F97316", Supporter: "#4F46E5",
};
const STATUS_CONFIG = {
  pending:  { color: "#D97706", bg: "rgba(217,119,6,0.1)",  icon: Clock,        label: "Pending"  },
  approved: { color: "#059669", bg: "rgba(5,150,105,0.1)",  icon: CheckCircle,  label: "Approved" },
  rejected: { color: "#DC2626", bg: "rgba(220,38,38,0.1)",  icon: XCircle,      label: "Rejected" },
};

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"overview" | "members" | "analytics" | "newsletter" | "events" | "advice" | "advertise" | "market" | "assistant" | "sponsors">("overview");
  const [marketPending, setMarketPending] = useState(0);
  const [members, setMembers] = useState<Member[]>([]);
  const [emailTo, setEmailTo] = useState<{ email: string; n: number } | undefined>();
  const [memberCount, setMemberCount] = useState(0);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [subscriberSearch, setSubscriberSearch] = useState("");
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);
  const [memberSearch, setMemberSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [rejectNote, setRejectNote] = useState<{ id: string; note: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Advice tab state
  const [adviceItems, setAdviceItems] = useState<AdviceInquiry[]>([]);
  const [adviceExpanded, setAdviceExpanded] = useState<string | null>(null);

  // Advertise tab state
  const [adItems, setAdItems] = useState<AdInquiry[]>([]);
  const [adExpanded, setAdExpanded] = useState<string | null>(null);

  // Events tab state
  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [eventsFilter, setEventsFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [notifyApp, setNotifyApp] = useState(true);
  const [pushMsg, setPushMsg] = useState<string | null>(null);
  const [eventRawText, setEventRawText] = useState("");
  const [eventImageUrl, setEventImageUrl] = useState("");
  const [eventImageFile, setEventImageFile] = useState<File | null>(null);
  const [eventDate, setEventDate] = useState("");
  const [eventCreateStatus, setEventCreateStatus] = useState<"idle" | "uploading" | "creating" | "done" | "error">("idle");
  const [eventCreateError, setEventCreateError] = useState("");
  const [eventActionLoading, setEventActionLoading] = useState<string | null>(null);

  const supabase = useMemo(() => createClient(), []);

  const checkAuth = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { router.push("/login?redirect=/admin"); return; }
    setUser({ email: user.email! });
  }, [supabase, router]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [membersRes, analyticsRes, nlRes, eventsRes] = await Promise.all([
        fetch("/api/members"),
        fetch(`/api/analytics?days=${days}`),
        fetch("/api/newsletter"),
        fetch("/api/admin/events"),
      ]);
      if (membersRes.ok) { const d = await membersRes.json(); setMembers(d.data || []); setMemberCount(d.count || 0); }
      if (analyticsRes.ok) setAnalytics(await analyticsRes.json());
      if (nlRes.ok) { const d = await nlRes.json(); setSubscribers(d.data || []); }
      if (eventsRes.ok) { const d = await eventsRes.json(); setEvents(d.data || []); }
    } finally { setLoading(false); }
  }, [days]);

  useEffect(() => { checkAuth(); }, [checkAuth]);
  useEffect(() => { fetchData(); }, [fetchData]);

  const signOut = async () => { await supabase.auth.signOut(); router.push("/"); };

  const approveMember = async (id: string) => {
    setActionLoading(id + ":approve");
    try {
      const res = await fetch(`/api/members/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "approve" }) });
      if (res.ok) await fetchData();
    } finally { setActionLoading(null); }
  };

  const rejectMember = async (id: string, note: string) => {
    setActionLoading(id + ":reject");
    try {
      const res = await fetch(`/api/members/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "reject", note }) });
      if (res.ok) { setRejectNote(null); await fetchData(); }
    } finally { setActionLoading(null); }
  };

  const deleteMember = async (id: string) => {
    if (!confirm("Permanently delete this member?")) return;
    await fetch(`/api/members/${id}`, { method: "DELETE" });
    await fetchData();
  };

  const downloadCSV = () => {
    const header = "Name,Email,City,Profession,Tier,Status,Newsletter,Joined\n";
    const rows = members.map(m =>
      `"${m.full_name}","${m.email}","${m.city || ""}","${m.profession || ""}","${m.tier}","${m.status}","${m.newsletter}","${new Date(m.created_at).toLocaleDateString()}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = `indiaspora-members-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  };

  const pendingCount = members.filter(m => m.status === "pending").length;
  const approvedCount = members.filter(m => m.status === "approved").length;
  const rejectedCount = members.filter(m => m.status === "rejected").length;

  const filtered = members.filter(m => {
    const q = memberSearch.toLowerCase();
    const matchSearch = !q || m.full_name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || (m.city || "").toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || m.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const tierCounts = members.reduce((acc, m) => { acc[m.tier] = (acc[m.tier] || 0) + 1; return acc; }, {} as Record<string, number>);
  const recentPending = members.filter(m => m.status === "pending").slice(0, 5);

  const navItems = [
    { id: "overview" as const,    icon: LayoutDashboard, label: "Overview",    badge: null },
    { id: "members" as const,     icon: Users,           label: "Members",     badge: pendingCount > 0 ? pendingCount : null },
    { id: "analytics" as const,   icon: BarChart3,       label: "Analytics",   badge: null },
    { id: "newsletter" as const,  icon: Bell,            label: "Newsletter",  badge: subscribers.length > 0 ? subscribers.length : null },
    { id: "events" as const,      icon: CalendarPlus,    label: "Events",      badge: events.filter(e => e.event_status === "pending").length > 0 ? events.filter(e => e.event_status === "pending").length : null },
    { id: "sponsors" as const,    icon: TrendingUp,      label: "Sponsors",    badge: null },
    { id: "assistant" as const,   icon: MessageCircle,   label: "AI Assistant", badge: null },
    { id: "market" as const,      icon: Store,           label: "Apna Market", badge: marketPending > 0 ? marketPending : null },
    { id: "advice" as const,      icon: MessageSquare,   label: "Advice",      badge: adviceItems.filter(a => a.status === "new").length > 0 ? adviceItems.filter(a => a.status === "new").length : null },
    { id: "advertise" as const,   icon: Megaphone,       label: "Advertise",   badge: adItems.filter(a => a.status === "new").length > 0 ? adItems.filter(a => a.status === "new").length : null },
  ];

  const downloadSubscribersCSV = () => {
    const header = "Email,Subscribed At,Source,Active,Consent\n";
    const rows = subscribers.map(s =>
      `"${s.email}","${new Date(s.subscribed_at).toLocaleDateString()}","${s.source}","${s.active}","${s.consent}"`
    ).join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url;
    a.download = `indiaspora-newsletter-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
  };

  const filteredSubscribers = subscribers.filter(s =>
    !subscriberSearch || s.email.toLowerCase().includes(subscriberSearch.toLowerCase())
  );

  // ── Events helpers ──────────────────────────────────────────────────────
  const fetchEvents = useCallback(async () => {
    const res = await fetch("/api/admin/events");
    if (res.ok) { const d = await res.json(); setEvents(d.data || []); }
  }, []);

  useEffect(() => { if (tab === "events") fetchEvents(); }, [tab, fetchEvents]);

  const fetchAdvice = useCallback(async () => {
    const res = await fetch("/api/inquiries/advice");
    if (res.ok) { const d = await res.json(); setAdviceItems(d.inquiries || []); }
  }, []);

  useEffect(() => { if (tab === "advice") fetchAdvice(); }, [tab, fetchAdvice]);

  const fetchAds = useCallback(async () => {
    const res = await fetch("/api/inquiries/advertise");
    if (res.ok) { const d = await res.json(); setAdItems(d.inquiries || []); }
  }, []);

  useEffect(() => { if (tab === "advertise") fetchAds(); }, [tab, fetchAds]);

  const handleEventImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setEventImageFile(file);
    if (!file) { setEventImageUrl(""); return; }
    const reader = new FileReader();
    reader.onload = () => setEventImageUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const createEvent = async () => {
    if (!eventRawText.trim()) { setEventCreateError("Please enter event details."); return; }
    setEventCreateError("");
    setEventCreateStatus("idle");

    let uploadedImageUrl = "";
    if (eventImageFile) {
      setEventCreateStatus("uploading");
      const fd = new FormData();
      fd.append("file", eventImageFile);
      const upRes = await fetch("/api/events/upload-image", { method: "POST", body: fd });
      if (!upRes.ok) { setEventCreateStatus("error"); setEventCreateError("Image upload failed."); return; }
      const upData = await upRes.json();
      uploadedImageUrl = upData.url ?? "";
    }

    setEventCreateStatus("creating");
    const res = await fetch("/api/admin/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rawText: eventRawText, imageUrl: uploadedImageUrl, submittedBy: user?.email, eventDate: eventDate || undefined }),
    });
    const data = await res.json();
    if (!res.ok) {
      setEventCreateStatus("error");
      setEventCreateError(data.error ?? "Failed to create event.");
      return;
    }
    setEventCreateStatus("done");
    setEventRawText("");
    setEventDate("");
    setEventImageUrl("");
    setEventImageFile(null);
    setTimeout(() => setEventCreateStatus("idle"), 2000);
    fetchEvents();
  };

  const updateEventStatus = async (id: string, action: "approve" | "reject") => {
    setEventActionLoading(id + action); setPushMsg(null);
    const r = await fetch("/api/admin/events", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action, notifyApp: action === "approve" && notifyApp }),
    });
    const j = await r.json().catch(() => ({}));
    if (j.push) setPushMsg(j.push.ok ? "Approved and app users notified." : `Approved, but the app notification failed: ${j.push.error}`);
    setEventActionLoading(null);
    fetchEvents();
  };

  const filteredEvents = events.filter(e => eventsFilter === "all" || e.event_status === eventsFilter);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--base)", fontFamily: "system-ui,sans-serif" }}>
      <style>{`
        .admin-nav-item { transition: background 0.15s, color 0.15s; }
        .admin-nav-item:hover { background: var(--surface-2) !important; }
        .admin-action-btn { transition: opacity 0.15s, transform 0.1s; }
        .admin-action-btn:hover:not(:disabled) { opacity: 0.85; transform: translateY(-1px); }
        .admin-tr:hover { background: var(--surface-2); }
        .admin-mobile-tabs { display: none; }
        @media (max-width: 768px) {
          .admin-sidebar { display: none !important; }
          .admin-mobile-tabs { display: flex !important; }
          .admin-main { padding: 16px !important; }
        }
      `}</style>

      {/* ── Sidebar ── */}
      <aside className="admin-sidebar" style={{
        width: sidebarOpen ? 220 : 64, flexShrink: 0,
        background: "var(--surface)", borderRight: "1px solid var(--border)",
        display: "flex", flexDirection: "column",
        position: "sticky", top: 0, height: "100vh", overflow: "hidden",
        transition: "width 0.2s ease",
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 18px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid var(--border)" }}>
          <span style={{ fontSize: 24, flexShrink: 0 }}>🪔</span>
          {sidebarOpen && (
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: "var(--text)", fontFamily: "'Syne',system-ui,sans-serif", lineHeight: 1.2 }}>Indiaspora</div>
              <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>Admin</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 10px", display: "flex", flexDirection: "column", gap: 2 }}>
          {navItems.map(({ id, icon: Icon, label, badge }) => {
            const active = tab === id;
            return (
              <button key={id} className="admin-nav-item" onClick={() => setTab(id)} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: sidebarOpen ? "9px 12px" : "9px",
                borderRadius: 10, border: "none", cursor: "pointer", width: "100%",
                background: active ? "rgba(249,115,22,0.08)" : "transparent",
                color: active ? "var(--sf)" : "var(--text-2)",
                fontWeight: active ? 700 : 500, fontSize: 13, textAlign: "left",
                justifyContent: sidebarOpen ? "flex-start" : "center",
              }}>
                <Icon size={16} style={{ flexShrink: 0, color: active ? "var(--sf)" : "var(--text-3)" }} />
                {sidebarOpen && <span style={{ flex: 1 }}>{label}</span>}
                {sidebarOpen && badge !== null && (
                  <span style={{ fontSize: 10, fontWeight: 800, padding: "1px 6px", borderRadius: 999, background: "#F97316", color: "#fff" }}>{badge}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User + sign out */}
        <div style={{ padding: "12px 10px", borderTop: "1px solid var(--border)" }}>
          {/* Home link */}
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: sidebarOpen ? "9px 12px" : "9px",
            borderRadius: 10, cursor: "pointer", width: "100%",
            color: "var(--text-3)", fontSize: 13, textDecoration: "none",
            justifyContent: sidebarOpen ? "flex-start" : "center",
            marginBottom: 2,
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,255,255,0.05)")}
          onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <Home size={15} style={{ flexShrink: 0 }} />
            {sidebarOpen && "Back to site"}
          </Link>
          {sidebarOpen && user?.email && (
            <div style={{ fontSize: 11, color: "var(--text-3)", padding: "0 12px 8px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{user.email}</div>
          )}
          <button onClick={signOut} className="admin-nav-item" style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: sidebarOpen ? "9px 12px" : "9px",
            borderRadius: 10, border: "none", cursor: "pointer", width: "100%",
            background: "transparent", color: "var(--text-3)", fontSize: 13,
            justifyContent: sidebarOpen ? "flex-start" : "center",
          }}>
            <LogOut size={15} style={{ flexShrink: 0 }} />
            {sidebarOpen && "Sign out"}
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

        {/* Topbar */}
        <header style={{
          height: 56, display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 24px", borderBottom: "1px solid var(--border)",
          background: "var(--surface)", position: "sticky", top: 0, zIndex: 40,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button onClick={() => setSidebarOpen(v => !v)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-3)", padding: 4, borderRadius: 6 }}>
              <div style={{ width: 16, display: "flex", flexDirection: "column", gap: 3 }}>
                {[0,1,2].map(i => <div key={i} style={{ height: 2, background: "currentColor", borderRadius: 2 }} />)}
              </div>
            </button>
            <h1 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--text)", fontFamily: "'Syne',system-ui,sans-serif", textTransform: "capitalize" }}>{tab}</h1>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {pendingCount > 0 && (
              <button onClick={() => { setTab("members"); setStatusFilter("pending"); }} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8,
                border: "1px solid rgba(217,119,6,0.3)", background: "rgba(217,119,6,0.08)",
                color: "#D97706", cursor: "pointer", fontSize: 12, fontWeight: 700,
              }}>
                <Clock size={12} /> {pendingCount} pending
              </button>
            )}
            <button onClick={fetchData} style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid var(--border-2)", background: "var(--surface-2)", cursor: "pointer", color: "var(--text-2)", display: "flex", alignItems: "center" }}>
              <RefreshCw size={13} />
            </button>
            <Link href="/" style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "6px 12px", borderRadius: 8,
              border: "1px solid var(--border-2)", background: "var(--surface-2)",
              color: "var(--text-2)", fontSize: 12, fontWeight: 600,
              textDecoration: "none", whiteSpace: "nowrap",
            }}>
              <Home size={13} /> Back to site
            </Link>
          </div>
        </header>

        {/* ── Mobile tab strip (hidden on desktop) ── */}
        <nav className="admin-mobile-tabs" style={{
          overflowX: "auto", overflowY: "hidden",
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)",
          scrollbarWidth: "none",
          WebkitOverflowScrolling: "touch",
          gap: 0,
          flexShrink: 0,
        }}>
          <style>{`.admin-mobile-tabs::-webkit-scrollbar { display: none; }`}</style>
          {navItems.map(({ id, icon: Icon, label, badge }) => {
            const active = tab === id;
            return (
              <button key={id} onClick={() => setTab(id)} style={{
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                gap: 3, padding: "8px 14px", border: "none", cursor: "pointer",
                background: "transparent", flexShrink: 0, position: "relative",
                color: active ? "var(--sf)" : "var(--text-3)",
                borderBottom: active ? "2px solid var(--sf)" : "2px solid transparent",
                transition: "color 0.15s",
              }}>
                <div style={{ position: "relative" }}>
                  <Icon size={18} />
                  {badge !== null && (
                    <span style={{
                      position: "absolute", top: -5, right: -7,
                      fontSize: 9, fontWeight: 800, minWidth: 14, height: 14,
                      borderRadius: 999, background: "#F97316", color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      padding: "0 3px",
                    }}>{badge}</span>
                  )}
                </div>
                <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, whiteSpace: "nowrap" }}>{label}</span>
              </button>
            );
          })}
        </nav>

        <main className="admin-main" style={{ flex: 1, padding: "28px 28px", maxWidth: 1100, width: "100%" }}>

          {loading && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16 }}>
              {[1,2,3,4].map(i => (
                <div key={i} style={{ height: 100, borderRadius: 14, background: "var(--surface)", border: "1px solid var(--border)", animation: "pulse 1.5s ease-in-out infinite" }} />
              ))}
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
            </div>
          )}

          {/* ── OVERVIEW ── */}
          {!loading && tab === "overview" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {/* Stat row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 16 }}>
                {[
                  { label: "Total Members",    value: memberCount,                       icon: Users,       color: "#4F46E5", sub: "all time" },
                  { label: "Pending Review",   value: pendingCount,                      icon: Clock,       color: "#D97706", sub: "need action" },
                  { label: "Approved",         value: approvedCount,                     icon: UserCheck,   color: "#059669", sub: "active members" },
                  { label: "Page Views",       value: analytics?.totalViews ?? "–",      icon: Eye,         color: "#F97316", sub: `last ${days}d` },
                  { label: "Countries",        value: analytics?.byCountry?.length ?? "–", icon: Globe,     color: "#DC2626", sub: "visitor origins" },
                ].map(({ label, value, icon: Icon, color, sub }) => (
                  <div key={label} style={{
                    padding: "18px 20px", borderRadius: 14,
                    background: "var(--surface)", border: "1px solid var(--border)",
                    borderLeft: `3px solid ${color}`,
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{label}</div>
                      <div style={{ padding: 7, borderRadius: 8, background: `${color}12` }}>
                        <Icon size={14} style={{ color, display: "block" }} />
                      </div>
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "var(--text)", fontFamily: "'Syne',system-ui,sans-serif", lineHeight: 1 }}>{value}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{sub}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {/* Recent pending */}
                <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
                  <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Pending Applications</span>
                    {recentPending.length > 0 && (
                      <button onClick={() => { setTab("members"); setStatusFilter("pending"); }} style={{ fontSize: 11, color: "var(--sf)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
                        View all <ChevronRight size={12} />
                      </button>
                    )}
                  </div>
                  {recentPending.length === 0 ? (
                    <div style={{ padding: "32px 20px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}><span style={{ display: "inline-flex", verticalAlign: "-3px", marginRight: 7 }}><EmojiIcon e="🎉" size={17} /></span>No pending applications</div>
                  ) : recentPending.map((m, i) => (
                    <div key={m.id} style={{ padding: "12px 20px", borderBottom: i < recentPending.length - 1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,#F97316,#DC2626)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
                        {m.full_name.charAt(0).toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.full_name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.city || m.profession || m.email}</div>
                      </div>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button onClick={() => approveMember(m.id)} disabled={actionLoading === m.id + ":approve"} className="admin-action-btn" style={{ padding: "4px 10px", borderRadius: 7, border: "none", background: "rgba(5,150,105,0.1)", color: "#059669", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>
                          {actionLoading === m.id + ":approve" ? "…" : "✓"}
                        </button>
                        <button onClick={() => setRejectNote({ id: m.id, note: "" })} className="admin-action-btn" style={{ padding: "4px 10px", borderRadius: 7, border: "none", background: "rgba(220,38,38,0.1)", color: "#DC2626", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>✕</button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tier breakdown */}
                <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: "16px 20px" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 18 }}>Members by Tier</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {Object.entries(tierCounts).map(([tier, count]) => {
                      const color = TIER_COLORS[tier] || "#059669";
                      const pct = memberCount ? Math.round((count / memberCount) * 100) : 0;
                      return (
                        <div key={tier}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                            <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)" }}>{tier}</span>
                            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{count} · {pct}%</span>
                          </div>
                          <div style={{ height: 6, borderRadius: 999, background: "var(--surface-2)" }}>
                            <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 999, transition: "width 0.6s cubic-bezier(.4,0,.2,1)" }} />
                          </div>
                        </div>
                      );
                    })}
                    {Object.keys(tierCounts).length === 0 && <div style={{ color: "var(--text-3)", fontSize: 13 }}>No members yet</div>}
                  </div>

                  {/* Status breakdown */}
                  {memberCount > 0 && (
                    <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--border)" }}>
                      <div style={{ fontWeight: 700, fontSize: 13, color: "var(--text-2)", marginBottom: 12 }}>By Status</div>
                      <div style={{ display: "flex", gap: 10 }}>
                        {[
                          { label: "Approved", count: approvedCount, color: "#059669" },
                          { label: "Pending",  count: pendingCount,  color: "#D97706" },
                          { label: "Rejected", count: rejectedCount, color: "#DC2626" },
                        ].map(({ label, count, color }) => (
                          <div key={label} style={{ flex: 1, textAlign: "center", padding: "10px 0", borderRadius: 10, background: `${color}08`, border: `1px solid ${color}20` }}>
                            <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: "'Syne',system-ui,sans-serif" }}>{count}</div>
                            <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick analytics */}
              {analytics?.topPages && analytics.topPages.length > 0 && (
                <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: "16px 20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Top Pages</span>
                    <button onClick={() => setTab("analytics")} style={{ fontSize: 11, color: "var(--sf)", background: "none", border: "none", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
                      Full analytics <ChevronRight size={12} />
                    </button>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 8 }}>
                    {analytics.topPages.slice(0, 6).map((p, i) => {
                      const max = analytics.topPages[0]?.views || 1;
                      return (
                        <div key={p.path} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span style={{ fontSize: 11, color: "var(--text-3)", minWidth: 16, textAlign: "right" }}>{i + 1}</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                              <span style={{ fontSize: 11, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.path}</span>
                              <span style={{ fontSize: 11, fontWeight: 700, color: "var(--text)", flexShrink: 0, marginLeft: 8 }}>{p.views}</span>
                            </div>
                            <div style={{ height: 4, borderRadius: 999, background: "var(--surface-2)" }}>
                              <div style={{ height: "100%", width: `${(p.views / max) * 100}%`, background: "linear-gradient(90deg,var(--sf),var(--sf-hi))", borderRadius: 999 }} />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── MEMBERS ── */}
          {!loading && tab === "members" && (
            <div>
              <CampaignComposer preselect={emailTo} />
              {/* Reject modal */}
              {rejectNote && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
                  <div style={{ background: "var(--surface)", borderRadius: 20, padding: 32, maxWidth: 440, width: "100%", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(220,38,38,0.1)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                      <XCircle size={22} style={{ color: "#DC2626" }} />
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)", marginBottom: 6 }}>Reject Application</div>
                    <p style={{ fontSize: 13, color: "var(--text-3)", margin: "0 0 16px", lineHeight: 1.6 }}>Add an optional note to explain the decision. This will be included in the email sent to the applicant.</p>
                    <textarea value={rejectNote.note} onChange={e => setRejectNote({ ...rejectNote, note: e.target.value })}
                      placeholder="Optional note to applicant…" rows={3}
                      style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface-2)", color: "var(--text)", fontSize: 14, resize: "vertical", outline: "none", boxSizing: "border-box", fontFamily: "system-ui,sans-serif" }}
                    />
                    <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                      <button onClick={() => setRejectNote(null)} style={{ flex: 1, padding: "10px", borderRadius: 10, border: "1px solid var(--border-2)", background: "transparent", color: "var(--text-2)", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Cancel</button>
                      <button onClick={() => rejectMember(rejectNote.id, rejectNote.note)} disabled={actionLoading === rejectNote.id + ":reject"}
                        style={{ flex: 1, padding: "10px", borderRadius: 10, border: "none", background: "#DC2626", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>
                        {actionLoading === rejectNote.id + ":reject" ? "Rejecting…" : "Confirm Reject"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Controls */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {(["all", "pending", "approved", "rejected"] as const).map(s => {
                    const counts: Record<string, number> = { all: memberCount, pending: pendingCount, approved: approvedCount, rejected: rejectedCount };
                    const cfg = STATUS_CONFIG[s as keyof typeof STATUS_CONFIG];
                    const color = cfg?.color || "var(--sf)";
                    const active = statusFilter === s;
                    return (
                      <button key={s} onClick={() => setStatusFilter(s)} style={{
                        padding: "6px 14px", borderRadius: 999, border: active ? "none" : "1px solid var(--border-2)",
                        cursor: "pointer", fontSize: 12, fontWeight: 700, transition: "all 0.15s",
                        background: active ? color : "var(--surface)",
                        color: active ? "#fff" : "var(--text-2)", textTransform: "capitalize",
                      }}>
                        {s} ({counts[s] ?? 0})
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ flex: 1, position: "relative" }}>
                    <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-3)" }} />
                    <input type="search" placeholder="Search by name, email or city…" value={memberSearch}
                      onChange={e => setMemberSearch(e.target.value)}
                      style={{ width: "100%", padding: "10px 14px 10px 36px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text)", fontSize: 13, outline: "none", boxSizing: "border-box" }}
                    />
                  </div>
                  <span style={{ fontSize: 12, color: "var(--text-3)", whiteSpace: "nowrap" }}>{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
                  <button onClick={downloadCSV} style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
                    <Download size={13} /> Export CSV
                  </button>
                </div>
              </div>

              {/* Table */}
              <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
                        {["Member", "Email", "Location", "Tier", "Status", "Joined", "Actions"].map(h => (
                          <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontWeight: 700, color: "var(--text-3)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((m, i) => {
                        const sc = STATUS_CONFIG[m.status];
                        const StatusIcon = sc.icon;
                        return (
                          <tr key={m.id} className="admin-tr" style={{ borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.1s" }}>
                            <td style={{ padding: "11px 16px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg,${TIER_COLORS[m.tier] || "#059669"},${TIER_COLORS[m.tier] || "#059669"}99)`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 800, fontSize: 13, flexShrink: 0 }}>
                                  {m.full_name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                  <div style={{ fontWeight: 600, color: "var(--text)" }}>{m.full_name}</div>
                                  {m.profession && <div style={{ fontSize: 11, color: "var(--text-3)", display: "flex", alignItems: "center", gap: 3, marginTop: 1 }}><Briefcase size={9} />{m.profession}</div>}
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "11px 16px" }}>
                              <a href={`mailto:${m.email}`} style={{ color: "var(--text-2)", textDecoration: "none", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
                                <Mail size={11} />{m.email}
                              </a>
                            </td>
                            <td style={{ padding: "11px 16px", color: "var(--text-2)", fontSize: 12 }}>
                              {m.city ? <span style={{ display: "flex", alignItems: "center", gap: 4 }}><MapPin size={11} />{m.city}</span> : <span style={{ color: "var(--text-3)" }}>—</span>}
                            </td>
                            <td style={{ padding: "11px 16px" }}>
                              <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 700, background: `${TIER_COLORS[m.tier] || "#059669"}15`, color: TIER_COLORS[m.tier] || "#059669" }}>
                                {m.tier}
                              </span>
                            </td>
                            <td style={{ padding: "11px 16px" }}>
                              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 700, background: sc.bg, color: sc.color }}>
                                <StatusIcon size={10} />{sc.label}
                              </span>
                            </td>
                            <td style={{ padding: "11px 16px", color: "var(--text-3)", fontSize: 12, whiteSpace: "nowrap" }}>
                              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={11} />{new Date(m.created_at).toLocaleDateString()}</span>
                            </td>
                            <td style={{ padding: "11px 16px" }}>
                              <div style={{ display: "flex", gap: 5 }}>
                                {m.status !== "approved" && (
                                  <button onClick={() => approveMember(m.id)} disabled={!!actionLoading} className="admin-action-btn"
                                    style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 10px", borderRadius: 7, border: "none", background: "rgba(5,150,105,0.1)", color: "#059669", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>
                                    <CheckCircle size={11} />{actionLoading === m.id + ":approve" ? "…" : "Approve"}
                                  </button>
                                )}
                                {m.status !== "rejected" && (
                                  <button onClick={() => setRejectNote({ id: m.id, note: "" })} disabled={!!actionLoading} className="admin-action-btn"
                                    style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 10px", borderRadius: 7, border: "none", background: "rgba(220,38,38,0.1)", color: "#DC2626", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>
                                    <XCircle size={11} /> Reject
                                  </button>
                                )}
                                <button onClick={() => setEmailTo({ email: m.email, n: Date.now() })} title="Email this member" className="admin-action-btn"
                                  style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 10px", borderRadius: 7, border: "1px solid var(--border-2)", background: "transparent", color: "var(--text-2)", cursor: "pointer", fontSize: 11, fontWeight: 700 }}>
                                  <Mail size={11} /> Email
                                </button>
                                <button onClick={() => deleteMember(m.id)} title="Delete" className="admin-action-btn"
                                  style={{ padding: "5px 8px", borderRadius: 7, border: "1px solid var(--border-2)", background: "transparent", color: "var(--text-3)", cursor: "pointer", fontSize: 11, lineHeight: 1 }}>✕</button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {filtered.length === 0 && (
                        <tr><td colSpan={7} style={{ padding: "48px 20px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
                          {memberSearch || statusFilter !== "all" ? "No members match the current filters." : "No members yet."}
                        </td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ── NEWSLETTER ── */}
          {!loading && tab === "newsletter" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Stats row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
                {[
                  { label: "Total Subscribers", value: subscribers.length,                                  color: "#B08D57" },
                  { label: "Active",             value: subscribers.filter(s => s.active).length,            color: "#059669" },
                  { label: "Via Banner",         value: subscribers.filter(s => s.source === "banner").length, color: "#4F46E5" },
                ].map(({ label, value, color }) => (
                  <div key={label} style={{ padding: "18px 20px", borderRadius: 14, background: "var(--surface)", border: "1px solid var(--border)", borderLeft: `3px solid ${color}` }}>
                    <div style={{ fontSize: 10, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>{label}</div>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "var(--text)", fontFamily: "'Syne',system-ui,sans-serif" }}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Controls */}
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ flex: 1, position: "relative" }}>
                  <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-3)" }} />
                  <input type="search" placeholder="Search by email…" value={subscriberSearch}
                    onChange={e => setSubscriberSearch(e.target.value)}
                    style={{ width: "100%", padding: "10px 14px 10px 36px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text)", fontSize: 13, outline: "none", boxSizing: "border-box" }}
                  />
                </div>
                <span style={{ fontSize: 12, color: "var(--text-3)", whiteSpace: "nowrap" }}>{filteredSubscribers.length} result{filteredSubscribers.length !== 1 ? "s" : ""}</span>
                <button onClick={downloadSubscribersCSV} style={{ display: "flex", alignItems: "center", gap: 6, padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text-2)", cursor: "pointer", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
                  <Download size={13} /> Export CSV
                </button>
              </div>

              {/* Table */}
              <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border)" }}>
                        {["Email", "Subscribed", "Source", "Consent", "Status"].map(h => (
                          <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontWeight: 700, color: "var(--text-3)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSubscribers.map((s, i) => (
                        <tr key={s.id} className="admin-tr" style={{ borderBottom: i < filteredSubscribers.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.1s" }}>
                          <td style={{ padding: "11px 16px" }}>
                            <a href={`mailto:${s.email}`} style={{ color: "var(--text-2)", textDecoration: "none", display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
                              <Mail size={12} style={{ color: "#B08D57", flexShrink: 0 }} />{s.email}
                            </a>
                          </td>
                          <td style={{ padding: "11px 16px", color: "var(--text-3)", fontSize: 12, whiteSpace: "nowrap" }}>
                            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={11} />{new Date(s.subscribed_at).toLocaleDateString()}</span>
                          </td>
                          <td style={{ padding: "11px 16px" }}>
                            <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 700, background: "rgba(176,141,87,0.12)", color: "#B08D57" }}>{s.source}</span>
                          </td>
                          <td style={{ padding: "11px 16px" }}>
                            <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 700, background: s.consent ? "rgba(5,150,105,0.1)" : "rgba(220,38,38,0.1)", color: s.consent ? "#059669" : "#DC2626" }}>
                              {s.consent ? "✓ Given" : "No"}
                            </span>
                          </td>
                          <td style={{ padding: "11px 16px" }}>
                            <span style={{ padding: "3px 9px", borderRadius: 999, fontSize: 10, fontWeight: 700, background: s.active ? "rgba(5,150,105,0.1)" : "rgba(100,100,100,0.1)", color: s.active ? "#059669" : "var(--text-3)" }}>
                              {s.active ? "Active" : "Unsubscribed"}
                            </span>
                          </td>
                        </tr>
                      ))}
                      {filteredSubscribers.length === 0 && (
                        <tr><td colSpan={5} style={{ padding: "48px 20px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
                          {subscriberSearch ? "No subscribers match that email." : "No subscribers yet — the banner will start collecting emails shortly."}
                        </td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Consent note */}
              <div style={{ padding: "14px 18px", borderRadius: 12, background: "rgba(176,141,87,0.06)", border: "1px solid rgba(176,141,87,0.15)", fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>
                <strong style={{ color: "var(--text-2)" }}>Consent record:</strong> Every subscriber ticked the consent box with the text — "I agree to receive the weekly Indiaspora newsletter. It may contain clearly marked advertising. I can unsubscribe at any time." Stored in the <code>consent_text</code> column alongside the subscription timestamp.
              </div>
            </div>
          )}

          {/* ── ANALYTICS ── */}
          {!loading && tab === "analytics" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {/* Summary cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 14 }}>
                {[
                  { label: "Total Views",   value: analytics?.totalViews ?? "–",   icon: Eye,         color: "#4F46E5" },
                  { label: "Today",         value: analytics?.todayViews ?? "–",   icon: TrendingUp,  color: "#059669" },
                  { label: "Unique Visitors", value: analytics?.uniqueVisitors ?? "–", icon: Users, color: "#F97316" },
                  { label: "Returning",     value: analytics?.returningVisitors ?? "–", icon: TrendingUp, color: "#0EA5E9" },
                  { label: "Signed-in Users", value: analytics?.registeredUsers ?? "–", icon: Users, color: "#7C3AED" },
                  { label: "Logins",        value: analytics?.totalLogins ?? "–",  icon: CheckCircle, color: "#16A34A" },
                  { label: "Countries",     value: analytics?.byCountry?.length ?? "–", icon: Globe,   color: "#DC2626" },
                ].map(({ label, value, icon: Icon, color }) => (
                  <div key={label} style={{ padding: "16px 18px", borderRadius: 14, background: "var(--surface)", border: "1px solid var(--border)", borderLeft: `3px solid ${color}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</span>
                      <Icon size={13} style={{ color, opacity: 0.7 }} />
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text)", fontFamily: "'Syne',system-ui,sans-serif" }}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Period picker */}
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>Period:</span>
                {[7, 30, 90].map(d => (
                  <button key={d} onClick={() => setDays(d)} style={{
                    padding: "5px 12px", borderRadius: 999, border: days === d ? "none" : "1px solid var(--border-2)",
                    fontSize: 12, fontWeight: 700, cursor: "pointer",
                    background: days === d ? "var(--sf)" : "var(--surface)",
                    color: days === d ? "#fff" : "var(--text-2)", transition: "all 0.15s",
                  }}>{d}d</button>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
                {/* Top pages */}
                <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                    <div style={{ padding: 7, borderRadius: 8, background: "rgba(249,115,22,0.1)" }}><BarChart3 size={14} style={{ color: "var(--sf)", display: "block" }} /></div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Top Pages</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {(analytics?.topPages || []).map((p, i) => {
                      const max = analytics?.topPages?.[0]?.views || 1;
                      return (
                        <div key={p.path}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                            <span style={{ fontSize: 12, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "78%" }}>
                              <span style={{ color: "var(--text-3)", marginRight: 6, fontSize: 10 }}>{i + 1}</span>{p.path}
                            </span>
                            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", flexShrink: 0 }}>{p.views.toLocaleString()}</span>
                          </div>
                          <div style={{ height: 5, borderRadius: 999, background: "var(--surface-2)" }}>
                            <div style={{ height: "100%", width: `${(p.views / max) * 100}%`, background: "linear-gradient(90deg,#F97316,#FB923C)", borderRadius: 999, transition: "width 0.5s" }} />
                          </div>
                        </div>
                      );
                    })}
                    {!analytics?.topPages?.length && <div style={{ color: "var(--text-3)", fontSize: 13, padding: "16px 0" }}>No page view data yet</div>}
                  </div>
                </div>

                {/* By country */}
                <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
                    <div style={{ padding: 7, borderRadius: 8, background: "rgba(79,70,229,0.1)" }}><Globe size={14} style={{ color: "#4F46E5", display: "block" }} /></div>
                    <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Visitors by Country</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {(analytics?.byCountry || []).map((c) => {
                      const max = analytics?.byCountry?.[0]?.views || 1;
                      const pct = Math.round((c.views / (analytics?.totalViews || 1)) * 100);
                      return (
                        <div key={c.country}>
                          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                            <span style={{ fontSize: 12, color: "var(--text-2)" }}>{c.country}</span>
                            <span style={{ fontSize: 12, color: "var(--text-3)" }}>{c.views.toLocaleString()} · {pct}%</span>
                          </div>
                          <div style={{ height: 5, borderRadius: 999, background: "var(--surface-2)" }}>
                            <div style={{ height: "100%", width: `${(c.views / max) * 100}%`, background: "linear-gradient(90deg,#4F46E5,#6366F1)", borderRadius: 999, transition: "width 0.5s" }} />
                          </div>
                        </div>
                      );
                    })}
                    {!analytics?.byCountry?.length && <div style={{ color: "var(--text-3)", fontSize: 13, padding: "16px 0" }}>No country data yet</div>}
                  </div>
                </div>
              </div>

              {/* ── Daily traffic ── */}
              {!!analytics?.daily?.length && (() => {
                const d = analytics.daily!;
                const max = Math.max(1, ...d.map(x => x.views));
                return (
                  <div style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: 20 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 14 }}>
                      Daily traffic <span style={{ fontWeight: 400, fontSize: 11, color: "var(--text-3)" }}>· views (bars) · peak {max}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 120 }}>
                      {d.map(x => (
                        <div key={x.date} title={`${x.date}: ${x.views} views, ${x.visitors} visitors`}
                          style={{ flex: 1, minWidth: 2, height: `${Math.max(2, (x.views / max) * 100)}%`, background: "linear-gradient(180deg,#F97316,#FB923C)", borderRadius: "3px 3px 0 0" }} />
                      ))}
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-3)", marginTop: 6 }}>
                      <span>{d[0].date}</span><span>{d[d.length - 1].date}</span>
                    </div>
                  </div>
                );
              })()}

              {/* ── Device / browser / OS ── */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
                {([["Devices", analytics?.byDevice, "#0EA5E9"], ["Browsers", analytics?.byBrowser, "#7C3AED"], ["Operating systems", analytics?.byOs, "#16A34A"]] as const).map(([title, rows, color]) => {
                  const max = rows?.[0]?.views || 1;
                  return (
                    <div key={title} style={{ background: "var(--surface)", borderRadius: 14, border: "1px solid var(--border)", padding: 20 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text)", marginBottom: 14 }}>{title}</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                        {(rows ?? []).map(r => (
                          <div key={r.name}>
                            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-2)", marginBottom: 4 }}>
                              <span style={{ textTransform: "capitalize" }}>{r.name}</span><span>{r.views.toLocaleString()}</span>
                            </div>
                            <div style={{ height: 5, borderRadius: 999, background: "var(--surface-2)" }}>
                              <div style={{ height: "100%", width: `${(r.views / max) * 100}%`, background: color, borderRadius: 999 }} />
                            </div>
                          </div>
                        ))}
                        {!rows?.length && <div style={{ color: "var(--text-3)", fontSize: 13 }}>No data yet</div>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ── User-based analytics ── */}
              <div style={{ background: "var(--surface)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Users</span>
                  <span style={{ fontSize: 12, color: "var(--text-3)", marginLeft: 8 }}>
                    ({analytics?.users?.length ?? 0} signed-in users · activity counted from cookie-consenting visits)
                  </span>
                </div>
                {!analytics?.users?.length ? (
                  <div style={{ padding: 40, textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
                    No signed-in users tracked yet. A user appears after they accept cookies and browse while logged in.
                  </div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                      <thead>
                        <tr style={{ background: "var(--surface-2)" }}>
                          {["User", "Visits", "Page views", `Views (${days}d)`, "Time on site", "Logins", "Top pages", "Device", "Country", "First seen", "Last seen"].map(h => (
                            <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 700, color: "var(--text-3)", fontSize: 10, textTransform: "uppercase", letterSpacing: "0.07em", whiteSpace: "nowrap" }}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {analytics.users.map(u => (
                          <tr key={u.userId} style={{ borderTop: "1px solid var(--border)" }}>
                            <td style={{ padding: "10px 14px", maxWidth: 200 }}>
                              <div style={{ fontWeight: 600, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{u.name || u.email || u.userId.slice(0, 8)}</div>
                              {u.name && u.email && <div style={{ fontSize: 10, color: "var(--text-3)" }}>{u.email}</div>}
                            </td>
                            <td style={{ padding: "10px 14px", fontVariantNumeric: "tabular-nums", color: "var(--text)", fontWeight: 700 }}>{u.visits}</td>
                            <td style={{ padding: "10px 14px", fontVariantNumeric: "tabular-nums", color: "var(--text-2)" }}>{u.pageViews}</td>
                            <td style={{ padding: "10px 14px", fontVariantNumeric: "tabular-nums", color: "var(--text-2)" }}>{u.viewsInPeriod}</td>
                            <td style={{ padding: "10px 14px", color: "var(--text-2)" }}>{u.timeSpentSeconds > 0 ? `${Math.max(1, Math.round(u.timeSpentSeconds / 60))}m` : "–"}</td>
                            <td style={{ padding: "10px 14px", fontVariantNumeric: "tabular-nums", color: "var(--text-2)" }}>{u.logins}</td>
                            <td style={{ padding: "10px 14px", maxWidth: 220 }}>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                                {u.topPages.map(p => <span key={p.path} style={{ fontSize: 10, padding: "2px 6px", borderRadius: 4, background: "var(--surface-2)", color: "var(--text-3)" }}>{p.path} ·{p.views}</span>)}
                                {!u.topPages.length && <span style={{ color: "var(--text-3)" }}>–</span>}
                              </div>
                            </td>
                            <td style={{ padding: "10px 14px", color: "var(--text-3)", whiteSpace: "nowrap" }}>{[u.device, u.browser, u.os].filter(Boolean).join(" · ") || "–"}</td>
                            <td style={{ padding: "10px 14px", color: "var(--text-3)" }}>{u.country ?? "–"}</td>
                            <td style={{ padding: "10px 14px", color: "var(--text-3)", whiteSpace: "nowrap" }}>{new Date(u.firstSeen).toLocaleDateString("en-GB")}</td>
                            <td style={{ padding: "10px 14px", color: "var(--text-3)", whiteSpace: "nowrap" }}>{new Date(u.lastSeen).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* ── Recent logins ── */}
              <div style={{ background: "var(--surface)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", fontWeight: 700, fontSize: 14, color: "var(--text)" }}>Recent logins</div>
                {!analytics?.recentLogins?.length ? (
                  <div style={{ padding: 32, textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>No logins recorded yet — logins are logged from now on.</div>
                ) : (
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                      <tbody>
                        {analytics.recentLogins.map((l, i) => (
                          <tr key={i} style={{ borderTop: i ? "1px solid var(--border)" : "none" }}>
                            <td style={{ padding: "9px 14px", fontWeight: 600, color: "var(--text-2)" }}>{l.email ?? l.user_id.slice(0, 8)}</td>
                            <td style={{ padding: "9px 14px", color: "var(--text-3)" }}>{l.provider ?? "–"}</td>
                            <td style={{ padding: "9px 14px", color: "var(--text-3)" }}>{[l.device, l.browser].filter(Boolean).join(" · ")}</td>
                            <td style={{ padding: "9px 14px", color: "var(--text-3)" }}>{l.country ?? "–"}</td>
                            <td style={{ padding: "9px 14px", color: "var(--text-3)", whiteSpace: "nowrap" }}>{new Date(l.created_at).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short" })}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
          {/* ── EVENTS ── */}
          {tab === "events" && (
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>

              {/* Create form */}
              <div style={{ background: "var(--surface)", borderRadius: 16, border: "1px solid var(--border)", padding: "24px 28px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                  <div style={{ padding: 8, borderRadius: 10, background: "rgba(176,141,87,0.12)" }}><Sparkles size={16} style={{ color: "#B08D57", display: "block" }} /></div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text)" }}>Create Event</div>
                    <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>Paste event details — title, date, location, organiser, description. We&apos;ll auto-extract and structure it for you.</div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <textarea
                    rows={6}
                    placeholder="Paste the event description, flyer text, or any details you have — title, date, location, organiser, description, website URL. The more you provide, the better the result."
                    value={eventRawText}
                    onChange={e => setEventRawText(e.target.value)}
                    style={{
                      width: "100%", padding: "12px 14px", borderRadius: 10, fontSize: 13,
                      border: "1px solid var(--border-2)", background: "var(--surface-2)",
                      color: "var(--text)", outline: "none", resize: "vertical",
                      fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box",
                    }}
                  />

                  {/* Event date */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <label style={{ fontSize: 12, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Event Date <span style={{ fontWeight: 400, textTransform: "none", letterSpacing: 0 }}>(optional — overrides AI extraction)</span>
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={e => setEventDate(e.target.value)}
                      style={{
                        padding: "10px 14px", borderRadius: 10, fontSize: 13,
                        border: "1px solid var(--border-2)", background: "var(--surface-2)",
                        color: "var(--text)", outline: "none", maxWidth: 220,
                        colorScheme: "dark",
                      }}
                    />
                  </div>

                  {/* Image upload */}
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <label style={{
                      display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
                      padding: "9px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600,
                      border: "1px dashed var(--border-2)", color: "var(--text-3)",
                      background: "var(--surface-2)", flexShrink: 0,
                    }}>
                      <ImagePlus size={15} />
                      {eventImageFile ? eventImageFile.name : "Add image (optional)"}
                      <input type="file" accept="image/*" hidden onChange={handleEventImageChange} />
                    </label>
                    {eventImageUrl && (
                      <img src={eventImageUrl} alt="preview" style={{ height: 60, borderRadius: 8, objectFit: "cover", border: "1px solid var(--border)" }} />
                    )}
                  </div>

                  {eventCreateError && (
                    <div style={{ fontSize: 12, color: "#f87171", display: "flex", alignItems: "center", gap: 6 }}>
                      <XCircle size={13} /> {eventCreateError}
                    </div>
                  )}

                  <button
                    onClick={createEvent}
                    disabled={["uploading", "creating"].includes(eventCreateStatus)}
                    style={{
                      alignSelf: "flex-start", display: "flex", alignItems: "center", gap: 8,
                      padding: "10px 22px", borderRadius: 10, border: "none", cursor: "pointer",
                      background: eventCreateStatus === "done" ? "#059669" : "#B08D57",
                      color: "#1A1410", fontWeight: 700, fontSize: 13,
                      opacity: ["uploading", "creating"].includes(eventCreateStatus) ? 0.7 : 1,
                      transition: "background 0.2s",
                    }}
                  >
                    {eventCreateStatus === "uploading" && <><Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> Uploading image…</>}
                    {eventCreateStatus === "creating" && <><Loader2 size={14} style={{ animation: "spin 1s linear infinite" }} /> AI is analysing…</>}
                    {eventCreateStatus === "done" && <><CheckCircle size={14} /> Event created!</>}
                    {(eventCreateStatus === "idle" || eventCreateStatus === "error") && <><Sparkles size={14} /> Create Event</>}
                  </button>
                </div>
              </div>

              {pushMsg && <div style={{ marginBottom: 12, padding: "10px 14px", borderRadius: 10, fontSize: 13, background: pushMsg.startsWith("Approved and") ? "rgba(5,150,105,0.1)" : "rgba(220,38,38,0.1)", color: pushMsg.startsWith("Approved and") ? "#059669" : "#DC2626" }}>{pushMsg}</div>}
              {/* Filter + list */}
              <div style={{ background: "var(--surface)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                  <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>
                    Events ({filteredEvents.length})
                  </span>
                  <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-2)", marginLeft: "auto", marginRight: 12 }}>
                    <input id="notify-app" type="checkbox" checked={notifyApp} onChange={e => setNotifyApp(e.target.checked)} />
                    Notify app users when I approve
                  </label>
                  <div style={{ display: "flex", gap: 6 }}>
                    {(["all", "pending", "approved", "rejected"] as const).map(f => (
                      <button key={f} onClick={() => setEventsFilter(f)} style={{
                        padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700,
                        textTransform: "capitalize", cursor: "pointer", border: "none",
                        background: eventsFilter === f ? "var(--sf)" : "var(--surface-2)",
                        color: eventsFilter === f ? "#fff" : "var(--text-3)",
                      }}>{f}</button>
                    ))}
                    <button onClick={fetchEvents} style={{ padding: "4px 8px", borderRadius: 8, border: "1px solid var(--border-2)", background: "none", color: "var(--text-3)", cursor: "pointer" }}>
                      <RefreshCw size={12} />
                    </button>
                  </div>
                </div>

                <div style={{ overflowX: "auto" }}>
                  {filteredEvents.length === 0 ? (
                    <div style={{ padding: "40px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
                      No events found. Create one above.
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                      {filteredEvents.map((ev, i) => (
                        <div key={ev.id} style={{
                          display: "flex", alignItems: "flex-start", gap: 14, padding: "16px 20px",
                          borderBottom: i < filteredEvents.length - 1 ? "1px solid var(--border)" : "none",
                        }}>
                          {/* Image */}
                          <div style={{ flexShrink: 0, width: 64, height: 64, borderRadius: 10, overflow: "hidden", background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                            {ev.image_url ? (
                              <img src={ev.image_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                            ) : (
                              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <Calendar size={22} style={{ color: "var(--text-3)" }} />
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                              <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{ev.title}</span>
                              <span style={{
                                fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 999,
                                textTransform: "uppercase", letterSpacing: "0.07em",
                                background: ev.event_status === "approved" ? "rgba(5,150,105,0.12)" : ev.event_status === "rejected" ? "rgba(220,38,38,0.1)" : "rgba(217,119,6,0.1)",
                                color: ev.event_status === "approved" ? "#059669" : ev.event_status === "rejected" ? "#DC2626" : "#D97706",
                              }}>{ev.event_status}</span>
                              <span style={{ fontSize: 10, color: "var(--text-3)" }}>{ev.category}</span>
                            </div>
                            <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 4, display: "flex", gap: 12, flexWrap: "wrap" }}>
                              <span><Calendar size={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 3 }} />{ev.date}</span>
                              <span><MapPin size={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 3 }} />{ev.location}</span>
                            </div>
                            {ev.ai_summary && (
                              <div style={{ fontSize: 11, color: "var(--text-3)", fontStyle: "italic", marginBottom: 2, lineHeight: 1.5 }}>
                                <Sparkles size={10} style={{ display: "inline", verticalAlign: "middle", marginRight: 4, color: "#B08D57" }} />
                                {ev.ai_summary}
                              </div>
                            )}
                          </div>

                          {/* Actions */}
                          <div style={{ display: "flex", gap: 6, flexShrink: 0, alignItems: "center" }}>
                            {ev.url && (
                              <a href={ev.url} target="_blank" rel="noopener noreferrer" style={{ padding: "6px 8px", borderRadius: 8, border: "1px solid var(--border-2)", color: "var(--text-3)", display: "flex", alignItems: "center" }}>
                                <ExternalLink size={12} />
                              </a>
                            )}
                            {ev.event_status !== "approved" && (
                              <button
                                onClick={() => updateEventStatus(ev.id, "approve")}
                                disabled={eventActionLoading === ev.id + "approve"}
                                style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: "rgba(5,150,105,0.12)", color: "#059669", fontSize: 12, fontWeight: 700 }}
                              >
                                {eventActionLoading === ev.id + "approve" ? <Loader2 size={12} style={{ animation: "spin 1s linear infinite" }} /> : <ThumbsUp size={12} />}
                                Approve
                              </button>
                            )}
                            {ev.event_status !== "rejected" && (
                              <button
                                onClick={() => updateEventStatus(ev.id, "reject")}
                                disabled={eventActionLoading === ev.id + "reject"}
                                style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 8, border: "none", cursor: "pointer", background: "rgba(220,38,38,0.08)", color: "#DC2626", fontSize: 12, fontWeight: 700 }}
                              >
                                {eventActionLoading === ev.id + "reject" ? <Loader2 size={12} style={{ animation: "spin 1s linear infinite" }} /> : <ThumbsDown size={12} />}
                                Reject
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          )}

          {/* ── Advice Tab ── */}
          {tab === "advice" && (
            <div>
              <div style={{ marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--text)" }}>Seek Advice Submissions</h2>
                  <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)" }}>{adviceItems.length} total · {adviceItems.filter(a => a.status === "new").length} new</p>
                </div>
                <button onClick={fetchAdvice} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text-2)", fontSize: 13, cursor: "pointer" }}>
                  <RefreshCw size={13} /> Refresh
                </button>
              </div>

              {adviceItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 14 }}>
                  <MessageSquare size={32} style={{ margin: "0 auto 12px", opacity: 0.3 }} />
                  No advice submissions yet.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {adviceItems.map(item => (
                    <div key={item.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                      <div
                        style={{ padding: "16px 20px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", cursor: "pointer", gap: 12 }}
                        onClick={() => setAdviceExpanded(adviceExpanded === item.id ? null : item.id)}
                      >
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                            <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{item.name}</span>
                            <span style={{
                              padding: "2px 8px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                              background: item.status === "new" ? "rgba(249,115,22,0.12)" : item.status === "replied" ? "rgba(5,150,105,0.1)" : "rgba(100,116,139,0.1)",
                              color: item.status === "new" ? "#F97316" : item.status === "replied" ? "#059669" : "#64748B",
                            }}>{item.status.toUpperCase()}</span>
                            <span style={{ fontSize: 11, color: "var(--text-3)" }}>{item.topic}</span>
                          </div>
                          <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <span>{item.email}</span>
                            {item.phone && <span>{item.phone}</span>}
                            {item.location && <span><MapPin size={10} style={{ display: "inline", verticalAlign: "middle" }} /> {item.location}</span>}
                            <span>{new Date(item.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <ChevronDown size={16} style={{ color: "var(--text-3)", flexShrink: 0, transform: adviceExpanded === item.id ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                      </div>

                      {adviceExpanded === item.id && (
                        <div style={{ padding: "0 20px 20px", borderTop: "1px solid var(--border)" }}>
                          <p style={{ margin: "16px 0 12px", fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, background: "var(--surface-2)", padding: "14px 16px", borderRadius: 10, whiteSpace: "pre-wrap" }}>
                            {item.query}
                          </p>
                          <a
                            href={`mailto:${item.email}?subject=Re: Your Indiaspora Advice Request (${item.topic})&body=Dear ${item.name},%0A%0AThank you for reaching out to Indiaspora.%0A%0A`}
                            style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 10, background: "linear-gradient(135deg,#F97316,#FB923C)", color: "#fff", fontSize: 13, fontWeight: 700, textDecoration: "none" }}
                          >
                            <Mail size={13} /> Reply via Email
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "sponsors" && <SponsorAdmin />}
          {tab === "assistant" && <ChatAdmin />}
          {tab === "market" && <MarketAdmin onPending={setMarketPending} />}

          {/* ── Advertise Tab ── */}
          {tab === "advertise" && (
            <div>
              <div style={{ marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "var(--text)" }}>Advertise / Sponsor Inquiries</h2>
                  <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)" }}>{adItems.length} total · {adItems.filter(a => a.status === "new").length} new</p>
                </div>
                <button onClick={fetchAds} style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10, border: "1px solid var(--border-2)", background: "var(--surface)", color: "var(--text-2)", fontSize: 13, cursor: "pointer" }}>
                  <RefreshCw size={13} /> Refresh
                </button>
              </div>

              {adItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px 0", color: "var(--text-3)", fontSize: 14 }}>
                  <Megaphone size={32} style={{ margin: "0 auto 12px", opacity: 0.3 }} />
                  No advertise inquiries yet.
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {adItems.map(item => (
                    <div key={item.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                      <div
                        style={{ padding: "16px 20px", display: "flex", alignItems: "flex-start", justifyContent: "space-between", cursor: "pointer", gap: 12 }}
                        onClick={() => setAdExpanded(adExpanded === item.id ? null : item.id)}
                      >
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                            <span style={{ fontWeight: 700, fontSize: 14, color: "var(--text)" }}>{item.name}</span>
                            {item.company && <span style={{ fontSize: 12, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 4 }}><Building2 size={11} />{item.company}</span>}
                            <span style={{
                              padding: "2px 8px", borderRadius: 99, fontSize: 11, fontWeight: 700,
                              background: item.status === "new" ? "rgba(249,115,22,0.12)" : item.status === "replied" ? "rgba(5,150,105,0.1)" : "rgba(100,116,139,0.1)",
                              color: item.status === "new" ? "#F97316" : item.status === "replied" ? "#059669" : "#64748B",
                            }}>{item.status.toUpperCase()}</span>
                            <span style={{ fontSize: 11, color: "var(--text-3)" }}>{item.ad_type}</span>
                          </div>
                          <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 16, flexWrap: "wrap" }}>
                            <span>{item.email}</span>
                            {item.phone && <span>{item.phone}</span>}
                            {item.budget && <span>Budget: {item.budget}</span>}
                            {item.duration && <span>Duration: {item.duration}</span>}
                            <span>{new Date(item.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                        <ChevronDown size={16} style={{ color: "var(--text-3)", flexShrink: 0, transform: adExpanded === item.id ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                      </div>

                      {adExpanded === item.id && (
                        <div style={{ padding: "0 20px 20px", borderTop: "1px solid var(--border)" }}>
                          {item.target_audience && (
                            <p style={{ margin: "16px 0 8px", fontSize: 12, color: "var(--text-3)" }}>
                              <strong style={{ color: "var(--text-2)" }}>Target audience:</strong> {item.target_audience}
                            </p>
                          )}
                          {item.website && (
                            <p style={{ margin: "0 0 8px", fontSize: 12, color: "var(--text-3)" }}>
                              <strong style={{ color: "var(--text-2)" }}>Website:</strong>{" "}
                              <a href={item.website} target="_blank" rel="noopener noreferrer" style={{ color: "var(--sf)" }}>{item.website}</a>
                            </p>
                          )}
                          {item.message && (
                            <p style={{ margin: "8px 0 14px", fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, background: "var(--surface-2)", padding: "14px 16px", borderRadius: 10, whiteSpace: "pre-wrap" }}>
                              {item.message}
                            </p>
                          )}
                          <a
                            href={`mailto:${item.email}?subject=Re: Advertising Inquiry — ${item.ad_type}&body=Dear ${item.name},%0A%0AThank you for your interest in advertising with Indiaspora.%0A%0A`}
                            style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 10, background: "linear-gradient(135deg,#F97316,#FB923C)", color: "#fff", fontSize: 13, fontWeight: 700, textDecoration: "none" }}
                          >
                            <Mail size={13} /> Reply via Email
                          </a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
