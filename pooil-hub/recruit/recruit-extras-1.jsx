// Recruit Redesign — Priority 1 missing features
// My Applications portal · Blacklist · Messaging Hub · Calendar/Interviews · Scorecard

const { useState: useStateP1 } = React;

// ──────────────────────────────────────────────────────
// Shared compact helpers
// ──────────────────────────────────────────────────────
const PageHead = ({ pill, num, title, accent, sub, right, iconName, iconBg = "var(--brand-50)", iconC = "var(--brand)" }) => (
  <div style={{ padding: "20px 28px 14px", background: "white", borderBottom: "1px solid var(--border)" }}>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
      <span style={{ width: 48, height: 48, background: iconBg, borderRadius: 12, display: "grid", placeItems: "center", flexShrink: 0 }}>
        <Icon name={iconName} size={24} color={iconC}/>
      </span>
      <div style={{ flex: 1 }}>
        <SectionPill num={num} label={pill}/>
        <div style={{ marginTop: 4 }}>
          <Title first={title} accent={accent} size={28}/>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 2 }}>{sub}</div>
      </div>
      {right}
    </div>
  </div>
);

const MobileTop = ({ title, sub, back = true, dark = false, right }) => (
  <div style={{ background: dark ? "#0b1850" : "white", color: dark ? "white" : undefined, borderBottom: dark ? 0 : "1px solid var(--border)", padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
    {back && (
      <div style={{ width: 32, height: 32, borderRadius: 999, background: dark ? "rgba(255,255,255,.12)" : "var(--bg-2)", display: "grid", placeItems: "center" }}>
        <Icon name="chevL" size={16} color={dark ? "white" : "var(--text-2)"}/>
      </div>
    )}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1, color: dark ? "white" : "var(--navy)" }}>{title}</div>
      {sub && <div style={{ fontSize: 10.5, color: dark ? "rgba(255,255,255,.7)" : "var(--text-3)", marginTop: 2 }}>{sub}</div>}
    </div>
    {right}
  </div>
);

const MobileStatusBar = ({ dark = false }) => (
  <div className="rc-phone-statusbar" style={{ background: dark ? "#0b1850" : "white", color: dark ? "white" : undefined }}>
    <span>9:41</span><span className="right">📶 100%</span>
  </div>
);

// ══════════════════════════════════════════════════════
// 06A — Candidate "ใบสมัครของฉัน" portal (mobile)
// ══════════════════════════════════════════════════════
const MyApplicationsList = () => {
  const apps = [
    { id: "PO-2026-575949", title: "พนักงานปั๊มน้ำมัน", branch: "Pooil · ขอนแก่น 02", stage: "intv", date: "21 พ.ค.", next: "นัดสัมภาษณ์ พ. 24 พ.ค. 14:00", c: "#f97316", bg: "#ffe8d4", label: "สัมภาษณ์" },
    { id: "PO-2026-575912", title: "พนักงาน 7-Eleven",  branch: "Pooil · ตลาดแค",      stage: "screen", date: "18 พ.ค.", next: "HR กำลังตรวจคุณสมบัติ", c: "#f5b800", bg: "#fef6cf", label: "คัดกรอง" },
    { id: "PO-2026-575880", title: "แม่บ้าน",            branch: "โรงแรม · นครราชสีมา", stage: "rejected", date: "10 พ.ค.", next: "ตำแหน่งนี้เต็มแล้ว — เก็บไว้ใน talent pool", c: "#dc2626", bg: "#fee2e2", label: "ไม่ผ่าน" },
  ];
  return (
    <>
      <MobileStatusBar/>
      <MobileTop title="ใบสมัครของฉัน" sub="ปัทมา สุขเสริม · 081-234-5004" back={false} right={
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
          <Icon name="settings" size={14} color="var(--text-2)"/>
        </div>
      }/>
      <div className="rc-screen-body" style={{ padding: 14, gap: 10, background: "var(--bg-2)" }}>
        <div style={{ background: "linear-gradient(135deg, #eef1ff, white)", borderRadius: 12, padding: 14, display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>✨</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--brand)" }}>มีตำแหน่งใหม่ตรงกับคุณ!</div>
            <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2 }}>"พนักงานคาเฟ่ Amazon" · ขอนแก่น</div>
          </div>
          <span style={{ background: "var(--brand)", color: "white", padding: "5px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>ดู</span>
        </div>

        {apps.map((a) => (
          <div key={a.id} style={{ background: "white", borderRadius: 12, padding: 14, border: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ background: a.bg, color: a.c, padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>● {a.label}</span>
              <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--text-3)", fontFamily: "var(--f-mono)" }}>{a.id}</span>
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--navy)", marginTop: 8 }}>{a.title}</div>
            <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>{a.branch} · ส่ง {a.date}</div>
            <div style={{ marginTop: 10, padding: 10, background: "var(--bg-2)", borderRadius: 8, fontSize: 12, color: "var(--text-2)", display: "flex", gap: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: a.c, marginTop: 6, flexShrink: 0 }}/>
              <span>{a.next}</span>
            </div>
          </div>
        ))}

        <div style={{ background: "white", borderRadius: 12, padding: 14, border: "1px dashed var(--border-strong)", display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 18 }}>🔒</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--text)" }}>ข้อมูลของคุณ</div>
            <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>ดู · แก้ไข · ขอลบ (PDPA)</div>
          </div>
          <Icon name="chevR" size={14} color="var(--text-3)"/>
        </div>
      </div>
    </>
  );
};

