// Recruit Redesign — Candidate-facing mobile flow
// 9 screens that applicants fill in
// Each is rendered inside <PhoneFrame> on the canvas.

const { useState: useStateCand } = React;

// ─────────────────────────────────────────────────────────────────────
// Phone frame wrapper
// ─────────────────────────────────────────────────────────────────────
const PhoneFrame = ({ children, idx, total = 9, label }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{
        fontFamily: "var(--f-mono)", fontSize: 11, color: "var(--text-3)",
        background: "white", border: "1px solid var(--border)",
        padding: "3px 10px", borderRadius: 999,
      }}>
        {String(idx).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <span style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)" }}>{label}</span>
    </div>
    <div className="rc-phone">
      <div className="rc-phone-screen">
        <div className="rc-phone-statusbar">
          <span>9:41</span>
          <span className="right">📶 ●●●● 100%</span>
        </div>
        {children}
      </div>
    </div>
  </div>
);

// Step header (back + dots + total)
const StepHead = ({ section, step, total = 6, onBack = true }) => (
  <div className="rc-step-head">
    {onBack && <div className="rc-step-back"><Icon name="chevL" size={16}/></div>}
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{section} · ขั้น {step}/{total}</div>
      <div className="rc-step-dots" style={{ marginTop: 4 }}>
        {Array.from({length: total}).map((_, i) => (
          <span key={i} className={i + 1 < step ? "done" : i + 1 === step ? "cur" : ""} />
        ))}
      </div>
    </div>
    <div style={{ fontSize: 11, color: "var(--text-3)" }}>บันทึก ✓</div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 1 — Landing (public job page)
// ─────────────────────────────────────────────────────────────────────
const Screen1Landing = () => (
  <>
    {/* Top brand bar */}
    <div style={{ height: 50, background: "white", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 18px", gap: 8 }}>
      <div style={{ width: 28, height: 28, background: "#111", color: "white", borderRadius: 6, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 13 }}>P</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>Pooil Group</div>
        <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>พลังงาน · บริการ · ที่พัก</div>
      </div>
      <Icon name="phone" size={16} color="var(--text-3)"/>
    </div>

    {/* Hero */}
    <div style={{ background: "linear-gradient(135deg, #1e3aff 0%, #0b1850 100%)", color: "white", padding: "22px 20px 56px", position: "relative" }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.15)", padding: "3px 10px", borderRadius: 999, fontSize: 10.5, fontWeight: 600 }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: "#86efac" }}/>
        เปิดรับสมัคร · ด่วน
      </div>
      <div style={{ fontSize: 24, fontWeight: 700, marginTop: 10, lineHeight: 1.2 }}>
        พนักงาน<br/>ปั๊มน้ำมัน
      </div>
      <div style={{ fontSize: 11.5, opacity: .85, marginTop: 4 }}>
        Pooil Oil · 4 สาขาในนครราชสีมา
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 18 }}>
        <div>
          <div style={{ fontSize: 9.5, opacity: .7, letterSpacing: ".05em" }}>เงินเดือน</div>
          <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--f-display)" }}>฿12K–15K</div>
        </div>
        <div>
          <div style={{ fontSize: 9.5, opacity: .7, letterSpacing: ".05em" }}>กะ</div>
          <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--f-display)" }}>เช้า/บ่าย/ดึก</div>
        </div>
        <div>
          <div style={{ fontSize: 9.5, opacity: .7, letterSpacing: ".05em" }}>เริ่มงาน</div>
          <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--f-display)" }}>ทันที</div>
        </div>
      </div>
    </div>

    {/* Highlights card */}
    <div className="rc-screen-body" style={{ marginTop: -32, paddingTop: 0, gap: 12 }}>
      <div style={{ background: "white", borderRadius: 14, padding: 16, boxShadow: "0 6px 16px rgba(15,23,42,.08)" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 10 }}>สิ่งที่คุณจะได้</div>
        {[
          ["💰", "เงินเดือน + โอที + ค่าครองชีพ"],
          ["🏥", "ประกันสังคม + ตรวจสุขภาพฟรี"],
          ["🍱", "ข้าวกลางวันฟรีทุกวัน"],
          ["🎓", "เทรนงาน 2 สัปดาห์ มีเงินเดือน"],
        ].map(([e, t]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", fontSize: 12.5, color: "var(--text)" }}>
            <span style={{ fontSize: 14 }}>{e}</span>
            <span>{t}</span>
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 14, padding: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)", marginBottom: 6 }}>คุณสมบัติ</div>
        <div style={{ fontSize: 12, color: "var(--text-2)", lineHeight: 1.7 }}>
          อายุ 18-45 · ไม่จำกัดเพศ · ไม่ต้องมีประสบการณ์<br/>
          รับเงิน-ทอนเงินคล่อง · ทำความสะอาดได้
        </div>
      </div>

      <div style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center", padding: "8px 0" }}>
        ⏱ ใช้เวลาสมัคร 5-7 นาที · ไม่ต้องล็อกอิน
      </div>
    </div>

    <div className="rc-screen-foot">
      <button className="rc-cta">เริ่มสมัครงาน →</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 2 — Start / How it works
// ─────────────────────────────────────────────────────────────────────
const Screen2Start = () => (
  <>
    <div style={{ padding: "16px 20px 0", display: "flex", alignItems: "center" }}>
      <div className="rc-step-back"><Icon name="chevL" size={16}/></div>
      <div style={{ flex: 1 }}/>
      <span style={{ fontSize: 11.5, color: "var(--text-3)" }}>หาตำแหน่งอื่น</span>
    </div>
    <div className="rc-screen-body" style={{ gap: 22 }}>
      <div>
        <div className="ch-section-pill" style={{ marginBottom: 10 }}><span className="num">5</span>ขั้น</div>
        <div style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)", lineHeight: 1.2 }}>
          สมัครงานปั๊มน้ำมัน<br/>
          <span style={{ color: "var(--brand)" }}>ใน 5-7 นาที</span>
        </div>
        <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 8 }}>
          ตอบคำถาม 5 หมวด · ทุกหมวด <b>กดบันทึก</b> เพื่อกรอกต่อทีหลังได้
        </div>
      </div>

      {[
        ["1", "ข้อมูลพื้นฐาน", "ชื่อ · เบอร์ · อายุ · เพศ", "var(--brand)"],
        ["2", "ประสบการณ์", "งานที่เคยทำ + ทักษะของคุณ", "#f97316"],
        ["3", "ทดสอบสถานการณ์", "5 ข้อ คำตอบที่ตรงไปตรงมาที่สุด", "#8b5cf6"],
        ["4", "อัปโหลดรูป", "selfie + บัตร (ถ้ามี)", "#16a34a"],
        ["5", "ตรวจ + ส่ง", "ดูทั้งหมดอีกครั้งแล้วส่ง", "var(--navy)"],
      ].map(([n, t, d, c]) => (
        <div key={n} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span className="rc-step-num" style={{ background: c }}>{n}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--navy)" }}>{t}</div>
            <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{d}</div>
          </div>
        </div>
      ))}

      <div style={{
        background: "var(--brand-50)", border: "1px solid var(--brand-100)",
        borderRadius: 12, padding: 14, display: "flex", gap: 10,
      }}>
        <span style={{ fontSize: 18 }}>🔒</span>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "var(--brand)" }}>ข้อมูลของคุณปลอดภัย</div>
          <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2 }}>
            ใช้เฉพาะการพิจารณารับเข้า · ลบทันทีหากไม่ผ่าน 60 วัน
          </div>
        </div>
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta">เริ่มเลย →</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 3 — Phone + OTP
// ─────────────────────────────────────────────────────────────────────
const Screen3Phone = () => (
  <>
    <StepHead section="ขั้นที่ 1 · เริ่มต้น" step={1} total={6}/>
    <div className="rc-screen-body" style={{ gap: 18 }}>
      <div>
        <div style={{ fontSize: 11, color: "var(--brand)", fontWeight: 600 }}>ติดต่อ</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
          เบอร์มือถือของคุณ
        </div>
        <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4 }}>
          เราจะส่ง OTP ไปที่เบอร์นี้ · ใช้ตรวจสถานะใบสมัครได้
        </div>
      </div>

      <div>
        <div className="rc-label">เบอร์โทรศัพท์ <span className="req">*</span></div>
        <div style={{ display: "flex", gap: 6 }}>
          <div style={{ width: 64, border: "1px solid var(--border-strong)", borderRadius: 10, padding: "12px 10px", textAlign: "center", fontWeight: 600, fontSize: 14 }}>+66</div>
          <input className="rc-input focused" defaultValue="081 234 5004" />
        </div>
      </div>

      <div style={{
        background: "white", border: "1.5px dashed var(--brand)",
        borderRadius: 12, padding: 14, display: "flex", gap: 10, alignItems: "center",
      }}>
        <span style={{ fontSize: 22 }}>💬</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: "var(--text-2)" }}>ส่ง OTP มาแล้วที่</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>081-234-5004</div>
        </div>
        <span style={{ fontSize: 11, color: "var(--text-3)" }}>0:42</span>
      </div>

      {/* OTP digits */}
      <div>
        <div className="rc-label">รหัส OTP 6 หลัก</div>
        <div style={{ display: "flex", gap: 6, justifyContent: "space-between" }}>
          {["8","4","3","_","_","_"].map((d, i) => (
            <div key={i} style={{
              flex: 1, height: 50, border: "1.5px solid " + (i < 3 ? "var(--brand)" : "var(--border-strong)"),
              background: i < 3 ? "var(--brand-50)" : "white",
              borderRadius: 10, display: "grid", placeItems: "center",
              fontSize: 22, fontWeight: 700, color: "var(--navy)", fontFamily: "var(--f-display)",
            }}>{d === "_" ? "" : d}</div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 11.5, color: "var(--text-2)" }}>
          <span>ไม่ได้รับรหัส?</span>
          <span style={{ color: "var(--brand)", fontWeight: 600 }}>ส่งใหม่ในอีก 18 วิ</span>
        </div>
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta" disabled>ยืนยัน OTP</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 4 — Personal info
// ─────────────────────────────────────────────────────────────────────
const Screen4Personal = () => (
  <>
    <StepHead section="ขั้นที่ 1 · เริ่มต้น" step={2} total={6}/>
    <div className="rc-screen-body" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 11, color: "var(--brand)", fontWeight: 600 }}>ข้อมูลส่วนตัว</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
          เรารู้จักคุณเลย
        </div>
      </div>
      <div>
        <div className="rc-label">ชื่อ-นามสกุล <span className="req">*</span></div>
        <input className="rc-input" defaultValue="ปัทมา สุขเสริม" />
      </div>
      <div>
        <div className="rc-label">อายุ <span className="req">*</span></div>
        <input className="rc-input focused" defaultValue="19" />
        <div className="rc-hint">ตำแหน่งนี้รับอายุ 18–45 ปี</div>
      </div>
      <div>
        <div className="rc-label">เพศ <span className="req">*</span></div>
        <div className="rc-radio-row">
          <button>👨 ชาย</button>
          <button className="selected">👩 หญิง</button>
          <button>อื่นๆ</button>
        </div>
      </div>
      <div>
        <div className="rc-label">จังหวัดที่อยู่</div>
        <input className="rc-input" defaultValue="นครราชสีมา" />
        <div className="rc-hint">เราจะแนะนำสาขาที่ใกล้คุณ</div>
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta">ต่อไป → ประสบการณ์</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 5 — Experience
// ─────────────────────────────────────────────────────────────────────
const Screen5Experience = () => (
  <>
    <StepHead section="ขั้นที่ 2 · ประสบการณ์" step={3} total={6}/>
    <div className="rc-screen-body" style={{ gap: 16 }}>
      <div>
        <div style={{ fontSize: 11, color: "#f97316", fontWeight: 600 }}>ประสบการณ์</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
          คุณเคยทำงานบริการ<br/>มากี่ปี?
        </div>
        <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4 }}>
          งานปั๊ม · ร้านสะดวกซื้อ · ร้านอาหาร นับรวมหมด — ไม่มีก็ไม่เป็นไร
        </div>
      </div>

      <div className="rc-radio-row" style={{ flexWrap: "wrap" }}>
        {["ยังไม่เคย", "< 1 ปี", "1-2 ปี", "3-5 ปี", "> 5 ปี"].map((t, i) => (
          <button key={t} className={i === 0 ? "selected" : ""} style={{ flex: "1 1 30%", minWidth: 0 }}>{t}</button>
        ))}
      </div>

      <div>
        <div className="rc-label">เล่างานที่เคยทำ <span style={{ color: "var(--text-3)" }}>(ไม่บังคับ)</span></div>
        <textarea className="rc-input" style={{ minHeight: 100, resize: "none" }}
          defaultValue="เพิ่งจบ ปวช. การบัญชี เคยช่วยขายของชำของครอบครัวมา 2 ปี รับเงิน ทอนเงิน จัดของในชั้น" />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span className="rc-hint">เล่าสั้นๆ พอ ไม่เกิน 200 ตัวอักษร</span>
          <span style={{ fontSize: 11, color: "var(--text-3)" }}>87/200</span>
        </div>
      </div>

      <div style={{ background: "#fef3c7", borderRadius: 10, padding: 12, display: "flex", gap: 8, alignItems: "flex-start" }}>
        <span style={{ fontSize: 16 }}>💡</span>
        <div style={{ fontSize: 11.5, color: "#92400e", lineHeight: 1.5 }}>
          <b>เคล็ด:</b> ที่ปั๊มเราอบรมตั้งแต่ศูนย์ ไม่มีประสบการณ์ก็มีโอกาส ขอแค่ตั้งใจ
        </div>
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta">ต่อไป → ทักษะ</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 6 — Skills + tag picker
// ─────────────────────────────────────────────────────────────────────
const Screen6Skills = () => {
  const skills = [
    ["ยิ้มแย้มแจ่มใส", true],
    ["พิมพ์คอมเร็ว", true],
    ["ใช้ LINE คล่อง", true],
    ["ขับมอเตอร์ไซค์ได้", false],
    ["ขับรถยนต์ได้", false],
    ["พูดภาษาอังกฤษได้", false],
    ["ทำคลิป TikTok เป็น", true],
    ["คิดเลขเร็ว", false],
    ["ยกของหนักได้", false],
    ["ทนทำงานกลางคืน", false],
  ];
  return (
    <>
      <StepHead section="ขั้นที่ 2 · ประสบการณ์" step={4} total={6}/>
      <div className="rc-screen-body" style={{ gap: 16 }}>
        <div>
          <div style={{ fontSize: 11, color: "#f97316", fontWeight: 600 }}>ทักษะ + ตัวตน</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
            คุณเก่งเรื่องไหน?
          </div>
          <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4 }}>
            เลือกได้หลายข้อ — เลือกตามจริง อย่ากดเกิน
          </div>
        </div>
        <div className="rc-chip-group">
          {skills.map(([s, picked]) => (
            <span key={s} className={"rc-chip-pick" + (picked ? " selected" : "")}>
              {picked && "✓ "}{s}
            </span>
          ))}
          <span className="rc-chip-pick" style={{ borderStyle: "dashed" }}>+ เพิ่มเอง</span>
        </div>

        <div>
          <div className="rc-label">ทำไมคุณอยากทำงานที่ Pooil? <span style={{ color: "var(--text-3)" }}>(ไม่บังคับ)</span></div>
          <textarea className="rc-input" style={{ minHeight: 90, resize: "none" }}
            placeholder="เช่น อยากได้งานใกล้บ้าน · เห็นรีวิวว่าหัวหน้าน่ารัก ..." />
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ background: "var(--brand-50)", color: "var(--brand)", padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 600, flex: 1, textAlign: "center" }}>
            ✓ เลือก 3 ทักษะแล้ว
          </span>
        </div>
      </div>
      <div className="rc-screen-foot">
        <button className="rc-cta">ต่อไป → ทดสอบ</button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────
