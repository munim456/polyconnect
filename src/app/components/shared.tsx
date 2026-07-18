import type { CSSProperties, ReactNode } from "react";
import { Link, useNavigate } from "react-router";
import { CheckCircle2, Clock, Eye, X, Zap } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { Lang } from "../lib/types";

// ─── Color palette ────────────────────────────────────────────────────────────
export const C = {
  navy: "#1B3558",
  amber: "#B86E0A",
  green: "#1E6B45",
  red: "#A32020",
  paper: "#F5F1EA",
  white: "#FFFFFF",
  ink: "#18171A",
  mid: "#4A4740",
  light: "#E6E1D8",
  border: "#D0C9BE",
};

export const L = (en: string, bn: string, lang: Lang) => (lang === "en" ? en : bn);

/** Large, always-labeled status tag */
export function StatusTag({ status }: { status: string }) {
  const map: Record<string, { bg: string; text: string; icon: ReactNode }> = {
    Active: { bg: "#D4EDDF", text: C.green, icon: <CheckCircle2 size={15} /> },
    Verified: { bg: "#D4EDDF", text: C.green, icon: <CheckCircle2 size={15} /> },
    Approved: { bg: "#D4EDDF", text: C.green, icon: <CheckCircle2 size={15} /> },
    Paused: { bg: "#FEF3CD", text: C.amber, icon: <Clock size={15} /> },
    Pending: { bg: "#FEF3CD", text: C.amber, icon: <Clock size={15} /> },
    "Under Review": { bg: "#DDEAF8", text: C.navy, icon: <Eye size={15} /> },
    Rejected: { bg: "#FADADD", text: C.red, icon: <X size={15} /> },
  };
  const s = map[status] || { bg: C.light, text: C.mid, icon: null };
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: 5, padding: "5px 12px",
        borderRadius: 6, background: s.bg, color: s.text, fontSize: 14, fontWeight: 700,
      }}
    >
      {s.icon} {status}
    </span>
  );
}

/** Big touch-friendly button */
export function BigBtn({
  children, variant = "primary", onClick, disabled = false, type = "button",
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "green" | "amber" | "danger" | "ghost";
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}) {
  const styles: Record<string, CSSProperties> = {
    primary: { background: C.navy, color: C.white, border: "none" },
    secondary: { background: C.white, color: C.ink, border: `2px solid ${C.border}` },
    green: { background: C.green, color: C.white, border: "none" },
    amber: { background: C.amber, color: C.white, border: "none" },
    danger: { background: C.white, color: C.red, border: `2px solid ${C.red}` },
    ghost: { background: "transparent", color: C.mid, border: `2px solid ${C.border}` },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[variant],
        borderRadius: 8, cursor: disabled ? "default" : "pointer",
        padding: "13px 22px", fontSize: 16, fontWeight: 700,
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        opacity: disabled ? 0.5 : 1, fontFamily: "'Source Sans 3', sans-serif",
        minHeight: 50, transition: "opacity .15s",
      }}
    >
      {children}
    </button>
  );
}

export type FieldType = "text" | "email" | "password" | "number" | "select" | "textarea";

/** Large labeled, fully controlled form field */
export function BigField({
  label, sublabel = "", type = "text", value, onChange, placeholder = "", options = [], required = false,
}: {
  label: string;
  sublabel?: string;
  type?: FieldType;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  options?: string[];
  required?: boolean;
}) {
  const controlStyle: CSSProperties = {
    border: `2px solid ${C.border}`,
    borderRadius: 8,
    background: C.white,
    color: C.ink,
    width: "100%",
    fontFamily: "inherit",
    ...(type === "textarea"
      ? { minHeight: 80, padding: "14px 16px", fontSize: 15, lineHeight: 1.5, resize: "vertical" as const }
      : { height: 52, padding: "0 16px", fontSize: 16 }),
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>
        {label}
        {required && <span style={{ color: C.red }}> *</span>}
      </label>
      {sublabel && <p style={{ fontSize: 13, color: C.mid, marginTop: -4 }}>{sublabel}</p>}
      {type === "select" ? (
        <select value={value} onChange={(e) => onChange(e.target.value)} style={controlStyle} required={required}>
          <option value="" disabled>{placeholder || "Select..."}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={controlStyle}
          rows={3}
          required={required}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={controlStyle}
          required={required}
        />
      )}
    </div>
  );
}

