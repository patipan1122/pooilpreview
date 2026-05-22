// Form builder — CashHub Redesign
// V1: Cleaner form builder with live phone preview

const FormBuilderV1 = () => {
  const fields = [
    { id: "totalSales", name: "ยอดขายน้ำมันใส่รวม", hint: "ยอดรวมจากมิเตอร์ปั๊มทุกหัว", type: "currency", required: true, placeholder: "เช่น 145000", locked: true, important: true },
    { id: "liters",     name: "จำนวนลิตร",         hint: "ลิตรรวมจากมิเตอร์ทุกหัว",  type: "number",  required: true, placeholder: "เช่น 5200", suffix: "ลิตร", locked: true },
    { id: "cash",       name: "เงินสด",            hint: "เงินสดในลิ้นชัก/ตู้นิรภัย",  type: "currency", required: true, placeholder: "เช่น 60000", important: true },
    { id: "transfer",   name: "เงินโอน",           hint: "QR / PromptPay รวม",        type: "currency", required: false, placeholder: "เช่น 50000" },
    { id: "card",       name: "บัตรเครดิต",        hint: "EDC slip รวม",              type: "currency", required: false, placeholder: "เช่น 30000" },
    { id: "fleetCard",  name: "Fleet Card",        hint: "ปตท. / Bangchak fleet",     type: "currency", required: false, placeholder: "เช่น 5000" },
    { id: "expense",    name: "ค่าใช้จ่ายเบ็ดเตล็ด", hint: "ค่าน้ำ ค่าไฟ ค่าจิปาถะ",   type: "currency", required: false, placeholder: "เช่น 800" },
    { id: "note",       name: "หมายเหตุ",          hint: "พิมพ์ฟรี",                  type: "text",     required: false, placeholder: "เช่น มีพนักงานลา" },
  ];

  const versions = [
    { id: "v1", name: "ค่าเริ่มต้น", branches: 7, active: true },
    { id: "v2", name: "เวอร์ชั่น 2", branches: 0, active: false },
    { id: "v3", name: "เวอร์ชั่น 3", branches: 0, active: false },
  ];

  const branches = [
    { code: "PO-FUEL-002",   name: "ขอนแก่น 02",    location: "ขอนแก่น", checked: true },
    { code: "PO-FUEL-00003", name: "ป.โอ ออยล์ สาขา 3", location: "ตลาดแค · นครราชสีมา", checked: true },
    { code: "PO-FUEL-002",   name: "ขอนแก่น 02",    location: "ขอนแก่น", checked: true },
    { code: "PO-FUEL-0112",  name: "ขอนแก่น 02",    location: "ขอนแก่น", checked: true },
    { code: "POPTT-FUEL-00001", name: "ปตท. สาขา 1 โนนคอย", location: "นครราชสีมา", checked: true },
    { code: "POPTT-FUEL-00002", name: "ปตท. สาขา 2 ตลาดแค", location: "นครราชสีมา", checked: true },
    { code: "PO-FUEL-NMP1",     name: "บจก.พีโอ ออยล์ สนง.ใหญ่", location: "โนนพฤกษ์ · นครราชสีมา", checked: true },
  ];

  return (
    <div className="cashhub" style={{ width: "100%", height: "100%", display: "flex", background: "var(--bg-2)" }}>
      <Sidebar active="form" />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <BrandBar />
        <ApprovalBanner />

        {/* Hero */}
        <div style={{ padding: "20px 32px 0" }}>
          <button style={{ fontSize: 12, color: "var(--text-2)", background: "transparent", border: 0, cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
            <Icon name="chevL" size={14} /> กลับ
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span style={{ width: 56, height: 56, background: "var(--danger-soft)", border: "1px solid var(--danger-soft)",
                           borderRadius: 14, display: "grid", placeItems: "center", flexShrink: 0 }}>
              <Icon name="fuel" size={28} color="var(--danger)" />
            </span>
            <div>
              <SectionPill num="📋" label="Form" />
              <div style={{ marginTop: 6 }}>
                <Title first="ฟอร์ม" accent="ปั๊มน้ำมัน" size={32} />
              </div>
              <div style={{ color: "var(--text-2)", fontSize: 12.5, marginTop: 4 }}>
                7 สาขาทั้งหมด · เวอร์ชั่นนี้ใช้กับ <b>v1 ค่าเริ่มต้น</b> (7 สาขา)
              </div>
            </div>
            <div style={{ flex: 1 }} />
            <button className="ch-btn secondary"><Icon name="refresh" size={14}/> รีเซ็ตทั้งหมด</button>
            <button className="ch-btn"><Icon name="check" size={14}/> บันทึก · มีผลกับทุกสาขา</button>
          </div>
        </div>

        {/* Version tabs */}
        <div style={{ padding: "20px 32px 0", display: "flex", alignItems: "center", gap: 8 }}>
          {versions.map((v) => (
            <button key={v.id}
              style={{ padding: "8px 14px", borderRadius: 8,
                       border: "1px solid " + (v.active ? "var(--brand)" : "var(--border)"),
                       background: v.active ? "var(--brand-50)" : "white",
                       color: v.active ? "var(--brand)" : "var(--text-2)",
                       fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                       display: "flex", alignItems: "center", gap: 8 }}>
              {v.active && <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--brand)" }} />}
              {v.name}
              {v.branches > 0 && <span style={{ fontSize: 10, color: "var(--text-3)" }}>· {v.branches} สาขา</span>}
            </button>
          ))}
          <button style={{ padding: "8px 14px", borderRadius: 8, border: "1px dashed var(--border-strong)",
                           background: "transparent", color: "var(--text-2)", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
                           display: "flex", alignItems: "center", gap: 6 }}>
            <Icon name="plus" size={12} /> เพิ่มเวอร์ชั่น
          </button>
          <div style={{ flex: 1 }} />
          <button className="ch-btn ghost" style={{ fontSize: 12 }}><Icon name="info" size={13}/> ดู Diff</button>
        </div>

        {/* Main 3-col */}
        <div style={{ padding: "20px 32px 32px", display: "grid", gridTemplateColumns: "260px 1fr 320px", gap: 14, flex: 1, minHeight: 0 }}>

          {/* LEFT: branch assignment */}
          <div className="ch-card" style={{ background: "white", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 18, height: 18, borderRadius: 999, background: "var(--brand)", color: "white",
                               display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>1</span>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>สาขาที่ใช้เวอร์ชั่นนี้</div>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 6, lineHeight: 1.5 }}>
                💡 1 สาขาใช้ได้ <b>1 เวอร์ชั่นเท่านั้น</b> · กำติ๊กสาขาที่กำลังใช้เวอร์ชั่นอื่นอยู่ ระบบจะ <b style={{ color: "var(--brand)" }}>ย้าย</b>มาเวอร์ชั่นนี้
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{ fontSize: 11, color: "var(--brand)", background: "transparent", border: 0, cursor: "pointer", fontWeight: 600 }}>เลือกทั้งหมด</button>
                  <span style={{ color: "var(--border)" }}>·</span>
                  <button style={{ fontSize: 11, color: "var(--text-3)", background: "transparent", border: 0, cursor: "pointer", fontWeight: 600 }}>ล้างทั้งหมด</button>
                </div>
                <div style={{ fontSize: 11, color: "var(--text-3)" }}>7/7</div>
              </div>
            </div>
            <div style={{ flex: 1, overflowY: "auto" }} className="no-scroll">
              {branches.map((b, i) => (
                <div key={i} style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <span style={{ width: 16, height: 16, background: b.checked ? "var(--brand)" : "white",
                                 border: "1.5px solid " + (b.checked ? "var(--brand)" : "var(--border-strong)"),
                                 borderRadius: 4, display: "grid", placeItems: "center", flexShrink: 0, marginTop: 1 }}>
                    {b.checked && <Icon name="check" size={11} color="white" />}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{b.code}</div>
                    <div style={{ fontSize: 10.5, color: "var(--text-3)", marginTop: 2 }}>{b.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MIDDLE: fields editor */}
          <div className="ch-card" style={{ background: "white", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 18, height: 18, borderRadius: 999, background: "var(--brand)", color: "white",
                             display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>2</span>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>ตั้งค่าช่อง (8 ช่อง)</div>
              <div style={{ flex: 1 }} />
              <button className="ch-btn ghost" style={{ height: 26, fontSize: 11 }}><Icon name="plus" size={12}/> เพิ่มช่อง</button>
              <button className="ch-btn ghost" style={{ height: 26, fontSize: 11 }}><Icon name="drag" size={12}/> เรียงใหม่</button>
            </div>
            <div style={{ flex: 1, padding: 12, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }} className="no-scroll">
              {fields.map((f, i) => (
                <div key={f.id} style={{
                  background: f.important ? "var(--brand-50)" : "var(--bg-2)",
                  border: "1px solid " + (f.important ? "var(--brand-100)" : "var(--border)"),
                  borderRadius: 10, padding: "10px 12px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Icon name="drag" size={14} color="var(--text-3)" />
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{f.name}</div>
                    {f.locked && (
                      <span style={{ fontSize: 10, display: "inline-flex", alignItems: "center", gap: 3, color: "var(--text-3)" }}>
                        <Icon name="lock" size={11}/> ล็อก
                      </span>
                    )}
                    {f.important && (
                      <span style={{ fontSize: 10, color: "var(--brand)", fontWeight: 700, background: "var(--brand-100)", padding: "2px 6px", borderRadius: 999 }}>
                        ปรับแล้ว
                      </span>
                    )}
                    <div style={{ flex: 1 }} />
                    <span style={{ fontSize: 10, color: "var(--text-3)", fontFamily: "var(--f-mono)" }}>
                      {f.id} · {f.type}{f.suffix ? " · " + f.suffix : ""}
                    </span>
                    <button style={{ width: 22, height: 22, border: 0, background: "transparent", color: "var(--text-3)", cursor: "pointer" }}>
                      <Icon name="dots" size={14} />
                    </button>
                  </div>
                  {/* Quick controls */}
                  <div style={{ display: "flex", gap: 8, marginTop: 8, fontSize: 11, color: "var(--text-2)", alignItems: "center", flexWrap: "wrap" }}>
                    <span style={{ color: "var(--text-3)" }}>hint:</span>
                    <span style={{ color: "var(--text)" }}>{f.hint}</span>
                    <div style={{ flex: 1 }} />
                    <label style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                      <span style={{ width: 28, height: 16, borderRadius: 999, background: f.required ? "var(--brand)" : "var(--border-strong)", position: "relative", transition: "background .12s" }}>
                        <span style={{ width: 12, height: 12, background: "white", borderRadius: 999, position: "absolute", top: 2, left: f.required ? 14 : 2, transition: "left .12s" }} />
                      </span>
                      บังคับกรอก
                    </label>
                    {f.type === "currency" || f.type === "number" ? (
                      <label style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <span style={{ width: 28, height: 16, borderRadius: 999, background: "var(--brand)", position: "relative" }}>
                          <span style={{ width: 12, height: 12, background: "white", borderRadius: 999, position: "absolute", top: 2, left: 14 }} />
                        </span>
                        เฉพาะตัวเลข
                      </label>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: "10px 14px", borderTop: "1px solid var(--border)", background: "var(--bg-2)",
                          fontSize: 11.5, color: "var(--text-2)", display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="info" size={14} color="var(--text-3)" />
              ปรับแต่งเสร็จแล้วกดบันทึก — มีผลกับทุกสาขาทันที
            </div>
          </div>

          {/* RIGHT: phone preview */}
          <div className="ch-card" style={{ background: "white", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ width: 18, height: 18, borderRadius: 999, background: "var(--brand)", color: "white",
                             display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700 }}>3</span>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--navy)" }}>พนักงานเห็นแบบนี้</div>
              <div style={{ flex: 1 }} />
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "2px 8px", background: "var(--ok-soft)", color: "var(--ok)", borderRadius: 999, fontSize: 10.5, fontWeight: 600 }}>
                <span style={{ width: 6, height: 6, borderRadius: 999, background: "var(--ok)" }} /> Live
              </span>
            </div>
            <div style={{ flex: 1, padding: 16, background: "var(--bg-3)", overflowY: "auto", display: "flex", justifyContent: "center", alignItems: "flex-start" }} className="no-scroll">
              <div style={{ width: 260, background: "white", borderRadius: 22, border: "8px solid #1a1f36", overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.15)" }}>
                {/* Status bar */}
                <div style={{ padding: "8px 14px 6px", display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text)", fontWeight: 600 }}>
                  <span>10:28</span>
                  <span>···</span>
                </div>
                {/* Phone content */}
                <div style={{ padding: "0 14px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ width: 28, height: 28, borderRadius: 8, background: "var(--danger-soft)", color: "var(--danger)", display: "grid", placeItems: "center" }}>
                      <Icon name="fuel" size={15} />
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700 }}>ปั๊มน้ำมัน</div>
                      <div style={{ fontSize: 9.5, color: "var(--text-3)" }}>KKN-001 · ขอนแก่น 01</div>
                    </div>
                    <span style={{ fontSize: 9, padding: "2px 6px", borderRadius: 999, background: "var(--bg-2)", color: "var(--text-3)" }}>กะเช้า</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 10px", background: "var(--bg-2)", borderRadius: 8, fontSize: 10.5, marginBottom: 10 }}>
                    <span style={{ color: "var(--text-3)" }}>✏</span>
                    <span style={{ fontWeight: 600 }}>สมชาย ใจดี</span>
                    <div style={{ flex: 1 }} />
                    <span style={{ color: "var(--text-3)" }}>21 พ.ค. · 10:28</span>
                  </div>

                  {/* Form fields preview */}
                  {fields.slice(0, 4).map((f) => (
                    <div key={f.id} style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10.5, fontWeight: 600, marginBottom: 4 }}>
                        {f.name}{f.required && <span style={{ color: "var(--danger)" }}> *</span>}
                      </div>
                      <div style={{ height: 32, borderRadius: 7, border: "1px solid var(--border)",
                                    background: "var(--bg-2)", padding: "0 10px", display: "flex", alignItems: "center",
                                    gap: 6, fontSize: 11, color: "var(--text-3)" }}>
                        {f.type === "currency" && <span>฿</span>}
                        <span style={{ flex: 1 }}>{f.placeholder}</span>
                        {f.suffix && <span>{f.suffix}</span>}
                      </div>
                      <div style={{ fontSize: 9.5, color: "var(--text-3)", marginTop: 2 }}>{f.hint}</div>
                    </div>
                  ))}

                  <div style={{ marginTop: 10, padding: "10px 12px", borderRadius: 8, background: "var(--navy)", color: "white",
                                fontSize: 11.5, fontWeight: 700, textAlign: "center" }}>ส่งรายงาน</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { FormBuilderV1 });
