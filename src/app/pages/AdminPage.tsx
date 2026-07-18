import { useMemo, useState, type FormEvent } from "react";
import { AlertTriangle, Check, Factory, ShieldCheck, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BigBtn, BigField, C, InfoBox, L, SectionHead, StatusTag } from "../components/shared";

/** Standalone login gate for the admin dashboard — not reachable from the public sign-in page. */
function AdminLoginGate() {
  const { lang, login } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError(L("Please fill in all fields.", "সব ঘর পূরণ করুন।", lang));
      return;
    }
    setError("");
    login({ role: "admin", name, email, companyName: "PolyMatch Platform Team" });
  };

  return (
    <div style={{ minHeight: "calc(100vh - 62px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 380, background: C.white, border: `2px solid ${C.border}`, borderRadius: 12, padding: "36px 32px" }}>
        <div style={{ width: 52, height: 52, borderRadius: 12, background: `${C.amber}18`, display: "flex", alignItems: "center", justifyContent: "center", color: C.amber, margin: "0 auto 18px" }}>
          <ShieldCheck size={26} />
        </div>
        <h3 style={{ fontSize: 22, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, textAlign: "center", marginBottom: 6 }}>
          {L("Admin Login", "অ্যাডমিন লগইন", lang)}
        </h3>
        <p style={{ fontSize: 14, color: C.mid, textAlign: "center", marginBottom: 22 }}>
          {L("Restricted access — platform operators only.", "সীমিত প্রবেশাধিকার — শুধুমাত্র প্ল্যাটফর্ম অপারেটরদের জন্য।", lang)}
        </p>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <BigField label={L("Full Name", "পুরো নাম", lang)} value={name} onChange={setName} placeholder="Admin Name" required />
          <BigField label={L("Email Address", "ইমেইল", lang)} type="email" value={email} onChange={setEmail} placeholder="admin@polymatch.com" required />
          <BigField label={L("Password", "পাসওয়ার্ড", lang)} type="password" value={password} onChange={setPassword} placeholder="••••••••" required />
          {error && <p style={{ color: C.red, fontSize: 14, fontWeight: 700 }}>{error}</p>}
          <BigBtn variant="amber" type="submit">{L("Sign In  →", "সাইন ইন করুন  →", lang)}</BigBtn>
        </form>
      </div>
    </div>
  );
}

export function AdminPage() {
  const { lang, currentUser, verificationQueue, setVerificationStatus, listings } = useApp();

  const stats = useMemo(() => {
    const total = verificationQueue.length;
    const approved = verificationQueue.filter((v) => v.status === "Approved").length;
    const pending = verificationQueue.filter((v) => v.status === "Pending" || v.status === "Under Review").length;
    const rejected = verificationQueue.filter((v) => v.status === "Rejected").length;
    return { total, approved, pending, rejected };
  }, [verificationQueue]);

  const categoryStats = useMemo(() => {
    const byCategory = new Map<string, number>();
    for (const l of listings) {
      byCategory.set(l.category, (byCategory.get(l.category) ?? 0) + 1);
    }
    const total = listings.length || 1;
    return Array.from(byCategory.entries())
      .map(([cat, count]) => ({ cat, count, pct: Math.round((count / total) * 100) }))
      .sort((a, b) => b.count - a.count);
  }, [listings]);

  const categoryColors = [C.navy, C.amber, C.green, "#7B4E9E"];

  if (!currentUser || currentUser.role !== "admin") {
    return <AdminLoginGate />;
  }

  return (
    <div style={{ padding: "24px 32px" }}>
      <h1 style={{ fontSize: 24, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 20 }}>
        {L("Admin Verification Panel", "অ্যাডমিন যাচাইকরণ প্যানেল", lang)}
      </h1>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: L("Total Suppliers", "মোট সরবরাহকারী", lang), val: String(stats.total), color: C.navy, icon: <Factory size={22} /> },
          { label: L("Approved", "অনুমোদিত", lang), val: String(stats.approved), color: C.green, icon: <Check size={22} /> },
          { label: L("Pending Review", "পর্যালোচনা বাকি", lang), val: String(stats.pending), color: C.amber, icon: <AlertTriangle size={22} /> },
          { label: L("Rejected", "প্রত্যাখ্যাত", lang), val: String(stats.rejected), color: C.red, icon: <X size={22} /> },
        ].map((s, i) => (
          <div key={i} style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: C.mid, lineHeight: 1.3 }}>{s.label}</p>
              <span style={{ color: s.color }}>{s.icon}</span>
            </div>
            <p style={{ fontSize: 30, fontWeight: 700, fontFamily: "'Roboto Slab', serif", color: s.color }}>{s.val}</p>
          </div>
        ))}
      </div>

      {stats.pending > 0 && (
        <div style={{ marginBottom: 20 }}>
          <InfoBox color="amber">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <AlertTriangle size={20} style={{ flexShrink: 0 }} />
              <p>
                <strong>{stats.pending} {L("suppliers are waiting for verification.", "সরবরাহকারী যাচাইয়ের অপেক্ষায় আছেন।", lang)}</strong>{" "}
                {L("Please review their documents below.", "অনুগ্রহ করে নিচে তাদের নথি পর্যালোচনা করুন।", lang)}
              </p>
            </div>
          </InfoBox>
        </div>
      )}

      {/* Verification queue */}
      <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "22px 24px", marginBottom: 20 }}>
        <SectionHead
          title={L("Document Verification Queue", "নথি যাচাই সারি", lang)}
          subtitle={L("Review each supplier's trade license and TIN before approving.", "অনুমোদনের আগে প্রতিটি সরবরাহকারীর ট্রেড লাইসেন্স ও TIN পর্যালোচনা করুন।", lang)}
        />
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ borderBottom: `2px solid ${C.light}` }}>
              {[L("Factory Name", "কারখানার নাম", lang), L("Submitted On", "জমা দেওয়া হয়েছে", lang), L("Documents Provided", "প্রদত্ত নথিপত্র", lang), L("Status", "অবস্থা", lang), L("Actions", "কার্যক্রম", lang)].map((h, i) => (
                <th key={i} style={{ textAlign: "left", padding: "0 16px 12px 0", fontWeight: 700, color: C.mid, fontSize: 14 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {verificationQueue.map((r) => (
              <tr key={r.id} style={{ borderBottom: `1px solid ${C.light}` }}>
                <td style={{ padding: "16px 16px 16px 0", fontWeight: 700, color: C.ink, fontSize: 15 }}>{r.companyName}</td>
                <td style={{ padding: "16px 16px 16px 0", color: C.mid }}>{r.submittedOn}</td>
                <td style={{ padding: "16px 16px 16px 0", color: C.navy, fontWeight: 600 }}>{r.documents}</td>
                <td style={{ padding: "16px 16px 16px 0" }}><StatusTag status={r.status} /></td>
                <td style={{ padding: "16px 0" }}>
                  {(r.status === "Pending" || r.status === "Under Review") ? (
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <BigBtn variant="green" onClick={() => setVerificationStatus(r.id, "Approved")}>
                        <Check size={15} />
                        {L("Approve", "অনুমোদন করুন", lang)}
                      </BigBtn>
                      <BigBtn variant="danger" onClick={() => setVerificationStatus(r.id, "Rejected")}>
                        <X size={15} />
                        {L("Reject", "প্রত্যাখ্যান করুন", lang)}
                      </BigBtn>
                    </div>
                  ) : (
                    <BigBtn variant="ghost" onClick={() => setVerificationStatus(r.id, "Pending")}>
                      {L("Reopen", "পুনরায় খুলুন", lang)}
                    </BigBtn>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Marketplace overview */}
      <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "22px 24px" }}>
        <SectionHead
          title={L("Marketplace Overview", "মার্কেটপ্লেস পরিদর্শন", lang)}
          subtitle={L("Which materials are most listed by suppliers right now?", "সরবরাহকারীরা এখন কোন উপাদান সবচেয়ে বেশি তালিকাভুক্ত করেছেন?", lang)}
        />
        {categoryStats.length === 0 ? (
          <p style={{ color: C.mid, fontSize: 15 }}>{L("No listings yet.", "এখনো কোনো তালিকা নেই।", lang)}</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
            {categoryStats.map((c, i) => (
              <div key={c.cat} style={{ border: `2px solid ${C.border}`, borderRadius: 8, padding: "16px 18px" }}>
                <p style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12, lineHeight: 1.4 }}>{c.cat}</p>
                <div style={{ height: 10, background: C.light, borderRadius: 999, overflow: "hidden", marginBottom: 8 }}>
                  <div style={{ width: `${c.pct}%`, height: "100%", background: categoryColors[i % categoryColors.length], borderRadius: 999 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: 22, fontWeight: 700, fontFamily: "'Roboto Slab', serif", color: categoryColors[i % categoryColors.length] }}>{c.pct}%</span>
                  <span style={{ fontSize: 12, color: C.mid }}>{L(`${c.count} listings`, `${c.count}টি তালিকা`, lang)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