// SCREEN 7 — IQ test (multi question on one screen with sub-progress)
// ─────────────────────────────────────────────────────────────────────
const Screen7IQ = () => (
  <>
    <StepHead section="ขั้นที่ 3 · ทดสอบสถานการณ์" step={5} total={6}/>
    <div className="rc-screen-body" style={{ gap: 18 }}>
      <div>
        <div style={{ fontSize: 11, color: "#8b5cf6", fontWeight: 600 }}>ทดสอบ · 5 ข้อ</div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
          ตอบตามที่<br/>คุณจะทำจริงๆ
        </div>
      </div>

      {/* Sub progress */}
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {[1,2,3,4,5].map((n) => (
          <React.Fragment key={n}>
            <div style={{
              width: 26, height: 26, borderRadius: 999,
              background: n <= 2 ? "#dcfce7" : n === 3 ? "#8b5cf6" : "var(--bg-2)",
              border: "1.5px solid " + (n === 3 ? "#8b5cf6" : n <= 2 ? "#16a34a" : "var(--border-strong)"),
              color: n === 3 ? "white" : n <= 2 ? "#16a34a" : "var(--text-3)",
              display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700,
            }}>{n <= 2 ? "✓" : n}</div>
            {n < 5 && <div style={{ flex: 1, height: 2, background: n < 2 ? "#16a34a" : "var(--border)" }}/>}
          </React.Fragment>
        ))}
      </div>

      {/* Current Q */}
      <div style={{ background: "white", border: "1px solid var(--border)", borderRadius: 14, padding: 16 }}>
        <div style={{ fontSize: 11, color: "var(--text-3)", fontFamily: "var(--f-mono)" }}>Q3 / 5</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "var(--navy)", marginTop: 4, lineHeight: 1.5 }}>
          คุณเจอเงินตกหน้าตู้จ่ายเงิน 500 บาท
          ไม่รู้ของใคร · ตอนนั้นมีลูกค้าหลายคนในร้าน
          <br/><b>คุณจะทำอะไรเป็นอันดับแรก?</b>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>
          {[
            ["A", "เก็บไว้ในกระเป๋าตัวเอง รอเจ้าของมาถาม", false],
            ["B", "ถามลูกค้าที่ยังอยู่ในร้าน + แจ้งหัวหน้าทันที", true],
            ["C", "เอาเข้าตู้นิรภัย ไม่ต้องบอกใคร", false],
            ["D", "ประกาศเสียงดังว่า 'ใครทำตก'", false],
          ].map(([k, t, picked]) => (
            <button key={k} style={{
              display: "flex", gap: 10, alignItems: "flex-start", textAlign: "left",
              padding: "12px 12px", borderRadius: 10,
              border: "1.5px solid " + (picked ? "var(--brand)" : "var(--border-strong)"),
              background: picked ? "var(--brand-50)" : "white",
              color: picked ? "var(--brand)" : "var(--text)", fontFamily: "inherit",
              fontSize: 13, fontWeight: picked ? 600 : 500, cursor: "pointer",
            }}>
              <span style={{
                width: 22, height: 22, borderRadius: 999, flexShrink: 0,
                background: picked ? "var(--brand)" : "white",
                color: picked ? "white" : "var(--text-3)",
                border: "1.5px solid " + (picked ? "var(--brand)" : "var(--border-strong)"),
                display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700,
              }}>{k}</span>
              <span style={{ flex: 1 }}>{t}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center" }}>
        ⚠ ระบบเก็บเวลาที่ใช้ในแต่ละข้อ — ไม่มีคำตอบถูก/ผิด มีแค่ที่ "ใช่คุณ"
      </div>
    </div>
    <div className="rc-screen-foot">
      <button className="rc-cta">ข้อต่อไป →</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// SCREEN 8 — Review & Submit
// ─────────────────────────────────────────────────────────────────────
const Screen8Review = () => {
  const sections = [
    { label: "ข้อมูลส่วนตัว", items: [["ชื่อ", "ปัทมา สุขเสริม"], ["อายุ", "19 ปี"], ["เพศ", "หญิง"], ["จังหวัด", "นครราชสีมา"]], color: "var(--brand)" },
    { label: "ติดต่อ", items: [["เบอร์โทร", "081-234-5004 ✓"]], color: "var(--brand)" },
    { label: "ประสบการณ์", items: [["ปีที่ทำงานบริการ", "ยังไม่เคย"], ["เล่างาน", "เพิ่งจบ ปวช. เคยช่วยร้านชำ..."]], color: "#f97316" },
    { label: "ทักษะ", items: [["ที่เลือก", "ยิ้มแย้ม · พิมพ์เร็ว · LINE · TikTok"]], color: "#f97316" },
    { label: "ทดสอบสถานการณ์", items: [["5 ข้อ", "ตอบครบ ✓"]], color: "#8b5cf6" },
    { label: "รูป (ไม่บังคับ)", items: [["selfie", "1 รูป"], ["บัตร", "ไม่ได้แนบ"]], color: "#16a34a" },
  ];
  return (
    <>
      <StepHead section="ขั้นที่ 5 · ตรวจทาน" step={6} total={6}/>
      <div className="rc-screen-body" style={{ gap: 14 }}>
        <div>
          <div style={{ fontSize: 11, color: "var(--navy)", fontWeight: 600 }}>เกือบเสร็จแล้ว</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25, marginTop: 2 }}>
            ตรวจดูคำตอบ<br/>ก่อนส่ง
          </div>
        </div>

        {sections.map((s) => (
          <div key={s.label} style={{ background: "white", borderRadius: 12, border: "1px solid var(--border)", padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 8 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: s.color, marginRight: 8 }}/>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>{s.label}</div>
              <div style={{ flex: 1 }}/>
              <button style={{ fontSize: 11, color: "var(--brand)", background: "transparent", border: 0, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>แก้</button>
            </div>
            {s.items.map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", fontSize: 12, gap: 12 }}>
                <span style={{ color: "var(--text-3)", flexShrink: 0 }}>{k}</span>
                <span style={{ color: "var(--text)", fontWeight: 500, textAlign: "right" }}>{v}</span>
              </div>
            ))}
          </div>
        ))}

        <label style={{ display: "flex", gap: 10, padding: 12, background: "white", border: "1px solid var(--border)", borderRadius: 10, alignItems: "flex-start" }}>
          <input type="checkbox" defaultChecked style={{ marginTop: 3 }}/>
          <span style={{ fontSize: 11.5, color: "var(--text-2)", lineHeight: 1.5 }}>
            ฉันยินยอมให้ Pooil Group เก็บข้อมูลเพื่อพิจารณารับเข้าทำงาน
            ตาม <span style={{ color: "var(--brand)", textDecoration: "underline" }}>นโยบาย PDPA</span>
          </span>
        </label>
      </div>
      <div className="rc-screen-foot">
        <button className="rc-cta">ส่งใบสมัคร ↑</button>
      </div>
    </>
  );
};

// ─────────────────────────────────────────────────────────────────────
// SCREEN 9 — Success / Submitted
// ─────────────────────────────────────────────────────────────────────
const Screen9Success = () => (
  <>
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "32px 24px", textAlign: "center", background: "linear-gradient(180deg, #eef1ff 0%, #f7f8fb 60%)" }}>
      <div style={{
        width: 88, height: 88, borderRadius: 999,
        background: "linear-gradient(135deg, #1e3aff, #0b1850)",
        display: "grid", placeItems: "center",
        boxShadow: "0 12px 32px rgba(30,58,255,.3)",
      }}>
        <Icon name="check" size={44} color="white" stroke={3}/>
      </div>
      <div style={{ fontSize: 24, fontWeight: 800, color: "var(--navy)", marginTop: 18, lineHeight: 1.2 }}>
        ส่งใบสมัครสำเร็จ!
      </div>
      <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 8, maxWidth: 280 }}>
        ใบสมัครของคุณถึง HR แล้ว · จะติดต่อกลับใน <b style={{ color: "var(--navy)" }}>3 วันทำการ</b>
      </div>

      <div style={{
        marginTop: 22, background: "white", borderRadius: 14, padding: 16,
        boxShadow: "0 4px 12px rgba(15,23,42,.06)", width: "100%",
      }}>
        <div style={{ fontSize: 10.5, color: "var(--text-3)", letterSpacing: ".1em", fontFamily: "var(--f-mono)" }}>เลขใบสมัครของคุณ</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "var(--brand)", fontFamily: "var(--f-mono)", letterSpacing: ".05em", marginTop: 2 }}>
          #PO-2026-575949
        </div>
        <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px dashed var(--border)" }}>
          <div style={{ fontSize: 11.5, color: "var(--text-2)", textAlign: "left", lineHeight: 1.6 }}>
            <div>📞 ใช้เบอร์ <b>081-234-5004</b> ตรวจสถานะได้</div>
            <div>📲 หรือ Add LINE <b style={{ color: "#06c755" }}>@pooil-hr</b></div>
          </div>
        </div>
      </div>
    </div>
    <div className="rc-screen-foot" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <button className="rc-cta">ตรวจสถานะใบสมัคร</button>
      <button className="rc-cta secondary">ดูตำแหน่งอื่น</button>
    </div>
  </>
);

// ─────────────────────────────────────────────────────────────────────
// Frame collection
// ─────────────────────────────────────────────────────────────────────
const CandidateScreens = [
  { id: "s1", label: "Landing · หน้าประกาศ", Comp: Screen1Landing },
  { id: "s2", label: "Start · 5 ขั้น", Comp: Screen2Start },
  { id: "s3", label: "เบอร์โทร + OTP", Comp: Screen3Phone },
  { id: "s4", label: "ข้อมูลส่วนตัว", Comp: Screen4Personal },
  { id: "s5", label: "ประสบการณ์", Comp: Screen5Experience },
  { id: "s6", label: "ทักษะ + ทำไมเรา", Comp: Screen6Skills },
  { id: "s7", label: "ทดสอบ IQ", Comp: Screen7IQ },
  { id: "s8", label: "ตรวจ + ส่ง", Comp: Screen8Review },
  { id: "s9", label: "ส่งสำเร็จ!", Comp: Screen9Success },
];

Object.assign(window, { PhoneFrame, CandidateScreens });
