// Recruit Redesign — Form Builder
// 3-pane layout: posting info → form editor → live mobile preview

const { useState: useStateBuilder } = React;

const FieldChip = ({ icon, label }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 6,
    padding: "7px 10px", border: "1px solid var(--border)", borderRadius: 8,
    background: "white", fontSize: 12, color: "var(--text-2)", cursor: "grab",
  }}>
    <span style={{ width: 18, height: 18, borderRadius: 4, background: "var(--bg-2)", display: "grid", placeItems: "center", color: "var(--text-3)" }}>
      <Icon name={icon} size={12}/>
    </span>
    {label}
  </div>
);

const BuilderField = ({ icon, name, type, required, locked }) => (
  <div style={{
    display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
    background: "white", border: "1px solid var(--border)", borderRadius: 10,
    marginBottom: 8,
  }}>
    <Icon name="drag" size={14} color="var(--text-3)"/>
    <span style={{ width: 28, height: 28, borderRadius: 6, background: "var(--bg-2)", display: "grid", placeItems: "center" }}>
      <Icon name={icon} size={14} color="var(--text-2)"/>
    </span>
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--navy)", display: "flex", alignItems: "center", gap: 6 }}>
        {name}
        {required && <span style={{ color: "var(--danger)" }}>*</span>}
        {locked && <Icon name="lock" size={11} color="var(--text-3)"/>}
      </div>
      <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>{type}</div>
    </div>
    <button style={{ width: 26, height: 26, borderRadius: 6, border: 0, background: "transparent", color: "var(--text-3)", cursor: "pointer", display: "grid", placeItems: "center" }}>
      <Icon name="dots" size={14}/>
    </button>
  </div>
);

const BuilderGroup = ({ num, title, count, color, children }) => (
  <div style={{ marginBottom: 18 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
      <span style={{ width: 22, height: 22, borderRadius: 999, background: color, color: "white", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, fontFamily: "var(--f-mono)" }}>{num}</span>
      <div style={{ fontSize: 13, fontWeight: 700, color: "var(--navy)" }}>{title}</div>
      <span style={{ fontSize: 11, color: "var(--text-3)" }}>{count} ฟิลด์</span>
    </div>
    {children}
  </div>
);

// Mobile preview
const PreviewPhone = ({ position = "พนักงานปั๊มน้ำมัน", step = 1 }) => (
  <div className="rc-phone" style={{ transform: "scale(.85)", transformOrigin: "top center" }}>
    <div className="rc-phone-screen">
      <div className="rc-phone-statusbar">
        <span>9:41</span>
        <span className="right">📶 100%</span>
      </div>
      <div className="rc-step-head">
        <div className="rc-step-back"><Icon name="chevL" size={16}/></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>ขั้นที่ 3 จาก 6</div>
          <div className="rc-step-dots">
            <span className="done"/><span className="done"/><span className="cur"/><span/><span/><span/>
          </div>
        </div>
      </div>
      <div className="rc-screen-body" style={{ padding: 18, gap: 14 }}>
        <div>
          <div style={{ fontSize: 11, color: "var(--brand)", fontWeight: 600, marginBottom: 4 }}>ข้อมูลส่วนตัว</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: "var(--navy)", lineHeight: 1.25 }}>
            อายุของคุณ?
          </div>
        </div>
        <div>
          <input className="rc-input focused" placeholder="กรอกอายุ" defaultValue="22" />
          <div className="rc-hint">ตำแหน่งนี้รับอายุ 18-45 ปี</div>
        </div>
        <div>
          <div className="rc-label">เพศ</div>
          <div className="rc-radio-row">
            <button>👨 ชาย</button>
            <button className="selected">👩 หญิง</button>
            <button>อื่นๆ</button>
          </div>
        </div>
      </div>
      <div className="rc-screen-foot">
        <button className="rc-cta">ต่อไป</button>
      </div>
    </div>
  </div>
);

