// Dashboard Variants — CashHub Redesign
// V1: Refined matrix (closest to current, but quieter and richer)
// V2: Executive briefing (KPI hero + trend chart + watch list)

const { useState: useStateD } = React;

// ──────────────────────────────────────────────────────────────────
// Shared little bits used by both dashboard variants
// ──────────────────────────────────────────────────────────────────
const HealthBadge = ({ kind }) => {
  const map = {
    growing: { label: "เติบโต",  bg: "var(--ok-soft)",     fg: "#15803d", icon: "growth" },
    steady:  { label: "ทรงตัว",  bg: "var(--bg-3)",        fg: "var(--text-2)", icon: "spark" },
    watch:   { label: "น่าห่วง", bg: "var(--danger-soft)", fg: "var(--danger)", icon: "decline" },
    new:     { label: "เริ่มกรอก", bg: "var(--info-soft)", fg: "var(--info)", icon: "plus" },
    silent:  { label: "ยังไม่กรอก", bg: "#f1f5f9", fg: "var(--text-3)", icon: "missing" },
  };
  const m = map[kind] || map.steady;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      background: m.bg, color: m.fg, padding: "2px 8px 2px 6px",
      borderRadius: 999, fontSize: 11, fontWeight: 600,
    }}>
      <Icon name={m.icon} size={11} stroke={2} /> {m.label}
    </span>
  );
};

const Delta = ({ pct, muted = true }) => {
  if (pct == null || pct === 0) return <span style={{ color: "var(--text-3)", fontSize: 10.5 }}>·</span>;
  const positive = pct > 0;
  return (
    <span style={{
      fontSize: 10.5, fontWeight: 600,
      color: muted ? (positive ? "#15803d" : "#b91c1c") : "#fff",
      whiteSpace: "nowrap",
    }}>
      {positive ? "↗" : "↘"} {positive ? "+" : ""}{pct}%
    </span>
  );
};