/** Section divider with large label */
export function SectionHead({ title, subtitle = "" }: { title: string; subtitle?: string }) {
  return (
    <div style={{ marginBottom: 20, paddingBottom: 12, borderBottom: `2px solid ${C.light}` }}>
      <h3 style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginBottom: subtitle ? 4 : 0, fontFamily: "'Roboto Slab', serif" }}>
        {title}
      </h3>
      {subtitle && <p style={{ fontSize: 14, color: C.mid }}>{subtitle}</p>}
    </div>
  );
}

/** Info highlight box */
export function InfoBox({ children, color = "blue" }: { children: ReactNode; color?: "blue" | "amber" | "green" | "red" }) {
  const map = {
    blue: { bg: "#DDEAF8", border: "#A8C4E0", text: C.navy },
    amber: { bg: "#FEF3CD", border: "#F0CC70", text: C.amber },
    green: { bg: "#D4EDDF", border: "#8ECAA8", text: C.green },
    red: { bg: "#FADADD", border: "#E8A0A0", text: C.red },
  };
  const s = map[color];
  return (
    <div style={{ background: s.bg, border: `2px solid ${s.border}`, borderRadius: 8, padding: "14px 18px", color: s.text, fontSize: 15, lineHeight: 1.6 }}>
      {children}
    </div>
  );
}

const ROLE_HOME: Record<string, string> = { buyer: "/buyer", supplier: "/supplier", admin: "/admin" };

/** Site-wide top navigation */
export function TopNav() {
  const { lang, setLang, currentUser, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        position: "sticky", top: 0, zIndex: 50, background: C.navy,
        borderBottom: `1px solid rgba(255,255,255,.1)`, padding: "12px 28px",
        display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap",
      }}
    >
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
        <div style={{ width: 30, height: 30, background: C.amber, borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Zap size={15} color={C.white} />
        </div>
        <span style={{ fontSize: 17, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.white }}>PolyMatch Connect</span>
      </Link>

      {currentUser && (
        <>
          <Link to={ROLE_HOME[currentUser.role]} style={{ color: "rgba(255,255,255,.85)", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
            {L("Dashboard", "ড্যাশবোর্ড", lang)}
          </Link>
          {currentUser.role === "buyer" && (
            <Link to="/match-feed" style={{ color: "rgba(255,255,255,.85)", fontSize: 14, fontWeight: 700, textDecoration: "none" }}>
              {L("Match Feed", "ম্যাচ ফিড", lang)}
            </Link>
          )}
        </>
      )}

      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
        {currentUser && (
          <div style={{ background: "rgba(255,255,255,.1)", borderRadius: 6, padding: "6px 14px", fontSize: 13, color: "rgba(255,255,255,.8)" }}>
            {L("Logged in as:", "লগইন করা:", lang)} <strong style={{ color: C.white }}>{currentUser.companyName}</strong>
          </div>
        )}
        <div style={{ display: "flex", gap: 2, background: "rgba(255,255,255,.1)", borderRadius: 6, padding: 3 }}>
          {(["en", "bn"] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                padding: "5px 14px", borderRadius: 5, border: "none",
                background: lang === l ? C.amber : "transparent",
                color: lang === l ? C.white : "rgba(255,255,255,.6)",
                fontSize: 13, fontWeight: 700, cursor: "pointer",
              }}
            >
              {l === "en" ? "EN" : "বাং"}
            </button>
          ))}
        </div>
        {currentUser ? (
          <button
            onClick={handleLogout}
            style={{ padding: "8px 16px", borderRadius: 6, border: "none", background: C.red, color: C.white, fontSize: 13, fontWeight: 700, cursor: "pointer" }}
          >
            {L("Log Out", "লগ আউট", lang)}
          </button>
        ) : (
          <Link
            to="/login"
            style={{ padding: "8px 16px", borderRadius: 6, background: C.amber, color: C.white, fontSize: 13, fontWeight: 700, textDecoration: "none" }}
          >
            {L("Sign In", "সাইন ইন", lang)}
          </Link>
        )}
      </div>
    </div>
  );
}
