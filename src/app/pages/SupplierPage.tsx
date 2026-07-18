import { useState, type FormEvent } from "react";
import { Bell, FileText, Plus } from "lucide-react";
import { useApp } from "../context/AppContext";
import { BigBtn, BigField, C, InfoBox, L, SectionHead, StatusTag } from "../components/shared";
import { MATERIAL_CATEGORIES, MATERIAL_TYPES } from "../lib/mockData";

export function SupplierPage() {
  const { lang, currentUser, myListings, addListing, toggleListingStatus, removeListing, lastRequirement } = useApp();

  const [category, setCategory] = useState("");
  const [material, setMaterial] = useState("");
  const [dailyOutputKg, setDailyOutputKg] = useState("");
  const [moqKg, setMoqKg] = useState("");
  const [pricePerKg, setPricePerKg] = useState("");
  const [deliveryDays, setDeliveryDays] = useState("");

  const materialOptions = category ? MATERIAL_TYPES[category] ?? [] : [];

  const handleCategoryChange = (val: string) => {
    setCategory(val);
    setMaterial("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!category || !material || !dailyOutputKg || !moqKg || !pricePerKg || !deliveryDays) return;
    addListing({
      category,
      material,
      dailyOutputKg: Number(dailyOutputKg),
      moqKg: Number(moqKg),
      pricePerKg: Number(pricePerKg),
      deliveryDays: Number(deliveryDays),
    });
    setCategory("");
    setMaterial("");
    setDailyOutputKg("");
    setMoqKg("");
    setPricePerKg("");
    setDeliveryDays("");
  };

  const activeCount = myListings.filter((l) => l.status === "Active").length;
  const totalCapacity = myListings.filter((l) => l.status === "Active").reduce((sum, l) => sum + l.dailyOutputKg, 0);

  const matchingAlert =
    lastRequirement && myListings.some((l) => l.status === "Active" && l.category === lastRequirement.category && l.material === lastRequirement.material)
      ? lastRequirement
      : null;

  return (
    <div style={{ padding: "24px 32px" }}>
      <h1 style={{ fontSize: 24, fontFamily: "'Roboto Slab', serif", fontWeight: 700, color: C.ink, marginBottom: 4 }}>
        {L("Supplier Dashboard", "সরবরাহকারী ড্যাশবোর্ড", lang)}
      </h1>
      <p style={{ fontSize: 14, color: C.mid, marginBottom: 20 }}>{currentUser?.companyName}</p>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 20 }}>
        {[
          { label: L("Active Listings", "সক্রিয় তালিকা", lang), val: String(activeCount), color: C.navy, icon: <FileText size={20} /> },
          { label: L("Total Listings", "মোট তালিকা", lang), val: String(myListings.length), color: C.amber, icon: <Plus size={20} /> },
          { label: L("Daily Capacity (kg)", "দৈনিক ক্ষমতা (কেজি)", lang), val: totalCapacity.toLocaleString(), color: C.green, icon: <Bell size={20} /> },
        ].map((s, i) => (
          <div key={i} style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <p style={{ fontSize: 14, fontWeight: 600, color: C.mid }}>{s.label}</p>
              <span style={{ color: s.color }}>{s.icon}</span>
            </div>
            <p style={{ fontSize: 26, fontWeight: 700, fontFamily: "'Roboto Slab', serif", color: s.color }}>{s.val}</p>
          </div>
        ))}
      </div>

      {matchingAlert && (
        <div style={{ marginBottom: 20 }}>
          <InfoBox color="blue">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Bell size={20} style={{ flexShrink: 0 }} />
              <p>
                <strong>{L("New Match Alert!", "নতুন ম্যাচ সতর্কতা!", lang)}</strong>{" "}
                {L(
                  `A buyer needs ${matchingAlert.quantity} of ${matchingAlert.material} · ${matchingAlert.deliveryLocation} · ৳${matchingAlert.targetPricePerKg}/kg · within ${matchingAlert.deadlineDays} days.`,
                  `একজন ক্রেতা ${matchingAlert.quantity} ${matchingAlert.material} চান · ${matchingAlert.deliveryLocation} · ৳${matchingAlert.targetPricePerKg}/কেজি।`,
                  lang
                )}
              </p>
            </div>
          </InfoBox>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr", gap: 20 }}>
        {/* Add inventory form */}
        <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "22px 20px", alignSelf: "start" }}>
          <SectionHead title={L("Add New Material", "নতুন উপাদান যোগ করুন", lang)} subtitle={L("Fill in the details for your material listing.", "আপনার উপাদানের বিবরণ পূরণ করুন।", lang)} />
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <BigField label={L("Material Category", "উপাদান বিভাগ", lang)} type="select" value={category} onChange={handleCategoryChange} options={MATERIAL_CATEGORIES} required />
            <BigField label={L("Specific Type / Grade", "নির্দিষ্ট ধরন / গ্রেড", lang)} type="select" value={material} onChange={setMaterial} options={materialOptions} required />
            <BigField label={L("How much can you make per day? (kg)", "প্রতিদিন কত কেজি বানাতে পারেন?", lang)} type="number" value={dailyOutputKg} onChange={setDailyOutputKg} placeholder="8000" required />
            <BigField label={L("Minimum Order (kg)", "সর্বনিম্ন অর্ডার (কেজি)", lang)} type="number" value={moqKg} onChange={setMoqKg} placeholder="500" required />
            <BigField label={L("Your Price per kg (৳)", "প্রতি কেজি দাম (৳)", lang)} type="number" value={pricePerKg} onChange={setPricePerKg} placeholder="185" required />
            <BigField label={L("Delivery Time (days)", "ডেলিভারির সময় (দিন)", lang)} type="number" value={deliveryDays} onChange={setDeliveryDays} placeholder="3" required />
            <BigBtn variant="primary" type="submit">
              <Plus size={16} />
              {L("Add to List", "তালিকায় যোগ করুন", lang)}
            </BigBtn>
          </form>
        </div>

        {/* Listings table */}
        <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 10, padding: "22px 20px" }}>
          <SectionHead title={L("My Active Inventory", "আমার সক্রিয় ইনভেন্টরি", lang)} subtitle={L("Your listed materials — buyers can see these.", "আপনার তালিকাভুক্ত উপাদানসমূহ — ক্রেতারা এগুলো দেখতে পাবেন।", lang)} />
          {myListings.length === 0 ? (
            <p style={{ color: C.mid, fontSize: 15, padding: "20px 0" }}>{L("No listings yet. Add your first material on the left.", "এখনো কোনো তালিকা নেই। বাম দিকে আপনার প্রথম উপাদান যোগ করুন।", lang)}</p>
          ) : (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
              <thead>
                <tr style={{ borderBottom: `2px solid ${C.light}` }}>
                  {[L("Material", "উপাদান", lang), L("Daily Output", "দৈনিক উৎপাদন", lang), "MOQ", L("Your Price", "আপনার মূল্য", lang), L("Delivery", "ডেলিভারি", lang), L("Status", "অবস্থা", lang), ""].map((h, i) => (
                    <th key={i} style={{ textAlign: "left", padding: "0 14px 12px 0", color: C.mid, fontWeight: 600, fontSize: 13 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {myListings.map((r) => (
                  <tr key={r.id} style={{ borderBottom: `1px solid ${C.light}` }}>
                    <td style={{ padding: "16px 14px 16px 0", fontWeight: 700, color: C.ink, fontSize: 15 }}>{r.material}</td>
                    <td style={{ padding: "16px 14px 16px 0", color: C.mid }}>{r.dailyOutputKg.toLocaleString()} kg/day</td>
                    <td style={{ padding: "16px 14px 16px 0", color: C.mid }}>{r.moqKg.toLocaleString()} kg</td>
                    <td style={{ padding: "16px 14px 16px 0", color: C.amber, fontWeight: 700, fontSize: 15 }}>৳ {r.pricePerKg}/kg</td>
                    <td style={{ padding: "16px 14px 16px 0", color: C.mid }}>{r.deliveryDays} days</td>
                    <td style={{ padding: "16px 14px 16px 0" }}><StatusTag status={r.status} /></td>
                    <td style={{ padding: "16px 0" }}>
                      <div style={{ display: "flex", gap: 6 }}>
                        <button
                          onClick={() => toggleListingStatus(r.id)}
                          style={{ border: `2px solid ${C.border}`, background: C.white, color: C.mid, borderRadius: 6, padding: "6px 12px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
                        >
                          {r.status === "Active" ? L("Pause", "থামান", lang) : L("Activate", "সক্রিয় করুন", lang)}
                        </button>
                        <button
                          onClick={() => removeListing(r.id)}
                          style={{ border: `2px solid ${C.red}`, background: C.white, color: C.red, borderRadius: 6, padding: "6px 12px", fontSize: 13, fontWeight: 700, cursor: "pointer" }}
                        >
                          {L("Remove", "সরান", lang)}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