// ══════════════════════════════════════════════════════
// 06B — Candidate application detail with timeline
// ══════════════════════════════════════════════════════
const MyApplicationDetail = () => {
  const timeline = [
    { date: "21 พ.ค. · 09:30", title: "🎉 ผ่านคัดกรอง!", desc: "HR ติดต่อกลับเพื่อนัดสัมภาษณ์", color: "var(--ok)" },
    { date: "21 พ.ค. · 09:25", title: "AI ประเมิน 87/100", desc: "เหมาะกับตำแหน่งนี้", color: "var(--brand)" },
    { date: "21 พ.ค. · 09:00", title: "ส่งใบสมัคร", desc: "ครบทั้ง 5 หมวด", color: "var(--text-3)" },
  ];
  return (
    <>
      <MobileStatusBar dark/>
      <div style={{ background: "linear-gradient(160deg, #1e3aff, #0b1850)", color: "white", padding: "12px 16px 22px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: "rgba(255,255,255,.15)", display: "grid", placeItems: "center" }}>
            <Icon name="chevL" size={16}/>
          </div>
          <div style={{ flex: 1, fontSize: 11, opacity: .8 }}>ใบสมัครของฉัน</div>
          <span style={{ fontSize: 10, fontFamily: "var(--f-mono)", opacity: .7 }}>#PO-2026-575949</span>
        </div>
        <div style={{ fontSize: 12, opacity: .8 }}>คุณกำลังถึงขั้น</div>
        <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.2, marginTop: 2 }}>🎯 สัมภาษณ์งาน</div>
        <div style={{ fontSize: 12.5, marginTop: 6, opacity: .9 }}>พนักงานปั๊มน้ำมัน · Pooil ขอนแก่น 02</div>
      </div>

      <div className="rc-screen-body" style={{ marginTop: -10, paddingTop: 10, gap: 12, background: "var(--bg-2)", borderTopLeftRadius: 18, borderTopRightRadius: 18 }}>
        {/* Stepper */}
        <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 8 }}>ความคืบหน้า</div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {["สมัคร","คัด","สัมภาษณ์","เสนอ","รับ"].map((s, i) => {
              const done = i < 2, cur = i === 2;
              return (
                <React.Fragment key={s}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "0 0 auto" }}>
                    <div style={{ width: 28, height: 28, borderRadius: 999,
                      background: cur ? "var(--brand)" : done ? "#dcfce7" : "white",
                      border: "2px solid " + (cur ? "var(--brand)" : done ? "#16a34a" : "var(--border-strong)"),
                      color: cur ? "white" : done ? "#16a34a" : "var(--text-3)",
                      display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700,
                      boxShadow: cur ? "0 0 0 4px var(--brand-50)" : "none",
                    }}>{done ? "✓" : i + 1}</div>
                    <div style={{ fontSize: 9.5, color: cur ? "var(--brand)" : done ? "var(--ok)" : "var(--text-3)", marginTop: 4, fontWeight: cur ? 700 : 500 }}>{s}</div>
                  </div>
                  {i < 4 && <div style={{ flex: 1, height: 2, background: done ? "#16a34a" : "var(--border)", margin: "0 4px", marginTop: -16 }}/>}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Next step CTA */}
        <div style={{ background: "linear-gradient(135deg, #fff7ed, white)", border: "1px solid #fdba74", borderRadius: 12, padding: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 18 }}>📅</span>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#b45309" }}>คุณมีนัดสัมภาษณ์</div>
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, color: "var(--navy)", fontFamily: "var(--f-display)" }}>พ. 24 พ.ค. · 14:00</div>
          <div style={{ fontSize: 12, color: "var(--text-2)", marginTop: 2 }}>📍 ปั๊ม Pooil สาขาขอนแก่น 02</div>
          <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
            <button style={{ flex: 1, padding: "8px 0", borderRadius: 8, background: "var(--brand)", color: "white", border: 0, fontSize: 11.5, fontWeight: 700, fontFamily: "inherit" }}>✓ ยืนยันมา</button>
            <button style={{ flex: 1, padding: "8px 0", borderRadius: 8, background: "white", border: "1px solid var(--border-strong)", color: "var(--text-2)", fontSize: 11.5, fontWeight: 600, fontFamily: "inherit" }}>ขอเลื่อน</button>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>เกิดอะไรขึ้นบ้าง</div>
          {timeline.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 12, paddingBottom: 12, position: "relative" }}>
              <div style={{ width: 10, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 10, height: 10, borderRadius: 999, background: t.color, flexShrink: 0 }}/>
                {i < timeline.length - 1 && <div style={{ flex: 1, width: 2, background: "var(--border)", marginTop: 2 }}/>}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{t.date}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", marginTop: 1 }}>{t.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--text-2)", marginTop: 2 }}>{t.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* PDPA */}
        <div style={{ background: "white", borderRadius: 12, padding: 12, display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ fontSize: 16 }}>🔒</span>
          <div style={{ flex: 1, fontSize: 11, color: "var(--text-2)" }}>ขอลบข้อมูลใบสมัครนี้ (PDPA)</div>
          <Icon name="chevR" size={14} color="var(--text-3)"/>
        </div>
      </div>
    </>
  );
};

