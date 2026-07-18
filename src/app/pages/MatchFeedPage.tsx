import { useMemo, useState } from "react";
import { Link } from "react-router";
import { CheckCircle2, Clock, MessageCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BigBtn, C, InfoBox, L, StatusTag } from "../components/shared";
import type { Match } from "../lib/types";

type SortKey = "score" | "price" | "delivery";

export function MatchFeedPage() {
  const { lang, lastRequirement, lastMatches } = useApp();
  const [sortBy, setSortBy] = useState<SortKey>("score");
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const matches = useMemo(() => {
    let list = [...lastMatches];
    if (verifiedOnly) list = list.filter((m) => m.listing.supplierVerified);
    if (sortBy === "price") list = list.sort((a, b) => a.listing.pricePerKg - b.listing.pricePerKg);
    else if (sortBy === "delivery") list = list.sort((a, b) => a.listing.deliveryDays - b.listing.deliveryDays);
    else list = list.sort((a, b) => b.score - a.score);
    return list;
  }, [lastMatches, sortBy, verifiedOnly]);

  const handleConnect = (m: Match) => {
    const text = lastRequirement
      ? `Hi ${m.listing.supplierName}, I'm interested in your ${m.listing.material}. I need ${lastRequirement.quantity}, target price ৳${lastRequirement.targetPricePerKg}/kg, delivered to ${lastRequirement.deliveryLocation} within ${lastRequirement.deadlineDays} days.`
      : `Hi ${m.listing.supplierName}, I'm interested in your ${m.listing.material}.`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!lastRequirement) {
    return (
      <div style={{ padding: "48px 32px", maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 22, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 10 }}>
          {L("No requirement posted yet", "এখনো কোনো রিকোয়ারমেন্ট পোস্ট করা হয়নি", lang)}
        </h1>
        <p style={{ fontSize: 15, color: C.mid, marginBottom: 24 }}>
          {L("Post a requirement to see matched suppliers here.", "মিলে যাওয়া সরবরাহকারী দেখতে একটি রিকোয়ারমেন্ট পোস্ট করুন।", lang)}
        </p>
        <Link to="/buyer" style={{ display: "inline-block", background: C.navy, color: C.white, padding: "13px 24px", borderRadius: 8, fontWeight: 700, textDecoration: "none" }}>
          {L("Post a Requirement →", "একটি রিকোয়ারমেন্ট পোস্ট করুন →", lang)}
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Requirement recap */}
      <div style={{ background: C.white, borderBottom: `2px solid ${C.light}`, padding: "18px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "wrap" }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: C.mid, marginRight: 20 }}>{L("Your Requirement:", "আপনার রিকোয়ারমেন্ট:", lang)}</p>
          {[
            [lastRequirement.material, ""],
            [lastRequirement.quantity, L("Quantity", "পরিমাণ", lang)],
            [`৳ ${lastRequirement.targetPricePerKg}/kg max`, L("Budget", "বাজেট", lang)],
            [`${lastRequirement.deadlineDays} days`, L("Deadline", "সময়সীমা", lang)],
            [lastRequirement.deliveryLocation, L("Location", "অবস্থান", lang)],
          ].map(([v, k], i) => (
            <div key={i} style={{ padding: "0 18px", borderRight: i < 4 ? `2px solid ${C.light}` : "none" }}>
              {k && <p style={{ fontSize: 11, color: C.mid, fontWeight: 600, textTransform: "uppercase" }}>{k}</p>}
              <p style={{ fontSize: 15, fontWeight: 700, color: C.ink }}>{v}</p>
            </div>
          ))}
          <div style={{ marginLeft: "auto" }}>
            <StatusTag status="Active" />
            <p style={{ fontSize: 12, color: C.mid, marginTop: 3, textAlign: "right" }}>
              {L(`${matches.length} suppliers found`, `${matches.length}টি সরবরাহকারী পাওয়া গেছে`, lang)}
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 32px" }}>
        {/* Filter row */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          <p style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginRight: 4 }}>{L("Sort by:", "সাজান:", lang)}</p>
          {([
            ["score", L("Best Match", "সেরা ম্যাচ", lang)],
            ["price", L("Lowest Price", "সর্বনিম্ন মূল্য", lang)],
            ["delivery", L("Fastest Delivery", "দ্রুত ডেলিভারি", lang)],
          ] as [SortKey, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setSortBy(key)}
              style={{
                padding: "9px 18px", borderRadius: 6, border: `2px solid ${sortBy === key ? C.navy : C.border}`,
                background: sortBy === key ? C.navy : C.white, color: sortBy === key ? C.white : C.mid,
                fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => setVerifiedOnly((v) => !v)}
            style={{
              padding: "9px 18px", borderRadius: 6, border: `2px solid ${verifiedOnly ? C.green : C.border}`,
              background: verifiedOnly ? C.green : C.white, color: verifiedOnly ? C.white : C.mid,
              fontSize: 14, fontWeight: 700, cursor: "pointer",
            }}
          >
            {L("Verified Only", "শুধু যাচাইকৃত", lang)}
          </button>
        </div>

        {matches.length === 0 ? (
          <InfoBox color="amber">
            {L("No suppliers currently match this requirement. Try again once more suppliers list this material.", "বর্তমানে এই রিকোয়ারমেন্টের সাথে কোনো সরবরাহকারী মেলে না।", lang)}
          </InfoBox>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {matches.map((m, i) => (
              <div
                key={m.listing.id}
                style={{ background: C.white, border: `2px solid ${i === 0 && sortBy === "score" ? C.amber : C.border}`, borderRadius: 10, padding: "18px 22px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}
              >
                <div style={{ textAlign: "center", width: 56, flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: i === 0 && sortBy === "score" ? C.amber : C.navy, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 4px" }}>
                    <span style={{ color: C.white, fontSize: 20, fontWeight: 700 }}>#{i + 1}</span>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 700, color: i === 0 && sortBy === "score" ? C.amber : C.navy }}>{m.score}%</p>
                </div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <p style={{ fontSize: 17, fontWeight: 700, color: C.ink, marginBottom: 3 }}>{m.listing.supplierName}</p>
                  <p style={{ fontSize: 13, color: C.mid }}>{m.listing.supplierLocation}</p>
                  {i === 0 && sortBy === "score" && <p style={{ fontSize: 12, fontWeight: 700, color: C.amber, marginTop: 4 }}>★ {L("Best Match", "সেরা ম্যাচ", lang)}</p>}
                </div>
                {[
                  [L("Stock", "স্টক", lang), `${m.listing.dailyOutputKg.toLocaleString()} kg/day`],
                  ["MOQ", `${m.listing.moqKg.toLocaleString()} kg`],
                  [L("Price", "মূল্য", lang), `৳ ${m.listing.pricePerKg}/kg`],
                  [L("Delivery", "ডেলিভারি", lang), `${m.listing.deliveryDays} days`],
                ].map(([k, v], j) => (
                  <div key={j} style={{ textAlign: "center", minWidth: 90 }}>
                    <p style={{ fontSize: 12, color: C.mid, fontWeight: 600, marginBottom: 3 }}>{k}</p>
                    <p style={{ fontSize: 16, fontWeight: 700, color: j === 2 ? C.amber : C.ink }}>{v}</p>
                  </div>
                ))}
                <div style={{ textAlign: "center", minWidth: 80 }}>
                  <p style={{ fontSize: 12, color: C.mid, fontWeight: 600, marginBottom: 4 }}>{L("Verified", "যাচাইকৃত", lang)}</p>
                  {m.listing.supplierVerified ? (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: C.green, fontSize: 14, fontWeight: 700 }}>
                      <CheckCircle2 size={16} />
                      {L("Yes", "হ্যাঁ", lang)}
                    </span>
                  ) : (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, color: C.mid, fontSize: 14 }}>
                      <Clock size={16} />
                      {L("Pending", "মুলতুবি", lang)}
                    </span>
                  )}
                </div>
                <div style={{ flexShrink: 0 }}>
                  <BigBtn variant={i === 0 && sortBy === "score" ? "green" : "primary"} onClick={() => handleConnect(m)}>
                    <MessageCircle size={18} />
                    {L("Connect on WhatsApp", "WhatsApp-এ যোগাযোগ করুন", lang)}
                  </BigBtn>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
