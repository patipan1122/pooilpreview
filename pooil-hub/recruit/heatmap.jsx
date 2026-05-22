// Heatmap Variants — CashHub Redesign
// V1: Action-first heatmap (clearer who to chase)
// V2: + Bank Reconcile flow (proposes future state)

const { useState: useStateH } = React;

// ──────────────────────────────────────────────────────────────────
// Shared cell rendering
// state: filled (ok), pending (รออนุมัติ), rejected (ปฏิเสธ), missing (ไม่กรอก), future
// ──────────────────────────────────────────────────────────────────
const cellColor = (state) => ({
  ok:       { fill: "#1E3AFF", ring: "#1E3AFF" },
  pending:  { fill: "#f5b800", ring: "#f5b800" },
  rejected: { fill: "#dc2626", ring: "#dc2626" },
  missing:  { fill: "#e5e8f0", ring: "#cbd5e1" },
  future:   { fill: "transparent", ring: "#e5e8f0" },
}[state] || { fill: "#e5e8f0", ring: "#cbd5e1" });

const Cell = ({ state = "ok", size = 18, isToday = false, onClick }) => {
  const c = cellColor(state);
  return (
    <div onClick={onClick} style={{
      width: size, height: size, borderRadius: 5,
      background: c.fill,
      boxShadow: isToday ? `0 0 0 1.5px var(--navy)` : (state === "future" ? `inset 0 0 0 1px ${c.ring}` : "none"),
      cursor: "pointer",
    }} />
  );
};

// ──────────────────────────────────────────────────────────────────
// Helper: generate a believable month of statuses for a branch
// ──────────────────────────────────────────────────────────────────
const genMonth = (seed, today = 21, missingPattern = []) => {
  const out = [];
  for (let d = 1; d <= 31; d++) {
    if (d > today) { out.push("future"); continue; }
    if (missingPattern.includes(d)) { out.push("missing"); continue; }
    // pseudo-random based on seed+day
    const r = (seed * 17 + d * 31) % 100;
    if (r < 6) out.push("pending");
    else if (r < 9) out.push("rejected");
    else out.push("ok");
  }
  return out;
};

