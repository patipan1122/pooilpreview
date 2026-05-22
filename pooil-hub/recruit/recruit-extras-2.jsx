// Recruit Redesign — Priority 2-3 features
// Exec Dashboard · Talent Pool · Auto-screen Rules · Referral · Permission · PDPA

const { useState: useStateP2 } = React;

// Shared mini bar chart
const BarChart = ({ data, max, color = "var(--brand)", w = 380, h = 80 }) => {
  const m = max || Math.max(...data.map(d => d.v));
  const bw = (w - data.length * 6) / data.length;
  return (
    <svg width={w} height={h + 16} style={{ display: "block" }}>
      {data.map((d, i) => {
        const bh = (d.v / m) * h;
        const x = i * (bw + 6);
        return (
          <g key={i}>
            <rect x={x} y={h - bh} width={bw} height={bh} rx={3} fill={d.c || color} opacity={d.dim ? .35 : 1}/>
            <text x={x + bw/2} y={h + 12} fontSize="9" fill="#94a3b8" textAnchor="middle">{d.l}</text>
          </g>
        );
      })}
    </svg>
  );
};

// ══════════════════════════════════════════════════════
// 10A — Exec Dashboard (desktop)
// ══════════════════════════════════════════════════════
const ExecDashboard = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="dashboard"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="10" pill="Dashboard" title="ภาพรวม" accent="การสรรหา" iconName="grid"
        sub="สำหรับผู้บริหาร · ดูแล้วรู้ทันทีว่าสาขาไหน/ตำแหน่งไหนน่าห่วง"
        right={<>
          <select className="ch-btn secondary" style={{ background: "white", padding: "6px 12px" }}>
            <option>30 วันล่าสุด</option><option>เดือนนี้</option><option>ไตรมาส</option>
          </select>
          <button className="ch-btn"><Icon name="download" size={13}/> ส่งออก PDF</button>
        </>}
      />

      <div style={{ padding: "16px 28px 28px" }}>
        {/* Top KPI row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10, marginBottom: 14 }}>
          {[
            ["108", "ใบสมัครเดือนนี้", "+42%", "var(--ok)", "var(--brand)", "var(--brand-50)"],
            ["12.4%", "Conversion rate", "+3.1%", "var(--ok)", "#16a34a", "#dcfce7"],
            ["8.2 วัน", "Time to hire", "-2.1d", "var(--ok)", "#8b5cf6", "#ede9fe"],
            ["฿420", "Cost per applicant", "-฿85", "var(--ok)", "#f97316", "#ffe8d4"],
            ["7", "ตำแหน่งยังขาดคน", "+2", "var(--danger)", "var(--danger)", "#fee2e2"],
          ].map(([n, l, ch, cc, c, bg]) => (
            <div key={l} style={{ background: "white", borderRadius: 12, padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ width: 32, height: 32, borderRadius: 8, background: bg, color: c, display: "grid", placeItems: "center" }}>
                  <Icon name="growth" size={15}/>
                </span>
                <span style={{ fontSize: 11, color: cc, fontWeight: 700, marginLeft: "auto" }}>{ch}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "var(--navy)", fontFamily: "var(--f-display)", lineHeight: 1.1 }}>{n}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 3 }}>{l}</div>
            </div>
          ))}
        </div>

        {/* Big charts row */}
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr", gap: 14, marginBottom: 14 }}>
          {/* Funnel over time */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>Funnel · 30 วันล่าสุด</div>
                <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2 }}>คนเข้า → คนผ่าน → คนรับเข้า</div>
              </div>
              <div style={{ flex: 1 }}/>
              <div style={{ display: "flex", gap: 10, fontSize: 11, color: "var(--text-2)" }}>
                <span><span style={{ width: 8, height: 8, background: "var(--brand)", borderRadius: 2, display: "inline-block", marginRight: 4 }}/>สมัคร</span>
                <span><span style={{ width: 8, height: 8, background: "#f5b800", borderRadius: 2, display: "inline-block", marginRight: 4 }}/>คัด</span>
                <span><span style={{ width: 8, height: 8, background: "#f97316", borderRadius: 2, display: "inline-block", marginRight: 4 }}/>สัมภาษณ์</span>
                <span><span style={{ width: 8, height: 8, background: "#16a34a", borderRadius: 2, display: "inline-block", marginRight: 4 }}/>รับ</span>
              </div>
            </div>
            <svg width="100%" height="180" viewBox="0 0 540 180" style={{ display: "block" }}>
              {/* Stacked area faux */}
              {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
                const x = i * 45 + 10;
                const apply = 30 + Math.sin(i/2) * 8 + i * 1.2;
                const screen = apply * 0.45 + Math.cos(i/3) * 4;
                const intv = screen * 0.4;
                const hired = intv * 0.15;
                return (
                  <g key={i}>
                    <rect x={x} y={180 - apply * 3.5} width={38} height={apply * 3.5} rx={3} fill="#eef1ff"/>
                    <rect x={x} y={180 - (screen + intv + hired) * 3.5} width={38} height={screen * 3.5} rx={3} fill="#fef6cf"/>
                    <rect x={x} y={180 - (intv + hired) * 3.5} width={38} height={intv * 3.5} rx={3} fill="#ffe8d4"/>
                    <rect x={x} y={180 - hired * 3.5} width={38} height={hired * 3.5} rx={3} fill="#16a34a"/>
                  </g>
                );
              })}
              {/* Trend line */}
              <path d="M 25 110 Q 80 100 130 95 T 250 80 T 380 65 T 530 50" stroke="var(--brand)" strokeWidth="2" fill="none" strokeLinecap="round"/>
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 9.5, color: "var(--text-3)" }}>
              {["22 เม.ย","26","30","4 พ.ค","8","12","16","20","วันนี้"].map((l) => <span key={l}>{l}</span>)}
            </div>
          </div>

          {/* Source ROI */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>Source · ROI</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, marginBottom: 12 }}>conversion สมัคร → รับเข้า</div>
            {[
              ["💬 LINE OA",     67, 8, "#06c755", "11.9%"],
              ["📘 Facebook ad", 24, 1, "#1877f2", "4.2%"],
              ["🎵 TikTok",      18, 2, "#000",    "11.1%"],
              ["📋 JobsDB",      12, 1, "#dc2626", "8.3%"],
              ["📲 QR หน้าสาขา",  11, 3, "#f59e0b", "27.3%"],
            ].map(([n, a, h, c, conv]) => (
              <div key={n} style={{ marginBottom: 10 }}>
                <div style={{ display: "flex", fontSize: 11.5, marginBottom: 4 }}>
                  <span style={{ flex: 1, color: "var(--text)", fontWeight: 500 }}>{n}</span>
                  <span style={{ color: "var(--text-3)" }}>{a} → <b style={{ color: c }}>{h}</b> ({conv})</span>
                </div>
                <div style={{ height: 5, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${(a/67)*100}%`, height: "100%", background: c, opacity: .3 }}/>
                  <div style={{ width: `${(h/8)*30}%`, height: "100%", background: c, marginTop: -5 }}/>
                </div>
              </div>
            ))}
            <div style={{ background: "#dcfce7", color: "#166534", borderRadius: 8, padding: 10, fontSize: 11, marginTop: 4 }}>
              💡 <b>QR หน้าสาขา</b> conversion 27.3% สูงสุด · พิจารณาขยายช่องทางนี้
            </div>
          </div>

          {/* Time to hire by position */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>Time to hire · ตำแหน่ง</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 2, marginBottom: 12 }}>วันเฉลี่ยตั้งแต่ใบสมัคร → รับเข้า</div>
            {[
              ["ปั๊มน้ำมัน", 6.2, "#dc2626", "เร็ว"],
              ["7-Eleven",   7.8, "#16a34a", "ปกติ"],
              ["แม่บ้าน",     5.4, "#b45309", "เร็ว"],
              ["พนักงานขับรถ", 14.2, "#475569", "ช้า"],
              ["ผจก.โรงแรม",  21.0, "#2563eb", "ช้ามาก"],
            ].map(([n, d, c, tag]) => (
              <div key={n} style={{ display: "flex", alignItems: "center", padding: "7px 0", borderTop: "1px dashed var(--border)" }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: c, marginRight: 8 }}/>
                <span style={{ flex: 1, fontSize: 12, color: "var(--text)" }}>{n}</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", fontFamily: "var(--f-display)", marginRight: 8 }}>{d}d</span>
                <span style={{ fontSize: 9.5, padding: "1px 6px", borderRadius: 4, fontWeight: 600,
                  background: tag === "ช้ามาก" ? "#fee2e2" : tag === "ช้า" ? "#fef6cf" : "#dcfce7",
                  color: tag === "ช้ามาก" ? "#b91c1c" : tag === "ช้า" ? "#8a5a00" : "#166534",
                }}>{tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {/* Branch leaderboard */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>สาขา · กระตือรือร้น</div>
              <div style={{ flex: 1 }}/>
              <span style={{ fontSize: 10.5, color: "var(--text-3)" }}>คำขอ + การคัดสรร</span>
            </div>
            {[
              ["1", "ปั๊ม Pooil ขอนแก่น 02", "K.พีท", 12, 4, "+24%"],
              ["2", "7-Eleven ตลาดแค",        "K.แอน", 8, 2, "+18%"],
              ["3", "โรงแรม นครราชสีมา",     "K.พีท", 7, 1, "+12%"],
              ["4", "ปั๊ม ปตท. โนนคอย",      "K.แอน", 5, 2, "0%"],
              ["5", "ปั๊ม โนนพฤกษ์",         "K.พีท", 3, 0, "-8%"],
            ].map(([r, b, hr, app, hire, ch], i) => (
              <div key={r} style={{ display: "flex", alignItems: "center", padding: "8px 0", borderTop: "1px solid var(--border)" }}>
                <span style={{ width: 22, height: 22, borderRadius: 999, background: i === 0 ? "#fef3c7" : "var(--bg-2)", color: i === 0 ? "#b45309" : "var(--text-2)", fontSize: 11, fontWeight: 700, display: "grid", placeItems: "center", marginRight: 10 }}>{r}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)" }}>{b}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{hr} ดูแล</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 12, color: "var(--text)" }}>{app} ใบ · <b style={{ color: "var(--ok)" }}>{hire} รับ</b></div>
                  <div style={{ fontSize: 10, color: ch.startsWith("-") ? "var(--danger)" : "var(--ok)", fontWeight: 600 }}>{ch}</div>
                </div>
              </div>
            ))}
          </div>

          {/* HR performance */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>HR · งานเดือนนี้</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 12 }}>ใบสมัครที่ดูแล · เวลาตอบกลับเฉลี่ย</div>
            {[
              ["K.พีท",  62, "1.2 ชม", 7, "var(--brand)"],
              ["K.แอน",  46, "2.4 ชม", 4, "#16a34a"],
              ["K.นัท",  18, "5.8 ชม", 1, "#f97316"],
            ].map(([name, n, t, hire, c]) => (
              <div key={name} style={{ padding: "12px 0", borderTop: "1px solid var(--border)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <div className="rc-avatar" style={{ width: 28, height: 28, fontSize: 11, background: c }}>{name.charAt(2)}</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)", flex: 1 }}>{name}</div>
                  <span style={{ fontSize: 11, color: "var(--text-2)" }}>{n} ใบ</span>
                  <span style={{ fontSize: 11, color: "var(--text-3)" }}>· ตอบเฉลี่ย {t}</span>
                  <span style={{ fontSize: 11, color: "var(--ok)", fontWeight: 700 }}>· {hire} รับ</span>
                </div>
                <div style={{ height: 5, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ width: `${(n/62)*100}%`, height: "100%", background: c }}/>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
// 11A — Talent Pool (desktop)
// ══════════════════════════════════════════════════════
const TalentPoolDesktop = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="11" pill="Talent Pool" title="คนเก่า" accent="ที่น่าเรียกกลับ" iconName="users" iconBg="#ede9fe" iconC="#8b5cf6"
        sub="คนที่ไม่ผ่านครั้งก่อน แต่ AI score ดี · เก็บไว้สำหรับตำแหน่งใหม่"
        right={<>
          <button className="ch-btn secondary"><Icon name="filter" size={13}/> ตัวกรอง</button>
          <button className="ch-btn"><Icon name="msg" size={13}/> ส่งข้อความหลายคน</button>
        </>}
      />

      <div style={{ padding: "16px 28px 28px" }}>
        {/* Smart suggestions */}
        <div style={{ background: "linear-gradient(135deg, #eef1ff 0%, white 60%)", border: "1px solid var(--brand-100)", borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Icon name="spark" size={18} color="var(--brand)"/>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--brand)" }}>AI แนะนำ · ตำแหน่ง "พนักงานปั๊ม" เปิดใหม่</div>
            <div style={{ flex: 1 }}/>
            <button className="ch-btn" style={{ height: 30 }}>ดูทั้ง 12 คน →</button>
          </div>
          <div style={{ fontSize: 12, color: "var(--text-2)", marginTop: 4 }}>
            มีคน 12 คนใน pool ที่เคยสมัคร 7-Eleven แต่ "พนักงานปั๊ม" ใช้ทักษะคล้ายกันมาก · score เฉลี่ย 78
          </div>
          <div style={{ display: "flex", gap: 8, marginTop: 12, overflowX: "auto" }}>
            {[
              { name: "นภัส แสงดาว", score: 84, age: 22, prev: "7-Eleven · ตลาดแค" },
              { name: "วิภา เพ็ชรงาม", score: 78, age: 31, prev: "แม่บ้าน · เต็ม" },
              { name: "สมศักดิ์ ดี",  score: 76, age: 24, prev: "ปั๊ม · ปิดรับ" },
              { name: "ภวรินทร์",     score: 81, age: 28, prev: "ผจก. · ไม่ตรง" },
              { name: "อนันต์",       score: 73, age: 19, prev: "7-Eleven · ตลาดแค" },
            ].map((p, i) => (
              <div key={i} style={{ background: "white", border: "1px solid var(--border)", borderRadius: 10, padding: 10, minWidth: 180, flexShrink: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div className="rc-avatar" style={{ width: 30, height: 30, fontSize: 12 }}>{p.name.charAt(0)}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--navy)" }}>{p.name}</div>
                    <div style={{ fontSize: 10, color: "var(--text-3)" }}>{p.age} ปี</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: "#16a34a", fontFamily: "var(--f-display)" }}>{p.score}</div>
                </div>
                <div style={{ fontSize: 10.5, color: "var(--text-2)", marginTop: 6, padding: "4px 6px", background: "var(--bg-2)", borderRadius: 4 }}>เคย: {p.prev}</div>
                <button style={{ width: "100%", marginTop: 8, padding: "5px 0", borderRadius: 6, background: "var(--brand-50)", color: "var(--brand)", border: 0, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>📩 เชิญสมัคร</button>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          {[["ทั้งหมด 86", true], ["น่ากลับมา 24"], ["ยังว่างงาน 31"], ["เคยปฏิเสธ 18"], ["จากแนะนำ 13"]].map(([t, a]) => (
            <button key={t} style={{
              padding: "6px 12px", borderRadius: 999, border: 0, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
              background: a ? "var(--navy)" : "white", color: a ? "white" : "var(--text-2)",
            }}>{t}</button>
          ))}
          <div style={{ flex: 1 }}/>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>เรียง:</span>
          <select className="ch-btn secondary" style={{ background: "white", padding: "6px 10px" }}>
            <option>AI score สูง</option><option>เพิ่งสมัคร</option><option>เก่าสุด</option>
          </select>
        </div>

        {/* Table */}
        <div className="ch-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ display: "flex", padding: "10px 16px", background: "var(--bg-2)", fontSize: 11, color: "var(--text-3)", fontWeight: 600 }}>
            <input type="checkbox" style={{ marginRight: 12 }}/>
            <div style={{ flex: 1.4 }}>คน</div>
            <div style={{ flex: 1.2 }}>เคยสมัคร</div>
            <div style={{ flex: 1 }}>ทักษะ</div>
            <div style={{ width: 80, textAlign: "center" }}>AI</div>
            <div style={{ flex: 1 }}>สถานะ</div>
            <div style={{ width: 130 }}/>
          </div>
          {[
            ["นภัส แสงดาว",  22, "7-Eleven", "ม.ค.", ["ยิ้ม","พิมพ์เร็ว","LINE"], 84, "ว่างงาน · กำลังหา"],
            ["วิภา เพ็ชรงาม", 31, "แม่บ้าน", "ก.พ.", ["ขยัน","ทำความสะอาด"],     78, "ทำงานที่อื่นชั่วคราว"],
            ["สมศักดิ์ ดี",    24, "ปั๊ม",   "ก.พ.", ["รับเงิน","คณิตเร็ว"],      76, "ว่างงาน · ยินดีฟัง"],
            ["ภวรินทร์ ส.",    28, "ผจก.",   "มี.ค.", ["บริหาร","ภาษาอังกฤษ"],    81, "ทำงานแล้ว"],
            ["อนันต์ มี",      19, "7-Eleven","พ.ค.", ["ขยัน","TikTok"],         73, "ว่างงาน · กำลังหา"],
          ].map(([name, age, prev, t, skills, score, status], i) => (
            <div key={i} style={{ display: "flex", padding: "14px 16px", borderTop: "1px solid var(--border)", alignItems: "center" }}>
              <input type="checkbox" style={{ marginRight: 12 }}/>
              <div style={{ flex: 1.4, display: "flex", alignItems: "center", gap: 8 }}>
                <div className="rc-avatar" style={{ width: 32, height: 32, fontSize: 13 }}>{name.charAt(0)}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{name}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{age} ปี</div>
                </div>
              </div>
              <div style={{ flex: 1.2 }}>
                <div style={{ fontSize: 12, color: "var(--text)" }}>{prev}</div>
                <div style={{ fontSize: 10, color: "var(--text-3)" }}>เมื่อ {t}</div>
              </div>
              <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 3 }}>
                {skills.map((s) => <span key={s} style={{ fontSize: 10, padding: "1px 6px", borderRadius: 4, background: "var(--bg-2)", color: "var(--text-2)" }}>{s}</span>)}
              </div>
              <div style={{ width: 80, textAlign: "center", fontSize: 16, fontWeight: 800, color: score >= 80 ? "#16a34a" : score >= 70 ? "#f5b800" : "var(--text-3)", fontFamily: "var(--f-display)" }}>{score}</div>
              <div style={{ flex: 1, fontSize: 11.5, color: "var(--text-2)" }}>
                {status.includes("ว่าง") && <span style={{ width: 6, height: 6, borderRadius: 999, background: "#16a34a", display: "inline-block", marginRight: 4 }}/>}
                {status}
              </div>
              <div style={{ width: 130, display: "flex", gap: 4 }}>
                <button style={{ padding: "5px 10px", borderRadius: 6, background: "var(--brand-50)", color: "var(--brand)", border: 0, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>📩 เชิญ</button>
                <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}><Icon name="dots" size={12}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
// 11B — Auto-screening rules (desktop)
// ══════════════════════════════════════════════════════
const AutoScreenRules = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="12" pill="กฎอัตโนมัติ" title="Auto" accent="คัดกรอง" iconName="bolt" iconBg="#fef6cf" iconC="#b45309"
        sub="ตั้งเงื่อนไข · ระบบทำให้ตอนใบสมัครเข้ามา"
        right={<button className="ch-btn"><Icon name="plus" size={13}/> เพิ่มกฎใหม่</button>}
      />

      <div style={{ padding: "16px 28px 28px", display: "grid", gridTemplateColumns: "1fr 360px", gap: 14 }}>
        {/* Rules list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[
            { on: true, name: "AI score ≥ 85 → ข้ามคัดกรอง", desc: "ถ้า AI ประเมิน 85+ → ย้ายไปขั้น 'สัมภาษณ์' อัตโนมัติ · ส่ง LINE นัด", fires: 18, c: "#16a34a" },
            { on: true, name: "AI score < 40 → ปฏิเสธ + ขอบคุณ", desc: "ส่งข้อความขอบคุณ + เก็บใน talent pool 60 วัน", fires: 32, c: "#dc2626" },
            { on: true, name: "เจอใน Blacklist → flag ทันที", desc: "ตรวจชื่อ · เบอร์ · บัตร ปชช. · ถ้าตรงให้ HR ดูก่อน", fires: 4, c: "#dc2626" },
            { on: true, name: "อายุ < 18 → ปฏิเสธ + ส่งกฎหมายแรงงาน", desc: "ตามกฎหมายแรงงาน · เก็บข้อมูลไว้รอจนอายุครบ", fires: 7, c: "#f97316" },
            { on: false, name: "ไม่กรอก IQ 5 ข้อครบ → ปฏิเสธ", desc: "ใบสมัครต้องครบทุก section · เปิดถ้าตำแหน่งสำคัญ", fires: 0, c: "#94a3b8" },
            { on: true, name: "สมัคร 3 ตำแหน่งใน 24 ชม. → ติด tag", desc: "อาจเป็น bot หรือคนสุ่มสมัคร · HR ต้องเช็คก่อน", fires: 2, c: "#f5b800" },
          ].map((r, i) => (
            <div key={i} className="ch-card" style={{ padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
              {/* toggle */}
              <div style={{ width: 36, height: 20, borderRadius: 999, background: r.on ? r.c : "var(--bg-3)", position: "relative", cursor: "pointer", flexShrink: 0 }}>
                <div style={{ position: "absolute", top: 2, left: r.on ? 18 : 2, width: 16, height: 16, borderRadius: 999, background: "white", transition: "left .2s" }}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)" }}>{r.name}</div>
                <div style={{ fontSize: 11.5, color: "var(--text-3)", marginTop: 2 }}>{r.desc}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--navy)", fontFamily: "var(--f-display)" }}>{r.fires}</div>
                <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>ครั้ง · 30 วัน</div>
              </div>
              <button style={{ width: 28, height: 28, borderRadius: 6, border: "1px solid var(--border)", background: "white", cursor: "pointer", display: "grid", placeItems: "center" }}><Icon name="dots" size={12}/></button>
            </div>
          ))}
        </div>

        {/* Rule builder preview */}
        <div className="ch-card" style={{ padding: 16, height: "fit-content" }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>เพิ่มกฎใหม่</div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 8 }}>เมื่อ</div>
          <select className="rc-input" style={{ appearance: "none", marginBottom: 8 }}><option>AI score</option><option>อายุ</option><option>ประสบการณ์</option></select>
          <select className="rc-input" style={{ appearance: "none", marginBottom: 8 }}><option>มากกว่าหรือเท่ากับ</option><option>น้อยกว่า</option></select>
          <input className="rc-input" defaultValue="80" style={{ marginBottom: 12 }}/>

          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 8 }}>ให้ทำ</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {[
              ["ย้ายไป stage 'สัมภาษณ์'", true],
              ["ส่ง LINE template 'เชิญสัมภาษณ์'", true],
              ["มอบหมาย HR · K.พีท", false],
              ["ติด tag 'priority'", false],
            ].map(([t, on]) => (
              <label key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 10px", borderRadius: 8, background: on ? "var(--brand-50)" : "var(--bg-2)", border: "1px solid " + (on ? "var(--brand-100)" : "transparent"), fontSize: 12, cursor: "pointer" }}>
                <input type="checkbox" defaultChecked={on}/>
                <span style={{ color: on ? "var(--brand)" : "var(--text-2)", fontWeight: on ? 600 : 500 }}>{t}</span>
              </label>
            ))}
          </div>

          <div style={{ background: "#dcfce7", borderRadius: 8, padding: 10, marginTop: 12, fontSize: 11, color: "#166534" }}>
            ✓ จะทำงานกับ <b>18 ใบ</b> ใน 30 วันที่ผ่านมา
          </div>

          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            <button className="ch-btn secondary" style={{ flex: 1, justifyContent: "center" }}>ทดสอบ</button>
            <button className="ch-btn" style={{ flex: 1, justifyContent: "center" }}>เปิดใช้งาน</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
// 12A — Referral Mobile (employee side — รับ refer link + ดู bonus)
// ══════════════════════════════════════════════════════
const ReferralMobile = () => (
  <>
    <MobileStatusBar dark/>
    <div style={{ background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", color: "white", padding: "16px 18px 28px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{ width: 32, height: 32, borderRadius: 999, background: "rgba(255,255,255,.15)", display: "grid", placeItems: "center" }}>
          <Icon name="chevL" size={16}/>
        </div>
        <div style={{ flex: 1, fontSize: 11, opacity: .8 }}>Pooil Refer · พนักงาน</div>
      </div>
      <div style={{ fontSize: 11, opacity: .8 }}>คุณได้รับโบนัสไปแล้ว</div>
      <div style={{ fontSize: 36, fontWeight: 800, fontFamily: "var(--f-display)", lineHeight: 1.1, marginTop: 2 }}>฿ 8,000</div>
      <div style={{ fontSize: 12, opacity: .9 }}>จากการแนะนำ 4 คน · กำลังรอ 2 คน</div>
      <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
        {[["แนะนำ", 4, "#86efac"], ["รอ", 2, "#fde68a"], ["จ่ายแล้ว", 4, "#86efac"]].map(([l, n, c]) => (
          <div key={l} style={{ flex: 1, background: "rgba(255,255,255,.1)", borderRadius: 10, padding: "8px 6px", textAlign: "center" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{n}</div>
            <div style={{ fontSize: 9.5, opacity: .8 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="rc-screen-body" style={{ padding: 14, gap: 12, background: "var(--bg-2)", marginTop: -10, borderTopLeftRadius: 18, borderTopRightRadius: 18, paddingTop: 14 }}>
      {/* My link */}
      <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 600, marginBottom: 6 }}>ลิงค์ของคุณ · ส่งให้เพื่อน</div>
        <div className="rc-link-pill" style={{ width: "100%", padding: "10px 12px" }}>
          <Icon name="link" size={12}/>
          <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>pooil.app/ref/PEET-89A2</span>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
          <button style={{ flex: 1, padding: "10px 0", borderRadius: 10, background: "#06c755", border: 0, color: "white", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>💬 LINE</button>
          <button style={{ flex: 1, padding: "10px 0", borderRadius: 10, background: "#1877f2", border: 0, color: "white", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>📘 FB</button>
          <button style={{ flex: 1, padding: "10px 0", borderRadius: 10, background: "var(--brand)", border: 0, color: "white", fontSize: 12, fontWeight: 700, fontFamily: "inherit" }}>📋 คัด</button>
        </div>
      </div>

      {/* Bounty */}
      <div style={{ background: "linear-gradient(135deg, #fef3c7, white)", borderRadius: 12, padding: 14, border: "1px solid #fdba74" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: "#b45309", marginBottom: 6 }}>💰 ตำแหน่งที่กำลังขาดคน</div>
        {[
          ["ปั๊มน้ำมัน", "ขอนแก่น 02", "฿2,500", true],
          ["7-Eleven", "ตลาดแค", "฿2,000"],
          ["แม่บ้าน", "โรงแรม นครราชสีมา", "฿1,500"],
        ].map(([p, b, bonus, urgent], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "8px 0", borderTop: i > 0 ? "1px dashed rgba(180,83,9,.2)" : 0 }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)" }}>{p}</div>
                {urgent && <span style={{ fontSize: 9, background: "#dc2626", color: "white", padding: "0 5px", borderRadius: 4, fontWeight: 700 }}>ด่วน</span>}
              </div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{b}</div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 800, color: "#b45309", fontFamily: "var(--f-display)" }}>{bonus}</div>
          </div>
        ))}
      </div>

      {/* My referrals */}
      <div style={{ background: "white", borderRadius: 12, padding: 14 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 8 }}>คนที่คุณแนะนำ</div>
        {[
          ["สมหวัง ใจดี",  "ปั๊ม · 21 พ.ค.",  "รับเข้าแล้ว · จ่าย ฿2,500", "ok"],
          ["นภัส แสงดาว", "7-Eleven · 18 พ.ค.", "รอ HR ตัดสินใจ", "pending"],
          ["วิภา เพ็ชรงาม", "แม่บ้าน · 12 พ.ค.", "ไม่ผ่าน", "no"],
        ].map(([n, t, status, kind], i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", padding: "9px 0", borderTop: i > 0 ? "1px solid var(--border)" : 0 }}>
            <div className="rc-avatar" style={{ width: 32, height: 32, fontSize: 13, marginRight: 10 }}>{n.charAt(0)}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{n}</div>
              <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{t}</div>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600,
              color: kind === "ok" ? "#16a34a" : kind === "pending" ? "#b45309" : "var(--text-3)" }}>{status}</span>
          </div>
        ))}
      </div>
    </div>
  </>
);

// ══════════════════════════════════════════════════════
// 12B — Referral Admin (desktop) — short version
// ══════════════════════════════════════════════════════
const ReferralAdmin = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="13" pill="Referral Program" title="แนะนำเพื่อน" accent="โปรแกรมโบนัส" iconName="spark" iconBg="#ede9fe" iconC="#8b5cf6"
        sub="พนักงานปัจจุบันแนะนำเพื่อน · ระบบ track ลิงค์ + จ่ายโบนัสอัตโนมัติ"
        right={<button className="ch-btn"><Icon name="settings" size={13}/> ตั้งค่าโปรแกรม</button>}
      />

      <div style={{ padding: "16px 28px 28px" }}>
        {/* KPIs */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: 14 }}>
          {[
            ["34", "พนักงานร่วมโปรแกรม", "var(--brand)"],
            ["47", "ใบสมัครจาก refer", "#8b5cf6"],
            ["12", "ได้งานแล้ว · 25.5%", "#16a34a"],
            ["฿28,500", "โบนัสจ่ายเดือนนี้", "#f97316"],
          ].map(([n, l, c]) => (
            <div key={l} className="ch-card" style={{ padding: 16 }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: c, fontFamily: "var(--f-display)" }}>{n}</div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 14 }}>
          {/* Leaderboard */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>🏆 Top Referrers</div>
            {[
              ["1", "พีรพล (ปั๊ม ขอนแก่น)",  4, 3, "฿8,000", "🥇"],
              ["2", "สมพร (7-11 ตลาดแค)",   3, 2, "฿4,500", "🥈"],
              ["3", "วันดี (โรงแรม)",       2, 2, "฿3,000", "🥉"],
              ["4", "นฤพล (ปั๊ม โนนคอย)",   2, 1, "฿2,500"],
              ["5", "สมศักดิ์ (แม่บ้าน)",    1, 1, "฿1,500"],
            ].map(([r, n, refs, hired, b, medal]) => (
              <div key={r} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderTop: "1px solid var(--border)" }}>
                <span style={{ width: 28, fontSize: 14, fontWeight: 700, color: "var(--text-2)", marginRight: 8 }}>{medal || r}</span>
                <div style={{ flex: 1, fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{n}</div>
                <div style={{ width: 80, fontSize: 11, color: "var(--text-2)" }}>{refs} แนะนำ</div>
                <div style={{ width: 80, fontSize: 12, color: "var(--ok)", fontWeight: 600 }}>{hired} รับ</div>
                <div style={{ width: 90, fontSize: 14, fontWeight: 800, color: "var(--navy)", fontFamily: "var(--f-display)", textAlign: "right" }}>{b}</div>
              </div>
            ))}
          </div>

          {/* Bounty config */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>โบนัสต่อตำแหน่ง</div>
            <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 12 }}>จ่ายเมื่อทำงานครบ 30 วัน</div>
            {[
              ["fuel",  "ปั๊มน้ำมัน",       "2,500"],
              ["seven", "7-Eleven",         "2,000"],
              ["house", "แม่บ้าน",           "1,500"],
              ["hotel", "ผจก.โรงแรม",      "5,000"],
              ["drive", "พนักงานขับรถ",     "3,000"],
            ].map(([k, l, b]) => (
              <div key={k} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderTop: "1px dashed var(--border)" }}>
                <span style={{ flex: 1, fontSize: 12.5, fontWeight: 500, color: "var(--text)" }}>{l}</span>
                <span style={{ fontSize: 11, color: "var(--text-3)", marginRight: 8 }}>฿</span>
                <input defaultValue={b} style={{ width: 70, padding: "4px 8px", border: "1px solid var(--border)", borderRadius: 6, fontFamily: "inherit", fontSize: 12, textAlign: "right" }}/>
              </div>
            ))}
            <button className="ch-btn" style={{ width: "100%", justifyContent: "center", marginTop: 12 }}>บันทึก</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
// 13A — Permission / Roles (desktop)
// ══════════════════════════════════════════════════════
const PermissionSettings = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="14" pill="ตั้งค่า · สิทธิ์" title="ใครเห็นอะไร" accent="ใครทำอะไรได้" iconName="key" iconBg="#fef3c7" iconC="#b45309"
        sub="กำหนดสิทธิ์ตาม role · ป้องกัน ผจก.สาขาเห็นข้อมูลของสาขาอื่น"
        right={<button className="ch-btn"><Icon name="plus" size={13}/> สร้าง role ใหม่</button>}
      />

      <div style={{ padding: "16px 28px 28px" }}>
        {/* Permission matrix */}
        <div className="ch-card" style={{ padding: 0, overflow: "hidden", marginBottom: 16 }}>
          <div style={{ padding: 14, borderBottom: "1px solid var(--border)" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>ตาราง permission</div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>ติ๊กให้เห็นว่า role ไหนทำอะไรได้</div>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ background: "var(--bg-2)" }}>
                <th style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "var(--text-2)" }}>สิทธิ์</th>
                {["Super Admin", "HR", "ผจก.สาขา", "พนักงาน"].map((r) => (
                  <th key={r} style={{ padding: "10px 8px", textAlign: "center", fontWeight: 600, color: "var(--text-2)", fontSize: 11 }}>{r}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["📋 สร้างประกาศ",          [1,1,0,0]],
                ["👀 ดูใบสมัครทุกสาขา",     [1,1,0,0]],
                ["👀 ดูใบสมัครสาขาตัวเอง",  [1,1,1,0]],
                ["✏️ เปลี่ยน stage",        [1,1,0,0]],
                ["📞 ส่งข้อความหา",          [1,1,1,0]],
                ["💵 ตัดสินใจรับเข้า",       [1,1,0,0]],
                ["🛡 เพิ่ม Blacklist",       [1,1,0,0]],
                ["📊 ดู Dashboard",          [1,1,0,0]],
                ["🏢 ขอคนเพิ่ม (branch)",    [1,1,1,0]],
                ["🎁 ดูโปรแกรม Refer",        [1,1,1,1]],
                ["⚙ ตั้งค่าระบบ",            [1,0,0,0]],
              ].map(([label, perms], i) => (
                <tr key={i} style={{ borderTop: "1px solid var(--border)" }}>
                  <td style={{ padding: "10px 14px", fontWeight: 500, color: "var(--text)" }}>{label}</td>
                  {perms.map((p, pi) => (
                    <td key={pi} style={{ padding: "10px 8px", textAlign: "center" }}>
                      {p ? (
                        <span style={{ width: 22, height: 22, borderRadius: 6, background: "#dcfce7", color: "#16a34a", display: "inline-grid", placeItems: "center" }}>
                          <Icon name="check" size={13}/>
                        </span>
                      ) : (
                        <span style={{ width: 22, height: 22, borderRadius: 6, background: "var(--bg-3)", color: "var(--text-3)", display: "inline-grid", placeItems: "center" }}>—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Users by role */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {[
            ["Super Admin", 1, "#0b1850", ["patipan t."]],
            ["HR", 3, "var(--brand)", ["K.พีท", "K.แอน", "K.นัท"]],
            ["ผจก.สาขา", 9, "#f97316", ["สมพร (ปั๊ม)", "วันดี (รร.)", "นฤพล (ปตท.)"]],
            ["พนักงาน", 64, "#16a34a", ["พีรพล", "วิภา", "อนันต์", "+ 61"]],
          ].map(([name, count, c, people]) => (
            <div key={name} className="ch-card" style={{ padding: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 28, height: 28, borderRadius: 8, background: c, color: "white", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>{name.charAt(0)}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>{name}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{count} คน</div>
                </div>
              </div>
              <div style={{ marginTop: 8 }}>
                {people.map((p) => (
                  <div key={p} style={{ fontSize: 11.5, color: "var(--text-2)", padding: "3px 0" }}>{p}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ══════════════════════════════════════════════════════
// 13B — PDPA / Privacy settings
// ══════════════════════════════════════════════════════
const PDPASettings = () => (
  <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
    <Sidebar active="form"/>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <BrandBar/>
      <PageHead num="15" pill="PDPA · ความปลอดภัย" title="ข้อมูล" accent="ส่วนบุคคล" iconName="shield" iconBg="#dcfce7" iconC="#16a34a"
        sub="ตามกฎหมาย PDPA · ป้องกันค่าปรับสูงสุด ฿5 ล้าน"
        right={<button className="ch-btn"><Icon name="download" size={13}/> ส่งออก audit</button>}
      />

      <div style={{ padding: "16px 28px 28px", display: "grid", gridTemplateColumns: "2fr 1fr", gap: 14 }}>
        {/* Left: settings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {/* Retention */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ width: 36, height: 36, borderRadius: 8, background: "#dcfce7", display: "grid", placeItems: "center" }}>
                <Icon name="calendar" size={16} color="#16a34a"/>
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>Data Retention · ลบข้อมูลอัตโนมัติ</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>กฎหมาย: ห้ามเก็บข้อมูลผู้สมัครเกินความจำเป็น</div>
              </div>
            </div>
            {[
              ["ใบสมัคร 'ไม่ผ่าน'",     "60", "วัน · ลบอัตโนมัติ"],
              ["ใบสมัคร 'ผู้สมัครถอน'", "30", "วัน · ลบอัตโนมัติ"],
              ["ใบสมัคร 'รับเข้า'",     "—", "เก็บถาวร (ย้ายเข้า HR)"],
              ["Blacklist (Critical)",  "—", "เก็บถาวร · กฎหมายอนุญาต"],
              ["Blacklist (Medium/Low)", "180", "วัน · ลบอัตโนมัติ"],
              ["บันทึก IQ test",        "60", "วัน · ลบหลังตัดสินใจ"],
            ].map(([l, n, t]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderTop: "1px dashed var(--border)" }}>
                <span style={{ flex: 1, fontSize: 12.5, color: "var(--text)" }}>{l}</span>
                <input defaultValue={n} style={{ width: 60, padding: "4px 8px", border: "1px solid var(--border)", borderRadius: 6, fontFamily: "inherit", fontSize: 12, textAlign: "right" }} disabled={n === "—"}/>
                <span style={{ fontSize: 11, color: "var(--text-3)", marginLeft: 8, width: 180 }}>{t}</span>
              </div>
            ))}
          </div>

          {/* Consent */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ width: 36, height: 36, borderRadius: 8, background: "var(--brand-50)", display: "grid", placeItems: "center" }}>
                <Icon name="check" size={16} color="var(--brand)"/>
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>Consent Management · การให้ยินยอม</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>ผู้สมัครต้องติ๊กยินยอมก่อนส่งใบสมัคร</div>
              </div>
            </div>
            {[
              ["เก็บข้อมูลเพื่อพิจารณาตำแหน่งนี้",     true, "บังคับ"],
              ["เก็บไว้ใน Talent pool 60 วัน",         true, "Opt-in"],
              ["รับ LINE OA / SMS แจ้งข่าวตำแหน่งใหม่", false, "Opt-in"],
              ["แชร์ข้อมูลกับบริษัทในเครือ Pooil",      true, "Opt-in"],
            ].map(([t, on, kind]) => (
              <div key={t} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderTop: "1px dashed var(--border)" }}>
                <div style={{ width: 36, height: 20, borderRadius: 999, background: on ? "var(--brand)" : "var(--bg-3)", position: "relative", flexShrink: 0, marginRight: 12 }}>
                  <div style={{ position: "absolute", top: 2, left: on ? 18 : 2, width: 16, height: 16, borderRadius: 999, background: "white" }}/>
                </div>
                <div style={{ flex: 1, fontSize: 12.5, color: "var(--text)" }}>{t}</div>
                <span style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: kind === "บังคับ" ? "var(--danger-soft)" : "var(--bg-2)", color: kind === "บังคับ" ? "var(--danger)" : "var(--text-2)", fontWeight: 600 }}>{kind}</span>
              </div>
            ))}
          </div>

          {/* Erasure requests */}
          <div className="ch-card" style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span style={{ width: 36, height: 36, borderRadius: 8, background: "#fee2e2", display: "grid", placeItems: "center" }}>
                <Icon name="missing" size={16} color="#dc2626"/>
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>Right to Erasure · คำขอลบข้อมูล</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>ผู้สมัครมีสิทธิขอลบ · ต้องดำเนินการใน 30 วัน</div>
              </div>
              <div style={{ flex: 1 }}/>
              <span style={{ background: "var(--danger)", color: "white", padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 700 }}>2 รอ</span>
            </div>
            {[
              ["ปริญดา ส.", "ส่งคำขอ 19 พ.ค.", "เหลือ 27 วัน", "pending"],
              ["มานพ ก.",   "ส่งคำขอ 14 พ.ค.", "เหลือ 22 วัน", "pending"],
            ].map(([n, t, left, s], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", padding: "10px 0", borderTop: "1px solid var(--border)" }}>
                <div className="rc-avatar" style={{ width: 28, height: 28, fontSize: 11 }}>{n.charAt(0)}</div>
                <div style={{ flex: 1, marginLeft: 10 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--navy)" }}>{n}</div>
                  <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{t}</div>
                </div>
                <span style={{ fontSize: 11, color: "var(--danger)", fontWeight: 600, marginRight: 10 }}>{left}</span>
                <button style={{ padding: "5px 12px", borderRadius: 6, background: "var(--danger)", color: "white", border: 0, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" }}>ลบข้อมูล</button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: audit + compliance check */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div className="ch-card" style={{ padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>📊 สรุป Compliance</div>
            {[
              ["Data retention", true],
              ["Consent management", true],
              ["Right to erasure flow", true],
              ["Audit log enabled", true],
              ["DPA agreement with vendors", false],
            ].map(([l, ok]) => (
              <div key={l} style={{ display: "flex", alignItems: "center", padding: "7px 0", borderTop: "1px dashed var(--border)" }}>
                <span style={{ flex: 1, fontSize: 12, color: "var(--text-2)" }}>{l}</span>
                {ok ? (
                  <span style={{ background: "#dcfce7", color: "#16a34a", padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>✓ พร้อม</span>
                ) : (
                  <span style={{ background: "#fee2e2", color: "#dc2626", padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700 }}>⚠ ขาด</span>
                )}
              </div>
            ))}
            <div style={{ background: "#dcfce7", borderRadius: 8, padding: 10, marginTop: 10, fontSize: 11, color: "#166534" }}>
              <b>คะแนน PDPA: 4/5</b> · ปลอดภัยจากค่าปรับขั้นพื้นฐาน
            </div>
          </div>

          <div className="ch-card" style={{ padding: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>📋 Audit Log · 24 ชม.</div>
            {[
              ["K.พีท ดูใบสมัคร #575948", "5 น."],
              ["ระบบลบใบสมัคร 4 ใบ (เกิน 60d)", "9:00"],
              ["K.แอน เพิ่ม Blacklist ใหม่", "08:42"],
              ["K.พีท เปลี่ยน stage 3 ใบ", "07:30"],
              ["AI ประเมินใบสมัครใหม่ 8 ใบ", "06:00"],
            ].map(([t, time], i) => (
              <div key={i} style={{ display: "flex", padding: "6px 0", fontSize: 11, borderTop: "1px dashed var(--border)" }}>
                <span style={{ flex: 1, color: "var(--text-2)" }}>{t}</span>
                <span style={{ color: "var(--text-3)" }}>{time}</span>
              </div>
            ))}
            <button style={{ width: "100%", marginTop: 10, padding: 8, borderRadius: 8, background: "var(--bg-2)", border: 0, fontSize: 11.5, fontWeight: 600, color: "var(--text-2)", cursor: "pointer", fontFamily: "inherit" }}>ดูทั้งหมด →</button>
          </div>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { ExecDashboard, TalentPoolDesktop, AutoScreenRules, ReferralMobile, ReferralAdmin, PermissionSettings, PDPASettings });
