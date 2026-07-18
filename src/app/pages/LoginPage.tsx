import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Factory, Package } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BigBtn, BigField, C, InfoBox, L } from "../components/shared";
import type { Role } from "../lib/types";

export function LoginPage() {
  const { lang, login } = useApp();
  const navigate = useNavigate();

  const [role, setRole] = useState<Role>("buyer");
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const roles: { id: Role; icon: React.ReactNode; color: string; en: string; bn: string; sub: string }[] = [
    { id: "buyer", icon: <Package size={26} />, color: C.navy, en: "Buyer", bn: "ক্রেতা", sub: L("RMG Factory · Sourcing Manager", "আরএমজি কারখানা · সোর্সিং ম্যানেজার", lang) },
    { id: "supplier", icon: <Factory size={26} />, color: C.green, en: "Supplier", bn: "সরবরাহকারী", sub: L("Mill Owner · Packaging Maker", "মিল মালিক · প্যাকেজিং প্রস্তুতকারক", lang) },
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !companyName.trim() || !email.trim() || !password.trim()) {
      setError(L("Please fill in all fields.", "সব ঘর পূরণ করুন।", lang));
      return;
    }
    setError("");
    login({ role, name, email, companyName, location: role === "supplier" ? location : undefined });
    navigate(role === "buyer" ? "/buyer" : "/supplier");
  };

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 62px)" }}>
      {/* Left info column */}
      <div style={{ width: 300, background: C.navy, padding: "44px 32px", display: "flex", flexDirection: "column", gap: 20, flexShrink: 0 }}>
        <h2 style={{ color: C.white, fontSize: 22, fontFamily: "'Roboto Slab', serif", fontWeight: 700, lineHeight: 1.4 }}>
          {L("Welcome to PolyMatch Connect", "PolyMatch Connect-এ স্বাগতম", lang)}
        </h2>
        <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14, lineHeight: 1.8 }}>
          {L("Find local material suppliers fast. No phone calls. No waiting.", "দ্রুত স্থানীয় উপাদান সরবরাহকারী খুঁজুন। ফোন করতে হবে না।", lang)}
        </p>
        {[
          L("✓  Verified local suppliers", "✓  যাচাইকৃত স্থানীয় সরবরাহকারী", lang),
          L("✓  Instant WhatsApp / SMS alerts", "✓  তাৎক্ষণিক WhatsApp / SMS", lang),
          L("✓  Available in English & Bangla", "✓  বাংলা ও ইংরেজিতে উপলব্ধ", lang),
        ].map((t, i) => (
          <p key={i} style={{ color: "rgba(255,255,255,.7)", fontSize: 14 }}>{t}</p>
        ))}
      </div>

      {/* Right form */}
      <div style={{ flex: 1, padding: "44px 48px", maxWidth: 640 }}>
        <h3 style={{ fontSize: 26, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 6 }}>
          {L("Sign In", "সাইন ইন করুন", lang)}
        </h3>
        <p style={{ fontSize: 15, color: C.mid, marginBottom: 20 }}>
          {L("Step 1: Choose who you are. Step 2: Enter your details.", "ধাপ ১: আপনি কে তা বেছে নিন। ধাপ ২: আপনার তথ্য দিন।", lang)}
        </p>

        <div style={{ marginBottom: 24 }}>
          <InfoBox color="blue">
            {L(
              "This is a demo sign-in — any name and password will work, no account needed.",
              "এটি একটি ডেমো সাইন-ইন — যেকোনো নাম ও পাসওয়ার্ড কাজ করবে, কোনো অ্যাকাউন্টের প্রয়োজন নেই।",
              lang
            )}
          </InfoBox>
        </div>

        <form onSubmit={handleSubmit}>
          <p style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12 }}>{L("Who are you?", "আপনি কে?", lang)}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginBottom: 24 }}>
            {roles.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRole(r.id)}
                style={{
                  border: `3px solid ${role === r.id ? r.color : C.border}`,
                  borderRadius: 10, padding: "18px 16px", background: role === r.id ? `${r.color}10` : C.white,
                  cursor: "pointer", textAlign: "center", transition: "all .15s",
                }}
              >
                <div style={{ color: r.color, display: "flex", justifyContent: "center", marginBottom: 10 }}>{r.icon}</div>
                <p style={{ fontSize: 17, fontWeight: 700, color: role === r.id ? r.color : C.ink, marginBottom: 4 }}>{L(r.en, r.bn, lang)}</p>
                <p style={{ fontSize: 12, color: C.mid, lineHeight: 1.4 }}>{r.sub}</p>
              </button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <BigField label={L("Full Name", "পুরো নাম", lang)} value={name} onChange={setName} placeholder="Kamal Hossain" required />
            <BigField
              label={L("Company Name", "কোম্পানির নাম", lang)}
              value={companyName}
              onChange={setCompanyName}
              placeholder={role === "buyer" ? "ABC Garments Ltd." : "Dhaka Poly Industries Ltd."}
              required
            />
          </div>
          {role === "supplier" && (
            <div style={{ marginBottom: 16 }}>
              <BigField label={L("Company Location", "কোম্পানির অবস্থান", lang)} value={location} onChange={setLocation} placeholder="Savar, Dhaka" />
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 8 }}>
            <BigField label={L("Email Address", "ইমেইল", lang)} type="email" value={email} onChange={setEmail} placeholder="you@company.com" required />
            <BigField label={L("Password", "পাসওয়ার্ড", lang)} type="password" value={password} onChange={setPassword} placeholder="••••••••" required />
          </div>

          {error && <p style={{ color: C.red, fontSize: 14, fontWeight: 700, marginTop: 8 }}>{error}</p>}

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20 }}>
            <BigBtn variant="primary" type="submit">{L("Sign In  →", "সাইন ইন করুন  →", lang)}</BigBtn>
          </div>
        </form>
      </div>
    </div>
  );
}