// ══════════════════════════════════════════════════════
// 07A — Blacklist Desktop
// ══════════════════════════════════════════════════════
const BlacklistDesktop = () => {
  const [showAdd, setShowAdd] = useStateP1(false);
  const items = [
    { name: "วิชัย พลเสน", phone: "081-***-1234", reason: "ทุจริตเงินสด · ลักทรัพย์ในร้าน", branch: "ปั๊ม ขอนแก่น 02", by: "K.แอน", date: "12 มี.ค. 69", expires: "ไม่หมดอายุ", severity: "critical" },
    { name: "ปราโมทย์ ก. (ใช้นามแฝง)", phone: "0xx-xxx-5678", reason: "ใช้เอกสารปลอม", branch: "7-Eleven ตลาดแค", by: "K.พีท", date: "5 ก.พ. 69", expires: "ไม่หมดอายุ", severity: "critical" },
    { name: "สมศักดิ์ ใจร้อน", phone: "082-***-9012", reason: "ลาออกกลางกะ 3 ครั้ง · ทิ้งงาน", branch: "หลายสาขา", by: "K.แอน", date: "20 ม.ค. 69", expires: "20 ม.ค. 70 (6 เดือน)", severity: "medium" },
    { name: "อนุชา ส.", phone: "087-***-3456", reason: "ทะเลาะกับเพื่อนร่วมงาน · ใช้คำหยาบกับลูกค้า", branch: "ปั๊ม โนนคอย", by: "K.พีท", date: "8 ม.ค. 69", expires: "8 ก.ค. 69 (3 เดือน)", severity: "low" },
  ];
  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form"/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar/>
        <PageHead num="07" pill="Blacklist" title="Blacklist" accent="ผู้สมัคร" iconName="shield" iconBg="#fee2e2" iconC="#dc2626"
          sub="ป้องกันคนเก่าที่มีปัญหาสมัครกลับมา · ระบบเช็คอัตโนมัติทุกใบสมัครใหม่"
          right={<>
            <button className="ch-btn secondary"><Icon name="download" size={13}/> Export</button>
            <button className="ch-btn" onClick={() => setShowAdd(true)}><Icon name="plus" size={13}/> เพิ่ม Blacklist</button>
          </>}
        />

        <div style={{ padding: "16px 28px 28px" }}>
          {/* Stat cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 16 }}>
            {[
              ["4", "ใช้งานอยู่", "var(--danger)", "#fee2e2", "shield"],
              ["2", "ใกล้หมดอายุ", "#f5b800", "#fef6cf", "alert"],
              ["18", "หมดอายุแล้ว", "var(--text-3)", "var(--bg-3)", "calendar"],
              ["23", "การพยายามสมัครซ้ำที่บล็อค", "var(--ok)", "#dcfce7", "check"],
            ].map(([n, l, c, bg, ic]) => (
              <div key={l} style={{ background: "white", borderRadius: 12, padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ width: 40, height: 40, borderRadius: 10, background: bg, display: "grid", placeItems: "center", color: c }}>
                  <Icon name={ic} size={18}/>
                </span>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: c, fontFamily: "var(--f-display)", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{l}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
            {[["ใช้งานอยู่", 4, true], ["ใกล้หมดอายุ", 2], ["หมดอายุ", 18], ["ถอนแล้ว", 5]].map(([t, n, a]) => (
              <button key={t} style={{
                padding: "7px 14px", borderRadius: 999, border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                background: a ? "var(--navy)" : "white", color: a ? "white" : "var(--text-2)",
                display: "flex", alignItems: "center", gap: 5,
              }}>
                {t} <span style={{ background: a ? "rgba(255,255,255,.2)" : "var(--bg-2)", padding: "1px 7px", borderRadius: 999, fontSize: 10.5 }}>{n}</span>
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="ch-card" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ display: "flex", padding: "10px 16px", background: "var(--bg-2)", fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>
              <div style={{ flex: 1.6 }}>คน + ติดต่อ</div>
              <div style={{ flex: 2 }}>เหตุผล</div>
              <div style={{ flex: 1 }}>สาขา</div>
              <div style={{ flex: 1 }}>บันทึกโดย</div>
              <div style={{ flex: 1 }}>หมดอายุ</div>
              <div style={{ width: 80 }}/>
            </div>
            {items.map((it, i) => {
              const sev = it.severity === "critical" ? { c: "#dc2626", bg: "#fee2e2", l: "Critical" }
                       : it.severity === "medium"   ? { c: "#f97316", bg: "#ffe8d4", l: "Medium" }
                                                    : { c: "#f5b800", bg: "#fef6cf", l: "Low" };
              return (
                <div key={i} style={{ display: "flex", padding: "14px 16px", borderTop: "1px solid var(--border)", fontSize: 12.5, alignItems: "center" }}>
                  <div style={{ flex: 1.6 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ background: sev.bg, color: sev.c, fontSize: 9.5, padding: "1px 6px", borderRadius: 4, fontWeight: 700 }}>{sev.l}</span>
                      <div style={{ fontWeight: 600, color: "var(--navy)" }}>{it.name}</div>
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, fontFamily: "var(--f-mono)" }}>{it.phone}</div>
                  </div>
                  <div style={{ flex: 2, fontSize: 12, color: "var(--text-2)" }}>{it.reason}</div>
                  <div style={{ flex: 1, fontSize: 12, color: "var(--text-2)" }}>{it.branch}</div>
                  <div style={{ flex: 1, fontSize: 11.5, color: "var(--text-2)" }}>{it.by} · {it.date}</div>
                  <div style={{ flex: 1, fontSize: 11.5, color: it.expires.includes("ไม่") ? "var(--danger)" : "var(--text-2)", fontWeight: 500 }}>{it.expires}</div>
                  <div style={{ width: 80, display: "flex", gap: 4, justifyContent: "flex-end" }}>
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <Icon name="note" size={12} color="var(--text-2)"/>
                    </button>
                    <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <Icon name="dots" size={12} color="var(--text-2)"/>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Auto-check info */}
          <div style={{ background: "var(--brand-50)", border: "1px solid var(--brand-100)", borderRadius: 12, padding: 14, marginTop: 14, display: "flex", gap: 12, alignItems: "center" }}>
            <span style={{ fontSize: 22 }}>🛡️</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>ระบบเช็คอัตโนมัติ</div>
              <div style={{ fontSize: 11.5, color: "var(--text-2)", marginTop: 2 }}>ใบสมัครใหม่ทุกใบ → ตรวจกับ Blacklist ก่อน (ชื่อ · เบอร์ · บัตร ปชช.) · ถ้าตรง → flag ให้ HR ดูทันที</div>
            </div>
            <button className="ch-btn secondary" style={{ height: 30 }}>ตั้งค่า</button>
          </div>
        </div>

        {/* Add modal */}
        {showAdd && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(15,23,42,.6)", display: "grid", placeItems: "center", zIndex: 10 }}>
            <div style={{ background: "white", borderRadius: 16, padding: 24, width: 480, boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ width: 32, height: 32, background: "#fee2e2", borderRadius: 8, display: "grid", placeItems: "center" }}>
                  <Icon name="shield" size={16} color="var(--danger)"/>
                </span>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)" }}>เพิ่มเข้า Blacklist</div>
                <div style={{ flex: 1 }}/>
                <button onClick={() => setShowAdd(false)} style={{ width: 28, height: 28, borderRadius: 6, border: 0, background: "var(--bg-2)", cursor: "pointer", display: "grid", placeItems: "center" }}>
                  <Icon name="x" size={14}/>
                </button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <div><div className="rc-label">ชื่อ-นามสกุล</div><input className="rc-input" placeholder="สมศักดิ์ ใจร้อน"/></div>
                  <div><div className="rc-label">เบอร์โทร</div><input className="rc-input" placeholder="082-xxx-xxxx"/></div>
                </div>
                <div>
                  <div className="rc-label">ระดับความรุนแรง</div>
                  <div className="rc-radio-row">
                    <button style={{ borderColor: "#fef6cf", background: "#fef6cf", color: "#8a5a00" }}>Low</button>
                    <button style={{ borderColor: "#ffe8d4", background: "#ffe8d4", color: "#b45309" }}>Medium</button>
                    <button className="selected" style={{ borderColor: "#dc2626", background: "#fee2e2", color: "#b91c1c" }}>Critical</button>
                  </div>
                </div>
                <div>
                  <div className="rc-label">เหตุผล (จะแชร์กับ HR ทุกคน)</div>
                  <textarea className="rc-input" style={{ minHeight: 80, resize: "vertical" }} placeholder="ระบุชัดเจน · มีหลักฐาน (กล้องวงจรปิด, รายงาน)"/>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <div>
                    <div className="rc-label">ระยะเวลา</div>
                    <select className="rc-input" style={{ appearance: "none" }}>
                      <option>ไม่หมดอายุ (Critical)</option>
                      <option>6 เดือน</option>
                      <option>3 เดือน</option>
                    </select>
                  </div>
                  <div>
                    <div className="rc-label">หลักฐาน</div>
                    <button style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1.5px dashed var(--border-strong)", background: "white", color: "var(--text-2)", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
                      <Icon name="upload" size={12}/> แนบรูป/PDF
                    </button>
                  </div>
                </div>
                <div style={{ background: "#fef6cf", borderRadius: 8, padding: 10, fontSize: 11, color: "#8a5a00", lineHeight: 1.5 }}>
                  ⚠️ ตามกฎหมายแรงงาน · ต้องมีหลักฐานชัดเจน · ผู้สมัครมีสิทธิร้องเรียนได้
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="ch-btn secondary" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowAdd(false)}>ยกเลิก</button>
                  <button className="ch-btn" style={{ flex: 1, justifyContent: "center", background: "var(--danger)" }}>+ เพิ่มเข้า Blacklist</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════
