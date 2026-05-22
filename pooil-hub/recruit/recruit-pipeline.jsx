// Recruit Redesign — Pipeline / Kanban
// Desktop kanban + mobile kanban + branch-needs board

const { useState: useStatePipe } = React;

// ─────────────────────────────────────────────────────────────────────
// Mock data — shared across pipeline views
// ─────────────────────────────────────────────────────────────────────
const POSITION_TAGS = {
  fuel:  { label: "ปั๊มน้ำมัน", c: "#dc2626", bg: "#fee2e2", icon: "fuel" },
  seven: { label: "7-Eleven",   c: "#16a34a", bg: "#dcfce7", icon: "store" },
  hotel: { label: "ผจก.โรงแรม", c: "#2563eb", bg: "#dbeafe", icon: "building" },
  house: { label: "แม่บ้าน",     c: "#b45309", bg: "#fef3c7", icon: "users" },
};

const STAGES = [
  { key: "new",     title: "ใหม่",       c: "#1e3aff", bg: "#eef1ff", hint: "ต้องคัดกรอง" },
  { key: "screen",  title: "คัดกรอง",    c: "#f5b800", bg: "#fef6cf", hint: "ต้องโทร / นัดสัมภาษณ์" },
  { key: "intv",    title: "สัมภาษณ์",   c: "#f97316", bg: "#ffe8d4", hint: "รอผลสัมภาษณ์" },
  { key: "offer",   title: "เสนองาน",    c: "#8b5cf6", bg: "#ede9fe", hint: "รอตอบรับ" },
  { key: "hired",   title: "รับเข้า",     c: "#16a34a", bg: "#dcfce7", hint: "เริ่มงานแล้ว" },
];

const APPLICANTS = [
  // ใหม่
  { id: "a1", name: "ปัทมา สุขเสริม", pos: "fuel", stage: "new", score: 87, days: 0, hot: true },
  { id: "a2", name: "สมหวัง ใจดี",    pos: "hotel", stage: "new", score: 91, days: 0, hot: true },
  { id: "a3", name: "สมชาย ใจดี",      pos: "fuel", stage: "new", score: 76, days: 1 },
  { id: "a4", name: "นภัส แสงดาว",    pos: "seven", stage: "new", score: 68, days: 1 },
  { id: "a5", name: "วิภา เพ็ชรงาม",  pos: "house", stage: "new", score: 54, days: 2 },
  // คัดกรอง
  { id: "a6", name: "ฉัตรชัย วงศ์ดี", pos: "fuel", stage: "screen", score: 72, days: 3, overdue: true },
  { id: "a7", name: "ประไพ แก้วใส",  pos: "house", stage: "screen", score: 72, days: 2 },
  { id: "a8", name: "ธีรพล พิทักษ์",  pos: "fuel", stage: "screen", score: 65, days: 1 },
  { id: "a9", name: "สุดา ทองคำ",     pos: "seven", stage: "screen", score: 81, days: 4, overdue: true },
  // สัมภาษณ์
  { id: "a10", name: "วรรณา ดีงาม",  pos: "fuel", stage: "intv", score: 84, days: 2, scheduled: "พ. 24 · 14:00" },
  { id: "a11", name: "ภานุพงศ์ มั่นคง", pos: "hotel", stage: "intv", score: 78, days: 3, scheduled: "พฤ. 25 · 10:00" },
  { id: "a12", name: "จันทร์เพ็ญ ใจดี", pos: "house", stage: "intv", score: 70, days: 1, scheduled: "พ. 24 · 09:00" },
  // เสนอ
  { id: "a13", name: "พัชรินทร์ สุขใจ", pos: "fuel", stage: "offer", score: 89, days: 4, overdue: true },
  { id: "a14", name: "อภิชาติ รุ่งเรือง", pos: "hotel", stage: "offer", score: 92, days: 2 },
  // รับ
  { id: "a15", name: "สมศักดิ์ ดีพร้อม", pos: "fuel", stage: "hired", score: 88, days: 0 },
];

