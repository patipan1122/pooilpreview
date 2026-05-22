// Recruit Redesign — Analysis section
// Diagnoses the current pooilgroup recruit UI, with annotated callouts.

const { useState: useStateAnalysis } = React;

// ─────────────────────────────────────────────────────────────────────
// Problem statement card
// ─────────────────────────────────────────────────────────────────────
const ProblemCard = ({ num, title, problem, fix }) => (
  <div style={{
    background: "white", border: "1px solid var(--border)", borderRadius: 12,
    padding: "16px 18px", display: "flex", gap: 14,
  }}>
    <div style={{
      width: 32, height: 32, borderRadius: 999, background: "var(--danger-soft)",
      color: "var(--danger)", display: "grid", placeItems: "center",
      fontWeight: 700, fontFamily: "var(--f-mono)", flexShrink: 0, fontSize: 13,
    }}>{num}</div>
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: "var(--navy)", marginBottom: 4 }}>
        {title}
      </div>
      <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55 }}>
        <b style={{ color: "var(--danger)" }}>ปัญหา:</b> {problem}
      </div>
      <div style={{ fontSize: 12.5, color: "var(--text-2)", lineHeight: 1.55, marginTop: 6 }}>
        <b style={{ color: "var(--ok)" }}>วิธีแก้:</b> {fix}
      </div>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────
