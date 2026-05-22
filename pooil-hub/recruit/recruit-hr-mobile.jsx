// Recruit Redesign — HR mobile flow
// 9 screens designed for HR to manage recruitment from their phone

const { useState: useStateHR } = React;

// ─────────────────────────────────────────────────────────────────────
// Compact mobile chrome shared
// ─────────────────────────────────────────────────────────────────────
const HRStatusBar = ({ dark = false }) => (
  <div className="rc-phone-statusbar" style={{ background: dark ? "#0b1850" : "white", color: dark ? "white" : undefined }}>
    <span>9:41</span>
    <span className="right">📶 ●●●● 100%</span>
  </div>
);

const HRTopBar = ({ title, sub, back = true, right }) => (
  <div style={{ background: "white", borderBottom: "1px solid var(--border)", padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
    {back && (
      <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
        <Icon name="chevL" size={16} color="var(--text-2)"/>
      </div>
    )}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", lineHeight: 1.1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</div>
      {sub && <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>{sub}</div>}
    </div>
    {right}
  </div>
);

// Bottom tab bar
const HRTabBar = ({ active = "home" }) => {
  const tabs = [
    ["home", "home", "หน้าหลัก"],
    ["jobs", "form", "ประกาศ"],
    ["apps", "users", "ใบสมัคร"],
    ["msg", "msg", "ข้อความ"],
    ["me", "settings", "ฉัน"],
  ];
  return (
    <div style={{
      borderTop: "1px solid var(--border)", background: "white",
      display: "flex", paddingBottom: 14, paddingTop: 6,
    }}>
      {tabs.map(([k, icon, label]) => (
        <div key={k} style={{
          flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
          color: active === k ? "var(--brand)" : "var(--text-3)", position: "relative",
        }}>
          <Icon name={icon} size={20}/>
          <div style={{ fontSize: 10, fontWeight: active === k ? 700 : 500 }}>{label}</div>
          {k === "apps" && (
            <span style={{ position: "absolute", top: -2, right: "18%", background: "var(--danger)", color: "white", fontSize: 9, padding: "1px 4px", borderRadius: 999, fontWeight: 700 }}>15</span>
          )}
        </div>
      ))}
    </div>
  );
};

// Mini funnel for HR mobile (smaller)
const MiniFunnelHR = ({ apply, screen, intv, offer, hired }) => {
  const total = Math.max(apply, 1);
  return (
    <div className="rc-funnel" style={{ height: 5 }}>
      <div style={{ width: `${(hired/total)*100}%`, background: "#16a34a" }} />
      <div style={{ width: `${(offer/total)*100}%`, background: "#8b5cf6" }} />
      <div style={{ width: `${(intv/total)*100}%`, background: "#f97316" }} />
      <div style={{ width: `${(screen/total)*100}%`, background: "#f5b800" }} />
      <div style={{ width: `${((apply - screen - intv - offer - hired)/total)*100}%`, background: "#1e3aff" }} />
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// HR-01 — Home / Today
// ─────────────────────────────────────────────────────────────────────
const HR1Home = () => (
  <>
    <HRStatusBar dark />
    {/* Hero */}
    <div style={{ background: "linear-gradient(160deg, #0b1850 0%, #1e3aff 100%)", color: "white", padding: "16px 18px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="rc-avatar" style={{ width: 36, height: 36, fontSize: 13, background: "rgba(255,255,255,.2)" }}>P</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity: .75 }}>สวัสดีตอนเช้า</div>
          <div style={{ fontSize: 14, fontWeight: 700 }}>คุณพีท · HR</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: 999, background: "rgba(255,255,255,.12)", display: "grid", placeItems: "center", position: "relative" }}>
          <Icon name="bell" size={17}/>
          <span style={{ position: "absolute", top: 6, right: 6, width: 8, height: 8, borderRadius: 999, background: "#ef4444", border: "2px solid #1e3aff" }}/>
        </div>
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 16, lineHeight: 1.2 }}>
        วันนี้มี <span style={{ color: "#ffd866" }}>15 ใบสมัครใหม่</span><br/>+ <span style={{ color: "#86efac" }}>3 สัมภาษณ์</span> ที่ต้องเตรียม
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
        <button style={{ flex: 1, background: "white", color: "var(--navy)", border: 0, borderRadius: 10, padding: "10px 12px", fontSize: 12, fontWeight: 700, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Icon name="bolt" size={13}/> Triage ใหม่
        </button>
        <button style={{ flex: 1, background: "rgba(255,255,255,.15)", color: "white", border: 0, borderRadius: 10, padding: "10px 12px", fontSize: 12, fontWeight: 700, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Icon name="plus" size={13}/> ประกาศใหม่
        </button>
      </div>
    </div>

    {/* Content */}
    <div className="rc-screen-body" style={{ gap: 14, paddingTop: 14, marginTop: -16, background: "var(--bg-2)", borderTopLeftRadius: 18, borderTopRightRadius: 18 }}>
      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6 }}>
        {[
          ["15", "ใหม่", "var(--danger)"],
          ["23", "คัด", "#f5b800"],
          ["8", "สัมภาษณ์", "#f97316"],
          ["3", "เสนอ", "#8b5cf6"],
        ].map(([n, l, c]) => (
          <div key={l} style={{ background: "white", borderRadius: 10, padding: "10px 8px", textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{n}</div>
            <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Action feed */}
      <div style={{ background: "white", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: "12px 14px 6px", display: "flex", alignItems: "center" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>วันนี้ต้องทำ</div>
          <div style={{ flex: 1 }}/>
          <span style={{ fontSize: 10, color: "var(--brand)", fontWeight: 600 }}>ดูทั้งหมด</span>
        </div>
        {[
          ["🔴", "ปัทมา สุขเสริม", "AI ให้ 87 — น่าคุยด่วน", "5 น."],
          ["🟡", "นัดสัมภาษณ์ ฉัตรชัย", "วันนี้ 14:00 ที่ปั๊มขอนแก่น", "ใน 4 ชม."],
          ["🔵", "ส่ง LINE ผู้ผ่านสัมภาษณ์ 3 คน", "พรุ่งนี้นัดเริ่มงาน", "ยังไม่ส่ง"],
          ["🟢", "ประกาศ 'พนักงานปั๊ม' ใกล้ปิด", "เหลือ 2 วัน", "ดู"],
        ].map(([e, t, sub, time], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderTop: "1px solid var(--border)" }}>
            <span style={{ fontSize: 14 }}>{e}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)", lineHeight: 1.2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t}</div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sub}</div>
            </div>
            <span style={{ fontSize: 10, color: "var(--text-3)", flexShrink: 0 }}>{time}</span>
          </div>
        ))}
      </div>

      {/* Pipeline at a glance */}
      <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>Pipeline สัปดาห์นี้</div>
          <div style={{ flex: 1 }}/>
          <span style={{ fontSize: 10, color: "var(--text-3)" }}>เทียบสัปดาห์ก่อน</span>
        </div>
        <MiniFunnelHR apply={108} screen={36} intv={11} offer={3} hired={1}/>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, color: "var(--text-2)" }}>
          <span><b style={{ color: "var(--navy)" }}>108</b> สมัคร <span style={{ color: "#16a34a", fontSize: 9 }}>↑42%</span></span>
          <span>คัด <b>36</b></span>
          <span>สัมภาษณ์ <b>11</b></span>
          <span>รับ <b style={{ color: "#16a34a" }}>1</b></span>
        </div>
      </div>
    </div>
    <HRTabBar active="home"/>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-02 — Notifications
// ─────────────────────────────────────────────────────────────────────
const HR2Notifications = () => (
  <>
    <HRStatusBar/>
    <HRTopBar title="การแจ้งเตือน" sub="17 รายการใหม่" right={
      <span style={{ fontSize: 11, color: "var(--brand)", fontWeight: 600 }}>อ่านแล้ว</span>
    }/>
    <div className="rc-screen-body" style={{ gap: 0, padding: 0, background: "white" }}>
      {/* Tab filter */}
      <div style={{ display: "flex", gap: 6, padding: "10px 14px", borderBottom: "1px solid var(--border)", overflowX: "auto" }}>
        {[["ทั้งหมด", 17, true], ["ใบสมัครใหม่", 15, false], ["ตอบกลับ", 2, false], ["ระบบ", 0, false]].map(([t, n, a]) => (
          <span key={t} style={{
            fontSize: 11, padding: "5px 11px", borderRadius: 999, whiteSpace: "nowrap",
            background: a ? "var(--brand)" : "var(--bg-2)",
            color: a ? "white" : "var(--text-2)", fontWeight: 600,
          }}>
            {t} {n > 0 && <span style={{ marginLeft: 2, opacity: .8 }}>· {n}</span>}
          </span>
        ))}
      </div>

      {/* Today */}
      <div style={{ padding: "8px 16px", fontSize: 10, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".05em", background: "var(--bg-2)" }}>วันนี้</div>
      {[
        { e: "✨", c: "var(--brand)", title: "AI ประเมินใบสมัครใหม่ 5 คน", sub: "ปัทมา 87 · สมหวัง 91 · ประไพ 72 + 2", time: "5 น.", unread: true },
        { e: "📥", c: "var(--danger)", title: "ปัทมา สุขเสริม สมัครพนักงาน 7-Eleven", sub: "อายุ 19 · ยังไม่มีประสบการณ์", time: "14 น.", unread: true },
        { e: "💬", c: "#16a34a", title: "ฉัตรชัย ตอบกลับ LINE", sub: "ยินดีมาสัมภาษณ์วันพรุ่งนี้ 14:00", time: "1 ชม.", unread: true },
        { e: "🔔", c: "#f97316", title: "นัดสัมภาษณ์ในอีก 4 ชม.", sub: "ฉัตรชัย · ปั๊มขอนแก่น 02", time: "10:00", unread: false },
      ].map((n, i) => (
        <div key={i} style={{
          display: "flex", gap: 10, padding: "12px 16px",
          borderBottom: "1px solid var(--border)",
          background: n.unread ? "#f8faff" : "transparent", position: "relative",
        }}>
          {n.unread && <span style={{ position: "absolute", left: 6, top: "50%", width: 4, height: 22, borderRadius: 4, background: "var(--brand)", marginTop: -11 }}/>}
          <span style={{ width: 34, height: 34, borderRadius: 999, background: "var(--bg-2)", display: "grid", placeItems: "center", fontSize: 15, flexShrink: 0 }}>{n.e}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: n.unread ? 700 : 500, color: "var(--navy)", lineHeight: 1.3 }}>{n.title}</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{n.sub}</div>
          </div>
          <span style={{ fontSize: 10, color: "var(--text-3)", flexShrink: 0 }}>{n.time}</span>
        </div>
      ))}

      <div style={{ padding: "8px 16px", fontSize: 10, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".05em", background: "var(--bg-2)" }}>เมื่อวาน</div>
      {[
        { e: "📥", title: "สมหวัง ใจดี สมัครผู้จัดการโรงแรม", sub: "AI 91 · 5 ปีประสบการณ์", time: "ม.ค." },
        { e: "📊", title: "รายงานสัปดาห์ที่ผ่านมา", sub: "108 ใบสมัคร · conversion 12%", time: "9:00" },
      ].map((n, i) => (
        <div key={i} style={{ display: "flex", gap: 10, padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
          <span style={{ width: 34, height: 34, borderRadius: 999, background: "var(--bg-2)", display: "grid", placeItems: "center", fontSize: 15, flexShrink: 0 }}>{n.e}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--text-2)", lineHeight: 1.3 }}>{n.title}</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{n.sub}</div>
          </div>
          <span style={{ fontSize: 10, color: "var(--text-3)", flexShrink: 0 }}>{n.time}</span>
        </div>
      ))}
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-03 — Postings list (mobile)
// ─────────────────────────────────────────────────────────────────────
const HR3Postings = () => {
  const postings = [
    { title: "พนักงานปั๊มน้ำมัน", icon: "fuel", c: "#dc2626", bg: "#fee2e2", apply: 47, screen: 12, intv: 6, offer: 2, hired: 1, newN: 8, days: 8, urgent: true },
    { title: "พนักงาน 7-Eleven", icon: "store", c: "#16a34a", bg: "#dcfce7", apply: 31, screen: 8, intv: 3, offer: 1, hired: 0, newN: 3, days: 14 },
    { title: "ผู้จัดการโรงแรม", icon: "building", c: "#2563eb", bg: "#dbeafe", apply: 18, screen: 11, intv: 4, offer: 1, hired: 0, newN: 0, days: 21 },
    { title: "แม่บ้าน Housekeeper", icon: "users", c: "#b45309", bg: "#fef3c7", apply: 12, screen: 5, intv: 2, offer: 0, hired: 0, newN: 4, days: 5 },
  ];
  return (
    <>
      <HRStatusBar/>
      <HRTopBar title="ประกาศของฉัน" sub="4 เปิดรับ · 1 ฉบับร่าง" back={false} right={
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--brand)", color: "white", display: "grid", placeItems: "center" }}>
          <Icon name="plus" size={16}/>
        </div>
      }/>
      <div style={{ display: "flex", gap: 6, padding: "10px 14px", background: "white", borderBottom: "1px solid var(--border)", overflowX: "auto" }}>
        {[["ทั้งหมด", true], ["เปิดรับ", false], ["ฉบับร่าง", false], ["ปิดรับ", false]].map(([t, a]) => (
          <span key={t} style={{ fontSize: 11, padding: "5px 11px", borderRadius: 999, background: a ? "var(--brand)" : "var(--bg-2)", color: a ? "white" : "var(--text-2)", fontWeight: 600, whiteSpace: "nowrap" }}>{t}</span>
        ))}
      </div>
      <div className="rc-screen-body" style={{ gap: 10, padding: 14, background: "var(--bg-2)" }}>
        {postings.map((p, i) => (
          <div key={i} style={{ background: "white", borderRadius: 12, padding: 14, border: p.urgent ? "1px solid #f5b800" : "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <span style={{ width: 36, height: 36, background: p.bg, borderRadius: 8, display: "grid", placeItems: "center", flexShrink: 0 }}>
                <Icon name={p.icon} size={18} color={p.c}/>
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>{p.title}</div>
                <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}>
                  <span className="rc-stage hired" style={{ height: 14, fontSize: 9, padding: "0 6px" }}><span className="dot" style={{ width: 4, height: 4 }}/>เปิดรับ</span>
                  <span>· เปิดมา {p.days} วัน</span>
                  {p.urgent && <span style={{ background: "#fef3c7", color: "#b45309", fontSize: 9, padding: "0 5px", borderRadius: 4, fontWeight: 700 }}>🔥 ด่วน</span>}
                </div>
              </div>
              {p.newN > 0 && (
                <span style={{ background: "var(--danger)", color: "white", fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999, flexShrink: 0 }}>{p.newN} ใหม่</span>
              )}
            </div>
            <div style={{ marginTop: 12 }}>
              <MiniFunnelHR apply={p.apply} screen={p.screen} intv={p.intv} offer={p.offer} hired={p.hired}/>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10, color: "var(--text-2)" }}>
                <span><b style={{ color: "var(--navy)" }}>{p.apply}</b> สมัคร</span>
                <span>คัด <b>{p.screen}</b></span>
                <span>สัมภาษณ์ <b>{p.intv}</b></span>
                <span>รับ <b style={{ color: "#16a34a" }}>{p.hired}</b></span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 6, marginTop: 10, paddingTop: 10, borderTop: "1px dashed var(--border)" }}>
              <button style={{ flex: 1, padding: "8px 0", borderRadius: 8, border: "1px solid var(--border)", background: "white", fontSize: 11.5, fontWeight: 600, color: "var(--text-2)", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                <Icon name="link" size={12}/> แชร์
              </button>
              <button style={{ flex: 1.4, padding: "8px 0", borderRadius: 8, border: 0, background: "var(--brand-50)", color: "var(--brand)", fontSize: 11.5, fontWeight: 700, fontFamily: "inherit" }}>
                ดู {p.apply} ใบสมัคร →
              </button>
            </div>
          </div>
        ))}
      </div>
      <HRTabBar active="jobs"/>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────
// HR-04 — Posting detail + applicants list
// ─────────────────────────────────────────────────────────────────────
const HR4PostingDetail = () => (
  <>
    <HRStatusBar/>
    <HRTopBar title="พนักงานปั๊มน้ำมัน" sub="47 ใบสมัคร · เปิดมา 8 วัน" right={
      <div style={{ display: "flex", gap: 6 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
          <Icon name="link" size={14} color="var(--text-2)"/>
        </div>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
          <Icon name="dots" size={14} color="var(--text-2)"/>
        </div>
      </div>
    }/>

    {/* Funnel */}
    <div style={{ background: "white", padding: "14px 16px 16px", borderBottom: "1px solid var(--border)" }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>Pipeline</div>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 10, color: "#16a34a", fontWeight: 600 }}>↑ 42% สัปดาห์นี้</span>
      </div>
      <MiniFunnelHR apply={47} screen={12} intv={6} offer={2} hired={1}/>
      <div style={{ display: "flex", gap: 8, marginTop: 12, overflowX: "auto" }}>
        {[
          ["ใหม่", 8, "var(--danger)", true],
          ["คัด", 12, "#f5b800"],
          ["สัมภาษณ์", 6, "#f97316"],
          ["เสนอ", 2, "#8b5cf6"],
          ["รับ", 1, "#16a34a"],
          ["ไม่ผ่าน", 18, "var(--text-3)"],
        ].map(([l, n, c, a]) => (
          <div key={l} style={{
            padding: "8px 12px", borderRadius: 10, background: a ? "#fee2e2" : "var(--bg-2)",
            border: a ? "1.5px solid var(--danger)" : "1px solid transparent",
            display: "flex", flexDirection: "column", alignItems: "center", minWidth: 56, flexShrink: 0,
          }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{n}</div>
            <div style={{ fontSize: 9.5, color: "var(--text-3)", marginTop: 2 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Quick triage */}
    <div style={{
      background: "linear-gradient(135deg, #1e3aff, #0b1850)", color: "white",
      margin: "12px 14px 0", borderRadius: 12, padding: "12px 14px",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <span style={{ fontSize: 22 }}>⚡</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>มีใบสมัครใหม่ 8 ใบ</div>
        <div style={{ fontSize: 10.5, opacity: .8 }}>ใช้ swipe ดูเร็วๆ ภายใน 2 นาที</div>
      </div>
      <span style={{ background: "white", color: "var(--brand)", padding: "5px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>เริ่ม →</span>
    </div>

    {/* Applicants list */}
    <div className="rc-screen-body" style={{ padding: "12px 14px", gap: 8, background: "var(--bg-2)" }}>
      <div style={{ fontSize: 11, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".05em" }}>ใหม่ (8)</div>
      {[
        ["ป", "ปัทมา สุขเสริม", 87, "19 · หญิง · ยังไม่เคย", "var(--ok)"],
        ["ส", "สมชาย ใจดี", 76, "26 · ชาย · 2 ปี", "var(--ok)"],
        ["น", "นภัส แสงดาว", 68, "22 · หญิง · 1 ปี", "#f5b800"],
        ["ว", "วิภา เพ็ชรงาม", 54, "31 · หญิง · ยังไม่เคย", "#f5b800"],
      ].map(([letter, name, score, sub, c], i) => (
        <div key={i} style={{ background: "white", borderRadius: 10, padding: "10px 12px", display: "flex", gap: 10, alignItems: "center" }}>
          <div className="rc-avatar" style={{ width: 36, height: 36, fontSize: 14 }}>{letter}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{name}</div>
            <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{sub}</div>
          </div>
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{score}</div>
            <div style={{ fontSize: 9, color: "var(--text-3)" }}>AI</div>
          </div>
          <Icon name="chevR" size={14} color="var(--text-3)"/>
        </div>
      ))}
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-05 — Triage / swipe card
// ─────────────────────────────────────────────────────────────────────
const HR5Triage = () => (
  <>
    <HRStatusBar dark/>
    <div style={{ background: "#0b1850", color: "white", padding: "10px 16px", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 32, height: 32, borderRadius: 999, background: "rgba(255,255,255,.1)", display: "grid", placeItems: "center" }}>
        <Icon name="x" size={14}/>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 11, opacity: .7 }}>Triage · พนักงานปั๊ม</div>
        <div style={{ fontSize: 13, fontWeight: 700 }}>3 / 8 คน</div>
      </div>
      <div style={{ height: 4, flex: 2, background: "rgba(255,255,255,.15)", borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: "37%", height: "100%", background: "#86efac" }}/>
      </div>
    </div>

    {/* Card stack */}
    <div style={{ flex: 1, background: "#0b1850", position: "relative", padding: "16px 14px", overflow: "hidden" }}>
      {/* Back card peek */}
      <div style={{
        position: "absolute", top: 22, left: 24, right: 24,
        background: "white", borderRadius: 16, height: 80, opacity: .4,
        transform: "scale(.95)",
      }}/>
      {/* Main card */}
      <div style={{
        background: "white", borderRadius: 16, padding: 18,
        boxShadow: "0 20px 50px rgba(0,0,0,.3)", position: "relative",
        transform: "rotate(-2deg)",
      }}>
        {/* Swipe hint overlay */}
        <div style={{
          position: "absolute", top: 16, left: 16,
          padding: "4px 12px", border: "2.5px solid #16a34a",
          borderRadius: 8, color: "#16a34a", fontWeight: 800, fontSize: 14,
          transform: "rotate(-12deg)", opacity: .12,
        }}>ผ่าน</div>

        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14 }}>
          <div className="rc-avatar" style={{ width: 60, height: 60, fontSize: 22 }}>ป</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: "var(--navy)" }}>ปัทมา สุขเสริม</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>19 ปี · หญิง · นครราชสีมา</div>
          </div>
          <ScoreRing value={87} size={52} stroke={5}/>
        </div>

        <div style={{ padding: "10px 12px", background: "var(--brand-50)", borderRadius: 10, fontSize: 11, color: "var(--text-2)", lineHeight: 1.5, marginBottom: 12 }}>
          <b style={{ color: "var(--brand)" }}>AI สรุป:</b> ทัศนคติดี · ตอบ IQ ครบ 5/5 ·
          เคยช่วยร้านชำของครอบครัว · ไม่มีประสบการณ์ทำงานเต็มเวลา
        </div>

        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 10.5, color: "var(--text-3)", marginBottom: 4 }}>ทักษะที่เลือก</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
            {["ยิ้มแย้ม", "พิมพ์เร็ว", "LINE", "TikTok"].map((s) => (
              <span key={s} style={{ background: "var(--bg-2)", padding: "3px 9px", borderRadius: 999, fontSize: 10.5, color: "var(--text-2)" }}>{s}</span>
            ))}
          </div>
        </div>

        <div style={{ paddingTop: 10, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--text-3)" }}>
          <span>📞 081-234-5004</span>
          <span style={{ color: "var(--brand)", fontWeight: 600 }}>ดูเต็ม →</span>
        </div>
      </div>

      {/* Hint */}
      <div style={{ textAlign: "center", marginTop: 22, fontSize: 11, color: "rgba(255,255,255,.7)" }}>
        ← ปัดซ้าย = ไม่ผ่าน &nbsp;·&nbsp; ปัดขวา = ผ่าน →
      </div>
    </div>

    {/* Bottom actions */}
    <div style={{ background: "#0b1850", padding: "16px 24px 22px", display: "flex", justifyContent: "space-around", alignItems: "center", gap: 12 }}>
      <button style={{ width: 54, height: 54, borderRadius: 999, background: "rgba(255,255,255,.12)", border: 0, color: "#ef4444", fontSize: 22, fontWeight: 700, cursor: "pointer" }}>
        ✗
      </button>
      <button style={{ width: 44, height: 44, borderRadius: 999, background: "rgba(255,255,255,.12)", border: 0, color: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
        <Icon name="note" size={18}/>
      </button>
      <button style={{ width: 44, height: 44, borderRadius: 999, background: "rgba(255,255,255,.12)", border: 0, color: "#f5b800", display: "grid", placeItems: "center", cursor: "pointer" }}>
        <span style={{ fontSize: 18 }}>⭐</span>
      </button>
      <button style={{ width: 54, height: 54, borderRadius: 999, background: "#16a34a", border: 0, color: "white", fontSize: 22, fontWeight: 700, cursor: "pointer" }}>
        ✓
      </button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-06 — Applicant detail (mobile)
// ─────────────────────────────────────────────────────────────────────
const HR6Applicant = () => {
  const [tab, setTab] = useStateHR("iq");
  return (
    <>
      <HRStatusBar/>
      <HRTopBar title="ปัทมา สุขเสริม" sub="#575948 · พนักงาน 7-Eleven" right={
        <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
          <Icon name="dots" size={14}/>
        </div>
      }/>

      {/* Hero */}
      <div style={{ padding: "14px 16px", background: "white", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div className="rc-avatar" style={{ width: 56, height: 56, fontSize: 22 }}>ป</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span className="rc-stage new" style={{ height: 16, fontSize: 9.5 }}><span className="dot" style={{ width: 4, height: 4 }}/>ใหม่</span>
              <span style={{ fontSize: 10, color: "var(--text-3)" }}>2 ชม.</span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2 }}>
              19 · หญิง · นครราชสีมา
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>📞 081-234-5004</div>
          </div>
          <ScoreRing value={87} size={56} stroke={5}/>
        </div>

        {/* Quick actions */}
        <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
          {[
            ["phone", "โทร", "var(--ok)"],
            ["line", "LINE", "#06c755"],
            ["msg", "SMS", "var(--brand)"],
            ["calendar", "นัด", "#f97316"],
          ].map(([i, l, c]) => (
            <button key={l} style={{ flex: 1, padding: "9px 0", borderRadius: 10, background: c, color: "white", border: 0, fontSize: 11.5, fontWeight: 700, fontFamily: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, cursor: "pointer" }}>
              <Icon name={i} size={14}/>
              <span>{l}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Stepper compact */}
      <div style={{ background: "white", padding: "10px 14px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {["ใหม่","คัด","สัมภาษณ์","เสนอ","รับ"].map((s, i) => {
            const cur = i === 0;
            return (
              <React.Fragment key={s}>
                <div style={{
                  width: 22, height: 22, borderRadius: 999, flexShrink: 0,
                  background: cur ? "var(--brand)" : "white",
                  border: "1.5px solid " + (cur ? "var(--brand)" : "var(--border-strong)"),
                  color: cur ? "white" : "var(--text-3)", fontSize: 10, fontWeight: 700,
                  display: "grid", placeItems: "center",
                }}>{i + 1}</div>
                {i < 4 && <div style={{ flex: 1, height: 2, background: "var(--border)", margin: "0 3px" }}/>}
              </React.Fragment>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 5 }}>
          {["ใหม่","คัด","สัมภาษณ์","เสนอ","รับ"].map((s, i) => (
            <span key={s} style={{ fontSize: 9, color: i === 0 ? "var(--brand)" : "var(--text-3)", fontWeight: i === 0 ? 700 : 500, width: 22, textAlign: "center" }}>{s}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", background: "white", borderBottom: "1px solid var(--border)" }}>
        {[["sum","สรุป"],["iq","IQ 5/5"],["ans","คำตอบ"],["note","Notes"]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} style={{
            flex: 1, padding: "9px 0", border: 0, background: "transparent",
            color: tab === k ? "var(--brand)" : "var(--text-2)",
            borderBottom: "2px solid " + (tab === k ? "var(--brand)" : "transparent"),
            fontSize: 12, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
          }}>{l}</button>
        ))}
      </div>

      {/* Body */}
      <div className="rc-screen-body" style={{ gap: 10, padding: 14, background: "var(--bg-2)" }}>
        {tab === "iq" && (
          <>
            <div style={{ background: "linear-gradient(135deg, #dcfce7, white)", borderRadius: 12, padding: 14, display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: "#16a34a", fontFamily: "var(--f-display)" }}>5/5</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>ผ่านทุกข้อ</div>
                <div style={{ fontSize: 11, color: "var(--text-2)" }}>ตอบสอดคล้องกับนโยบาย</div>
              </div>
            </div>
            {[
              ["Q1", "ทอนเงิน 100−67 = ?", "33 บาท ✓"],
              ["Q2", "น้ำมัน 95 × 5L = ?", "190 บาท ✓"],
              ["Q3", "เจอเงินตก", "ถามลูกค้า + แจ้งหัวหน้า ✓"],
              ["Q4", "ลูกค้าโกง 500/1000", "ขอดูกล้อง + ไม่ยอมเปลี่ยน ✓"],
              ["Q5", "เพื่อนชวนเอาของ", "ปฏิเสธ + แจ้ง ผจก. ✓"],
            ].map(([q, p, a], i) => (
              <div key={i} style={{ background: "white", borderRadius: 10, padding: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontFamily: "var(--f-mono)", fontSize: 10.5, color: "var(--text-3)" }}>{q}</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "var(--navy)", flex: 1 }}>{p}</span>
                  <span style={{ fontSize: 10, background: "#dcfce7", color: "#16a34a", padding: "1px 6px", borderRadius: 999, fontWeight: 700 }}>ถูก</span>
                </div>
                <div style={{ fontSize: 11.5, color: "var(--text-2)", marginTop: 4, paddingLeft: 8, borderLeft: "2px solid #16a34a" }}>
                  {a}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Action bar — sticky */}
      <div style={{ display: "flex", gap: 8, padding: "10px 14px 16px", background: "white", borderTop: "1px solid var(--border)" }}>
        <button style={{ width: 42, height: 42, borderRadius: 10, border: "1px solid var(--border-strong)", background: "white", display: "grid", placeItems: "center", flexShrink: 0, cursor: "pointer" }}>
          <Icon name="x" size={16} color="var(--danger)"/>
        </button>
        <button style={{ flex: 1, borderRadius: 10, background: "var(--brand)", color: "white", border: 0, fontWeight: 700, fontSize: 13, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <Icon name="check" size={14}/> ผ่านคัดกรอง → นัดสัมภาษณ์
        </button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────
// HR-07 — Stage change bottom sheet
// ─────────────────────────────────────────────────────────────────────
const HR7StageSheet = () => (
  <>
    <HRStatusBar/>
    {/* Faded background showing applicant */}
    <div style={{ flex: 1, background: "#0f172a", opacity: 1, position: "relative" }}>
      {/* dimmed background hint */}
      <div style={{ padding: 14, opacity: .3 }}>
        <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div className="rc-avatar" style={{ width: 44, height: 44, fontSize: 16 }}>ป</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>ปัทมา สุขเสริม</div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>พนักงาน 7-Eleven</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sheet */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: "white", borderTopLeftRadius: 20, borderTopRightRadius: 20,
        padding: "12px 20px 22px", boxShadow: "0 -10px 30px rgba(0,0,0,.2)",
      }}>
        <div style={{ width: 36, height: 4, background: "var(--border-strong)", borderRadius: 4, margin: "0 auto 14px" }}/>
        <div style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>
          เปลี่ยนสถานะ
        </div>
        <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 14 }}>
          ขั้นปัจจุบัน: <b style={{ color: "var(--brand)" }}>● ใหม่</b>
        </div>

        {[
          ["screen", "คัดกรอง (ผ่าน)", "ผ่านดู Profile + AI score", "#f5b800"],
          ["intv", "นัดสัมภาษณ์", "ข้ามคัดกรอง · นัดเลย", "#f97316"],
          ["offer", "เสนอตำแหน่ง", "ส่ง offer letter", "#8b5cf6"],
          ["hired", "รับเข้าทำงาน", "บันทึกเข้าระบบ HR", "#16a34a"],
          ["rejected", "ไม่ผ่าน", "ปฏิเสธพร้อมเหตุผล", "#dc2626"],
          ["withdrew", "ผู้สมัครถอน", "ผู้สมัครขอถอนเอง", "#94a3b8"],
        ].map(([k, t, d, c], i) => (
          <div key={k} style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "11px 12px", borderRadius: 10,
            border: "1px solid var(--border)", marginBottom: 8,
            background: i === 1 ? "linear-gradient(90deg, #fff7ed, white)" : "white",
            position: "relative",
          }}>
            <span style={{
              width: 28, height: 28, borderRadius: 999, background: c, display: "grid", placeItems: "center", color: "white", flexShrink: 0,
            }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: "white" }}/>
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{t}</div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{d}</div>
            </div>
            {i === 1 && (
              <span style={{ background: "#f97316", color: "white", padding: "3px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>แนะนำ</span>
            )}
            <Icon name="chevR" size={14} color="var(--text-3)"/>
          </div>
        ))}

        <div style={{ padding: "10px 12px", background: "var(--brand-50)", borderRadius: 10, fontSize: 11, color: "var(--text-2)", lineHeight: 1.5, marginTop: 4 }}>
          <Icon name="spark" size={12} color="var(--brand)"/> <b style={{ color: "var(--brand)" }}>AI แนะนำ:</b> ข้ามไป "นัดสัมภาษณ์" — คะแนนสูง + ตอบครบ ไม่ต้องคัดกรองเพิ่ม
        </div>
      </div>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-08 — Schedule interview
// ─────────────────────────────────────────────────────────────────────
const HR8Schedule = () => (
  <>
    <HRStatusBar/>
    <HRTopBar title="นัดสัมภาษณ์" sub="ปัทมา สุขเสริม"/>
    <div className="rc-screen-body" style={{ gap: 16 }}>
      <div>
        <div className="rc-label">เลือกวัน</div>
        <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
          {[
            ["จ.", "22", false, false],
            ["อ.", "23", true, false],
            ["พ.", "24", false, true],
            ["พฤ.", "25", false, false],
            ["ศ.", "26", false, false],
            ["ส.", "27", false, false, "หยุด"],
            ["อา.", "28", false, false, "หยุด"],
          ].map(([d, n, sel, busy, tag], i) => (
            <button key={i} style={{
              minWidth: 50, padding: "10px 0", borderRadius: 10, border: 0,
              background: sel ? "var(--brand)" : "white",
              color: sel ? "white" : tag === "หยุด" ? "var(--text-3)" : "var(--text)",
              fontFamily: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
              boxShadow: sel ? "0 4px 12px rgba(30,58,255,.3)" : "0 1px 3px rgba(15,23,42,.06)",
              cursor: "pointer", position: "relative",
            }}>
              <span style={{ fontSize: 10, opacity: .8 }}>{d}</span>
              <span style={{ fontSize: 17, fontWeight: 700, fontFamily: "var(--f-display)" }}>{n}</span>
              {busy && <span style={{ width: 4, height: 4, borderRadius: 999, background: sel ? "white" : "#f97316" }}/>}
              {tag && <span style={{ fontSize: 8, color: "var(--text-3)" }}>{tag}</span>}
            </button>
          ))}
        </div>
        <div className="rc-hint">• จุดส้ม = มีนัดอื่นแล้ว</div>
      </div>

      <div>
        <div className="rc-label">เลือกเวลา · พ. 24 พ.ค.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
          {[
            ["09:00", false],
            ["10:00", false],
            ["11:00", "busy"],
            ["13:00", false],
            ["14:00", "selected"],
            ["15:00", false],
            ["16:00", false],
            ["17:00", "busy"],
            ["18:00", false],
          ].map(([t, state]) => (
            <button key={t} disabled={state === "busy"} style={{
              padding: "10px 0", borderRadius: 10, fontFamily: "inherit", fontSize: 13, fontWeight: 600,
              border: "1.5px solid " + (state === "selected" ? "var(--brand)" : "var(--border)"),
              background: state === "selected" ? "var(--brand-50)" : state === "busy" ? "var(--bg-3)" : "white",
              color: state === "selected" ? "var(--brand)" : state === "busy" ? "var(--text-3)" : "var(--text)",
              cursor: state === "busy" ? "not-allowed" : "pointer",
              textDecoration: state === "busy" ? "line-through" : "none",
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div>
        <div className="rc-label">ประเภทสัมภาษณ์</div>
        <div className="rc-radio-row">
          <button className="selected">🏢 สาขา</button>
          <button>📞 โทรศัพท์</button>
          <button>💻 วิดีโอ</button>
        </div>
      </div>

      <div>
        <div className="rc-label">สาขา</div>
        <select className="rc-input" style={{ appearance: "none" }}>
          <option>ปั๊ม Pooil · ขอนแก่น 02</option>
        </select>
      </div>

      <div style={{
        background: "var(--brand-50)", borderRadius: 12, padding: 14,
        display: "flex", gap: 10, alignItems: "flex-start",
      }}>
        <span style={{ fontSize: 18 }}>💬</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11.5, fontWeight: 600, color: "var(--brand)" }}>ส่งข้อความนัดทาง</div>
          <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
            {[["LINE", true], ["SMS", true], ["Email", false]].map(([t, on]) => (
              <span key={t} style={{
                fontSize: 11, padding: "3px 9px", borderRadius: 999,
                background: on ? "var(--brand)" : "white",
                color: on ? "white" : "var(--text-2)",
                border: on ? 0 : "1px solid var(--border-strong)",
                fontWeight: 600,
              }}>{on && "✓ "}{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta">ยืนยันนัดสัมภาษณ์</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR-09 — Share posting (QR + links)
// ─────────────────────────────────────────────────────────────────────
const HR9Share = () => (
  <>
    <HRStatusBar/>
    <HRTopBar title="แชร์ประกาศ" sub="พนักงานปั๊มน้ำมัน"/>
    <div className="rc-screen-body" style={{ gap: 16 }}>
      {/* QR card */}
      <div style={{
        background: "white", borderRadius: 16, padding: 18,
        boxShadow: "0 4px 12px rgba(15,23,42,.06)", textAlign: "center",
      }}>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 6 }}>QR สำหรับติดป้ายหน้าสาขา</div>
        {/* faux QR */}
        <div style={{ width: 180, height: 180, margin: "0 auto", background: "white", border: "2px solid var(--navy)", borderRadius: 12, padding: 14, display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 2 }}>
          {Array.from({ length: 64 }).map((_, i) => {
            // pseudo QR pattern
            const on = ((i * 37 + 13) % 17) % 3 === 0;
            return <div key={i} style={{ background: on ? "var(--navy)" : "transparent", aspectRatio: "1/1" }}/>;
          })}
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)", marginTop: 12 }}>พนักงานปั๊มน้ำมัน</div>
        <div style={{ fontSize: 10, color: "var(--text-3)" }}>pooilgroup.vercel.app/apply/p1</div>
        <button style={{
          marginTop: 10, padding: "8px 14px", borderRadius: 8,
          background: "var(--brand-50)", color: "var(--brand)", border: 0, fontWeight: 700, fontSize: 12, fontFamily: "inherit",
        }}>
          <Icon name="download" size={12}/> ดาวน์โหลด PDF / รูป
        </button>
      </div>

      {/* Link card */}
      <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>ลิงค์รับสมัคร</div>
        <div className="rc-link-pill" style={{ width: "100%" }}>
          <Icon name="link" size={12}/>
          <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>pooilgroup.vercel.app/apply/p1</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <button style={{ flex: 1, padding: "9px 0", borderRadius: 8, background: "var(--brand)", color: "white", border: 0, fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
            <Icon name="link" size={12}/> คัดลอก
          </button>
          <button style={{ flex: 1, padding: "9px 0", borderRadius: 8, background: "white", border: "1px solid var(--border-strong)", color: "var(--text)", fontSize: 12, fontWeight: 600, fontFamily: "inherit" }}>
            <Icon name="msg" size={12}/> เปิด
          </button>
        </div>
      </div>

      {/* Channels with tracking */}
      <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>โพสออนไลน์</div>
        <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 12 }}>เราจะใส่ tag UTM ให้อัตโนมัติ → รู้ว่าคนสมัครมาจากไหน</div>
        {[
          ["📘", "Facebook", "22 คนจากช่องนี้", "#1877f2"],
          ["💬", "LINE OA", "14 คนจากช่องนี้", "#06c755"],
          ["🎵", "TikTok", "18 คนจากช่องนี้", "#000"],
          ["📷", "Instagram", "ยังไม่มีการ track", "#e4405f"],
          ["📋", "JobsDB", "12 คน", "#dc2626"],
        ].map((c) => (
          <div key={c[1]} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderTop: "1px solid var(--border)" }}>
            <span style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center", fontSize: 15, flexShrink: 0 }}>{c[0]}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{c[1]}</div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{c[2]}</div>
            </div>
            <button style={{ padding: "5px 11px", borderRadius: 8, background: c[3], color: "white", border: 0, fontSize: 11, fontWeight: 700, fontFamily: "inherit" }}>
              แชร์
            </button>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center", padding: "4px 0" }}>
        เมื่อแชร์ ระบบจะนับสถิติให้คุณดูใน Dashboard
      </div>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// HR Screens registry
// ─────────────────────────────────────────────────────────────────────
const HRScreens = [
  { id: "hr1", label: "หน้าหลัก · วันนี้ทำอะไร", Comp: HR1Home },
  { id: "hr2", label: "การแจ้งเตือน", Comp: HR2Notifications },
  { id: "hr3", label: "ประกาศของฉัน", Comp: HR3Postings },
  { id: "hr4", label: "ประกาศ + Pipeline", Comp: HR4PostingDetail },
  { id: "hr5", label: "Triage · swipe", Comp: HR5Triage },
  { id: "hr6", label: "ดูใบสมัคร", Comp: HR6Applicant },
  { id: "hr7", label: "เปลี่ยนสถานะ", Comp: HR7StageSheet },
  { id: "hr8", label: "นัดสัมภาษณ์", Comp: HR8Schedule },
  { id: "hr9", label: "แชร์ + QR + ช่องทาง", Comp: HR9Share },
];

Object.assign(window, { HRScreens });