const BRANCH_NEEDS = [
  { branch: "ปั๊ม Pooil · ขอนแก่น 02",  pos: "fuel",  need: 2, urgency: "เร่งด่วน", reason: "พนักงานเก่าลาออก 2 คน · กะดึกไม่มีคน", since: "2 วัน" },
  { branch: "7-Eleven Pooil · ตลาดแค",  pos: "seven", need: 1, urgency: "ปกติ",     reason: "ขยายเวลาเปิดเป็น 24 ชม.",            since: "5 วัน" },
  { branch: "โรงแรม Pooil · นครราชสีมา", pos: "house", need: 3, urgency: "เร่งด่วน", reason: "ห้องพักเพิ่ม 30 ห้อง",                since: "1 วัน" },
  { branch: "ปั๊ม Pooil · ปตท. โนนคอย", pos: "fuel",  need: 1, urgency: "ปกติ",     reason: "หมุนเวียนกะ",                          since: "7 วัน" },
];

// ─────────────────────────────────────────────────────────────────────
// Reusable: Applicant card (kanban)
// ─────────────────────────────────────────────────────────────────────
const KCard = ({ a, compact = false }) => {
  const p = POSITION_TAGS[a.pos];
  const c = a.score >= 75 ? "#16a34a" : a.score >= 50 ? "#f5b800" : "#dc2626";
  return (
    <div style={{
      background: "white", borderRadius: 10,
      border: a.overdue ? "1.5px solid #dc2626" : "1px solid var(--border)",
      padding: 10, boxShadow: "0 1px 2px rgba(15,23,42,.04)",
      cursor: "grab", position: "relative",
    }}>
      {a.hot && (
        <span style={{
          position: "absolute", top: -6, right: 8, background: "var(--danger)",
          color: "white", fontSize: 9, fontWeight: 700, padding: "1px 7px", borderRadius: 999,
        }}>🔥 ด่วน</span>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div className="rc-avatar" style={{ width: 30, height: 30, fontSize: 12 }}>{a.name.charAt(0)}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
            <span style={{ fontSize: 9.5, padding: "1px 6px", borderRadius: 4, background: p.bg, color: p.c, fontWeight: 600 }}>{p.label}</span>
          </div>
        </div>
        <div style={{ textAlign: "center", flexShrink: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: c, fontFamily: "var(--f-display)", lineHeight: 1 }}>{a.score}</div>
          <div style={{ fontSize: 8.5, color: "var(--text-3)", marginTop: 1 }}>AI</div>
        </div>
      </div>
      {!compact && (a.scheduled || a.days > 0 || a.overdue) && (
        <div style={{
          marginTop: 8, paddingTop: 8, borderTop: "1px dashed var(--border)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          fontSize: 10.5, color: a.overdue ? "#dc2626" : "var(--text-3)",
        }}>
          {a.scheduled ? (
            <span><Icon name="calendar" size={10}/> {a.scheduled}</span>
          ) : a.overdue ? (
            <span style={{ fontWeight: 600 }}>⚠ ค้าง {a.days} วัน</span>
          ) : (
            <span>ใน stage {a.days} วัน</span>
          )}
          <Icon name="chevR" size={11}/>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// Pipeline — DESKTOP
// ─────────────────────────────────────────────────────────────────────
const PipelineDesktop = () => {
  const [filterPos, setFilterPos] = useStatePipe("all");
  const visible = APPLICANTS.filter((a) => filterPos === "all" || a.pos === filterPos);

  const counts = STAGES.reduce((acc, s) => {
    acc[s.key] = visible.filter((a) => a.stage === s.key).length;
    return acc;
  }, {});
  const overdueCount = visible.filter((a) => a.overdue).length;

  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />

        {/* Hero */}
        <div style={{ padding: "20px 28px 0", background: "white", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <span style={{ width: 48, height: 48, background: "var(--brand-50)", borderRadius: 12, display: "grid", placeItems: "center" }}>
              <Icon name="grid" size={24} color="var(--brand)"/>
            </span>
            <div style={{ flex: 1 }}>
              <SectionPill num="05" label="Pipeline"/>
              <div style={{ marginTop: 4 }}>
                <Title first="Pipeline" accent="ของผู้สมัครทั้งหมด" size={28}/>
              </div>
              <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 2 }}>
                ลากการ์ดเพื่อย้าย stage · ทำ tag ทันที · เห็นว่าต้องเคลียอะไร
              </div>
            </div>
            <div style={{ background: "#fee2e2", color: "#dc2626", padding: "10px 14px", borderRadius: 10, display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 20, fontWeight: 800, fontFamily: "var(--f-display)" }}>{overdueCount}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.1 }}>ค้างเกินกำหนด</div>
                <div style={{ fontSize: 10, opacity: .8 }}>ต้องเคลียวันนี้</div>
              </div>
            </div>
            <button className="ch-btn"><Icon name="bolt" size={13}/> เคลียทั้งหมดด้วย AI</button>
          </div>

          {/* Filters */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 18, paddingBottom: 14 }}>
            <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>ตำแหน่ง:</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => setFilterPos("all")} style={{
                padding: "6px 12px", borderRadius: 999, border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                background: filterPos === "all" ? "var(--navy)" : "var(--bg-2)",
                color: filterPos === "all" ? "white" : "var(--text-2)",
              }}>
                ทั้งหมด · {APPLICANTS.length}
              </button>
              {Object.entries(POSITION_TAGS).map(([k, p]) => {
                const n = APPLICANTS.filter((a) => a.pos === k).length;
                const active = filterPos === k;
                return (
                  <button key={k} onClick={() => setFilterPos(k)} style={{
                    padding: "6px 12px", borderRadius: 999, border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                    background: active ? p.c : p.bg, color: active ? "white" : p.c,
                    display: "flex", alignItems: "center", gap: 5,
                  }}>
                    <Icon name={p.icon} size={11}/> {p.label} · {n}
                  </button>
                );
              })}
            </div>
            <div style={{ width: 1, height: 22, background: "var(--border)", margin: "0 4px" }}/>
            <span style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>มุมมอง:</span>
            <div style={{ display: "flex", background: "var(--bg-2)", borderRadius: 8, padding: 2 }}>
              <button style={{ padding: "5px 10px", background: "white", borderRadius: 6, border: 0, fontSize: 11.5, fontWeight: 600, color: "var(--navy)", boxShadow: "0 1px 2px rgba(0,0,0,.06)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "inherit" }}>
                <Icon name="grid" size={11}/> Kanban
              </button>
              <button style={{ padding: "5px 10px", background: "transparent", border: 0, fontSize: 11.5, fontWeight: 500, color: "var(--text-3)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "inherit" }}>
                <Icon name="list" size={11}/> List
              </button>
              <button style={{ padding: "5px 10px", background: "transparent", border: 0, fontSize: 11.5, fontWeight: 500, color: "var(--text-3)", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, fontFamily: "inherit" }}>
                <Icon name="calendar" size={11}/> Timeline
              </button>
            </div>
            <div style={{ flex: 1 }}/>
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--bg-2)", padding: "6px 10px", borderRadius: 8 }}>
              <Icon name="search" size={13} color="var(--text-3)"/>
              <input placeholder="ค้นชื่อ / เบอร์" style={{ border: 0, outline: 0, background: "transparent", fontSize: 12, fontFamily: "inherit", width: 140 }}/>
            </div>
          </div>
        </div>

        {/* 2-col: Kanban + Branch Needs */}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 320px", minHeight: 0 }}>
          {/* Kanban */}
          <div style={{ padding: 16, overflowX: "auto", overflowY: "hidden", background: "var(--bg-2)" }}>
            <div style={{ display: "flex", gap: 12, minHeight: "100%" }}>
              {STAGES.map((s) => {
                const cards = visible.filter((a) => a.stage === s.key);
                return (
                  <div key={s.key} style={{ width: 240, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {/* Column header */}
                    <div style={{
                      background: "white", borderRadius: 10, padding: "10px 12px",
                      borderTop: "3px solid " + s.c,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 999, background: s.c }}/>
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)", flex: 1 }}>{s.title}</div>
                        <span style={{ background: s.bg, color: s.c, padding: "1px 8px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>{cards.length}</span>
                      </div>
                      <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 3 }}>{s.hint}</div>
                    </div>
                    {/* Cards */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
                      {cards.map((a) => <KCard key={a.id} a={a}/>)}
                      <button style={{
                        padding: "8px 10px", borderRadius: 8, border: "1.5px dashed var(--border-strong)",
                        background: "transparent", color: "var(--text-3)", fontSize: 11, fontWeight: 600,
                        cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
                      }}>
                        <Icon name="plus" size={11}/> เพิ่ม / ลากมา
                      </button>
                    </div>
                  </div>
                );
              })}
              {/* Rejected column (collapsed) */}
              <div style={{ width: 60, flexShrink: 0, background: "var(--bg-3)", borderRadius: 10, padding: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: 12, fontWeight: 700, color: "var(--text-2)", marginTop: 8 }}>ไม่ผ่าน / ถอน</div>
                <span style={{ background: "white", color: "var(--text-3)", padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>18</span>
                <Icon name="chevR" size={12} color="var(--text-3)"/>
              </div>
            </div>
          </div>

          {/* Branch needs side panel */}
          <div style={{
            borderLeft: "1px solid var(--border)", background: "white",
            overflowY: "auto", padding: 16,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: "#fef3c7", display: "grid", placeItems: "center" }}>
                <Icon name="building" size={14} color="#b45309"/>
              </span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>สาขาแจ้งขาดคน</div>
                <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{BRANCH_NEEDS.length} คำขอ · ขาดรวม {BRANCH_NEEDS.reduce((a,b) => a + b.need, 0)} คน</div>
              </div>
            </div>

            {/* Position-shortage summary */}
            <div style={{ background: "var(--bg-2)", borderRadius: 10, padding: 12, marginTop: 12 }}>
              <div style={{ fontSize: 10.5, color: "var(--text-3)", fontFamily: "var(--f-mono)", marginBottom: 8 }}>สรุปตามตำแหน่ง</div>
              {[
                ["fuel", 3, 1, "ขาด 2"],
                ["seven", 1, 0, "ขาด 1"],
                ["hotel", 0, 1, "เกิน"],
                ["house", 3, 0, "ขาด 3"],
              ].map(([k, need, hired, status]) => {
                const p = POSITION_TAGS[k];
                const lack = status.startsWith("ขาด");
                return (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: "1px dashed var(--border)" }}>
                    <span style={{ width: 6, height: 6, borderRadius: 999, background: p.c }}/>
                    <div style={{ flex: 1, fontSize: 12, fontWeight: 500, color: "var(--text)" }}>{p.label}</div>
                    <span style={{
                      fontSize: 10.5, padding: "1px 8px", borderRadius: 999, fontWeight: 700,
                      background: lack ? "#fee2e2" : "#dcfce7",
                      color: lack ? "#dc2626" : "#166534",
                    }}>{status}</span>
                  </div>
                );
              })}
            </div>

            {/* Branch requests */}
            <div style={{ fontSize: 10.5, color: "var(--text-3)", fontFamily: "var(--f-mono)", marginTop: 16, marginBottom: 6 }}>คำขอจากสาขา</div>
            {BRANCH_NEEDS.map((b, i) => {
              const p = POSITION_TAGS[b.pos];
              const urgent = b.urgency === "เร่งด่วน";
              return (
                <div key={i} style={{
                  background: urgent ? "linear-gradient(135deg, #fff7ed, white)" : "white",
                  border: "1px solid " + (urgent ? "#fdba74" : "var(--border)"),
                  borderRadius: 10, padding: 12, marginBottom: 8,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    {urgent && <span style={{ background: "#dc2626", color: "white", fontSize: 9, padding: "1px 6px", borderRadius: 4, fontWeight: 700 }}>เร่งด่วน</span>}
                    <span style={{ fontSize: 9.5, padding: "1px 6px", borderRadius: 4, background: p.bg, color: p.c, fontWeight: 600 }}>{p.label}</span>
                    <span style={{ marginLeft: "auto", fontSize: 10, color: "var(--text-3)" }}>{b.since}</span>
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)" }}>{b.branch}</div>
                  <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 3, lineHeight: 1.4 }}>
                    ขาด <b style={{ color: urgent ? "#dc2626" : "var(--navy)" }}>{b.need} คน</b> · {b.reason}
                  </div>
                  <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                    <button style={{ flex: 1, padding: "5px 0", borderRadius: 6, border: "1px solid var(--border)", background: "white", fontSize: 10.5, fontWeight: 600, color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit" }}>ดูประกาศ</button>
                    <button style={{ flex: 1, padding: "5px 0", borderRadius: 6, border: 0, background: "var(--brand)", color: "white", fontSize: 10.5, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>หาให้</button>
                  </div>
                </div>
              );
            })}

            <button style={{
              width: "100%", padding: 10, borderRadius: 10,
              border: "1.5px dashed var(--border-strong)", background: "transparent",
              color: "var(--text-2)", fontSize: 12, fontWeight: 600, marginTop: 4,
              cursor: "pointer", fontFamily: "inherit",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            }}>
              <Icon name="plus" size={12}/> ขอคนเพิ่ม (สำหรับ ผจก. สาขา)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────
// Pipeline — MOBILE
// ─────────────────────────────────────────────────────────────────────
const PipelineMobile = () => {
  const [stage, setStage] = useStatePipe("new");
  const cards = APPLICANTS.filter((a) => a.stage === stage);
  const cur = STAGES.find((s) => s.key === stage);

  return (
    <>
      {/* Top */}
      <div style={{ background: "white", padding: "12px 14px 0", borderBottom: "1px solid var(--border)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
            <Icon name="chevL" size={16} color="var(--text-2)"/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>Pipeline</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>ผู้สมัครทั้งหมด</div>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
            <Icon name="filter" size={14} color="var(--text-2)"/>
          </div>
        </div>

        {/* Position filter chips */}
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 10 }}>
          <span style={{ fontSize: 11, padding: "5px 11px", borderRadius: 999, background: "var(--navy)", color: "white", fontWeight: 600, whiteSpace: "nowrap" }}>ทั้งหมด</span>
          {Object.entries(POSITION_TAGS).map(([k, p]) => (
            <span key={k} style={{ fontSize: 11, padding: "5px 11px", borderRadius: 999, background: p.bg, color: p.c, fontWeight: 600, whiteSpace: "nowrap", display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Icon name={p.icon} size={10}/> {p.label}
            </span>
          ))}
        </div>

        {/* Stage tabs */}
        <div style={{ display: "flex", gap: 4, overflowX: "auto", marginBottom: -1 }}>
          {STAGES.map((s) => {
            const n = APPLICANTS.filter((a) => a.stage === s.key).length;
            const active = stage === s.key;
            return (
              <button key={s.key} onClick={() => setStage(s.key)} style={{
                padding: "8px 10px", border: 0, background: "transparent",
                color: active ? s.c : "var(--text-2)",
                borderBottom: "2px solid " + (active ? s.c : "transparent"),
                fontSize: 12, fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 4,
              }}>
                {s.title}
                <span style={{ background: active ? s.bg : "var(--bg-3)", color: active ? s.c : "var(--text-2)", padding: "0 6px", borderRadius: 999, fontSize: 10 }}>{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage banner */}
      <div style={{ background: cur.bg, padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: cur.c }}/>
        <div style={{ fontSize: 12, color: cur.c, fontWeight: 600 }}>{cur.title} · ต้อง<b>{cur.hint}</b></div>
      </div>

      {/* Cards */}
      <div className="rc-screen-body" style={{ padding: 12, gap: 8, background: "var(--bg-2)" }}>
        {cards.map((a) => {
          const p = POSITION_TAGS[a.pos];
          const c = a.score >= 75 ? "#16a34a" : a.score >= 50 ? "#f5b800" : "#dc2626";
          return (
            <div key={a.id} style={{
              background: "white", borderRadius: 12, padding: 12,
              border: a.overdue ? "1.5px solid #dc2626" : "1px solid var(--border)",
              position: "relative",
            }}>
              {a.hot && <span style={{ position: "absolute", top: -6, right: 10, background: "var(--danger)", color: "white", fontSize: 9, fontWeight: 700, padding: "1px 7px", borderRadius: 999 }}>🔥</span>}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div className="rc-avatar" style={{ width: 38, height: 38, fontSize: 15 }}>{a.name.charAt(0)}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--navy)" }}>{a.name}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 3 }}>
                    <span style={{ fontSize: 9.5, padding: "1px 6px", borderRadius: 4, background: p.bg, color: p.c, fontWeight: 600 }}>{p.label}</span>
                    {a.scheduled && <span style={{ fontSize: 10, color: "var(--text-3)" }}>📅 {a.scheduled}</span>}
                    {a.overdue && <span style={{ fontSize: 10, color: "#dc2626", fontWeight: 600 }}>⚠ ค้าง {a.days}d</span>}
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 15, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{a.score}</div>
                  <div style={{ fontSize: 9, color: "var(--text-3)" }}>AI</div>
                </div>
              </div>
              {/* Quick actions */}
              <div style={{ display: "flex", gap: 4, marginTop: 10, paddingTop: 8, borderTop: "1px dashed var(--border)" }}>
                <button style={{ flex: 1, padding: "6px 0", borderRadius: 8, border: "1px solid var(--border)", background: "white", fontSize: 10.5, fontWeight: 600, color: "var(--text-2)", fontFamily: "inherit" }}>
                  ดู
                </button>
                <button style={{ flex: 1.5, padding: "6px 0", borderRadius: 8, border: 0, background: "var(--brand)", color: "white", fontSize: 10.5, fontWeight: 700, fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                  → ย้ายไป {STAGES[STAGES.findIndex(s => s.key === stage) + 1]?.title || "รับเข้า"}
                </button>
              </div>
            </div>
          );
        })}

        {/* Branch needs banner — collapsible */}
        <div style={{ background: "linear-gradient(135deg, #fef3c7, white)", border: "1px solid #fdba74", borderRadius: 12, padding: 12, marginTop: 8 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 20 }}>🏢</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#b45309" }}>สาขาแจ้งขาด 7 คน</div>
              <div style={{ fontSize: 10.5, color: "var(--text-2)" }}>เร่งด่วน 5 · ปกติ 2</div>
            </div>
            <Icon name="chevR" size={14} color="#b45309"/>
          </div>
        </div>
      </div>

      {/* Sticky bottom: bulk action */}
      <div style={{ background: "white", borderTop: "1px solid var(--border)", padding: "10px 14px 16px", display: "flex", alignItems: "center", gap: 8 }}>
        <button style={{ width: 36, height: 36, borderRadius: 8, background: "var(--bg-2)", border: 0, display: "grid", placeItems: "center", cursor: "pointer" }}>
          <Icon name="check" size={14} color="var(--text-2)"/>
        </button>
        <div style={{ flex: 1, fontSize: 11.5, color: "var(--text-3)" }}>เลือกหลายคนเพื่อย้ายพร้อมกัน</div>
        <button style={{ padding: "8px 14px", borderRadius: 8, background: "var(--brand)", color: "white", border: 0, fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>
          + ขั้นถัดไป
        </button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────
// Branch Needs — Desktop (a page for managers to file requests)
// ─────────────────────────────────────────────────────────────────────
const BranchNeedsPage = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form" />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar />

      <div style={{ padding: "20px 28px 0" }}>
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <span style={{ width: 48, height: 48, background: "#fef3c7", borderRadius: 12, display: "grid", placeItems: "center" }}>
            <Icon name="building" size={24} color="#b45309"/>
          </span>
          <div style={{ flex: 1 }}>
            <SectionPill num="06" label="ความต้องการของสาขา"/>
            <div style={{ marginTop: 4 }}>
              <Title first="สาขาขาด" accent="ใครบ้าง" size={28}/>
            </div>
            <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 2 }}>
              ผจก. สาขาแจ้งขาดคน · HR เห็นภาพรวม · กดเชื่อมกับประกาศที่เปิดอยู่
            </div>
          </div>
          <button className="ch-btn"><Icon name="plus" size={13}/> สาขาแจ้งคำขอใหม่</button>
        </div>

        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 18 }}>
          {[
            ["7", "คำขอที่เปิดอยู่", "var(--brand)", "var(--brand-50)"],
            ["12", "คนที่ขาดรวม", "var(--danger)", "#fee2e2"],
            ["5", "เร่งด่วน", "#f97316", "#ffe8d4"],
            ["3.4 วัน", "เวลาเฉลี่ยรอ", "#8b5cf6", "#ede9fe"],
          ].map(([n, l, c, bg]) => (
            <div key={l} style={{ background: "white", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 36, height: 36, borderRadius: 10, background: bg, display: "grid", placeItems: "center", color: c, fontSize: 16, fontWeight: 800, fontFamily: "var(--f-display)" }}>{n.charAt(0)}</span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c, fontFamily: "var(--f-display)", lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{l}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "20px 28px 28px", display: "grid", gridTemplateColumns: "1fr 380px", gap: 14 }}>
        {/* Branch list — grouped */}
        <div className="ch-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", padding: "12px 16px", borderBottom: "1px solid var(--border)", background: "var(--bg-2)", fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>
            <div style={{ flex: 2 }}>สาขา</div>
            <div style={{ flex: 1 }}>ตำแหน่ง</div>
            <div style={{ width: 70, textAlign: "center" }}>ขาด</div>
            <div style={{ width: 100 }}>แจ้งเมื่อ</div>
            <div style={{ width: 110 }}>ประกาศ</div>
            <div style={{ width: 100 }}/>
          </div>
          {BRANCH_NEEDS.map((b, i) => {
            const p = POSITION_TAGS[b.pos];
            const urgent = b.urgency === "เร่งด่วน";
            return (
              <div key={i} style={{ display: "flex", padding: "14px 16px", borderBottom: "1px solid var(--border)", alignItems: "center", background: urgent ? "linear-gradient(90deg, #fff7ed 0%, white 30%)" : "white" }}>
                <div style={{ flex: 2 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    {urgent && <span style={{ background: "#dc2626", color: "white", fontSize: 9, padding: "1px 6px", borderRadius: 4, fontWeight: 700 }}>เร่งด่วน</span>}
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{b.branch}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>{b.reason}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 4, background: p.bg, color: p.c, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 4 }}>
                    <Icon name={p.icon} size={11}/> {p.label}
                  </span>
                </div>
                <div style={{ width: 70, textAlign: "center", fontSize: 18, fontWeight: 800, color: urgent ? "#dc2626" : "var(--navy)", fontFamily: "var(--f-display)" }}>{b.need}</div>
                <div style={{ width: 100, fontSize: 11.5, color: "var(--text-2)" }}>{b.since}ที่แล้ว</div>
                <div style={{ width: 110 }}>
                  <span style={{ fontSize: 10, color: "var(--ok)", background: "#dcfce7", padding: "2px 8px", borderRadius: 4, fontWeight: 600 }}>เชื่อมแล้ว</span>
                  <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>{p.label}</div>
                </div>
                <div style={{ width: 100 }}>
                  <button style={{ padding: "6px 12px", borderRadius: 6, background: "var(--brand-50)", color: "var(--brand)", border: 0, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>
                    หาคน →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Sidebar: form to submit a new request (mock) */}
        <div className="ch-card" style={{ padding: 18, height: "fit-content" }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>แจ้งคำขอใหม่</div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>สำหรับ ผจก. สาขา · จะถึง HR ทันที</div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <div className="rc-label">สาขา</div>
              <select className="rc-input" style={{ appearance: "none" }}>
                <option>ปั๊ม Pooil · ขอนแก่น 02</option>
              </select>
            </div>
            <div>
              <div className="rc-label">ตำแหน่งที่ขาด</div>
              <select className="rc-input" style={{ appearance: "none" }}>
                <option>พนักงานปั๊มน้ำมัน</option>
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <div className="rc-label">จำนวน</div>
                <input className="rc-input" defaultValue="2"/>
              </div>
              <div>
                <div className="rc-label">ความเร่งด่วน</div>
                <select className="rc-input" style={{ appearance: "none" }}>
                  <option>เร่งด่วน</option>
                  <option>ปกติ</option>
                </select>
              </div>
            </div>
            <div>
              <div className="rc-label">เหตุผล</div>
              <textarea className="rc-input" style={{ minHeight: 70, resize: "vertical" }} placeholder="เช่น พนักงานเก่าลาออก 2 คน · กะดึกไม่มีคน"/>
            </div>

            <div style={{ background: "var(--brand-50)", borderRadius: 10, padding: 12, display: "flex", gap: 8, fontSize: 11.5, color: "var(--text-2)" }}>
              <Icon name="spark" size={14} color="var(--brand)"/>
              <span><b style={{ color: "var(--brand)" }}>AI ตรวจ:</b> มีประกาศ "พนักงานปั๊มน้ำมัน" เปิดอยู่ · ระบบจะเชื่อมให้อัตโนมัติ</span>
            </div>

            <button className="ch-btn" style={{ width: "100%", justifyContent: "center" }}>
              <Icon name="check" size={13}/> ส่งคำขอ
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { PipelineDesktop, PipelineMobile, BranchNeedsPage });