const FormBuilderRecruit = () => {
  const [tab, setTab] = useStateBuilder("form");
  return (
    <div className="recruit" style={{ width: "100%", minHeight: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />

        {/* Hero */}
        <div style={{ padding: "20px 28px 0" }}>
          <button style={{ fontSize: 12, color: "var(--text-2)", background: "transparent", border: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, marginBottom: 8, fontFamily: "inherit" }}>
            <Icon name="chevL" size={14} /> กลับไปรายการประกาศ
          </button>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
            <span style={{ width: 52, height: 52, background: "#fee2e2", borderRadius: 12, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name="fuel" size={26} color="#dc2626"/>
            </span>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                <span className="rc-stage hired" style={{ height: 20 }}><span className="dot"/>เปิดรับ</span>
                <span style={{ fontSize: 11, color: "var(--text-3)" }}>· 47 ใบสมัคร · เปิดมา 8 วัน · สร้างโดย patipan tantikul</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: "var(--navy)", lineHeight: 1.1 }}>พนักงานปั๊มน้ำมัน</div>
            </div>
            <button className="ch-btn secondary"><Icon name="link" size={14}/> คัดลอกลิงค์</button>
            <button className="ch-btn ghost" style={{ color: "var(--danger)" }}>ปิดรับสมัคร</button>
            <button className="ch-btn"><Icon name="check" size={14}/> บันทึก</button>
          </div>

          {/* Tabs */}
          <div style={{ display: "flex", gap: 4, marginTop: 18, borderBottom: "1px solid var(--border)", marginBottom: -1 }}>
            {[
              ["info", "ข้อมูลประกาศ"],
              ["form", "ฟอร์มสมัคร", "11"],
              ["share", "แชร์ & ช่องทาง"],
              ["pipeline", "Pipeline & คัดสรร"],
            ].map(([k, label, badge]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                padding: "10px 16px", border: 0, background: "transparent",
                fontSize: 13, fontWeight: 600,
                color: tab === k ? "var(--brand)" : "var(--text-2)",
                borderBottom: "2px solid " + (tab === k ? "var(--brand)" : "transparent"),
                cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6,
              }}>
                {label}
                {badge && <span style={{ background: tab === k ? "var(--brand-50)" : "var(--bg-3)", color: tab === k ? "var(--brand)" : "var(--text-2)", padding: "1px 6px", borderRadius: 999, fontSize: 10 }}>{badge}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* 3-col main */}
        <div style={{ padding: "20px 28px 28px", display: "grid", gridTemplateColumns: "280px 1fr 360px", gap: 14, flex: 1, minHeight: 0 }}>
          {/* LEFT: posting info */}
          <div className="ch-card" style={{ padding: 16, display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <div className="rc-label">ตำแหน่ง <span className="req">*</span></div>
              <input className="rc-input" defaultValue="พนักงานปั๊มน้ำมัน" />
            </div>
            <div>
              <div className="rc-label">บริษัท</div>
              <select className="rc-input" style={{ appearance: "none", background: "white" }}>
                <option>Pooil Oil</option>
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <div className="rc-label">เปิดรับ</div>
                <input className="rc-input" type="date" defaultValue="2026-05-21"/>
              </div>
              <div>
                <div className="rc-label">ปิดรับ</div>
                <input className="rc-input" placeholder="วว/ดด/ปปปป"/>
              </div>
            </div>
            <div>
              <div className="rc-label">เงินเดือน</div>
              <input className="rc-input" defaultValue="12,000–15,000 + โอที"/>
            </div>
            <div>
              <div className="rc-label">สาขาที่รับ</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                {["โนนพฤกษ์", "ขอนแก่น 02", "ตลาดแค", "ปตท. โนนคอย"].map((b) => (
                  <span key={b} style={{ fontSize: 11, padding: "3px 8px", borderRadius: 999, background: "var(--brand-50)", color: "var(--brand)", fontWeight: 600 }}>✓ {b}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="rc-label">รายละเอียดงาน (JD)</div>
              <textarea className="rc-input" style={{ minHeight: 100, resize: "vertical" }}
                defaultValue="รับสมัครพนักงานปั๊มน้ำมัน (Pump Attendant) ประจำสาขา Pooil · เติมน้ำมัน · รับเงิน · ทำความสะอาดพื้นที่ · เข้ากะเช้า/บ่าย/ดึก · เริ่มต้น 12,000-15,000 บาท + โอที"/>
            </div>
            <div style={{
              padding: 12, background: "#eef1ff", borderRadius: 8, fontSize: 11.5, color: "var(--brand)", display: "flex", gap: 8,
            }}>
              <Icon name="spark" size={14} color="var(--brand)"/>
              <span>AI สามารถสร้าง JD จากชื่อตำแหน่ง + ฟอร์มได้ — <b style={{ textDecoration: "underline", cursor: "pointer" }}>ลองสร้าง</b></span>
            </div>
          </div>

          {/* MIDDLE: form fields */}
          <div className="ch-card" style={{ padding: 16, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)" }}>ฟอร์มรับสมัคร</div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>11 ฟิลด์ · ผู้สมัครต้องกรอกข้อมูลครบถึงจะส่งได้</div>
              </div>
              <div style={{ flex: 1 }} />
              <button style={{
                padding: "6px 12px", borderRadius: 8, border: "1px solid var(--brand)", background: "white",
                color: "var(--brand)", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit",
              }}>
                <Icon name="spark" size={13}/> AI แนะนำฟิลด์
              </button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", paddingRight: 4 }}>
              <BuilderGroup num="1" title="ข้อมูลส่วนตัว" count={4} color="var(--brand)">
                <BuilderField icon="users" name="ชื่อ-นามสกุล" type="ข้อความ" required locked/>
                <BuilderField icon="phone" name="เบอร์โทรศัพท์" type="เบอร์โทร (OTP)" required locked/>
                <BuilderField icon="users" name="อายุ" type="ตัวเลข · ช่วง 18-60" required/>
                <BuilderField icon="users" name="เพศ" type="เลือก 1 จาก 3" required/>
              </BuilderGroup>
              <BuilderGroup num="2" title="ประสบการณ์ทำงาน" count={3} color="#f97316">
                <BuilderField icon="building" name="ประสบการณ์งานบริการ" type="ตัวเลข · ปี" required/>
                <BuilderField icon="note" name="เล่าประสบการณ์ที่ผ่านมา" type="ข้อความยาว"/>
                <BuilderField icon="spark" name="ความสามารถพิเศษ" type="ป้าย + ข้อความ"/>
              </BuilderGroup>
              <BuilderGroup num="3" title="ทดสอบ IQ และสถานการณ์" count={5} color="#8b5cf6">
                <BuilderField icon="money" name="Q1 · ทอนเงิน 100−67" type="คำนวณ · ตรวจอัตโนมัติ" required/>
                <BuilderField icon="fuel" name="Q2 · น้ำมัน 95 × 5L" type="คำนวณ · ตรวจอัตโนมัติ" required/>
                <BuilderField icon="alert" name="Q3 · เจอเงินตก" type="สถานการณ์ · AI ตรวจ" required/>
                <BuilderField icon="alert" name="Q4 · ลูกค้าโกง" type="สถานการณ์ · AI ตรวจ" required/>
                <BuilderField icon="alert" name="Q5 · เพื่อนชวนเอาของ" type="สถานการณ์ · AI ตรวจ" required/>
              </BuilderGroup>
              <button style={{
                width: "100%", padding: 12, borderRadius: 10,
                border: "1.5px dashed var(--border-strong)", background: "transparent",
                color: "var(--text-2)", fontSize: 12.5, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                <Icon name="plus" size={14}/> เพิ่มกลุ่มฟิลด์ใหม่
              </button>
              <div style={{ marginTop: 14, padding: 12, background: "var(--bg-2)", borderRadius: 10 }}>
                <div style={{ fontSize: 11, color: "var(--text-2)", marginBottom: 6, fontWeight: 600 }}>แตะเพื่อเพิ่ม</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  <FieldChip icon="note" label="ข้อความสั้น"/>
                  <FieldChip icon="note" label="ข้อความยาว"/>
                  <FieldChip icon="check" label="ใช่/ไม่ใช่"/>
                  <FieldChip icon="list" label="ตัวเลือก 1 (radio)"/>
                  <FieldChip icon="list" label="ตัวเลือก 1 (dropdown)"/>
                  <FieldChip icon="list" label="หลายตัวเลือก"/>
                  <FieldChip icon="money" label="ช่วง (slider)"/>
                  <FieldChip icon="calendar" label="วันที่"/>
                  <FieldChip icon="upload" label="อัปโหลดไฟล์ / รูป"/>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: phone preview */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, minHeight: 0 }}>
            <div className="ch-card" style={{ padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="phone" size={14} color="var(--brand)"/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>มุมมองผู้สมัคร</div>
                <div style={{ fontSize: 10.5, color: "var(--text-3)" }}>เลื่อนดูได้ทั้ง 6 ขั้น</div>
              </div>
              <button style={{ width: 26, height: 26, borderRadius: 6, border: "1px solid var(--border)", background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <Icon name="chevL" size={12}/>
              </button>
              <button style={{ width: 26, height: 26, borderRadius: 6, border: "1px solid var(--border)", background: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <Icon name="chevR" size={12}/>
              </button>
            </div>
            <div className="ch-card" style={{ padding: 16, flex: 1, display: "flex", justifyContent: "center", overflow: "hidden" }}>
              <PreviewPhone />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { FormBuilderRecruit });