// "Before" sketch — applicant detail (replicates the dense layout you have)
// ─────────────────────────────────────────────────────────────────────
const BeforeApplicantDetail = () => (
  <div style={{ position: "relative", width: 880, padding: 16 }}>
    <div style={{
      background: "white", border: "1px solid var(--border)", borderRadius: 8,
      padding: 16, fontSize: 12, color: "var(--text-2)",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{ fontFamily: "var(--f-mono)", color: "var(--text-3)" }}>#575948</span>
        <span style={{ color: "var(--text-3)" }}>·</span>
        <span>พนักงานร้านสะดวกซื้อ (7-Eleven)</span>
        <span style={{ marginLeft: "auto", background: "var(--info-soft)", color: "var(--info)", padding: "1px 8px", borderRadius: 999, fontSize: 10, fontWeight: 600 }}>ใหม่</span>
      </div>
      <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>ปัทมา สุขเสริม</div>
      <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 14 }}>📞 0812345004 · ✉ test+711@example.com</div>

      {/* Stage row */}
      <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 6 }}>เปลี่ยนสถานะ</div>
      <div style={{ display: "flex", gap: 4, marginBottom: 12, flexWrap: "wrap" }}>
        {["ใหม่","คัดกรอง","สัมภาษณ์","เสนอ","รับเข้า","ไม่รับ","ถอน"].map((s, i) => (
          <span key={s} style={{
            padding: "4px 9px", borderRadius: 999, fontSize: 10,
            background: i === 0 ? "var(--brand-50)" : "white",
            border: "1px solid " + (i === 0 ? "var(--brand)" : "var(--border)"),
            color: i === 0 ? "var(--brand)" : "var(--text-2)",
          }}>{s}</span>
        ))}
      </div>

      {/* Stars + tags */}
      <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>ให้ดาว</div>
          <div style={{ color: "var(--text-3)", fontSize: 13 }}>☆☆☆☆☆</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginBottom: 4 }}>ป้ายกำกับ</div>
          <div style={{ border: "1px dashed var(--border)", borderRadius: 6, padding: "4px 8px", fontSize: 11, color: "var(--text-3)" }}>เพิ่มป้าย...</div>
        </div>
      </div>

      {/* AI banner */}
      <div style={{
        background: "var(--brand-50)", border: "1px dashed var(--brand)",
        borderRadius: 8, padding: "10px 12px", marginBottom: 14,
        display: "flex", alignItems: "center", gap: 10, fontSize: 11.5,
      }}>
        <span>✨</span>
        <span>AI ยังไม่ประเมินผู้สมัครคนนี้</span>
        <span style={{ marginLeft: "auto", background: "var(--brand)", color: "white", padding: "3px 10px", borderRadius: 999, fontSize: 10, fontWeight: 600 }}>ประเมินด้วย AI</span>
      </div>

      {/* Answers */}
      <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>คำตอบ (10 ข้อ)</div>
      <div style={{ fontSize: 10.5, color: "var(--text-3)", marginBottom: 4 }}>ข้อมูลส่วนตัว</div>
      <table style={{ width: "100%", fontSize: 11, marginBottom: 10, borderCollapse: "collapse" }}>
        <tbody>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            <td style={{ padding: "6px 8px", background: "var(--bg-2)", width: 180, color: "var(--text-2)" }}>อายุ *</td>
            <td style={{ padding: "6px 8px" }}>19</td>
          </tr>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            <td style={{ padding: "6px 8px", background: "var(--bg-2)", color: "var(--text-2)" }}>เพศ *</td>
            <td style={{ padding: "6px 8px" }}>female</td>
          </tr>
        </tbody>
      </table>
      <div style={{ fontSize: 10.5, color: "var(--text-3)", marginBottom: 4 }}>ประสบการณ์ทำงาน</div>
      <table style={{ width: "100%", fontSize: 11, borderCollapse: "collapse" }}>
        <tbody>
          {[
            ["ประสบการณ์งานบริการ / ร้านสะดวกซื้อ *", "0"],
            ["เล่าประสบการณ์ทำงานที่ผ่านมา *", "เพิ่งจบ ปวช. · ไม่มีประสบการณ์ทำงาน · เคยช่วยงาน..."],
            ["ความสามารถพิเศษ", "ยิ้มแย้มแจ่มใส · พิมพ์คอมเร็ว · ใช้ LINE / TikTok คล่อง"],
          ].map(([k, v]) => (
            <tr key={k} style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "6px 8px", background: "var(--bg-2)", width: 180, color: "var(--text-2)" }}>{k}</td>
              <td style={{ padding: "6px 8px" }}>{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Callouts */}
    <div className="rc-callout tl" style={{ top: 60, left: 580 }}>
      <span className="num">1</span>
      สถานะ 7 ขั้นเรียงเป็นปุ่มเล็ก ไม่เห็นว่าตอนนี้อยู่ขั้นไหน
      หรือต้องไปขั้นต่อไปคืออะไร
    </div>
    <div className="rc-callout tr" style={{ top: 200, left: 30 }}>
      <span className="num">2</span>
      ดาว + ป้าย วางคู่กัน เหมือนของแยกกัน — ที่จริงเป็น
      "ความเห็นของ recruiter" ก้อนเดียว ควรอยู่ติดกับชื่อ
    </div>
    <div className="rc-callout br" style={{ top: 280, left: 540 }}>
      <span className="num">3</span>
      AI evaluation = banner แปะหลวมๆ ไม่ได้ผูกกับใบสมัคร —
      ทำให้รู้สึกเป็นฟีเจอร์เสริม ไม่ใช่ส่วนหนึ่งของงาน
    </div>
    <div className="rc-callout bl" style={{ bottom: 40, left: 20 }}>
      <span className="num">4</span>
      "คำตอบ 10 ข้อ" = data dump ตามลำดับฟอร์ม ผู้คัดสรร
      สแกนยาก · ปนกับข้อสอบ IQ · ไม่มีรูปผู้สมัคร
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────
// "Before" sketch — postings list
// ─────────────────────────────────────────────────────────────────────
const BeforePostings = () => (
  <div style={{ position: "relative", width: 880, padding: 16 }}>
    <div style={{ background: "white", border: "1px solid var(--border)", borderRadius: 8, padding: 18 }}>
      <div style={{ fontSize: 11, color: "var(--brand)", fontFamily: "var(--f-mono)", letterSpacing: ".1em" }}>01 ประกาศ</div>
      <div style={{ fontSize: 24, fontWeight: 700, color: "var(--navy)", marginTop: 4 }}>ประกาศรับสมัครงานทั้งหมด</div>
      <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 4 }}>สร้างประกาศ → ได้ลิงค์ + QR ทันที</div>

      <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
        {["ทั้งหมด","ฉบับร่าง","เปิดรับ","ปิดรับ","เก็บถาวร"].map((s, i) => (
          <span key={s} style={{ padding: "5px 12px", borderRadius: 999, background: i === 0 ? "var(--brand-50)" : "white", border: "1px solid " + (i === 0 ? "var(--brand)" : "var(--border)"), fontSize: 11, color: i === 0 ? "var(--brand)" : "var(--text-2)" }}>{s}</span>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 16 }}>
        {[
          ["พนักงานปั๊มน้ำมัน", "1 ใบสมัคร"],
          ["ผู้จัดการโรงแรม", "1 ใบสมัคร"],
          ["พนักงานร้านสะดวกซื้อ (7-Eleven)", "1 ใบสมัคร"],
          ["แม่บ้าน (Housekeeper)", "1 ใบสมัคร"],
          ["พนักงานขับรถ", "0 ใบสมัคร"],
        ].map(([t, c], i) => (
          <div key={i} style={{
            border: "1px solid " + (i === 0 ? "var(--brand)" : "var(--border)"),
            borderRadius: 8, padding: 12, display: "flex", flexDirection: "column", gap: 6,
          }}>
            <span style={{ alignSelf: "flex-start", background: "var(--ok-soft)", color: "var(--ok)", padding: "1px 6px", borderRadius: 4, fontSize: 9, fontWeight: 600 }}>เปิดรับ</span>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{t}</div>
            <div style={{ fontSize: 10, color: "var(--text-3)", lineHeight: 1.4 }}>รายละเอียดงานยาวๆ ตัดบรรทัดบรรทัด...</div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text-3)", marginTop: 8 }}>
              <span>{c}</span>
              <span>21 พ.ค. 69</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="rc-callout tr" style={{ top: 40, left: 460 }}>
      <span className="num">5</span>
      ไม่มีปุ่มหรือเครื่องมือ "แชร์ลิงค์/QR" ทั้งที่ subtitle
      บอกว่า "ได้ลิงค์ + QR ทันที"
    </div>
    <div className="rc-callout br" style={{ top: 260, left: 470 }}>
      <span className="num">6</span>
      ทุกการ์ดบอกแค่ "1 ใบสมัคร" — มองไม่ออกว่าตัวไหนเร่งด่วน,
      ตัวไหนคนสมัครเยอะ, ตัวไหนสอบสัมภาษณ์อยู่
    </div>
    <div className="rc-callout bl" style={{ top: 280, left: 0 }}>
      <span className="num">7</span>
      ไม่มี "ช่องทาง" ที่คนสมัครมาจากไหน (FB / LINE / โบรชัวร์)
      → ไม่รู้ว่าควรลงเงินที่ไหน
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────
// Analysis frame — combines both + problem list
// ─────────────────────────────────────────────────────────────────────
const AnalysisFrame = () => (
  <div className="recruit" style={{ width: "100%", padding: "32px 36px", background: "#fbfaf6" }}>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 6 }}>
      <span style={{
        width: 44, height: 44, borderRadius: 12, background: "var(--danger-soft)",
        display: "grid", placeItems: "center", flexShrink: 0,
      }}>
        <Icon name="alert" size={22} color="var(--danger)" />
      </span>
      <div>
        <div className="ch-section-pill"><span className="num">01</span>วิเคราะห์ปัญหา</div>
        <div style={{ fontSize: 30, fontWeight: 700, color: "var(--navy)", marginTop: 8, lineHeight: 1.1 }}>
          ระบบรับสมัคร <span style={{ color: "var(--brand)" }}>สื่อสารไม่ตรงเป้า</span> ทั้งฝั่งคนใช้และคนสมัคร
        </div>
        <div style={{ color: "var(--text-2)", fontSize: 14, marginTop: 8, maxWidth: 720 }}>
          ผมดูจาก 3 หน้าจอที่ส่งมา (รายการประกาศ · แก้ไขประกาศ · ดูใบสมัคร) แล้วเจอ
          <b> 7 ปัญหาหลัก</b> ที่ทำให้ลงไปโพสออนไลน์แล้วใช้งานยาก ทั้งคน HR ที่คัดสรร
          และคนสมัครที่ต้องกรอก
        </div>
      </div>
    </div>

    {/* Two annotated mockups side by side */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 28 }}>
      <div>
        <div style={{ fontSize: 11, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".1em", marginBottom: 6 }}>BEFORE · หน้ารายการประกาศ</div>
        <BeforePostings />
      </div>
      <div>
        <div style={{ fontSize: 11, color: "var(--text-3)", fontFamily: "var(--f-mono)", letterSpacing: ".1em", marginBottom: 6 }}>BEFORE · หน้าดูใบสมัคร</div>
        <BeforeApplicantDetail />
      </div>
    </div>

    {/* 7 Problem cards */}
    <div style={{ marginTop: 32 }}>
      <div style={{ fontSize: 16, fontWeight: 700, color: "var(--navy)", marginBottom: 12 }}>
        7 ปัญหาหลัก + วิธีแก้
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        <ProblemCard num="1" title="สถานะผู้สมัคร = ปุ่ม 7 อันเรียงกัน"
          problem="ดูไม่ออกว่าคนนี้อยู่ขั้นไหน · ขั้นต่อไปคืออะไร · ใช้พื้นที่เปลืองทุกหน้า"
          fix="เปลี่ยนเป็น stepper แนวนอนที่บอกว่า 'มาถึงไหนแล้ว / ขั้นต่อไป' พร้อม keyboard shortcut เลื่อนขั้น (1-7)" />
        <ProblemCard num="2" title="ดาว + ป้าย แยกกันอยู่"
          problem="ที่จริงเป็น 'ความเห็น HR' ก้อนเดียว ควรอยู่ติดกับชื่อผู้สมัคร · ไม่ใช่ field ระดับเดียวกับคำตอบ"
          fix="ย้ายขึ้น header · ใส่รูปผู้สมัคร · ใส่ AI score 0-100 ในวงกลม ติดข้างชื่อ" />
        <ProblemCard num="3" title="AI = banner แปะหลวม"
          problem="ดูเหมือนของแถม ไม่ใช่ส่วนหลักของการคัดสรร · ผู้ใช้ลังเลที่จะกด"
          fix="ให้ AI ประเมินอัตโนมัติเมื่อใบสมัครเข้า · แสดง score + เหตุผลที่ header เลย" />
        <ProblemCard num="4" title="คำตอบ 10 ข้อ = data dump"
          problem="เรียงตามลำดับฟอร์ม · ปนข้อสอบ IQ กับประวัติส่วนตัว · ไม่มีรูป · สแกนยาก"
          fix="แยกเป็น tab: โปรไฟล์ / ประสบการณ์ / IQ test (auto-grade ✓✗) / Notes · สรุปเด่นๆ ขึ้นบน" />
        <ProblemCard num="5" title="ขาดเครื่องมือแชร์ลิงค์ / QR"
          problem="subtitle บอก 'ได้ลิงค์ + QR ทันที' แต่ในการ์ดประกาศไม่มีปุ่มเหล่านี้"
          fix="ทุกประกาศมีปุ่ม Copy link / Open / QR ติดอยู่ · มีหน้า landing สวยๆ สำหรับ FB/LINE" />
        <ProblemCard num="6" title="การ์ดประกาศบอกแค่ '1 ใบสมัคร'"
          problem="มองไม่ออกว่าตัวไหนเร่งด่วน · ตัวไหนต้องสัมภาษณ์ · ตัวไหนกำลังจะปิด"
          fix="แสดง funnel mini bar: สมัคร→คัด→สัมภาษณ์→รับ · จำนวน 'ใหม่' เป็นสีแดง · วันคงเหลือ" />
        <ProblemCard num="7" title="ไม่รู้คนสมัครมาจากช่องทางไหน"
          problem="ลงทั้ง FB · LINE · QR แปะหน้าร้าน · แต่ไม่รู้ว่าช่องทางไหนเวิร์ค"
          fix="UTM tag อัตโนมัติบนทุกลิงค์ที่แชร์ · แสดง 'source breakdown' ในการ์ดประกาศ" />
      </div>
    </div>

    {/* What changes */}
    <div style={{
      marginTop: 32, background: "var(--navy)", color: "white",
      borderRadius: 16, padding: "24px 28px",
    }}>
      <div style={{ fontSize: 11, fontFamily: "var(--f-mono)", letterSpacing: ".15em", opacity: .7 }}>
        02 · สิ่งที่จะ Redesign
      </div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 4, marginBottom: 16 }}>
        เปลี่ยน 3 หน้าฝั่ง HR + เพิ่ม <span style={{ color: "#7eb8ff" }}>9 หน้าจอฝั่งผู้สมัคร</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "#7eb8ff", marginBottom: 8 }}>👤 ฝั่ง HR / ผู้ดูแล</div>
          <ul style={{ paddingLeft: 18, margin: 0, fontSize: 13, color: "#cfd8ee", lineHeight: 1.8 }}>
            <li>หน้ารายการประกาศ — มี funnel + source + ปุ่มแชร์</li>
            <li>หน้าดูใบสมัคร — story-first, AI score ใน header, tab ที่ชัด</li>
            <li>หน้าสร้างประกาศ — preview มือถือสดข้างขวา</li>
          </ul>
        </div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 600, color: "#7eb8ff", marginBottom: 8 }}>📱 ฝั่งผู้สมัคร (9 หน้า)</div>
          <ul style={{ paddingLeft: 18, margin: 0, fontSize: 13, color: "#cfd8ee", lineHeight: 1.8 }}>
            <li>Landing · เริ่มต้น · ข้อมูลส่วนตัว · ประสบการณ์</li>
            <li>ทักษะ · ทดสอบ IQ · อัปโหลดรูป · ตรวจทาน · ส่งสำเร็จ</li>
            <li>ไม่ต้อง login · ใช้เบอร์มือถือตรวจสถานะ</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

Object.assign(window, { AnalysisFrame });