// ──────────────────────────────────────────────────────────────────
// V1: Action-first heatmap
// • Same matrix but cleaner color states
// • Right rail: "ต้องตามวันนี้" with phone/LINE buttons
// • Streak indicators per branch (ติด N วัน / ขาด)
// • Tooltip on hover
// ──────────────────────────────────────────────────────────────────
const HeatmapV1 = () => {
  const today = 21;

  const groups = [
    {
      icon: "bolt", color: "#22c55e", name: "EV Station", count: 10,
      branches: [
        { code: "PO-EV-001", name: "ขอนแก่น 01", streak: 18, status: "ok",      data: genMonth(1, today, []) },
        { code: "PO-EV-002", name: "ตลาดแค",     streak: 12, status: "ok",      data: genMonth(2, today, []) },
        { code: "PO-EV-003", name: "หนองคาย",    streak: 8,  status: "pending", data: genMonth(3, today, [9, 15]) },
        { code: "PO-EV-004", name: "โนนพฤกษ์",   streak: 3,  status: "missing", data: genMonth(4, today, [18, 19, 20, 21]) },
        { code: "PO-EV-005", name: "อุดร",        streak: 21, status: "ok",      data: genMonth(5, today, []) },
        { code: "PO-EV-006", name: "ขอนแก่น 02",  streak: 14, status: "ok",      data: genMonth(6, today, []) },
        { code: "PO-EV-007", name: "นนคอย",      streak: 7,  status: "rejected", data: genMonth(7, today, []) },
        { code: "PO-EV-008", name: "ขอนแก่น 03",  streak: 0,  status: "missing", data: genMonth(8, today, [17,18,19,20,21]) },
      ],
    },
    {
      icon: "fuel", color: "#ef4444", name: "ปั๊มน้ำมัน", count: 7,
      branches: [
        { code: "PO-FUEL-001", name: "ขอนแก่น 01", streak: 21, status: "ok", data: genMonth(11, today, []) },
        { code: "PO-FUEL-002", name: "ขอนแก่น 02", streak: 0,  status: "missing", data: genMonth(12, today, Array.from({length:31}, (_,i)=>i+1)) },
        { code: "POPTT-FUEL-001", name: "ปตท. โนนคอย",  streak: 0, status: "missing", data: genMonth(13, today, Array.from({length:31}, (_,i)=>i+1)) },
      ],
    },
  ];

  // Watch list
  const watch = [
    { code: "POPTT-FUEL-001", name: "ปั๊ม ปตท. โนนคอย", biz: "ปั๊มน้ำมัน", missing: 21, lastFill: "ไม่เคยส่ง" },
    { code: "PO-FUEL-002", name: "ปั๊มขอนแก่น 02",   biz: "ปั๊มน้ำมัน", missing: 21, lastFill: "ไม่เคยส่ง" },
    { code: "PO-EV-008",   name: "EV ขอนแก่น 03",   biz: "EV Station", missing: 5, lastFill: "16 พ.ค." },
    { code: "PO-EV-004",   name: "EV โนนพฤกษ์",     biz: "EV Station", missing: 4, lastFill: "17 พ.ค." },
    { code: "PO-EV-007",   name: "EV นนคอย",        biz: "EV Station", missing: 0, lastFill: "ถูกปฏิเสธ", rejected: true },
  ];

  return (
    <div className="cashhub" style={{ width: "100%", height: "100%", display: "flex", background: "var(--bg)" }}>
      <Sidebar active="heatmap" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />
        <ApprovalBanner />

        {/* Hero */}
        <div style={{ padding: "20px 32px 0" }}>
          <button style={{ fontSize: 12, color: "var(--text-2)", background: "transparent", border: 0, cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Icon name="chevL" size={14} /> ภาพรวม
          </button>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
            <div>
              <SectionPill num="📅" label="Heatmap" />
              <div style={{ marginTop: 10 }}>
                <Title first="ปฏิทิน" accent="สาขา × วัน" size={40} />
              </div>
              <div style={{ color: "var(--text-2)", fontSize: 13, marginTop: 6, maxWidth: 540 }}>
                เห็นภาพรวมการกรอกของทุกสาขาในเดือน · กดเซลล์เพื่อดูรายงาน · กดชื่อสาขาเพื่อดูประวัติเต็ม
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
              <div style={{ display: "flex", gap: 6 }}>
                {["เม.ย. 69", "พ.ค. 69", "มิ.ย. 69"].map((m, i) => (
                  <button key={m} style={{ padding: "5px 12px", borderRadius: 6, border: "1px solid var(--border)",
                                            background: i === 1 ? "var(--navy)" : "white",
                                            color: i === 1 ? "white" : "var(--text-2)", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{m}</button>
                ))}
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)" }}>เดือนนี้ 21/31 วัน · 182 รายงาน</div>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div style={{ padding: "20px 32px 0", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
          {[
            { icon: "check",   label: "อนุมัติแล้ว",      v: 148, color: "var(--brand)", bg: "var(--brand-50)" },
            { icon: "spark",   label: "รออนุมัติ",        v: 21,  color: "#a16207",      bg: "var(--pending-soft)" },
            { icon: "x",       label: "ปฏิเสธ",           v: 4,   color: "var(--danger)", bg: "var(--danger-soft)" },
            { icon: "missing", label: "ไม่กรอก (วันนี้)",  v: 7,   color: "var(--text-2)", bg: "var(--bg-3)" },
            { icon: "growth",  label: "ติดต่อกัน 21 วัน",  v: 9,   color: "var(--ok)",     bg: "var(--ok-soft)" },
          ].map((s, i) => (
            <div key={i} className="ch-card" style={{ padding: 14, background: "white" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 26, height: 26, borderRadius: 7, background: s.bg, color: s.color,
                               display: "grid", placeItems: "center" }}>
                  <Icon name={s.icon} size={13} />
                </span>
                <div style={{ fontSize: 11, color: "var(--text-2)", fontWeight: 500 }}>{s.label}</div>
              </div>
              <div className="tnum" style={{ fontSize: 26, fontWeight: 700, color: "var(--navy)", marginTop: 8, letterSpacing: "-.02em" }}>{s.v}</div>
            </div>
          ))}
        </div>

        {/* Two-pane layout: matrix + watch list */}
        <div style={{ padding: "16px 32px 24px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 14 }}>
          {/* Matrix */}
          <div className="ch-card" style={{ padding: 0, overflow: "hidden", background: "white" }}>
            {/* Toolbar */}
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
              <SectionPill num="01" label="Matrix" />
              <span style={{ fontSize: 13, color: "var(--text-2)", marginLeft: 6 }}><b>10 สาขา × 31 วัน</b></span>
              <div style={{ flex: 1 }} />
              <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "0 8px", background: "var(--bg-2)", border: "1px solid var(--border)", borderRadius: 6, height: 28, fontSize: 12 }}>
                <Icon name="search" size={13} color="var(--text-3)" />
                <input placeholder="ค้นหา รหัส / ชื่อสาขา…" style={{ border: 0, background: "transparent", outline: "none", fontSize: 12, width: 180, fontFamily: "inherit" }} />
              </div>
              <button className="ch-btn ghost" style={{ fontSize: 11, height: 28, padding: "0 8px" }}><Icon name="chevD" size={11}/> ทุกสถานะ</button>
            </div>

            {/* Legend */}
            <div style={{ padding: "8px 14px", display: "flex", gap: 16, fontSize: 11, color: "var(--text-2)", borderBottom: "1px solid var(--border)", background: "var(--bg-2)" }}>
              {[
                { state: "ok", label: "อนุมัติแล้ว" },
                { state: "pending", label: "รออนุมัติ" },
                { state: "rejected", label: "ปฏิเสธ" },
                { state: "missing", label: "ไม่กรอก" },
                { state: "future", label: "ยังไม่ถึงวัน" },
              ].map((l) => (
                <div key={l.state} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Cell state={l.state} size={12} />
                  <span>{l.label}</span>
                </div>
              ))}
              <div style={{ flex: 1 }} />
              <span>วันนี้: 21 พ.ค.</span>
            </div>

            {/* Matrix */}
            <div style={{ padding: "12px 14px", overflowX: "auto" }} className="no-scroll">
              <table style={{ borderCollapse: "separate", borderSpacing: 0, fontSize: 11 }}>
                <thead>
                  <tr>
                    <th style={{ position: "sticky", left: 0, background: "white", textAlign: "left", padding: "6px 12px 8px 0", color: "var(--text-3)", fontWeight: 600, width: 200 }}>สาขา</th>
                    <th style={{ padding: "6px 6px 8px", color: "var(--text-3)", fontWeight: 600, textAlign: "center" }}>สถานะ</th>
                    <th style={{ padding: "6px 8px 8px", color: "var(--text-3)", fontWeight: 600, textAlign: "right", width: 70 }}>Streak</th>
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
                      <th key={d} style={{ width: 22, textAlign: "center",
                                            color: d === today ? "var(--brand)" : "var(--text-3)",
                                            fontWeight: d === today ? 700 : 500,
                                            fontSize: 9.5, padding: "4px 0 6px" }}>{d}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {groups.map((g, gi) => (
                    <React.Fragment key={g.name}>
                      <tr>
                        <td colSpan={34} style={{ padding: "10px 0 4px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <Icon name="chevD" size={12} color="var(--text-3)" />
                            <span style={{ width: 22, height: 22, borderRadius: 6, background: g.color + "22",
                                            color: g.color, display: "grid", placeItems: "center" }}>
                              <Icon name={g.icon} size={12} />
                            </span>
                            <span style={{ fontSize: 12, fontWeight: 700 }}>{g.name}</span>
                            <span style={{ fontSize: 10.5, color: "var(--text-3)" }}>· {g.count} สาขา</span>
                          </div>
                        </td>
                      </tr>
                      {g.branches.map((b) => {
                        const okCount = b.data.filter((s) => s === "ok").length;
                        const pendingCount = b.data.filter((s) => s === "pending").length;
                        const missingCount = b.data.filter((s) => s === "missing").length;
                        return (
                        <tr key={b.code}>
                          <td style={{ padding: "3px 12px 3px 28px", whiteSpace: "nowrap" }}>
                            <div style={{ fontSize: 11.5, fontWeight: 500 }}>{b.code}</div>
                            <div style={{ fontSize: 10, color: "var(--text-3)" }}>{b.name}</div>
                          </td>
                          <td style={{ padding: "3px 0", textAlign: "center" }}>
                            {missingCount > 3 ? <HealthBadge kind="watch" /> :
                             pendingCount > 0 ? <HealthBadge kind="steady" /> :
                             <HealthBadge kind="growing" />}
                          </td>
                          <td style={{ padding: "3px 8px", textAlign: "right", fontSize: 11, fontVariantNumeric: "tabular-nums" }}>
                            {b.streak > 0 ? (
                              <span style={{ color: b.streak >= 14 ? "var(--ok)" : "var(--text-2)", fontWeight: 600 }}>
                                {b.streak >= 14 ? "🔥" : ""} {b.streak}d
                              </span>
                            ) : (
                              <span style={{ color: "var(--danger)", fontWeight: 600 }}>ขาด</span>
                            )}
                          </td>
                          {b.data.map((s, di) => (
                            <td key={di} style={{ padding: "2px 2px" }}>
                              <Cell state={s} size={16} isToday={di + 1 === today} />
                            </td>
                          ))}
                        </tr>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Watch list right rail */}
          <div className="ch-card" style={{ background: "white", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
              <SectionPill num="02" label="Action" />
              <div style={{ fontSize: 17, fontWeight: 700, color: "var(--navy)", marginTop: 6 }}>
                ต้องตาม <span style={{ color: "var(--brand)" }}>วันนี้</span>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>เรียงตามจำนวนวันที่ขาด</div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }} className="no-scroll">
              {watch.map((w, i) => (
                <div key={i} style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{ width: 30, height: 30, borderRadius: 8,
                                  background: w.rejected ? "var(--danger-soft)" : w.missing >= 14 ? "var(--danger-soft)" : "var(--pending-soft)",
                                  color: w.rejected ? "var(--danger)" : w.missing >= 14 ? "var(--danger)" : "#a16207",
                                  display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <Icon name={w.rejected ? "x" : "missing"} size={14} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{w.name}</div>
                      <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>
                        {w.code} · {w.biz}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 11 }}>
                      <span style={{ color: w.missing >= 14 ? "var(--danger)" : "#a16207", fontWeight: 700 }}>
                        {w.rejected ? "ถูกปฏิเสธ" : `ขาด ${w.missing} วัน`}
                      </span>
                      <span style={{ color: "var(--text-3)", marginLeft: 8 }}>· last: {w.lastFill}</span>
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button style={{ width: 24, height: 24, border: "1px solid var(--border)", background: "white",
                                       borderRadius: 5, display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <Icon name="phone" size={11} color="var(--text-2)" />
                      </button>
                      <button style={{ width: 24, height: 24, border: "1px solid var(--border)", background: "white",
                                       borderRadius: 5, display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <Icon name="line" size={11} color="#06c755" />
                      </button>
                      <button style={{ height: 24, padding: "0 8px", border: 0,
                                       background: "var(--brand)", color: "white",
                                       borderRadius: 5, fontSize: 10.5, fontWeight: 600, cursor: "pointer" }}>
                        แจ้งเตือน
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button style={{ padding: "10px", border: 0, borderTop: "1px solid var(--border)",
                             background: "var(--bg-2)", fontSize: 12, fontWeight: 600, color: "var(--text-2)", cursor: "pointer" }}>
              ส่งแจ้งเตือนรวมทั้งหมด →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ──────────────────────────────────────────────────────────────────
// V2: Heatmap + Bank Reconcile flow
// Proposes the future: Reconcile lives as a TAB alongside Heatmap,
// sharing filter context. Each branch-day cell gains a small "money"
// glyph showing reconciliation status (matched/diff/no-bank).
// • Tab switch: ตารางครบ | กระทบยอดแบงก์
// • Bank reconcile pane: list of unmatched fill-day vs bank-deposit
// • Step-by-step right rail showing match flow
// ──────────────────────────────────────────────────────────────────
const HeatmapV2 = () => {
  const [tab, setTab] = useStateH("reconcile");
  const today = 21;

  // sample reconcile rows
  const rows = [
    { date: "21 พ.ค.", code: "PO-EV-001", name: "EV ขอนแก่น 01", filled: 48500, bank: 48500, status: "matched", staff: "สมชาย" },
    { date: "21 พ.ค.", code: "PO-EV-005", name: "EV อุดร",        filled: 62300, bank: 62300, status: "matched", staff: "สุชาดา" },
    { date: "21 พ.ค.", code: "PO-EV-002", name: "EV ตลาดแค",     filled: 31200, bank: 30800, status: "diff",    staff: "วาสนา",  diff: -400 },
    { date: "20 พ.ค.", code: "PO-FUEL-001", name: "ปั๊มขอนแก่น 01", filled: 142800, bank: 142800, status: "matched", staff: "นพดล" },
    { date: "20 พ.ค.", code: "PO-EV-006", name: "EV ขอนแก่น 02",  filled: 28400, bank: null,   status: "no-bank", staff: "ปัทมา" },
    { date: "20 พ.ค.", code: "NMP-04",   name: "Café นนพฤกษ์",   filled: 4250,  bank: 4750,   status: "diff",    staff: "ดวงดี", diff: 500 },
    { date: "19 พ.ค.", code: "PO-EV-008", name: "EV ขอนแก่น 03",  filled: 0,     bank: 18200,  status: "missing-fill", staff: null },
  ];

  return (
    <div className="cashhub" style={{ width: "100%", height: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="heatmap" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />
        <ApprovalBanner />

        {/* Hero */}
        <div style={{ padding: "20px 32px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 24 }}>
            <div>
              <SectionPill num="📅" label="Heatmap · Reconcile" />
              <div style={{ marginTop: 10 }}>
                <Title first="ครบ &" accent="กระทบยอด" size={40} />
              </div>
              <div style={{ color: "var(--text-2)", fontSize: 13, marginTop: 6, maxWidth: 540 }}>
                ดูใครยังไม่กรอก + จับคู่ยอดที่กรอกกับเงินเข้าธนาคารในที่เดียว
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <div className="ch-card" style={{ padding: "10px 14px", background: "white", display: "flex", gap: 16 }}>
              <div>
                <div style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>เงินเข้าวันนี้</div>
                <div className="tnum" style={{ fontSize: 20, fontWeight: 700, color: "var(--ok)" }}>฿1.41M</div>
              </div>
              <div style={{ width: 1, background: "var(--border)" }} />
              <div>
                <div style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>จับคู่แล้ว</div>
                <div className="tnum" style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)" }}>83 / 96</div>
              </div>
              <div style={{ width: 1, background: "var(--border)" }} />
              <div>
                <div style={{ fontSize: 10, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".08em", fontWeight: 600 }}>ผิดปกติ</div>
                <div className="tnum" style={{ fontSize: 20, fontWeight: 700, color: "var(--danger)" }}>13</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div style={{ marginTop: 18, display: "flex", gap: 4, borderBottom: "1px solid var(--border)" }}>
            {[
              { id: "heatmap", label: "ตารางกรอกครบ", icon: "heatmap", count: "29 × 31" },
              { id: "reconcile", label: "กระทบยอดแบงก์", icon: "bank", count: "13 ผิดปกติ", badge: true },
              { id: "feed", label: "ไทม์ไลน์รายงาน", icon: "list" },
            ].map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)}
                style={{ padding: "10px 16px", border: 0, background: "transparent",
                         borderBottom: tab === t.id ? "2px solid var(--brand)" : "2px solid transparent",
                         color: tab === t.id ? "var(--brand)" : "var(--text-2)",
                         fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
                         marginBottom: -1 }}>
                <Icon name={t.icon} size={14} />
                {t.label}
                <span style={{ background: t.badge ? "var(--danger)" : "var(--bg-3)", color: t.badge ? "white" : "var(--text-3)",
                               padding: "1px 7px", borderRadius: 999, fontSize: 10, fontWeight: 600 }}>{t.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reconcile body */}
        <div style={{ padding: "20px 32px 32px", display: "grid", gridTemplateColumns: "1fr 320px", gap: 14 }}>
          <div className="ch-card" style={{ background: "white", overflow: "hidden" }}>
            {/* Filters */}
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, color: "var(--text-3)", fontWeight: 600 }}>กรอง:</span>
              <button className="ch-chip active">ผิดปกติเท่านั้น</button>
              <button className="ch-chip">19-21 พ.ค.</button>
              <button className="ch-chip">ทุกธนาคาร</button>
              <button className="ch-chip">ทุกธุรกิจ</button>
              <div style={{ flex: 1 }} />
              <button className="ch-btn secondary" style={{ height: 30, fontSize: 12 }}>
                <Icon name="upload" size={13} /> นำเข้า Statement
              </button>
              <button className="ch-btn" style={{ height: 30, fontSize: 12 }}>
                <Icon name="link" size={13} /> Match อัตโนมัติ
              </button>
            </div>

            {/* Match table */}
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5 }}>
              <thead>
                <tr style={{ background: "var(--bg-2)" }}>
                  <th style={{ padding: "10px 12px", textAlign: "left", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>วัน · สาขา</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>ยอดในระบบ</th>
                  <th style={{ padding: "10px 12px", textAlign: "center", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600, width: 30 }}></th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>เงินเข้าจริง</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>ต่าง</th>
                  <th style={{ padding: "10px 12px", textAlign: "center", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>สถานะ</th>
                  <th style={{ padding: "10px 12px", textAlign: "right", fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>ทำต่อ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => {
                  const st = {
                    matched:        { c: "var(--ok)",     bg: "var(--ok-soft)",     label: "ตรง",        icon: "check" },
                    diff:           { c: "var(--danger)", bg: "var(--danger-soft)", label: "ต่าง",       icon: "alert" },
                    "no-bank":      { c: "#a16207",       bg: "var(--pending-soft)", label: "ยังไม่ลง",   icon: "spark" },
                    "missing-fill": { c: "var(--text-2)", bg: "var(--bg-3)",         label: "ไม่มียอดกรอก", icon: "missing" },
                  }[r.status];
                  return (
                  <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                    <td style={{ padding: "12px" }}>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>{r.date} · {r.code}{r.staff ? ` · กรอกโดย ${r.staff}` : ""}</div>
                    </td>
                    <td className="tnum" style={{ padding: "12px", textAlign: "right", fontWeight: 600, color: r.filled === 0 ? "var(--text-3)" : "var(--text)" }}>
                      {r.filled === 0 ? "—" : "฿" + r.filled.toLocaleString()}
                    </td>
                    <td style={{ padding: "12px", textAlign: "center", color: "var(--text-3)" }}>
                      <Icon name="link" size={13} />
                    </td>
                    <td className="tnum" style={{ padding: "12px", textAlign: "right", fontWeight: 600, color: r.bank == null ? "var(--text-3)" : "var(--text)" }}>
                      {r.bank == null ? "—" : "฿" + r.bank.toLocaleString()}
                    </td>
                    <td className="tnum" style={{ padding: "12px", textAlign: "right", fontWeight: 700,
                                                  color: r.diff > 0 ? "var(--ok)" : r.diff < 0 ? "var(--danger)" : "var(--text-3)" }}>
                      {r.diff != null ? (r.diff > 0 ? "+" : "") + "฿" + Math.abs(r.diff).toLocaleString() : "—"}
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5,
                                     background: st.bg, color: st.c, padding: "3px 9px", borderRadius: 999,
                                     fontSize: 11, fontWeight: 600 }}>
                        <Icon name={st.icon} size={11} stroke={2} /> {st.label}
                      </span>
                    </td>
                    <td style={{ padding: "12px", textAlign: "right", whiteSpace: "nowrap" }}>
                      {r.status === "matched" ? (
                        <button className="ch-btn ghost" style={{ height: 26, fontSize: 11 }}>ดู</button>
                      ) : r.status === "diff" ? (
                        <>
                          <button className="ch-btn secondary" style={{ height: 26, fontSize: 11, marginRight: 4 }}>ปรับยอด</button>
                          <button className="ch-btn" style={{ height: 26, fontSize: 11 }}>ทักผู้กรอก</button>
                        </>
                      ) : r.status === "no-bank" ? (
                        <button className="ch-btn secondary" style={{ height: 26, fontSize: 11 }}>หาเงินเข้า…</button>
                      ) : (
                        <button className="ch-btn secondary" style={{ height: 26, fontSize: 11 }}>เปิดยอด</button>
                      )}
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Right rail: how it works */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="ch-card" style={{ background: "white", padding: 16 }}>
              <SectionPill num="?" label="How it works" />
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--navy)", margin: "8px 0 10px" }}>
                Bank Reconcile <span style={{ color: "var(--brand)" }}>4 ขั้น</span>
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { n: 1, t: "เชื่อมแบงก์ / นำเข้า .CSV", d: "SCB · KBank · Krungsri  รองรับ statement รายวัน" },
                  { n: 2, t: "Match อัตโนมัติ", d: "จับคู่ด้วยจำนวนเงิน + วัน + เลขอ้างอิงสาขา" },
                  { n: 3, t: "ตรวจรายการที่ต่าง", d: "ทักผู้กรอก / ปรับยอด / mark ว่าเงินยังไม่ลง" },
                  { n: 4, t: "ล็อกงวด", d: "รายการที่ matched ปิดงวดอัตโนมัติเข้าบัญชี" },
                ].map((s) => (
                  <div key={s.n} style={{ display: "flex", gap: 10 }}>
                    <span style={{ width: 22, height: 22, borderRadius: 999, background: "var(--brand)",
                                   color: "white", fontSize: 11, fontWeight: 700,
                                   display: "grid", placeItems: "center", flexShrink: 0 }}>{s.n}</span>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1.2 }}>{s.t}</div>
                      <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="ch-card" style={{ background: "var(--navy)", padding: 16, color: "white" }}>
              <div style={{ fontSize: 10.5, letterSpacing: ".1em", textTransform: "uppercase", opacity: .7, fontWeight: 600 }}>Tip</div>
              <h3 style={{ fontSize: 14, fontWeight: 700, margin: "6px 0 8px" }}>
                เริ่มกับ <span style={{ color: "#7eb8ff" }}>1 ธุรกิจ</span> ก่อน
              </h3>
              <div style={{ fontSize: 11.5, opacity: .85, lineHeight: 1.5 }}>
                แนะนำ <b>EV Station</b> เพราะรับเงินผ่านแอป → ลงแบงก์เป็นรายการชัด match ง่ายที่สุด
                ค่อยขยายไป Café แล้วจึงปั๊มน้ำมัน (เงินสดเยอะ ต้องทำเอกสารฝาก)
              </div>
            </div>

            <div className="ch-card" style={{ background: "white", padding: 16 }}>
              <div style={{ fontSize: 11, color: "var(--text-3)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 600 }}>วันนี้</div>
              <div style={{ marginTop: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
                  <span>ตรงพอดี</span><span className="tnum" style={{ color: "var(--ok)", fontWeight: 600 }}>83</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
                  <span>ยอดต่าง</span><span className="tnum" style={{ color: "var(--danger)", fontWeight: 600 }}>5</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
                  <span>เงินยังไม่ลง</span><span className="tnum" style={{ color: "#a16207", fontWeight: 600 }}>4</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12 }}>
                  <span>ไม่มียอดกรอก</span><span className="tnum" style={{ color: "var(--text-3)", fontWeight: 600 }}>4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { HeatmapV1, HeatmapV2 });
