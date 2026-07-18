import { Link } from "react-router";
import { CheckCircle2, Factory, MessageCircle, Package, Zap } from "lucide-react";
import { useApp } from "../context/AppContext";
import { C, L } from "../components/shared";

export function LandingPage() {
  const { lang, currentUser } = useApp();

  const roleHome = currentUser
    ? currentUser.role === "buyer" ? "/buyer" : currentUser.role === "supplier" ? "/supplier" : "/admin"
    : "/login";

  const pillars = [
    { icon: <Zap size={20} />, color: C.amber, title: L("Smart Matching", "স্মার্ট ম্যাচিং", lang), desc: L("Algorithm instantly pairs buyer needs with supplier stock", "অ্যালগরিদম তাৎক্ষণিকভাবে ক্রেতার চাহিদার সাথে সরবরাহকারীর স্টক মিলিয়ে দেয়", lang) },
    { icon: <CheckCircle2 size={20} />, color: C.green, title: L("Verified Suppliers", "যাচাইকৃত সরবরাহকারী", lang), desc: L("Admin-approved trade licenses — no fake listings", "অ্যাডমিন-অনুমোদিত ট্রেড লাইসেন্স — কোনো ভুয়া তালিকা নেই", lang) },
    { icon: <MessageCircle size={20} />, color: "#2E6E9E", title: L("WhatsApp / SMS Alerts", "WhatsApp / SMS সতর্কতা", lang), desc: L("Matched suppliers are notified the moment a request is posted", "অনুরোধ পোস্ট করার সাথে সাথেই মিলে যাওয়া সরবরাহকারীদের জানানো হয়", lang) },
  ];

  return (
    <div>
      {/* Hero */}
      <div style={{ background: `linear-gradient(145deg, #0D2240 0%, #1B3558 55%, #0F2A1E 100%)`, padding: "64px 40px", color: C.white }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(184,110,10,.2)", border: "1px solid rgba(184,110,10,.4)", borderRadius: 20, padding: "6px 16px", marginBottom: 28 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: C.amber }} />
            <span style={{ color: C.amber, fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" }}>
              {L("Bangladesh B2B Industrial Platform", "বাংলাদেশ B2B শিল্প প্ল্যাটফর্ম", lang)}
            </span>
          </div>
          <h1 style={{ fontSize: 48, fontFamily: "'Roboto Slab', serif", fontWeight: 700, lineHeight: 1.15, marginBottom: 20 }}>
            PolyMatch <span style={{ color: C.amber }}>Connect</span>
          </h1>
          <p style={{ color: "rgba(255,255,255,.75)", fontSize: 18, lineHeight: 1.7, maxWidth: 640, margin: "0 auto 36px" }}>
            {L(
              "A real-time B2B marketplace connecting local spinning mills and packaging manufacturers with RMG garment exporters across Bangladesh — instantly, digitally, and without phone calls.",
              "একটি রিয়েল-টাইম B2B মার্কেটপ্লেস যা স্থানীয় স্পিনিং মিল ও প্যাকেজিং প্রস্তুতকারকদের বাংলাদেশ জুড়ে RMG গার্মেন্টস রপ্তানিকারকদের সাথে সংযুক্ত করে।",
              lang
            )}
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to={roleHome} style={{ background: C.amber, color: C.white, padding: "14px 28px", borderRadius: 8, fontWeight: 700, fontSize: 16, textDecoration: "none" }}>
              {currentUser ? L("Go to Dashboard →", "ড্যাশবোর্ডে যান →", lang) : L("Get Started →", "শুরু করুন →", lang)}
            </Link>
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "56px 40px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
        {pillars.map((p, i) => (
          <div key={i} style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 12, padding: "26px 24px" }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: `${p.color}18`, display: "flex", alignItems: "center", justifyContent: "center", color: p.color, marginBottom: 16 }}>
              {p.icon}
            </div>
            <p style={{ fontSize: 17, fontWeight: 700, color: C.ink, marginBottom: 6, fontFamily: "'Roboto Slab', serif" }}>{p.title}</p>
            <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.6 }}>{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Roles */}
      <div style={{ background: C.white, borderTop: `2px solid ${C.light}`, padding: "56px 40px" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 26, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 36 }}>
            {L("Built for every role in the trade", "বাণিজ্যের প্রতিটি ভূমিকার জন্য তৈরি", lang)}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20 }}>
            {[
              { icon: <Package size={24} />, color: C.navy, title: L("RMG Buyers", "আরএমজি ক্রেতা", lang), desc: L("Post a requirement, get matched instantly.", "একটি প্রয়োজন পোস্ট করুন, তাৎক্ষণিক ম্যাচ পান।", lang) },
              { icon: <Factory size={24} />, color: C.green, title: L("Mill Suppliers", "মিল সরবরাহকারী", lang), desc: L("List your inventory, get discovered by buyers.", "আপনার ইনভেন্টরি তালিকাভুক্ত করুন, ক্রেতাদের কাছে পৌঁছান।", lang) },
            ].map((r, i) => (
              <div key={i} style={{ textAlign: "center", padding: "20px" }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: r.color, display: "flex", alignItems: "center", justifyContent: "center", color: C.white, margin: "0 auto 14px" }}>
                  {r.icon}
                </div>
                <p style={{ fontSize: 16, fontWeight: 700, color: C.ink, marginBottom: 4 }}>{r.title}</p>
                <p style={{ fontSize: 14, color: C.mid, lineHeight: 1.5 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