// ──────────────────────────────────────────────────────────────────
// V1: Refined matrix
// Closest to current — kept matrix layout but
// • Sidebar collapsed (icon rail), more breathing room
// • Quieter cells (no all-red "—" walls)
// • Sparkline column on right, health pill at end
// • Top strip: TOTAL THIS MONTH big, MoM mini bar chart, reporting
// • Unit toggle ฿ / qty
// • "ต้องสนใจ 3 สาขา" — surfaced as a focus row above the table
// ──────────────────────────────────────────────────────────────────
const DashboardV1 = () => {
  const [unit, setUnit] = useStateD("baht");
  const [period, setPeriod] = useStateD("month");

  // Compute totals per business row (using last cell)
  const rows = BUSINESS_TYPES.map((b) => {
    const series = unit === "baht" ? b.months : b.qty;
    const safe = series && series.length ? series : [0,0,0,0,0,0,0,0,0,0,0];
    const cur = safe[safe.length - 1] || 0;
    const prev = safe[safe.length - 2] || 0;
    const pct = prev > 0 ? Math.round(((cur - prev) / prev) * 100) : null;
    let health = "silent";
    if (cur > 0 && prev === 0) health = "new";
    else if (cur > 0 && prev > 0) {
      if (pct >= 15) health = "growing";
      else if (pct <= -15) health = "watch";
      else health = "steady";
    }
    return { ...b, series: safe, cur, prev, pct, health };
  });

  const total = rows.reduce((s, r) => s + (r.cur || 0), 0);
  const prevTotal = rows.reduce((s, r) => s + (r.prev || 0), 0);
  const totalPct = prevTotal > 0 ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;

  return (
    <div className="cashhub" style={{ width: "100%", height: "100%", display: "flex", background: "var(--bg)" }}>
      <Sidebar active="dashboard" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />
        <ApprovalBanner />

        {/* Hero / title block */}
        <div style={{ padding: "20px 32px 8px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12 }}>
            <SectionPill num="💰" label="CashHub · 21 พ.ค. 69" />
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 32, marginBottom: 8 }}>
            <Title first="ภาพรวม" accent="ยอดสาขา" size={42} />
            <div style={{ flex: 1, display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="ch-btn secondary"><Icon name="download" size={14}/> Export PDF</button>
              <button className="ch-btn"><Icon name="refresh" size={14}/> รีเฟรช</button>
            </div>
          </div>
          <div style={{ color: "var(--text-2)", fontSize: 13 }}>
            patipan tantikul · เดือน พฤษภาคม 69 · 23 สาขาที่ใช้งาน
          </div>
        </div>

        {/* Hero strip — Total, MoM, Reporting */}
        <div style={{ padding: "16px 32px 0", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 14 }}>
          {/* Total */}
          <div className="ch-card" style={{ padding: "16px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-3)", fontWeight: 600 }}>ยอดขายรวม · พ.ค. 69</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 4 }}>
              <div className="tnum" style={{ fontSize: 38, fontWeight: 700, color: "var(--navy)", lineHeight: 1, letterSpacing: "-0.02em" }}>฿2.21</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "var(--text-2)" }}>M</div>
              <div style={{ marginLeft: "auto" }}>
                <Delta pct={totalPct ?? -31} />
              </div>
            </div>
            <div style={{ marginTop: 10, height: 28 }}>
              <Sparkline data={[1000,817,1100,2200,964,1500,1800,2100,2210]} width={260} height={28} color="var(--brand)" fill smooth />
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>vs เดือนที่แล้ว ฿3.2M · เป้า ฿3M</div>
          </div>
          {/* Reporting */}
          <div className="ch-card" style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-3)", fontWeight: 600 }}>สาขาที่กรอกครบ</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
              <span className="tnum" style={{ fontSize: 38, fontWeight: 700, color: "var(--navy)", lineHeight: 1 }}>17</span>
              <span style={{ fontSize: 14, color: "var(--text-3)" }}>/ 24 สาขา</span>
            </div>
            <div style={{ height: 6, background: "var(--bg-3)", borderRadius: 999, marginTop: 12, overflow: "hidden" }}>
              <div style={{ width: "71%", height: "100%", background: "linear-gradient(90deg,var(--brand),var(--info))" }} />
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 6 }}>71% · เหลือ 7 สาขายังไม่กรอก</div>
          </div>
          {/* Anomalies */}
          <div className="ch-card" style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-3)", fontWeight: 600 }}>น่าเป็นห่วง</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
              <span className="tnum" style={{ fontSize: 38, fontWeight: 700, color: "var(--danger)", lineHeight: 1 }}>3</span>
              <span style={{ fontSize: 14, color: "var(--text-3)" }}>สาขา ↘ &gt;20%</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 3, marginTop: 10, fontSize: 11.5 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>EV PO-EV-008</span><span style={{ color: "var(--danger)" }}>-56%</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Café NMP-04</span><span style={{ color: "var(--danger)" }}>-31%</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>EV PO-EV-002</span><span style={{ color: "var(--danger)" }}>-22%</span></div>
            </div>
          </div>
          {/* Pending */}
          <div className="ch-card" style={{ padding: "16px 18px" }}>
            <div style={{ fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-3)", fontWeight: 600 }}>รออนุมัติ</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginTop: 6 }}>
              <span className="tnum" style={{ fontSize: 38, fontWeight: 700, color: "var(--navy)", lineHeight: 1 }}>1,039</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 6 }}>1,023 รายงาน + 16 คำขอ</div>
            <button style={{ marginTop: 10, width: "100%", padding: "7px", borderRadius: 6, background: "var(--brand)", color: "white",
                             border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>เริ่มอนุมัติ →</button>
          </div>
        </div>

        {/* Section label */}
        <div style={{ padding: "24px 32px 8px" }}>
          <SectionPill num="00" label="Executive overview" />
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 8 }}>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", margin: 0 }}>สรุปยอดขาย <span style={{ color: "var(--brand)" }}>ทุกประเภทธุรกิจ</span></h2>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>กดที่แถวเพื่อขยายดูสาขา · เลื่อนซ้ายขวาดูช่วงเก่า</span>
          </div>
        </div>

        {/* Controls row */}
        <div style={{ padding: "0 32px 12px", display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ display: "flex", gap: 4, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, padding: 3 }}>
            {["รายเดือน", "รายวัน", "รายปี"].map((p, i) => (
              <button key={p} onClick={() => setPeriod(p)}
                style={{ padding: "5px 12px", borderRadius: 6, border: 0,
                         background: (period === "month" && i === 0) ? "var(--brand)" : "transparent",
                         color: (period === "month" && i === 0) ? "white" : "var(--text-2)",
                         fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{p}</button>
            ))}
          </div>
          <div style={{ width: 1, height: 22, background: "var(--border)" }} />
          <div style={{ display: "flex", gap: 4, background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 8, padding: 3 }}>
            <button onClick={() => setUnit("baht")}
              style={{ padding: "5px 12px", borderRadius: 6, border: 0,
                       background: unit === "baht" ? "var(--navy)" : "transparent",
                       color: unit === "baht" ? "white" : "var(--text-2)",
                       fontSize: 12, fontWeight: 600, cursor: "pointer" }}>฿ ยอดเงิน</button>
            <button onClick={() => setUnit("qty")}
              style={{ padding: "5px 12px", borderRadius: 6, border: 0,
                       background: unit === "qty" ? "var(--navy)" : "transparent",
                       color: unit === "qty" ? "white" : "var(--text-2)",
                       fontSize: 12, fontWeight: 600, cursor: "pointer" }}>⚖ ปริมาณ</button>
            <button onClick={() => setUnit("count")}
              style={{ padding: "5px 12px", borderRadius: 6, border: 0,
                       background: unit === "count" ? "var(--navy)" : "transparent",
                       color: unit === "count" ? "white" : "var(--text-2)",
                       fontSize: 12, fontWeight: 600, cursor: "pointer" }}># รายงาน</button>
          </div>
          <div style={{ flex: 1 }} />
          <button className="ch-btn ghost" style={{ fontSize: 12 }}><Icon name="filter" size={13}/> 12 เดือนล่าสุด</button>
          <button className="ch-btn ghost" style={{ fontSize: 12 }}><Icon name="download" size={13}/> ส่งออก</button>
        </div>

        {/* The matrix */}
        <div style={{ margin: "0 32px 24px", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", background: "white" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr style={{ background: "var(--bg-2)", borderBottom: "1px solid var(--border)" }}>
                <th style={{ padding: "12px 14px", textAlign: "left", fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", width: 220 }}>ประเภทธุรกิจ</th>
                {MONTHS.slice(-6).map((m, i, a) => (
                  <th key={m} style={{ padding: "12px 8px", textAlign: "right", fontSize: 11, color: i === a.length - 1 ? "var(--navy)" : "var(--text-3)", fontWeight: 700, letterSpacing: ".04em" }}>
                    {m}{i === a.length - 1 && <div style={{ fontSize: 9, fontWeight: 500, color: "var(--brand)", marginTop: 1 }}>เดือนนี้</div>}
                  </th>
                ))}
                <th style={{ padding: "12px 14px", textAlign: "center", fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", width: 110 }}>เทรนด์</th>
                <th style={{ padding: "12px 14px", textAlign: "center", fontSize: 11, color: "var(--text-3)", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase", width: 110 }}>สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => (
                <tr key={r.key} style={{ borderTop: idx === 0 ? 0 : "1px solid var(--border)", transition: "background .12s", cursor: "pointer" }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--bg-2)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Icon name="chevR" size={12} color="var(--text-3)" />
                      <span style={{ width: 26, height: 26, borderRadius: 8, background: r.color + "22",
                                     color: r.color, display: "grid", placeItems: "center" }}>
                        <Icon name={r.icon} size={14} />
                      </span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{r.name}</div>
                        <div style={{ fontSize: 11, color: "var(--text-3)" }}>{r.branches} สาขา</div>
                      </div>
                    </div>
                  </td>
                  {r.series.slice(-6).map((v, i, a) => {
                    const isLast = i === a.length - 1;
                    const prev = a[i - 1];
                    const cellPct = prev > 0 && v > 0 ? Math.round(((v - prev) / prev) * 100) : null;
                    return (
                      <td key={i} className="tnum" style={{ padding: "12px 8px", textAlign: "right",
                        background: isLast ? "var(--brand-50)" : "transparent" }}>
                        {v > 0 ? (
                          <>
                            <div style={{ fontWeight: isLast ? 700 : 500, color: isLast ? "var(--navy)" : "var(--text)", fontSize: isLast ? 14 : 13 }}>
                              {unit === "baht" ? fmtBaht(v) : fmt(v)}
                            </div>
                            {cellPct != null && (
                              <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 1 }}>
                                {cellPct > 0 ? "+" : ""}{cellPct}%
                              </div>
                            )}
                          </>
                        ) : (
                          <span style={{ color: "#cbd5e1", fontWeight: 300 }}>·</span>
                        )}
                      </td>
                    );
                  })}
                  <td style={{ padding: "12px 14px", textAlign: "center" }}>
                    {r.cur > 0 ? <Sparkline data={r.series.filter(v=>v>0).length > 1 ? r.series : [0,r.cur*0.3,r.cur*0.6,r.cur*0.8,r.cur]} width={80} height={22} color={r.color} fill /> : <span style={{ color: "#cbd5e1" }}>—</span>}
                  </td>
                  <td style={{ padding: "12px 14px", textAlign: "center" }}>
                    <HealthBadge kind={r.health} />
                  </td>
                </tr>
              ))}
              {/* Totals row */}
              <tr style={{ background: "var(--brand-50)", borderTop: "2px solid var(--brand-100)" }}>
                <td style={{ padding: "14px", fontWeight: 700, color: "var(--navy)" }}>รวมทั้งหมด · ทุกประเภทธุรกิจ</td>
                {[1000000, 817000, 1100000, 3200000, 2210000].map((v, i, a) => (
                  <td key={i} className="tnum" style={{ padding: "14px 8px", textAlign: "right", fontWeight: 700, color: "var(--navy)" }}>
                    {fmtBaht(v)}
                  </td>
                ))}
                <td colSpan="2" style={{ padding: "14px", textAlign: "center", fontWeight: 700, color: "var(--danger)" }}>↘ −31%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────
// V2: Executive briefing
// Designed for "open laptop in the morning, scan in 5 seconds"
// • Big hero KPIs
// • Stacked-area trend chart, business-type toggles
// • Right rail: "ต้องสนใจวันนี้" with quick contact actions
// • Bottom: ranked-by-attention list, no big matrix
// ──────────────────────────────────────────────────────────────────
const DashboardV2 = () => {
  const [chartMode, setChartMode] = useStateD("all");
  const months = ["ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.", "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค."];
  const series = [
    { name: "EV Station",   color: "#22c55e", data: [600,720,830,950,1020,1100,1000,817,1100,2200,964] },
    { name: "โรงบรรจุก๊าซ", color: "#a855f7", data: [820,900,810,750,640,720,690,860,890,882,1100] },
    { name: "ปั๊มแก๊ส",      color: "#3b82f6", data: [40,52,60,55,62,68,71,68,72,79,107] },
    { name: "Café Amazon",  color: "#92400e", data: [20,24,21,28,30,26,29,33,28,30,38] },
  ];
  const monthsX = months.length;
  const W = 720, H = 220, PAD = { l: 36, r: 12, t: 12, b: 22 };
  const maxY = 3500; // stacked
  const x = (i) => PAD.l + (i / (monthsX - 1)) * (W - PAD.l - PAD.r);
  const y = (v) => H - PAD.b - (v / maxY) * (H - PAD.t - PAD.b);

  // Stack
  const stacked = months.map((_, i) => series.reduce((s, sr) => s + (sr.data[i] || 0), 0));

  const watchList = [
    { code: "PO-EV-008", name: "EV ขอนแก่น 03", biz: "EV Station", pct: -56, last: "21 พ.ค. 09:14", missing: 0 },
    { code: "NMP-04",    name: "Café นนพฤกษ์",   biz: "Café Amazon", pct: -31, last: "20 พ.ค. 18:22", missing: 1 },
    { code: "PO-EV-002", name: "EV ตลาดแค",      biz: "EV Station", pct: -22, last: "21 พ.ค. 08:00", missing: 0 },
    { code: "PO-FUEL-002", name: "ปั๊มขอนแก่น 02", biz: "ปั๊มน้ำมัน", pct: null, last: "ยังไม่เคย", missing: 3 },
    { code: "POPTT-FUEL-001", name: "ปั๊ม ปตท. โนนคอย", biz: "ปั๊มน้ำมัน", pct: null, last: "ยังไม่เคย", missing: 5 },
  ];

  return (
    <div className="cashhub" style={{ width: "100%", height: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="dashboard" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "var(--bg-2)" }}>
        <BrandBar />
        <ApprovalBanner />

        <div style={{ padding: "20px 32px 0", display: "flex", alignItems: "flex-end", gap: 24 }}>
          <div>
            <SectionPill num="💰" label="CashHub · พ.ค. 69" />
            <div style={{ marginTop: 10 }}>
              <Title first="สวัสดี" accent="patipan" size={36} />
              <div style={{ color: "var(--text-2)", fontSize: 13, marginTop: 4 }}>
                วันนี้ <b>17/24</b> สาขากรอกแล้ว · ยอดรวมเดือนนี้ <b className="tnum" style={{ color: "var(--navy)" }}>฿2.21M</b> ↘ −31% MoM
              </div>
            </div>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ display: "flex", gap: 8 }}>
            <button className="ch-btn secondary"><Icon name="download" size={14}/> รายงานเดือน PDF</button>
            <button className="ch-btn"><Icon name="check" size={14}/> อนุมัติ 1,039 รายการ</button>
          </div>
        </div>

        {/* KPI hero cards */}
        <div style={{ padding: "20px 32px 0", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {[
            { k: "ยอดขายเดือนนี้", v: "฿2.21M", sub: "เป้า ฿3M · ทำได้ 73%", trend: 73, color: "var(--brand)" },
            { k: "เทียบเดือนที่แล้ว", v: "−31%", sub: "พ.ค. ฿2.21M vs เม.ย. ฿3.2M", trend: 31, color: "var(--danger)" },
            { k: "สาขาเติบโต", v: "8 / 24", sub: "↗ ปั๊มแก๊ส, ก๊าซ, Café", trend: 33, color: "var(--ok)" },
            { k: "ต้องตามเร่งด่วน", v: "7 สาขา", sub: "3 ยอดตก · 4 ขาดส่ง", trend: 29, color: "var(--pending)" },
          ].map((c, i) => (
            <div key={i} className="ch-card" style={{ padding: 18, background: "white" }}>
              <div style={{ fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-3)", fontWeight: 600 }}>{c.k}</div>
              <div className="tnum" style={{ fontSize: 32, fontWeight: 700, color: c.color, marginTop: 8, lineHeight: 1.05, letterSpacing: "-.02em" }}>{c.v}</div>
              <div style={{ fontSize: 11.5, color: "var(--text-2)", marginTop: 6 }}>{c.sub}</div>
              <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 999, marginTop: 10, overflow: "hidden" }}>
                <div style={{ width: `${c.trend}%`, height: "100%", background: c.color, opacity: .8 }} />
              </div>
            </div>
          ))}
        </div>

        {/* Trend + watchlist */}
        <div style={{ padding: "16px 32px 24px", display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 14, alignItems: "stretch" }}>
          {/* Trend chart */}
          <div className="ch-card" style={{ padding: 18, background: "white", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              <SectionPill num="01" label="Sales trend" />
              <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
                {["รวม", "แยกธุรกิจ"].map((t, i) => (
                  <button key={t} onClick={() => setChartMode(i ? "split" : "all")}
                    style={{ padding: "4px 10px", borderRadius: 6, border: "1px solid var(--border)",
                             background: (chartMode === "all" && i === 0) || (chartMode === "split" && i === 1) ? "var(--navy)" : "white",
                             color: (chartMode === "all" && i === 0) || (chartMode === "split" && i === 1) ? "white" : "var(--text-2)",
                             fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{t}</button>
                ))}
              </div>
            </div>
            <h2 style={{ fontSize: 19, fontWeight: 700, color: "var(--navy)", margin: "4px 0 14px" }}>
              ยอดขาย <span style={{ color: "var(--brand)" }}>11 เดือนย้อนหลัง</span>
            </h2>
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ flex: 1, maxHeight: 240 }}>
              {[0, 1000, 2000, 3000].map((v) => (
                <g key={v}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeDasharray={v === 0 ? "0" : "2 4"} />
                  <text x={PAD.l - 6} y={y(v) + 3} textAnchor="end" fontSize="9.5" fill="var(--text-3)">{v === 0 ? "0" : `${v}K`}</text>
                </g>
              ))}
              {/* Stacked areas */}
              {(() => {
                let prevSum = months.map(() => 0);
                return series.map((sr, idx) => {
                  const top = sr.data.map((v, i) => prevSum[i] + v);
                  const bot = [...prevSum];
                  prevSum = top;
                  const dTop = top.map((v, i) => `${i ? "L" : "M"} ${x(i)} ${y(v)}`).join(" ");
                  const dBot = bot.map((v, i) => `L ${x(months.length - 1 - i)} ${y(bot[months.length - 1 - i])}`).join(" ");
                  return (
                    <path key={sr.name} d={`${dTop} ${dBot} Z`} fill={sr.color} opacity={chartMode === "all" ? 0.85 : 0.55} />
                  );
                });
              })()}
              {/* Total line */}
              <path
                d={stacked.map((v, i) => `${i ? "L" : "M"} ${x(i)} ${y(v)}`).join(" ")}
                stroke="var(--navy)" strokeWidth="2" fill="none"
              />
              {stacked.map((v, i) => (
                <circle key={i} cx={x(i)} cy={y(v)} r="2.5" fill="var(--navy)" />
              ))}
              {/* x labels */}
              {months.map((m, i) => (
                <text key={m} x={x(i)} y={H - 4} textAnchor="middle" fontSize="10" fill={i === months.length - 1 ? "var(--brand)" : "var(--text-3)"} fontWeight={i === months.length - 1 ? 700 : 500}>{m}</text>
              ))}
            </svg>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
              {series.map((s) => (
                <div key={s.name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 3, background: s.color }} />
                  <span style={{ color: "var(--text-2)" }}>{s.name}</span>
                  <span className="tnum" style={{ fontWeight: 600 }}>{fmt(s.data[s.data.length - 1] * 1000)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Watchlist */}
          <div className="ch-card" style={{ padding: 18, background: "white", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <SectionPill num="02" label="Watch list" />
              <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--text-3)" }}>21 พ.ค. · 10:28</span>
            </div>
            <h2 style={{ fontSize: 19, fontWeight: 700, color: "var(--navy)", margin: "4px 0 14px" }}>
              ต้องตาม <span style={{ color: "var(--brand)" }}>วันนี้</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, flex: 1 }}>
              {watchList.map((w, i) => (
                <div key={i} style={{ padding: "10px 0", borderBottom: i < watchList.length - 1 ? "1px solid var(--border)" : 0,
                                      display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8,
                                background: w.missing > 0 ? "var(--danger-soft)" : "var(--pending-soft)",
                                color: w.missing > 0 ? "var(--danger)" : "#a16207",
                                display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={w.missing > 0 ? "missing" : "decline"} size={14} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>{w.name}</div>
                    <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>
                      {w.code} · {w.missing > 0 ? `ขาดส่ง ${w.missing} วัน` : `ยอดร่วง ${w.pct}%`} · {w.last}
                    </div>
                  </div>
                  <button style={{ width: 26, height: 26, border: "1px solid var(--border)", background: "white",
                                   borderRadius: 6, display: "grid", placeItems: "center", cursor: "pointer" }}>
                    <Icon name="phone" size={12} color="var(--text-2)" />
                  </button>
                  <button style={{ width: 26, height: 26, border: "1px solid var(--border)", background: "white",
                                   borderRadius: 6, display: "grid", placeItems: "center", cursor: "pointer" }}>
                    <Icon name="line" size={12} color="#06c755" />
                  </button>
                </div>
              ))}
            </div>
            <button style={{ marginTop: 10, padding: "8px", borderRadius: 8, border: "1px solid var(--border)",
                             background: "var(--bg-2)", color: "var(--text-2)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
              ดูทั้งหมด 12 สาขาที่ต้องตาม →
            </button>
          </div>
        </div>

        {/* Ranked biz types */}
        <div style={{ padding: "0 32px 32px" }}>
          <SectionPill num="03" label="By business type" />
          <h2 style={{ fontSize: 19, fontWeight: 700, color: "var(--navy)", margin: "8px 0 12px" }}>
            จัดอันดับ <span style={{ color: "var(--brand)" }}>ประเภทธุรกิจ</span> เดือนนี้
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {[
              { rank: 1, name: "EV Station", biz: "10 สาขา", v: "฿964K", pct: -56, color: "#22c55e", icon: "bolt", trend: [600,720,830,950,1020,1100,1000,817,1100,2200,964] },
              { rank: 2, name: "โรงบรรจุก๊าซ", biz: "2 สาขา", v: "฿1.10M", pct: 23, color: "#a855f7", icon: "factory", trend: [820,900,810,750,640,720,690,860,890,882,1100] },
              { rank: 3, name: "ปั๊มแก๊ส", biz: "2 สาขา", v: "฿107K", pct: 36, color: "#3b82f6", icon: "factory", trend: [40,52,60,55,62,68,71,68,72,79,107] },
              { rank: 4, name: "Café Amazon", biz: "2 สาขา", v: "฿38K", pct: 28, color: "#92400e", icon: "coffee", trend: [20,24,21,28,30,26,29,33,28,30,38] },
              { rank: 5, name: "ปั๊มน้ำมัน", biz: "4 สาขา", v: "—", pct: null, color: "#ef4444", icon: "fuel", trend: [] },
              { rank: 6, name: "7-Eleven + อื่นๆ", biz: "4 สาขา", v: "—", pct: null, color: "#16a34a", icon: "store", trend: [] },
            ].map((b) => (
              <div key={b.rank} className="ch-card" style={{ padding: 14, background: "white", display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ width: 22, height: 22, background: "var(--bg-3)", borderRadius: 6, color: "var(--text-2)",
                                 display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>#{b.rank}</span>
                  <span style={{ width: 28, height: 28, borderRadius: 8, background: b.color + "22",
                                 color: b.color, display: "grid", placeItems: "center" }}>
                    <Icon name={b.icon} size={15} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600 }}>{b.name}</div>
                    <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{b.biz}</div>
                  </div>
                  <div style={{ flex: 1 }} />
                  {b.pct != null ? (
                    <span style={{ fontSize: 12, fontWeight: 700, color: b.pct >= 0 ? "var(--ok)" : "var(--danger)" }}>
                      {b.pct >= 0 ? "+" : ""}{b.pct}%
                    </span>
                  ) : (
                    <HealthBadge kind="silent" />
                  )}
                </div>
                <div className="tnum" style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)", letterSpacing: "-.02em" }}>{b.v}</div>
                {b.trend.length > 0 && (
                  <Sparkline data={b.trend} width={300} height={32} color={b.color} fill />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { DashboardV1, DashboardV2, HealthBadge, Delta });
