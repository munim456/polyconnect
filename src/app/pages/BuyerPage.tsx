import { useState } from "react";
import { useNavigate } from "react-router";
import { Check, Zap } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BigBtn, BigField, C, InfoBox, L, SectionHead } from "../components/shared";
import { DELIVERY_LOCATIONS, MATERIAL_CATEGORIES, MATERIAL_TYPES } from "../lib/mockData";
import type { BuyerRequirement } from "../lib/types";

const STEPS = [1, 2, 3] as const;
type Step = (typeof STEPS)[number];

export function BuyerPage() {
  const { lang, currentUser, submitRequirement } = useApp();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>(1);
  const [category, setCategory] = useState("");
  const [material, setMaterial] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [targetPricePerKg, setTargetPricePerKg] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [deadlineDays, setDeadlineDays] = useState("7");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [notifyVia, setNotifyVia] = useState<BuyerRequirement["notifyVia"]>("both");

  const materialOptions = category ? MATERIAL_TYPES[category] ?? [] : [];

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setMaterial("");
  };

  const step1Valid = category && material && quantity;
  const step2Valid = targetPricePerKg && maxBudget && deadlineDays && deliveryLocation;

  const handleBroadcast = () => {
    submitRequirement({
      category,
      material,
      quantity,
      notes,
      targetPricePerKg: Number(targetPricePerKg),
      maxBudget: Number(maxBudget),
      deadlineDays: Number(deadlineDays),
      deliveryLocation,
      notifyVia,
    });
    navigate("/match-feed");
  };

  const steps = [
    { n: 1 as Step, en: "What material?", bn: "কোন উপাদান?" },
    { n: 2 as Step, en: "Price & deadline?", bn: "মূল্য ও সময়সীমা?" },
    { n: 3 as Step, en: "Confirm & send", bn: "নিশ্চিত করুন ও পাঠান" },
  ];

  return (
    <div>
      <div style={{ padding: "24px 32px 0" }}>
        <h1 style={{ fontSize: 24, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 4 }}>
          {L("Requirement Wizard", "রিকোয়ারমেন্ট উইজার্ড", lang)}
        </h1>
        <p style={{ fontSize: 14, color: C.mid, marginBottom: 16 }}>{currentUser?.companyName}</p>
      </div>

      {/* Step indicator */}
      <div style={{ background: C.white, borderTop: `2px solid ${C.light}`, borderBottom: `2px solid ${C.light}`, padding: "20px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{ display: "flex", alignItems: "center", flex: i < 2 ? 1 : undefined }}>
              <button
                type="button"
                onClick={() => s.n < step && setStep(s.n)}
                disabled={s.n > step}
                style={{ display: "flex", alignItems: "center", gap: 10, cursor: s.n <= step ? "pointer" : "default", background: "none", border: "none", padding: 0 }}
              >
                <div
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    border: `3px solid ${step > s.n ? C.green : step === s.n ? C.navy : C.border}`,
                    background: step > s.n ? C.green : step === s.n ? C.navy : C.white,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all .2s",
                  }}
                >
                  {step > s.n ? <Check size={18} color={C.white} /> : <span style={{ fontSize: 16, fontWeight: 700, color: step === s.n ? C.white : C.mid }}>{s.n}</span>}
                </div>
                <span style={{ fontSize: 15, fontWeight: step === s.n ? 700 : 500, color: step === s.n ? C.navy : C.mid }}>{L(s.en, s.bn, lang)}</span>
              </button>
              {i < 2 && <div style={{ flex: 1, height: 3, background: step > s.n ? C.green : C.light, margin: "0 12px", borderRadius: 2, transition: "background .2s" }} />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 32px" }}>
        <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "28px 32px", maxWidth: 720, margin: "0 auto" }}>
          {step === 1 && (
            <div>
              <SectionHead title={L("Step 1: What material do you need?", "ধাপ ১: আপনার কোন উপাদান দরকার?", lang)} subtitle={L("Requirement Broadcasting", "প্রয়োজন সম্প্রচার", lang)} />
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <BigField label={L("Material Category", "উপাদান বিভাগ", lang)} type="select" value={category} onChange={handleCategoryChange} options={MATERIAL_CATEGORIES} required />
                <BigField label={L("Specific Type", "নির্দিষ্ট ধরন", lang)} type="select" value={material} onChange={setMaterial} options={materialOptions} required />
                <BigField label={L("How many do you need? (pcs or kg)", "আপনার কতটি দরকার? (পিস বা কেজি)", lang)} value={quantity} onChange={setQuantity} placeholder="50,000 pcs" required />
                <BigField label={L("Any special requirements? (optional)", "কোনো বিশেষ চাহিদা? (ঐচ্ছিক)", lang)} type="textarea" value={notes} onChange={setNotes} placeholder={L("e.g. food-grade HDPE, natural color, strap reinforced", "যেমন খাদ্য-গ্রেড HDPE, প্রাকৃতিক রং", lang)} />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 24 }}>
                <BigBtn variant="primary" disabled={!step1Valid} onClick={() => setStep(2)}>{L("Next Step  →", "পরবর্তী ধাপ  →", lang)}</BigBtn>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <SectionHead title={L("Step 2: Price & Delivery Details", "ধাপ ২: মূল্য ও ডেলিভারির বিবরণ", lang)} subtitle={L("Procurement Terms", "সংগ্রহের শর্তাবলী", lang)} />
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <BigField label={L("Your target price per kg (৳)", "আপনার লক্ষ্য মূল্য প্রতি কেজি (৳)", lang)} type="number" value={targetPricePerKg} onChange={setTargetPricePerKg} placeholder="210" required />
                <BigField label={L("Maximum total budget (৳)", "সর্বোচ্চ মোট বাজেট (৳)", lang)} type="number" value={maxBudget} onChange={setMaxBudget} placeholder="1050000" required />
                <BigField label={L("When do you need it? (days)", "কখন দরকার? (দিন)", lang)} type="number" value={deadlineDays} onChange={setDeadlineDays} placeholder="7" required />
                <BigField label={L("Where should it be delivered?", "কোথায় পৌঁছে দিতে হবে?", lang)} type="select" value={deliveryLocation} onChange={setDeliveryLocation} options={DELIVERY_LOCATIONS} required />

                <div style={{ background: C.paper, border: `2px solid ${C.border}`, borderRadius: 8, padding: "16px 20px" }}>
                  <p style={{ fontSize: 15, fontWeight: 700, color: C.ink, marginBottom: 12 }}>
                    {L("How should matched suppliers contact you?", "ম্যাচড সরবরাহকারীরা আপনাকে কীভাবে যোগাযোগ করবে?", lang)}
                  </p>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                    {([
                      ["whatsapp", L("WhatsApp", "হোয়াটসঅ্যাপ", lang)],
                      ["sms", "SMS"],
                      ["both", L("Both (Recommended)", "উভয় (প্রস্তাবিত)", lang)],
                    ] as [BuyerRequirement["notifyVia"], string][]).map(([val, label]) => (
                      <label key={val} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, cursor: "pointer", color: C.ink }}>
                        <input type="radio" name="notifyVia" checked={notifyVia === val} onChange={() => setNotifyVia(val)} style={{ width: 18, height: 18, accentColor: C.navy }} />
                        {label}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
                <BigBtn variant="ghost" onClick={() => setStep(1)}>{L("← Back", "← পিছে", lang)}</BigBtn>
                <BigBtn variant="primary" disabled={!step2Valid} onClick={() => setStep(3)}>{L("Review & Send  →", "পর্যালোচনা করুন ও পাঠান  →", lang)}</BigBtn>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <SectionHead title={L("Step 3: Confirm Before Sending", "ধাপ ৩: পাঠানোর আগে নিশ্চিত করুন", lang)} subtitle={L("Broadcast triggers Smart Matching", "সম্প্রচার স্মার্ট ম্যাচিং শুরু করে", lang)} />
              <div style={{ background: C.paper, border: `2px solid ${C.border}`, borderRadius: 8, padding: "20px 24px", marginBottom: 20 }}>
                <p style={{ fontSize: 14, fontWeight: 600, color: C.mid, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>
                  {L("Your Requirement Summary", "আপনার রিকোয়ারমেন্টের সারসংক্ষেপ", lang)}
                </p>
                {[
                  [L("Material", "উপাদান", lang), material],
                  [L("Quantity", "পরিমাণ", lang), quantity],
                  [L("Price Limit", "মূল্য সীমা", lang), `৳ ${targetPricePerKg} / kg`],
                  [L("Total Budget", "মোট বাজেট", lang), `৳ ${Number(maxBudget).toLocaleString()}`],
                  [L("Delivery By", "ডেলিভারি", lang), L(`Within ${deadlineDays} days`, `${deadlineDays} দিনের মধ্যে`, lang)],
                  [L("Deliver To", "পৌঁছে দিন", lang), deliveryLocation],
                  [L("Notification", "বিজ্ঞপ্তি", lang), notifyVia === "both" ? "WhatsApp + SMS" : notifyVia === "whatsapp" ? "WhatsApp" : "SMS"],
                ].map(([k, v], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 6 ? `1px solid ${C.light}` : "none" }}>
                    <span style={{ fontSize: 14, color: C.mid, fontWeight: 600 }}>{k}</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: C.ink }}>{v}</span>
                  </div>
                ))}
              </div>
              <InfoBox color="amber">
                <div style={{ display: "flex", gap: 10 }}>
                  <Zap size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <p>
                    {L(
                      "Once you press the button below, Smart Matching will instantly find verified local suppliers and you'll see them on the Match Feed.",
                      "নিচের বোতামটি চাপলে Smart Matching তাৎক্ষণিকভাবে যাচাইকৃত স্থানীয় সরবরাহকারীদের খুঁজে বের করবে এবং আপনি সেগুলো ম্যাচ ফিডে দেখতে পাবেন।",
                      lang
                    )}
                  </p>
                </div>
              </InfoBox>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
                <BigBtn variant="ghost" onClick={() => setStep(2)}>{L("← Edit", "← সম্পাদনা করুন", lang)}</BigBtn>
                <BigBtn variant="amber" onClick={handleBroadcast}>
                  <Zap size={18} />
                  {L("Broadcast to Network", "নেটওয়ার্কে পাঠান", lang)}
                </BigBtn>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
