// Recruit Redesign — Admin (HR) facing screens
// 1) Postings list — with funnel + share + source
// 2) Applicant detail — story-first
// 3) Form builder — with live mobile preview

const { useState: useStateAdmin } = React;

// ─────────────────────────────────────────────────────────────────────
// Reusable: Score ring
// ─────────────────────────────────────────────────────────────────────
const ScoreRing = ({ value, size = 64, stroke = 6, color }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (value / 100) * c;
  const col = color || (value >= 75 ? "#16a34a" : value >= 50 ? "#f5b800" : "#dc2626");
  return (
    <div className="rc-score" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#eef2f7" strokeWidth={stroke} />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={col} strokeWidth={stroke}
          strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" />
      </svg>
      <span className="val" style={{ fontSize: size * 0.32, color: col }}>{value}</span>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// Reusable: Mini funnel bar
// ─────────────────────────────────────────────────────────────────────
const MiniFunnel = ({ apply, screen, interview, offer, hired }) => {
  const total = Math.max(apply, 1);
  return (
    <div>
      <div className="rc-funnel">
        <div style={{ width: `${(hired/total)*100}%`,    background: "#16a34a" }} />
        <div style={{ width: `${(offer/total)*100}%`,    background: "#8b5cf6" }} />
        <div style={{ width: `${(interview/total)*100}%`, background: "#f97316" }} />
        <div style={{ width: `${(screen/total)*100}%`,   background: "#f5b800" }} />
        <div style={{ width: `${((apply - screen - interview - offer - hired)/total)*100}%`, background: "#1e3aff" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11, color: "var(--text-2)" }}>
        <span><b style={{ color: "var(--navy)" }}>{apply}</b> สมัคร</span>
        <span>คัด <b>{screen}</b></span>
        <span>สัมภาษณ์ <b>{interview}</b></span>
        <span>เสนอ <b>{offer}</b></span>
        <span>รับ <b style={{ color: "#16a34a" }}>{hired}</b></span>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// Source chip (FB / LINE / QR / etc)
// ─────────────────────────────────────────────────────────────────────
const SourceChip = ({ src, count, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: "var(--text-2)" }}>
    <span style={{ width: 8, height: 8, borderRadius: 2, background: color }} />
    <span>{src}</span>
    <b className="tnum" style={{ color: "var(--navy)" }}>{count}</b>
  </div>
);

// ─────────────────────────────────────────────────────────────────────
// 1) Postings List — Redesigned
// ─────────────────────────────────────────────────────────────────────
const PostingsList = () => {
  const postings = [
    { id: "p1", title: "พนักงานปั๊มน้ำมัน", icon: "fuel", iconBg: "#fee2e2", iconColor: "#dc2626",
      status: "open", urgent: true, branches: 4, daysOpen: 8, salary: "12,000–15,000",
      apply: 47, screen: 12, interview: 6, offer: 2, hired: 1, newCount: 8,
      sources: [{ src: "Facebook", count: 22, color: "#1877f2" }, { src: "LINE", count: 14, color: "#06c755" }, { src: "QR หน้าปั๊ม", count: 11, color: "#f59e0b" }] },
    { id: "p2", title: "พนักงานร้านสะดวกซื้อ (7-Eleven)", icon: "store", iconBg: "#dcfce7", iconColor: "#16a34a",
      status: "open", branches: 1, daysOpen: 14, salary: "11,500–13,500 + KPI",
      apply: 31, screen: 8, interview: 3, offer: 1, hired: 0, newCount: 3,
      sources: [{ src: "TikTok", count: 18, color: "#000" }, { src: "Facebook", count: 9, color: "#1877f2" }, { src: "อื่นๆ", count: 4, color: "#94a3b8" }] },
    { id: "p3", title: "ผู้จัดการโรงแรม", icon: "building", iconBg: "#dbeafe", iconColor: "#2563eb",
      status: "open", branches: 2, daysOpen: 21, salary: "35,000–50,000",
      apply: 18, screen: 11, interview: 4, offer: 1, hired: 0, newCount: 0,
      sources: [{ src: "JobsDB", count: 12, color: "#dc2626" }, { src: "LinkedIn", count: 6, color: "#0a66c2" }] },
    { id: "p4", title: "แม่บ้าน (Housekeeper)", icon: "users", iconBg: "#fef3c7", iconColor: "#b45309",
      status: "open", branches: 2, daysOpen: 5, salary: "11,000–14,000 + ที่พัก",
      apply: 12, screen: 5, interview: 2, offer: 0, hired: 0, newCount: 4,
      sources: [{ src: "LINE OA", count: 8, color: "#06c755" }, { src: "QR หน้าโรงแรม", count: 4, color: "#f59e0b" }] },
    { id: "p5", title: "พนักงานขับรถ", icon: "phone", iconBg: "#f1f5f9", iconColor: "#475569",
      status: "draft", branches: 1, daysOpen: 0, salary: "16,000–22,000",
      apply: 0, screen: 0, interview: 0, offer: 0, hired: 0, newCount: 0, sources: [] },
  ];

  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />

        <div style={{ padding: "24px 32px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
            <span style={{ width: 56, height: 56, background: "var(--brand-50)", borderRadius: 14, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name="users" size={28} color="var(--brand)" />
            </span>
            <div style={{ flex: 1 }}>
              <SectionPill num="01" label="ประกาศ" />
              <div style={{ marginTop: 6 }}>
                <Title first="ประกาศ" accent="รับสมัครงาน" size={32} />
              </div>
              <div style={{ color: "var(--text-2)", fontSize: 13, marginTop: 4 }}>
                <b className="tnum" style={{ color: "var(--navy)" }}>4</b> ประกาศเปิดอยู่ ·
                รับสมัครรวม <b className="tnum" style={{ color: "var(--navy)" }}>108</b> คน ·
                สัปดาห์นี้ใหม่ <b className="tnum" style={{ color: "var(--danger)" }}>15</b> คน
              </div>
            </div>
            <button className="ch-btn secondary"><Icon name="download" size={14}/> Export</button>
            <button className="ch-btn"><Icon name="plus" size={14}/> ประกาศใหม่</button>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 20, borderBottom: "1px solid var(--border)", paddingBottom: 0 }}>
            {[
              ["ทั้งหมด", 5, true],
              ["เปิดรับ", 4, false],
              ["ฉบับร่าง", 1, false],
              ["ปิดรับ", 0, false],
              ["เก็บถาวร", 0, false],
            ].map(([label, n, active]) => (
              <button key={label} style={{
                padding: "10px 14px", border: 0, background: "transparent",
                fontSize: 13, fontWeight: 600,
                color: active ? "var(--brand)" : "var(--text-2)",
                borderBottom: "2px solid " + (active ? "var(--brand)" : "transparent"),
                marginBottom: -1, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              }}>
                {label}
                <span style={{ background: active ? "var(--brand-50)" : "var(--bg-3)", color: active ? "var(--brand)" : "var(--text-2)", padding: "1px 7px", borderRadius: 999, fontSize: 11 }}>{n}</span>
              </button>
            ))}
            <div style={{ flex: 1 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 10px" }}>
              <Icon name="search" size={14} color="var(--text-3)"/>
              <input placeholder="ค้นชื่อตำแหน่ง..." style={{ border: 0, outline: 0, fontSize: 12, fontFamily: "inherit", width: 160 }} />
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div style={{ padding: "20px 32px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {postings.map((p) => (
            <div key={p.id} className={"rc-post-card" + (p.urgent ? " urgent" : "")}>
              {/* header */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ width: 40, height: 40, background: p.iconBg, borderRadius: 10, display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={p.icon} size={20} color={p.iconColor} />
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {p.status === "open" ? (
                      <span className="rc-stage hired" style={{ height: 18, fontSize: 10 }}><span className="dot"/> เปิดรับ</span>
                    ) : (
                      <span className="rc-stage withdrew" style={{ height: 18, fontSize: 10 }}><span className="dot"/> ฉบับร่าง</span>
                    )}
                    {p.urgent && (
                      <span style={{ background: "#fef3c7", color: "#b45309", fontSize: 10, padding: "2px 8px", borderRadius: 999, fontWeight: 600 }}>
                        🔥 เร่งด่วน
                      </span>
                    )}
                    {p.daysOpen > 0 && (
                      <span style={{ fontSize: 10.5, color: "var(--text-3)", marginLeft: "auto" }}>
                        เปิดมา <b style={{ color: "var(--text-2)" }}>{p.daysOpen}</b> วัน
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)", marginTop: 4 }}>
                    {p.title}
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>
                    {p.branches} สาขา · เงินเดือน {p.salary} บาท
                  </div>
                </div>
              </div>

              {/* Funnel */}
              {p.apply > 0 ? (
                <MiniFunnel apply={p.apply} screen={p.screen} interview={p.interview} offer={p.offer} hired={p.hired} />
              ) : (
                <div style={{ padding: "16px 0", textAlign: "center", color: "var(--text-3)", fontSize: 12 }}>
                  ยังไม่เผยแพร่ — กด "เผยแพร่" เพื่อรับใบสมัคร
                </div>
              )}

              {/* Sources + new badge */}
              {p.sources.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 4, borderTop: "1px dashed var(--border)" }}>
                  {p.sources.map((s) => <SourceChip key={s.src} {...s} />)}
                  {p.newCount > 0 && (
                    <span style={{ marginLeft: "auto", background: "var(--danger)", color: "white", fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 999 }}>
                      ● {p.newCount} ใหม่
                    </span>
                  )}
                </div>
              )}

              {/* Actions */}
              <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                <div className="rc-link-pill" style={{ flex: 1, minWidth: 0 }}>
                  <Icon name="link" size={12}/>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    pooilgroup.vercel.app/apply/{p.id}
                  </span>
                </div>
                <button title="คัดลอกลิงค์" style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}>
                  <Icon name="download" size={13} color="var(--text-2)"/>
                </button>
                <button title="QR Code" style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}>
                  <span style={{ fontSize: 11 }}>▦</span>
                </button>
                <button title="ดูใบสมัคร" style={{ height: 32, padding: "0 10px", borderRadius: 8, border: "1px solid var(--brand)", background: "var(--brand-50)", color: "var(--brand)", cursor: "pointer", fontSize: 12, fontWeight: 600, fontFamily: "inherit" }}>
                  ดู {p.apply} ใบสมัคร →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// 2) Applicant Detail — Redesigned
// ─────────────────────────────────────────────────────────────────────
const ApplicantDetail = () => {
  const [tab, setTab] = useStateAdmin("profile");
  const stages = [
    { key: "new",    label: "ใหม่",     done: true },
    { key: "screen", label: "คัดกรอง",  done: true, current: true },
    { key: "intv",   label: "สัมภาษณ์", done: false },
    { key: "offer",  label: "เสนองาน",  done: false },
    { key: "hired",  label: "รับเข้า",   done: false },
  ];

  const applicants = [
    { id: 1, name: "ปัทมา สุขเสริม", role: "พนักงานร้านสะดวกซื้อ", age: 19, score: 87, new: true },
    { id: 2, name: "ประไพ แก้วใส", role: "แม่บ้าน", age: 28, score: 72, new: true },
    { id: 3, name: "ฉัตรชัย วงศ์ดี", role: "พนักงานปั๊มน้ำมัน", age: 24, score: 64 },
    { id: 4, name: "สมหวัง ใจดี", role: "ผู้จัดการโรงแรม", age: 35, score: 91, new: true },
  ];

  const iqTest = [
    { q: "Q1 · ลูกค้าซื้อของรวม 67 บาท ให้แบงค์ 100 ทอนเท่าไหร่?", a: "33 บาท", correct: true },
    { q: "Q2 · น้ำมัน 95 ลิตรละ 38 บาท เติม 5 ลิตร เป็นเงินกี่บาท?", a: "190 บาท", correct: true },
    { q: "Q3 · เจอเงินตกหน้าตู้จ่ายเงิน ไม่รู้ของใคร คุณทำอันดับแรก?", a: "ถามลูกค้าที่ยังอยู่ในร้าน + แจ้งหัวหน้า", correct: true, manual: true },
    { q: "Q4 · ลูกค้ายื่นแบงค์ 500 แล้วบอกว่า 'ฉันให้ 1,000' คุณทำอันดับแรก?", a: "ขอดูกล้องวงจรปิด + ไม่ยอมเปลี่ยน", correct: true, manual: true },
    { q: "Q5 · เพื่อนพนักงานชวนเอาของในร้านกลับบ้าน คุณ?", a: "ปฏิเสธ + แจ้งผู้จัดการ", correct: true, manual: true },
  ];

  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />

        {/* Two-column: list + detail */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "320px 1fr", minHeight: 0 }}>
          {/* List */}
          <div style={{ borderRight: "1px solid var(--border)", background: "white", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button style={{ width: 26, height: 26, borderRadius: 6, border: "1px solid var(--border)", background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <Icon name="chevL" size={13}/>
                </button>
                <div>
                  <div style={{ fontSize: 11, color: "var(--text-3)" }}>ใบสมัครทั้งหมด</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>108 คน · 4 ตำแหน่ง</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 10, background: "var(--bg-2)", borderRadius: 8, padding: "6px 10px" }}>
                <Icon name="search" size={13} color="var(--text-3)"/>
                <input placeholder="ค้นชื่อ / เบอร์ / เลขใบสมัคร" style={{ border: 0, outline: 0, background: "transparent", fontSize: 12, fontFamily: "inherit", flex: 1 }} />
              </div>
              <div style={{ display: "flex", gap: 4, marginTop: 10, flexWrap: "wrap" }}>
                {["ใหม่ 15","คัดกรอง 23","สัมภาษณ์ 8","เสนอ 3","รับ 1"].map((f, i) => (
                  <span key={f} style={{ fontSize: 10.5, padding: "3px 8px", borderRadius: 999, background: i === 0 ? "var(--danger-soft)" : "var(--bg-2)", color: i === 0 ? "var(--danger)" : "var(--text-2)", fontWeight: 600 }}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }}>
              {applicants.map((a, i) => (
                <div key={a.id} style={{
                  padding: "12px 16px", borderBottom: "1px solid var(--border)",
                  background: i === 0 ? "var(--brand-50)" : "transparent",
                  borderLeft: i === 0 ? "3px solid var(--brand)" : "3px solid transparent",
                  cursor: "pointer", display: "flex", gap: 10, alignItems: "center",
                }}>
                  <div className="rc-avatar" style={{ width: 36, height: 36, fontSize: 13 }}>
                    {a.name.charAt(0)}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{a.name}</div>
                      {a.new && <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--danger)" }} />}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {a.role} · อายุ {a.age}
                    </div>
                  </div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 800, color: a.score >= 75 ? "#16a34a" : a.score >= 50 ? "#f5b800" : "#dc2626", fontFamily: "var(--f-display)" }}>{a.score}</div>
                    <div style={{ fontSize: 9, color: "var(--text-3)" }}>AI score</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detail */}
          <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Hero */}
            <div style={{ padding: "20px 28px 0", background: "white", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div className="rc-avatar" style={{ width: 80, height: 80, fontSize: 30 }}>ป</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-3)" }}>#575948</span>
                    <span style={{ color: "var(--text-3)", fontSize: 11 }}>·</span>
                    <span style={{ fontSize: 11.5, color: "var(--text-2)" }}>พนักงานร้านสะดวกซื้อ (7-Eleven)</span>
                    <span className="rc-stage new" style={{ marginLeft: 4 }}><span className="dot"/>ใหม่ · 2 ชม.</span>
                  </div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: "var(--navy)", lineHeight: 1.1 }}>ปัทมา สุขเสริม</div>
                  <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 12, color: "var(--text-2)" }}>
                    <span><Icon name="phone" size={12}/> 081-234-5004</span>
                    <span>·</span>
                    <span>✉ test+711@example.com</span>
                    <span>·</span>
                    <span>📍 นครราชสีมา</span>
                  </div>
                  {/* Star + tags inline */}
                  <div style={{ display: "flex", gap: 14, marginTop: 12, alignItems: "center" }}>
                    <div style={{ display: "flex", gap: 2, color: "#f5b800", fontSize: 16 }}>
                      ★★★★<span style={{ color: "#d8dce6" }}>★</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <span style={{ background: "var(--brand-50)", color: "var(--brand)", padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600 }}>เด็กเรียน</span>
                      <span style={{ background: "#fef3c7", color: "#b45309", padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 600 }}>ยังไม่มีประสบการณ์</span>
                      <span style={{ background: "var(--bg-2)", border: "1px dashed var(--border-strong)", color: "var(--text-3)", padding: "3px 9px", borderRadius: 999, fontSize: 11 }}>+ ป้าย</span>
                    </div>
                  </div>
                </div>

                {/* AI Score card */}
                <div style={{ background: "linear-gradient(135deg, #eef1ff, #f6f4ef)", border: "1px solid var(--brand-100)", borderRadius: 14, padding: 16, width: 280 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <ScoreRing value={87} size={68} />
                    <div>
                      <div style={{ fontSize: 10.5, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 4 }}>
                        <Icon name="spark" size={11} color="var(--brand)"/> AI ประเมิน
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#16a34a", lineHeight: 1.2 }}>เหมาะกับตำแหน่ง</div>
                      <div style={{ fontSize: 11, color: "var(--text-3)" }}>เทียบกับ JD + คำตอบ</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 11.5, color: "var(--text-2)", marginTop: 10, lineHeight: 1.5, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                    <b style={{ color: "var(--ok)" }}>+ จุดเด่น:</b> ตอบ IQ ครบ 5 ข้อ · ทัศนคติชัดเจน<br/>
                    <b style={{ color: "var(--danger)" }}>− จุดเสี่ยง:</b> ไม่มีประสบการณ์ ต้องเทรน 2-3 สัปดาห์
                  </div>
                </div>
              </div>

              {/* Stepper — large, clear */}
              <div style={{ display: "flex", alignItems: "center", marginTop: 22, marginBottom: 16, gap: 0 }}>
                {stages.map((s, i) => {
                  const isLast = i === stages.length - 1;
                  return (
                    <React.Fragment key={s.key}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: "0 0 auto" }}>
                        <div style={{
                          width: 32, height: 32, borderRadius: 999,
                          background: s.current ? "var(--brand)" : s.done ? "#dcfce7" : "white",
                          border: "2px solid " + (s.current ? "var(--brand)" : s.done ? "#16a34a" : "var(--border-strong)"),
                          color: s.current ? "white" : s.done ? "#16a34a" : "var(--text-3)",
                          display: "grid", placeItems: "center", fontWeight: 700, fontSize: 12,
                          boxShadow: s.current ? "0 0 0 4px var(--brand-50)" : "none",
                        }}>
                          {s.done && !s.current ? <Icon name="check" size={14}/> : i + 1}
                        </div>
                        <div style={{ fontSize: 11, fontWeight: s.current ? 700 : 500, color: s.current ? "var(--brand)" : s.done ? "var(--ok)" : "var(--text-3)" }}>
                          {s.label}
                        </div>
                      </div>
                      {!isLast && (
                        <div style={{ flex: 1, height: 2, background: s.done ? "#16a34a" : "var(--border)", margin: "0 6px", marginTop: -22 }} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Action bar */}
              <div style={{ display: "flex", gap: 8, alignItems: "center", paddingBottom: 12 }}>
                <button style={{ background: "var(--brand)", color: "white", border: 0, padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                  <Icon name="check" size={14}/> ผ่านคัดกรอง → นัดสัมภาษณ์
                  <span style={{ background: "rgba(255,255,255,.2)", padding: "1px 5px", borderRadius: 4, fontSize: 10, fontFamily: "var(--f-mono)", marginLeft: 4 }}>↵</span>
                </button>
                <button style={{ background: "white", border: "1px solid var(--border-strong)", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--text-2)", fontFamily: "inherit" }}>
                  <Icon name="x" size={12}/> ไม่ผ่าน
                </button>
                <button style={{ background: "white", border: "1px solid var(--border-strong)", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", color: "var(--text-2)", fontFamily: "inherit" }}>
                  📝 เพิ่มโน้ต
                </button>
                <div style={{ flex: 1 }} />
                <span style={{ fontSize: 11, color: "var(--text-3)" }}>← → เปลี่ยนผู้สมัคร</span>
                <button style={{ width: 32, height: 32, border: "1px solid var(--border)", borderRadius: 8, background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <Icon name="chevL" size={14}/>
                </button>
                <button style={{ width: 32, height: 32, border: "1px solid var(--border)", borderRadius: 8, background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <Icon name="chevR" size={14}/>
                </button>
              </div>

              {/* Tabs */}
              <div style={{ display: "flex", gap: 4, marginBottom: -1 }}>
                {[
                  ["profile", "โปรไฟล์", null],
                  ["exp", "ประสบการณ์", null],
                  ["iq", "ทดสอบ IQ", "5/5"],
                  ["notes", "Notes & Timeline", "3"],
                ].map(([k, label, badge]) => (
                  <button key={k} onClick={() => setTab(k)} style={{
                    padding: "10px 14px", border: 0, background: "transparent",
                    fontSize: 13, fontWeight: 600,
                    color: tab === k ? "var(--brand)" : "var(--text-2)",
                    borderBottom: "2px solid " + (tab === k ? "var(--brand)" : "transparent"),
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
                  }}>
                    {label}
                    {badge && <span style={{ background: tab === k ? "var(--brand-50)" : "var(--bg-3)", color: tab === k ? "var(--brand)" : "var(--text-2)", padding: "1px 6px", borderRadius: 999, fontSize: 10 }}>{badge}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <div style={{ flex: 1, overflowY: "auto", padding: 28, background: "var(--bg-2)" }}>
              {tab === "profile" && (
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
                  <div className="ch-card" style={{ padding: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>ข้อมูลส่วนตัว</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, fontSize: 13 }}>
                      <div><div style={{ fontSize: 11, color: "var(--text-3)" }}>อายุ</div><div style={{ fontWeight: 600 }}>19 ปี</div></div>
                      <div><div style={{ fontSize: 11, color: "var(--text-3)" }}>เพศ</div><div style={{ fontWeight: 600 }}>หญิง</div></div>
                      <div><div style={{ fontSize: 11, color: "var(--text-3)" }}>การศึกษา</div><div style={{ fontWeight: 600 }}>ปวช. การบัญชี</div></div>
                      <div><div style={{ fontSize: 11, color: "var(--text-3)" }}>ที่อยู่</div><div style={{ fontWeight: 600 }}>นครราชสีมา</div></div>
                    </div>
                  </div>
                  <div className="ch-card" style={{ padding: 20, background: "linear-gradient(135deg, #fffbeb, white)" }}>
                    <div style={{ fontSize: 11, fontWeight: 600, color: "#b45309", marginBottom: 6 }}>⚠ ข้อสังเกต</div>
                    <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55 }}>
                      อายุ 19 — เด็กเกินไปสำหรับงานกะดึก ตามนโยบายบริษัท
                      ควรจัดเข้ากะเช้า/บ่ายเท่านั้น
                    </div>
                  </div>
                </div>
              )}
              {tab === "exp" && (
                <div className="ch-card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 14 }}>ประสบการณ์ทำงาน</div>
                  <div style={{ display: "flex", gap: 12, padding: 12, background: "var(--bg-2)", borderRadius: 8, marginBottom: 10 }}>
                    <div style={{ fontSize: 26, fontWeight: 800, color: "var(--danger)", fontFamily: "var(--f-display)" }}>0</div>
                    <div>
                      <div style={{ fontSize: 11, color: "var(--text-3)" }}>ปีที่ทำงานบริการ / ร้านสะดวกซื้อ</div>
                      <div style={{ fontSize: 12.5, color: "var(--text-2)" }}>ไม่มีประสบการณ์ตรง — ต้องเทรน 2-3 สัปดาห์</div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 4 }}>เล่าประสบการณ์ที่ผ่านมา</div>
                  <div style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text)", padding: 12, background: "var(--bg-2)", borderRadius: 8 }}>
                    เพิ่งจบ ปวช. การบัญชี ยังไม่มีประสบการณ์ทำงานเต็มเวลา เคยช่วยงาน
                    ร้านขายของชำของครอบครัว 2 ปี รับเงิน ทอนเงิน จัดของในชั้น สามารถ
                    คิดเลขในใจได้เร็ว
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 4, marginTop: 14 }}>ความสามารถพิเศษ</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {["ยิ้มแย้มแจ่มใส", "พิมพ์คอมเร็ว", "ใช้ LINE คล่อง", "ทำคลิป TikTok เป็น", "ขับมอเตอร์ไซค์ได้"].map((s) => (
                      <span key={s} style={{ background: "var(--brand-50)", color: "var(--brand)", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500 }}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
              {tab === "iq" && (
                <div className="ch-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, padding: 14, background: "#dcfce7", borderRadius: 10 }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: "#16a34a", fontFamily: "var(--f-display)" }}>5/5</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>ผ่านทุกข้อ</div>
                      <div style={{ fontSize: 11, color: "var(--text-2)" }}>คำตอบสอดคล้องกับนโยบายบริษัท · ตรวจคำนวณถูก</div>
                    </div>
                  </div>
                  {iqTest.map((it, i) => (
                    <div key={i} style={{ paddingBottom: 12, marginBottom: 12, borderBottom: i < 4 ? "1px solid var(--border)" : 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)" }}>{it.q}</div>
                        <span style={{ background: it.correct ? "#dcfce7" : "#fee2e2", color: it.correct ? "#16a34a" : "#dc2626", fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 999, flexShrink: 0, marginLeft: 8 }}>
                          {it.correct ? "✓ ถูก" : "✗ ผิด"}
                        </span>
                      </div>
                      <div style={{ fontSize: 12.5, color: "var(--text-2)", paddingLeft: 4, borderLeft: "2px solid " + (it.correct ? "#16a34a" : "#dc2626") }}>
                        <span style={{ paddingLeft: 8 }}>{it.a}</span>
                        {it.manual && <span style={{ marginLeft: 6, fontSize: 10, color: "var(--text-3)" }}>(ตรวจโดย AI)</span>}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {tab === "notes" && (
                <div className="ch-card" style={{ padding: 20 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {[
                      ["20 พ.ค. · 14:23", "ระบบ", "ผู้สมัครส่งใบสมัครผ่าน Facebook ad #FB-7E-001", "info"],
                      ["20 พ.ค. · 14:25", "AI", "ประเมินอัตโนมัติ → คะแนน 87/100 (เหมาะ)", "brand"],
                      ["21 พ.ค. · 09:12", "K.แอน (HR)", "คุยทางโทรศัพท์แล้ว — เสียงสุภาพ ยินดีเข้าทำงานทันที", "ok"],
                    ].map(([t, who, msg, color], i) => (
                      <div key={i} style={{ display: "flex", gap: 12 }}>
                        <div style={{ width: 8, height: 8, borderRadius: 999, background: color === "ok" ? "#16a34a" : color === "brand" ? "var(--brand)" : "var(--text-3)", marginTop: 6, flexShrink: 0 }} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 11, color: "var(--text-3)" }}>{t} · <b style={{ color: "var(--text-2)" }}>{who}</b></div>
                          <div style={{ fontSize: 13, color: "var(--text)", marginTop: 2 }}>{msg}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                    <textarea placeholder="เพิ่มโน้ตของคุณ..." style={{ width: "100%", border: "1px solid var(--border)", borderRadius: 8, padding: 10, fontSize: 13, fontFamily: "inherit", outline: "none", resize: "vertical", minHeight: 70 }}/>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// 3) Form builder (we'll write this as a separate file to keep size sane)
// ─────────────────────────────────────────────────────────────────────

Object.assign(window, { PostingsList, ApplicantDetail, ScoreRing, MiniFunnel, SourceChip });