// 08A — Messaging Hub Desktop (3-pane)
// ══════════════════════════════════════════════════════
const MessagingDesktop = () => {
  const convs = [
    { id: 1, name: "ปัทมา สุขเสริม", pos: "7-Eleven", last: "พรุ่งนี้ 14:00 มาที่สาขาขอนแก่นนะคะ", time: "5 น.", unread: 0, active: true, ch: "LINE" },
    { id: 2, name: "ฉัตรชัย วงศ์ดี", pos: "ปั๊มน้ำมัน", last: "ผมยินดีมาสัมภาษณ์ครับ ขอเลื่อนเป็นบ่ายได้ไหม", time: "30 น.", unread: 2, ch: "LINE" },
    { id: 3, name: "สมหวัง ใจดี", pos: "ผจก.โรงแรม", last: "ขอบคุณค่ะ จะรอการติดต่อกลับ", time: "1 ชม.", unread: 0, ch: "SMS" },
    { id: 4, name: "ประไพ แก้วใส", pos: "แม่บ้าน", last: "ดิฉันสะดวกค่ะ ขอที่อยู่หน่อยนะคะ", time: "2 ชม.", unread: 1, ch: "LINE" },
    { id: 5, name: "นภัส แสงดาว", pos: "7-Eleven", last: "[คุณ] ส่งวันเวลานัดแล้ว", time: "ม.ค.", unread: 0, ch: "LINE" },
  ];
  const thread = [
    { from: "her", at: "เมื่อวาน 17:20", text: "สวัสดีค่ะ ดิฉันส่งใบสมัครพนักงาน 7-Eleven ไปแล้วค่ะ" },
    { from: "me",  at: "เมื่อวาน 17:42", text: "สวัสดีค่ะคุณปัทมา HR Pooil ค่ะ ใบสมัครรับเรียบร้อยแล้วนะคะ" },
    { from: "me",  at: "เมื่อวาน 17:43", text: "AI ประเมินคะแนนค่อนข้างดี อยากเชิญมาสัมภาษณ์ค่ะ สะดวกวันไหน?" },
    { from: "her", at: "เมื่อวาน 19:08", text: "สะดวกพุธ-พฤหัสค่ะ ตอนบ่ายดิฉันยังว่างอยู่" },
    { from: "me",  at: "วันนี้ 09:15", text: "✓ นัดสัมภาษณ์ พ. 24 พ.ค. 14:00 · ปั๊ม Pooil ขอนแก่น 02", isCard: true, type: "interview" },
    { from: "her", at: "5 น.ที่แล้ว", text: "พรุ่งนี้ 14:00 มาที่สาขาขอนแก่นนะคะ" },
  ];
  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form"/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar/>

        {/* 3 pane */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "240px 320px 1fr", minHeight: 0 }}>
          {/* Folders */}
          <div style={{ background: "white", borderRight: "1px solid var(--border)", padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
              <span style={{ width: 32, height: 32, background: "var(--brand-50)", borderRadius: 8, display: "grid", placeItems: "center" }}>
                <Icon name="msg" size={16} color="var(--brand)"/>
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>Inbox</div>
                <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>4 ยังไม่ได้อ่าน</div>
              </div>
            </div>
            <button className="ch-btn" style={{ width: "100%", justifyContent: "center", marginBottom: 14 }}>
              <Icon name="plus" size={13}/> ส่งหลายคนพร้อมกัน
            </button>
            {[
              ["inbox", "ทั้งหมด", 124, true],
              ["unread", "ยังไม่ได้อ่าน", 4],
              ["replies", "ตอบกลับมา", 12],
              ["scheduled", "ส่งตามเวลา", 3],
              ["draft", "ฉบับร่าง", 1],
              ["sent", "ส่งแล้ว", 89],
            ].map(([k, l, n, a]) => (
              <div key={k} style={{
                display: "flex", alignItems: "center", padding: "8px 10px", borderRadius: 8,
                background: a ? "var(--brand-50)" : "transparent", color: a ? "var(--brand)" : "var(--text-2)",
                fontSize: 12.5, fontWeight: a ? 700 : 500, marginBottom: 2, cursor: "pointer",
              }}>
                <span style={{ flex: 1 }}>{l}</span>
                <span style={{ fontSize: 10.5, opacity: .8 }}>{n}</span>
              </div>
            ))}

            <div style={{ marginTop: 18, fontSize: 10.5, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".1em", marginBottom: 6 }}>ช่องทาง</div>
            {[["📘 Facebook", 24], ["💬 LINE OA", 67], ["✉ SMS", 23], ["📧 Email", 10]].map(([l, n]) => (
              <div key={l} style={{ display: "flex", padding: "6px 10px", fontSize: 12, color: "var(--text-2)" }}>
                <span style={{ flex: 1 }}>{l}</span><span style={{ fontSize: 11, color: "var(--text-3)" }}>{n}</span>
              </div>
            ))}

            <div style={{ marginTop: 18, fontSize: 10.5, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".1em", marginBottom: 6 }}>เทมเพลต</div>
            {["เชิญสัมภาษณ์", "ขอเอกสารเพิ่ม", "ไม่ผ่าน + ชวนเก็บ pool", "ผ่าน + ส่ง offer"].map((t) => (
              <div key={t} style={{ display: "flex", padding: "6px 10px", fontSize: 12, color: "var(--text-2)", cursor: "pointer" }}>
                <Icon name="note" size={11} color="var(--text-3)"/>
                <span style={{ marginLeft: 6 }}>{t}</span>
              </div>
            ))}
          </div>

          {/* Conversation list */}
          <div style={{ background: "white", borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--bg-2)", padding: "6px 10px", borderRadius: 8 }}>
                <Icon name="search" size={13} color="var(--text-3)"/>
                <input placeholder="ค้นชื่อ / ข้อความ" style={{ border: 0, outline: 0, background: "transparent", fontSize: 12, fontFamily: "inherit", flex: 1 }}/>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }}>
              {convs.map((c) => (
                <div key={c.id} style={{
                  padding: "12px 14px", borderBottom: "1px solid var(--border)",
                  background: c.active ? "var(--brand-50)" : "white",
                  borderLeft: "3px solid " + (c.active ? "var(--brand)" : "transparent"),
                  cursor: "pointer", display: "flex", gap: 10,
                }}>
                  <div className="rc-avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{c.name.charAt(0)}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                      <span style={{ fontSize: 10, color: "var(--text-3)" }}>{c.time}</span>
                    </div>
                    <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{c.pos} · {c.ch}</div>
                    <div style={{ fontSize: 11.5, color: c.unread > 0 ? "var(--text)" : "var(--text-3)", fontWeight: c.unread > 0 ? 600 : 400, marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.last}</div>
                  </div>
                  {c.unread > 0 && (
                    <span style={{ background: "var(--brand)", color: "white", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999, height: "fit-content" }}>{c.unread}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Thread */}
          <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Thread head */}
            <div style={{ padding: "12px 18px", background: "white", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
              <div className="rc-avatar" style={{ width: 38, height: 38, fontSize: 14 }}>ป</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>ปัทมา สุขเสริม</div>
                  <span className="rc-stage intv" style={{ height: 16, fontSize: 9.5 }}><span className="dot" style={{ width: 4, height: 4 }}/>สัมภาษณ์</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>พนักงาน 7-Eleven · 081-234-5004 · 💬 LINE</div>
              </div>
              <button style={{ padding: "6px 12px", borderRadius: 8, background: "var(--bg-2)", border: 0, fontSize: 12, fontWeight: 600, color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit" }}>ดูใบสมัคร →</button>
              <button style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", border: 0, display: "grid", placeItems: "center" }}><Icon name="phone" size={14} color="var(--text-2)"/></button>
              <button style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", border: 0, display: "grid", placeItems: "center" }}><Icon name="dots" size={14} color="var(--text-2)"/></button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: 18, background: "var(--bg-2)", display: "flex", flexDirection: "column", gap: 10 }}>
              {thread.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.from === "me" ? "flex-end" : "flex-start" }}>
                  <div style={{ maxWidth: "65%", display: "flex", flexDirection: "column", alignItems: m.from === "me" ? "flex-end" : "flex-start" }}>
                    {m.isCard ? (
                      <div style={{ background: "linear-gradient(135deg, #fff7ed, white)", border: "1px solid #fdba74", borderRadius: 12, padding: 12, fontSize: 12, color: "var(--text)" }}>
                        <div style={{ fontSize: 10.5, color: "#b45309", fontWeight: 700 }}>📅 นัดสัมภาษณ์</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginTop: 2 }}>พ. 24 พ.ค. · 14:00</div>
                        <div style={{ fontSize: 11, color: "var(--text-2)" }}>ปั๊ม Pooil สาขาขอนแก่น 02</div>
                      </div>
                    ) : (
                      <div style={{
                        background: m.from === "me" ? "var(--brand)" : "white",
                        color: m.from === "me" ? "white" : "var(--text)",
                        borderRadius: 14,
                        borderBottomRightRadius: m.from === "me" ? 4 : 14,
                        borderBottomLeftRadius: m.from === "me" ? 14 : 4,
                        padding: "9px 13px", fontSize: 13, lineHeight: 1.4,
                      }}>{m.text}</div>
                    )}
                    <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 3, padding: "0 4px" }}>{m.at}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Composer */}
            <div style={{ background: "white", borderTop: "1px solid var(--border)", padding: "10px 18px 14px" }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 8, overflowX: "auto" }}>
                {["📋 ใช้เทมเพลต", "📅 ส่งนัด", "📎 แนบ", "✨ ให้ AI ช่วยร่าง"].map((t) => (
                  <button key={t} style={{ padding: "5px 10px", borderRadius: 999, border: "1px solid var(--border)", background: "var(--bg-2)", fontSize: 11, color: "var(--text-2)", fontWeight: 500, cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>{t}</button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <textarea placeholder="พิมพ์ข้อความ..." defaultValue="โอเคค่ะ! เจอกันพรุ่งนี้นะคะ ☺️" style={{ flex: 1, border: "1px solid var(--border-strong)", borderRadius: 12, padding: "10px 12px", fontFamily: "inherit", fontSize: 13, outline: "none", resize: "none", minHeight: 42, maxHeight: 100 }}/>
                <button className="ch-btn" style={{ height: 42, borderRadius: 12 }}>ส่ง · LINE</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════
// 08B — Messaging Mobile
// ══════════════════════════════════════════════════════
const MessagingMobile = () => {
  const convs = [
    { name: "ปัทมา สุขเสริม", pos: "7-Eleven", last: "พรุ่งนี้ 14:00 มาที่สาขาขอนแก่นนะคะ", time: "5 น.", unread: 0, stage: "intv" },
    { name: "ฉัตรชัย วงศ์ดี", pos: "ปั๊มน้ำมัน", last: "ผมยินดีมาสัมภาษณ์ครับ ขอเลื่อนเป็นบ่ายได้ไหม", time: "30 น.", unread: 2, stage: "screen" },
    { name: "สมหวัง ใจดี", pos: "ผจก.โรงแรม", last: "ขอบคุณค่ะ จะรอการติดต่อกลับ", time: "1 ชม.", unread: 0, stage: "offer" },
    { name: "ประไพ แก้วใส", pos: "แม่บ้าน", last: "ดิฉันสะดวกค่ะ ขอที่อยู่หน่อยนะคะ", time: "2 ชม.", unread: 1, stage: "intv" },
    { name: "นภัส แสงดาว", pos: "7-Eleven", last: "[คุณ] ส่งวันเวลานัดแล้ว", time: "ม.ค.", unread: 0, stage: "new" },
  ];
  const stageLabel = { new: "ใหม่", screen: "คัด", intv: "สัมภาษณ์", offer: "เสนอ" };
  return (
    <>
      <MobileStatusBar/>
      <MobileTop title="ข้อความ" sub="3 ยังไม่ได้อ่าน · 124 conv" back={false} right={
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--brand)", display: "grid", placeItems: "center" }}>
          <Icon name="plus" size={14} color="white"/>
        </div>
      }/>
      <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: "white", borderBottom: "1px solid var(--border)", overflowX: "auto" }}>
        {[["ทั้งหมด", true], ["ยังไม่อ่าน 3"], ["ตอบกลับ 5"], ["LINE"], ["SMS"]].map(([t, a]) => (
          <span key={t} style={{ fontSize: 11, padding: "5px 11px", borderRadius: 999, background: a ? "var(--brand)" : "var(--bg-2)", color: a ? "white" : "var(--text-2)", fontWeight: 600, whiteSpace: "nowrap" }}>{t}</span>
        ))}
      </div>
      <div className="rc-screen-body" style={{ padding: 0, background: "white", gap: 0 }}>
        {convs.map((c, i) => (
          <div key={i} style={{ display: "flex", gap: 10, padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ position: "relative" }}>
              <div className="rc-avatar" style={{ width: 44, height: 44, fontSize: 16 }}>{c.name.charAt(0)}</div>
              {c.unread > 0 && <span style={{ position: "absolute", top: -2, right: -2, background: "var(--danger)", color: "white", fontSize: 9, fontWeight: 700, padding: "1px 5px", borderRadius: 999, border: "2px solid white" }}>{c.unread}</span>}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 13.5, fontWeight: c.unread ? 700 : 600, color: "var(--navy)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.name}</div>
                <span style={{ fontSize: 10, color: c.unread ? "var(--brand)" : "var(--text-3)", fontWeight: c.unread ? 600 : 500 }}>{c.time}</span>
              </div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 1, display: "flex", alignItems: "center", gap: 4 }}>
                <span>{c.pos}</span>
                <span style={{ fontSize: 9, padding: "0 5px", borderRadius: 3, background: "var(--bg-2)", color: "var(--text-3)" }}>{stageLabel[c.stage]}</span>
              </div>
              <div style={{ fontSize: 12, color: c.unread ? "var(--text)" : "var(--text-3)", fontWeight: c.unread ? 500 : 400, marginTop: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.last}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

// ══════════════════════════════════════════════════════
// 09A — Calendar Desktop (week view)
// ══════════════════════════════════════════════════════
const CalendarDesktop = () => {
  const days = ["จ.", "อ.", "พ.", "พฤ.", "ศ.", "ส.", "อา."];
  const dates = [22, 23, 24, 25, 26, 27, 28];
  const hours = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
  const events = [
    { d: 1, h: 1, dur: 1, name: "ฉัตรชัย", pos: "ปั๊ม", c: "#dc2626", bg: "#fee2e2", time: "10:00-11:00" },
    { d: 2, h: 0, dur: 1, name: "จันทร์เพ็ญ", pos: "แม่บ้าน", c: "#b45309", bg: "#fef3c7", time: "09:00-10:00" },
    { d: 2, h: 5, dur: 1.5, name: "ปัทมา สุขเสริม", pos: "7-Eleven", c: "#16a34a", bg: "#dcfce7", time: "14:00-15:30", primary: true },
    { d: 3, h: 1, dur: 1, name: "ภานุพงศ์", pos: "ผจก.โรงแรม", c: "#2563eb", bg: "#dbeafe", time: "10:00-11:00" },
    { d: 4, h: 6, dur: 1, name: "สมชาย", pos: "ปั๊ม", c: "#dc2626", bg: "#fee2e2", time: "15:00-16:00" },
    { d: 0, h: 3, dur: 2, name: "Group sess.", pos: "ปั๊ม 4 คน", c: "#8b5cf6", bg: "#ede9fe", time: "12:00-14:00" },
  ];
  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form"/>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar/>
        <PageHead num="08" pill="ปฏิทินสัมภาษณ์" title="สัมภาษณ์" accent="สัปดาห์นี้" iconName="calendar" iconBg="#ede9fe" iconC="#8b5cf6"
          sub="11 นัด · เห็น conflict ตรวจซ้อน · กรองตาม HR/สาขา"
          right={<>
            <button className="ch-btn secondary"><Icon name="filter" size={13}/> ตัวกรอง</button>
            <button className="ch-btn"><Icon name="plus" size={13}/> นัดใหม่</button>
          </>}
        />

        {/* Week nav */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "12px 28px", background: "white", borderBottom: "1px solid var(--border)" }}>
          <button style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid var(--border)", background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}><Icon name="chevL" size={13}/></button>
          <div style={{ fontSize: 15, fontWeight: 700, color: "var(--navy)" }}>22-28 พ.ค. 69</div>
          <button style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid var(--border)", background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}><Icon name="chevR" size={13}/></button>
          <button style={{ padding: "5px 12px", borderRadius: 8, background: "var(--brand-50)", color: "var(--brand)", border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>วันนี้</button>
          <div style={{ flex: 1 }}/>
          <div style={{ display: "flex", background: "var(--bg-2)", borderRadius: 8, padding: 2 }}>
            {["วัน", "สัปดาห์", "เดือน"].map((v, i) => (
              <button key={v} style={{ padding: "5px 12px", background: i === 1 ? "white" : "transparent", borderRadius: 6, border: 0, fontSize: 11.5, fontWeight: 600, color: i === 1 ? "var(--navy)" : "var(--text-3)", cursor: "pointer", fontFamily: "inherit", boxShadow: i === 1 ? "0 1px 2px rgba(0,0,0,.06)" : "none" }}>{v}</button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 11, color: "var(--text-2)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "#dc2626" }}/>ปั๊ม</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "#16a34a" }}/>7-11</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "#2563eb" }}/>โรงแรม</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 2, background: "#8b5cf6" }}/>Group</span>
          </div>
        </div>

        {/* Calendar grid */}
        <div style={{ padding: 24, background: "var(--bg-2)", flex: 1, overflow: "auto" }}>
          <div className="ch-card" style={{ background: "white" }}>
            {/* Day headers */}
            <div style={{ display: "grid", gridTemplateColumns: "60px repeat(7, 1fr)", borderBottom: "1px solid var(--border)" }}>
              <div/>
              {days.map((d, i) => (
                <div key={d} style={{
                  padding: "12px 8px", textAlign: "center",
                  background: i === 2 ? "var(--brand-50)" : "transparent",
                  borderLeft: "1px solid var(--border)",
                }}>
                  <div style={{ fontSize: 11, color: "var(--text-3)", textTransform: "uppercase" }}>{d}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: i === 2 ? "var(--brand)" : "var(--navy)", fontFamily: "var(--f-display)", lineHeight: 1.2 }}>{dates[i]}</div>
                  <div style={{ fontSize: 9.5, color: "var(--text-3)", marginTop: 2 }}>{[1, 2, 3, 2, 2, 0, 1][i]} นัด</div>
                </div>
              ))}
            </div>

            {/* Hour rows */}
            {hours.map((h, hi) => (
              <div key={h} style={{ display: "grid", gridTemplateColumns: "60px repeat(7, 1fr)", borderBottom: "1px solid var(--border)", minHeight: 56, position: "relative" }}>
                <div style={{ fontSize: 10, color: "var(--text-3)", padding: "4px 8px 0", textAlign: "right" }}>{h}</div>
                {days.map((_, di) => (
                  <div key={di} style={{ borderLeft: "1px solid var(--border)", position: "relative" }}/>
                ))}
                {/* Events for this row */}
                {events.filter((e) => e.h === hi).map((e, ei) => {
                  const col = e.d + 2; // 1 for time col, +1 for 1-index
                  return (
                    <div key={ei} style={{
                      position: "absolute", top: 4, left: `calc(60px + ${e.d} * (100% - 60px) / 7 + 4px)`,
                      width: `calc((100% - 60px) / 7 - 8px)`, height: 56 * e.dur - 8,
                      background: e.bg, border: "1.5px solid " + e.c, borderLeft: "4px solid " + e.c,
                      borderRadius: 8, padding: "5px 8px", overflow: "hidden",
                      boxShadow: e.primary ? "0 4px 12px rgba(22,163,74,.2)" : "none",
                      zIndex: e.primary ? 2 : 1,
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: e.c, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.name}</div>
                      <div style={{ fontSize: 10, color: "var(--text-2)" }}>{e.pos}</div>
                      <div style={{ fontSize: 9.5, color: "var(--text-3)", marginTop: 2 }}>{e.time}</div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════
// 09B — Calendar Mobile (today)
// ══════════════════════════════════════════════════════
const CalendarMobile = () => {
  const dates = [["จ.","22",1],["อ.","23",2],["พ.","24",3,true],["พฤ.","25",2],["ศ.","26",2],["ส.","27",0],["อา.","28",1]];
  const events = [
    { time: "09:00", end: "10:00", name: "จันทร์เพ็ญ ใจดี", pos: "แม่บ้าน", c: "#b45309", bg: "#fef3c7", branch: "โรงแรม นครราชสีมา", first: true },
    { time: "14:00", end: "15:30", name: "ปัทมา สุขเสริม", pos: "7-Eleven", c: "#16a34a", bg: "#dcfce7", branch: "ปั๊ม Pooil ขอนแก่น 02", primary: true },
    { time: "16:00", end: "17:00", name: "ภานุพงศ์ มั่นคง", pos: "ผจก.โรงแรม", c: "#2563eb", bg: "#dbeafe", branch: "วิดีโอคอล Zoom" },
  ];
  return (
    <>
      <MobileStatusBar/>
      <MobileTop title="ปฏิทินสัมภาษณ์" sub="3 นัดวันนี้" back={false} right={
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--brand)", display: "grid", placeItems: "center" }}>
          <Icon name="plus" size={14} color="white"/>
        </div>
      }/>
      {/* Week strip */}
      <div style={{ display: "flex", padding: "12px 10px", background: "white", borderBottom: "1px solid var(--border)", gap: 6 }}>
        {dates.map(([d, n, c, sel]) => (
          <div key={n} style={{
            flex: 1, padding: "8px 0", borderRadius: 10, textAlign: "center",
            background: sel ? "var(--brand)" : "transparent",
            color: sel ? "white" : "var(--text)",
          }}>
            <div style={{ fontSize: 9.5, opacity: .8 }}>{d}</div>
            <div style={{ fontSize: 15, fontWeight: 700, fontFamily: "var(--f-display)", marginTop: 2 }}>{n}</div>
            {c > 0 && <div style={{ width: 4, height: 4, borderRadius: 999, background: sel ? "white" : "var(--brand)", margin: "3px auto 0" }}/>}
          </div>
        ))}
      </div>
      <div style={{ padding: "10px 16px", background: "var(--brand-50)", display: "flex", alignItems: "center", gap: 8 }}>
        <Icon name="calendar" size={14} color="var(--brand)"/>
        <div style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600 }}>พุธ · 24 พ.ค. 69 · <b>3 นัด</b></div>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 10, color: "var(--text-3)" }}>วันนี้</span>
      </div>
      <div className="rc-screen-body" style={{ padding: 14, gap: 10, background: "var(--bg-2)" }}>
        {events.map((e, i) => (
          <div key={i} style={{ background: "white", borderRadius: 12, padding: 0, overflow: "hidden", position: "relative", border: e.primary ? "1.5px solid " + e.c : "1px solid var(--border)" }}>
            {e.primary && <div style={{ position: "absolute", top: -8, right: 12, background: "#16a34a", color: "white", fontSize: 9.5, fontWeight: 700, padding: "2px 8px", borderRadius: 999 }}>กำลังถึง</div>}
            <div style={{ display: "flex", padding: 14, gap: 14 }}>
              <div style={{ width: 50, textAlign: "center" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: e.c, fontFamily: "var(--f-display)", lineHeight: 1.1 }}>{e.time}</div>
                <div style={{ fontSize: 9, color: "var(--text-3)", marginTop: 2 }}>{e.end}</div>
              </div>
              <div style={{ width: 1, background: "var(--border)" }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ background: e.bg, color: e.c, fontSize: 9.5, padding: "1px 6px", borderRadius: 4, fontWeight: 600 }}>{e.pos}</span>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginTop: 4 }}>{e.name}</div>
                <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>📍 {e.branch}</div>
              </div>
            </div>
            {e.primary && (
              <div style={{ display: "flex", gap: 0, borderTop: "1px solid var(--border)" }}>
                <button style={{ flex: 1, padding: "10px 0", background: "white", border: 0, fontSize: 12, fontWeight: 600, color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit", borderRight: "1px solid var(--border)" }}>
                  📞 โทรหา
                </button>
                <button style={{ flex: 1, padding: "10px 0", background: e.c, border: 0, fontSize: 12, fontWeight: 700, color: "white", cursor: "pointer", fontFamily: "inherit" }}>
                  ▶ เริ่มสัมภาษณ์
                </button>
              </div>
            )}
          </div>
        ))}
        <div style={{ background: "white", borderRadius: 12, padding: 14, border: "1px dashed var(--border-strong)", textAlign: "center", color: "var(--text-3)", fontSize: 12 }}>
          + เพิ่มนัดใหม่
        </div>
      </div>
    </>
  );
};

// ══════════════════════════════════════════════════════
// 09C — Interview Scorecard (mobile, during interview)
// ══════════════════════════════════════════════════════
const InterviewScorecard = () => {
  const scores = [
    ["บุคลิก / ทัศนคติ",  4, "ยิ้มแย้ม สุภาพ ดูตั้งใจ"],
    ["ทักษะตามตำแหน่ง",  3, "คิดเลขดี · ยังไม่เคยใช้ POS"],
    ["ภาษา / สื่อสาร",   5, "พูดชัด · เข้าใจคำถาม"],
    ["ความน่าเชื่อถือ",  4, "ตอบ Q3-Q5 (สถานการณ์) ดีมาก"],
    ["ความพร้อมเริ่มงาน", 5, "พร้อมเริ่มทันที"],
  ];
  return (
    <>
      <MobileStatusBar dark/>
      <div style={{ background: "linear-gradient(135deg, #1e3aff, #0b1850)", color: "white", padding: "12px 16px 18px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: "rgba(255,255,255,.15)", display: "grid", placeItems: "center" }}>
            <Icon name="chevL" size={16}/>
          </div>
          <div style={{ flex: 1, fontSize: 11, opacity: .8 }}>📍 ปั๊ม Pooil ขอนแก่น 02 · 14:00</div>
          <span style={{ background: "#86efac", color: "#14532d", padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>● กำลังบันทึก</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
          <div className="rc-avatar" style={{ width: 44, height: 44, fontSize: 16, background: "rgba(255,255,255,.2)" }}>ป</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700 }}>ปัทมา สุขเสริม</div>
            <div style={{ fontSize: 11, opacity: .85 }}>พนักงาน 7-Eleven · AI 87</div>
          </div>
          <ScoreRing value={84} size={48} stroke={4} color="#86efac"/>
        </div>
      </div>

      <div className="rc-screen-body" style={{ padding: 14, gap: 12, background: "var(--bg-2)" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>ให้คะแนน 5 มิติ</div>
        {scores.map(([l, v, note], i) => (
          <div key={i} style={{ background: "white", borderRadius: 12, padding: 12 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", flex: 1 }}>{l}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: "var(--brand)", fontFamily: "var(--f-display)" }}>{v}/5</div>
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[1,2,3,4,5].map((n) => (
                <button key={n} style={{
                  flex: 1, height: 32, borderRadius: 6, border: 0, cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 700,
                  background: n <= v ? "var(--brand)" : "var(--bg-2)",
                  color: n <= v ? "white" : "var(--text-3)",
                }}>{n}</button>
              ))}
            </div>
            <input placeholder="โน้ตสั้นๆ" defaultValue={note} style={{ width: "100%", border: 0, borderBottom: "1px solid var(--border)", padding: "6px 0", fontFamily: "inherit", fontSize: 11.5, color: "var(--text-2)", outline: "none", marginTop: 8, background: "transparent" }}/>
          </div>
        ))}

        <div style={{ background: "white", borderRadius: 12, padding: 12 }}>
          <div className="rc-label" style={{ marginBottom: 8 }}>คำแนะนำของคุณ</div>
          <div className="rc-radio-row">
            <button>ไม่รับ</button>
            <button className="selected" style={{ borderColor: "#16a34a", background: "#dcfce7", color: "#166534" }}>✓ รับเข้า</button>
            <button>ดูเพิ่ม</button>
          </div>
        </div>

        <div style={{ background: "white", borderRadius: 12, padding: 12 }}>
          <div className="rc-label">โน้ตเพิ่มเติม (เสียง/ข้อความ)</div>
          <textarea className="rc-input" style={{ minHeight: 70, resize: "none" }} placeholder="เขียนสิ่งที่อยากจำได้ ..."/>
          <button style={{ marginTop: 8, width: "100%", padding: "10px 0", borderRadius: 10, background: "var(--bg-2)", border: 0, fontSize: 12, fontWeight: 600, color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            🎤 อัดเสียงโน้ต (45 วิ)
          </button>
        </div>
      </div>
      <div className="rc-screen-foot" style={{ display: "flex", gap: 8 }}>
        <button style={{ width: 44, height: 48, borderRadius: 12, border: "1px solid var(--border-strong)", background: "white", display: "grid", placeItems: "center" }}>
          <Icon name="note" size={16} color="var(--text-2)"/>
        </button>
        <button className="rc-cta" style={{ flex: 1 }}>บันทึก & แนะนำให้ผ่าน →</button>
      </div>
    </>
  );
};

Object.assign(window, { MyApplicationsList, MyApplicationDetail, BlacklistDesktop, MessagingDesktop, MessagingMobile, CalendarDesktop, CalendarMobile, InterviewScorecard });
