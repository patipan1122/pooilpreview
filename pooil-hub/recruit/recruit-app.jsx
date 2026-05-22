// Recruit Redesign — root canvas

const RecruitApp = () => {
  return (
    <DesignCanvas>
      {/* ─────────────────── 1. ANALYSIS ─────────────────── */}
      <DCSection
        id="analysis"
        title="01 · วิเคราะห์ปัญหา"
        subtitle="ข้อสังเกตจากภาพหน้าจอที่ส่งมา · 7 ปัญหา + วิธีแก้">
        <DCArtboard id="analysis-main" label="Diagnosis · 3 ภาพ + 7 ปัญหา"
                    width={1900} height={1480}>
          <AnalysisFrame />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={2}>
          ผมรวม <b>ปัญหา + วิธีแก้</b> ไว้ในการ์ดเดียวกัน · ดูแล้วเดินไปทำต่อได้ทันที.
          ใต้สุดจะเป็นแผนว่าจะ redesign อะไรบ้าง.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 2. ADMIN / HR ─────────────────── */}
      <DCSection
        id="admin"
        title="02 · ฝั่ง HR / ผู้ดูแล"
        subtitle="3 หน้าหลักที่ทำใหม่ — รายการประกาศ · ดูใบสมัคร · สร้างฟอร์ม">
        <DCArtboard id="admin-postings" label="A · รายการประกาศ + Funnel"
                    width={1400} height={1080}>
          <PostingsList />
        </DCArtboard>
        <DCArtboard id="admin-applicant" label="B · ดูใบสมัคร + AI score"
                    width={1400} height={1240}>
          <ApplicantDetail />
        </DCArtboard>
        <DCArtboard id="admin-builder" label="C · สร้างฟอร์ม + พรีวิวมือถือ"
                    width={1400} height={1080}>
          <FormBuilderRecruit />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={-1}>
          <b>A</b> = การ์ดประกาศมี funnel เห็นภาพรวม · share link/QR · source.
          <br/><br/>
          <b>B</b> = AI score อยู่ใน hero · stepper ชัด · tab แยกข้อมูลส่วนตัว/IQ.
          <br/><br/>
          <b>C</b> = พรีวิวมือถือสดข้างขวา · ฟิลด์จัดเป็นกลุ่มมี header สี.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 3. CANDIDATE FLOW ─────────────────── */}
      <DCSection
        id="candidate"
        title="03 · ฝั่งผู้สมัคร · 9 หน้าจอ"
        subtitle="ที่ผู้สมัครต้องกรอก · ไม่ต้องล็อกอิน · ใช้เบอร์โทร OTP">
        {CandidateScreens.map((s, i) => (
          <DCArtboard
            key={s.id}
            id={`cand-${s.id}`}
            label={`${String(i + 1).padStart(2, "0")} · ${s.label}`}
            width={360} height={760}>
            <div className="recruit" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f7f8fb", overflow: "hidden", borderRadius: 28 }}>
              {/* Compact status bar (faux) */}
              <div className="rc-phone-statusbar" style={{ background: "#f7f8fb" }}>
                <span>9:41</span>
                <span className="right">📶 100%</span>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
                <s.Comp />
              </div>
            </div>
          </DCArtboard>
        ))}
        <DCPostIt top={60} right={-230} width={220} rotate={2}>
          เรียงตามลำดับที่ผู้สมัครเจอจริง — <b>01 → 09</b>.
          ทุกหน้ามีปุ่ม "back" + บันทึก auto · ออกกลางคันก็กลับมาทำต่อได้.
        </DCPostIt>
        <DCPostIt top={400} right={-230} width={220} rotate={-1}>
          ใช้ <b>IBM Plex Sans Thai</b> เหมือนระบบเดิม · brand blue
          <span style={{ background: "#1e3aff", color: "white", padding: "0 6px", borderRadius: 4 }}>#1E3AFF</span>
          · ปุ่มมือถือใหญ่กว่า 44px ทุกปุ่ม.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 4. HR MOBILE ─────────────────── */}
      <DCSection
        id="hr-mobile"
        title="04 · ฝั่ง HR บนมือถือ · 9 หน้าจอ"
        subtitle="ทำงานตอนเดินทาง · Triage ใบสมัครใหม่ใน 2 นาที · นัดสัมภาษณ์จากมือถือ">
        {HRScreens.map((s, i) => (
          <DCArtboard
            key={s.id}
            id={`hr-${s.id}`}
            label={`${String(i + 1).padStart(2, "0")} · ${s.label}`}
            width={360} height={760}>
            <div className="recruit" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f7f8fb", overflow: "hidden", borderRadius: 28 }}>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
                <s.Comp />
              </div>
            </div>
          </DCArtboard>
        ))}
        <DCPostIt top={60} right={-230} width={220} rotate={1}>
          <b>Workflow:</b> เช้าเปิดมาดู 01 · กดเข้า 05 "Triage"
          เคลียร์ใบสมัครใหม่ใน <b>2 นาที</b> · ที่ <b>ผ่าน</b> ใช้ 07 → 08 นัดสัมภาษณ์
          จบงานก่อนถึงออฟฟิศ.
        </DCPostIt>
        <DCPostIt top={400} right={-230} width={220} rotate={-2}>
          ฟีเจอร์เด่น:<br/>
          • <b>Swipe Triage</b> (05) — Tinder-style คัดเร็ว<br/>
          • <b>Quick action 4 ปุ่ม</b> (06) — โทร/LINE/SMS/นัด<br/>
          • <b>AI แนะนำ stage</b> (07) — ข้ามขั้นได้ถ้าคะแนนสูง
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 5. PIPELINE / KANBAN ─────────────────── */}
      <DCSection
        id="pipeline"
        title="05 · Pipeline · Kanban + สาขาแจ้งขาดคน"
        subtitle="ลากการ์ดย้าย stage · filter ตามตำแหน่ง · เห็นว่าต้องเคลียอะไร · สาขาขาดใคร">
        <DCArtboard id="pipe-desktop" label="A · Kanban (Desktop)" width={1500} height={1080}>
          <PipelineDesktop />
        </DCArtboard>
        <DCArtboard id="pipe-branch" label="B · สาขาแจ้งขาดคน (Desktop)" width={1500} height={1000}>
          <BranchNeedsPage />
        </DCArtboard>
        <DCArtboard id="pipe-mobile" label="C · Kanban (Mobile)" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f7f8fb", overflow: "hidden", borderRadius: 28 }}>
            <div className="rc-phone-statusbar" style={{ background: "white" }}>
              <span>9:41</span>
              <span className="right">📶 ●●●● 100%</span>
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0 }}>
              <PipelineMobile />
            </div>
          </div>
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={2}>
          <b>A</b> Kanban (จอใหญ่) — 5 คอลัมน์ + คอลัมน์ "ไม่ผ่าน" ที่ collapse.
          ลากการ์ดข้ามคอลัมน์ → ย้าย stage. การ์ดแดง = ค้างเกินกำหนด.
        </DCPostIt>
        <DCPostIt top={300} right={-230} width={220} rotate={-1}>
          <b>B</b> สาขาแจ้งขาดคน — ผจก.สาขากรอกฟอร์มขวา → ขึ้นในตารางซ้ายทันที.
          AI เชื่อมกับประกาศที่เปิดอยู่ให้.
        </DCPostIt>
        <DCPostIt top={560} right={-230} width={220} rotate={1}>
          <b>C</b> Kanban (มือถือ) — tabs ต่อคอลัมน์.
          ปุ่ม "ย้ายไป {`<ขั้นถัดไป>`}" ในการ์ดทุกใบ — กดทีเดียวเดินไป stage หน้า.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 6. CANDIDATE PORTAL ─────────────────── */}
      <DCSection
        id="portal"
        title="06 · ใบสมัครของฉัน (ฝั่งผู้สมัคร)"
        subtitle="ลด HR ต้องตอบ 'ผ่านหรือยัง?' ทุกวัน · ผู้สมัครเช็คเองได้">
        <DCArtboard id="portal-list" label="A · รายการใบสมัครของฉัน" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <MyApplicationsList />
          </div>
        </DCArtboard>
        <DCArtboard id="portal-detail" label="B · สถานะ + timeline" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <MyApplicationDetail />
          </div>
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={1}>
          ผู้สมัครเข้าด้วย <b>เบอร์โทร + OTP</b> ไม่ต้องสร้าง account.
          เห็นสถานะ · ขอเลื่อนนัด · ขอลบข้อมูล (PDPA) ได้เอง.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 7. BLACKLIST ─────────────────── */}
      <DCSection
        id="blacklist"
        title="07 · Blacklist"
        subtitle="ระบบเช็คอัตโนมัติทุกใบสมัครใหม่ · ป้องกันคนเก่าที่มีปัญหา">
        <DCArtboard id="bl-desktop" label="Blacklist · จัดการ + เพิ่มเข้า" width={1400} height={1000}>
          <BlacklistDesktop />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={-1}>
          <b>3 ระดับ:</b> Low / Medium / Critical · Critical ไม่หมดอายุ.
          ตรวจ ชื่อ · เบอร์ · บัตร ปชช. อัตโนมัติทุกใบสมัครใหม่.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 8. MESSAGING HUB ─────────────────── */}
      <DCSection
        id="messaging"
        title="08 · Messaging Hub"
        subtitle="ทุกการคุยกับผู้สมัครรวมที่เดียว · LINE/SMS/Email · มี audit trail">
        <DCArtboard id="msg-desktop" label="A · Inbox + Thread (Desktop)" width={1500} height={900}>
          <MessagingDesktop />
        </DCArtboard>
        <DCArtboard id="msg-mobile" label="B · Inbox (Mobile)" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <MessagingMobile />
          </div>
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={2}>
          ปุ่ม <b>"ใช้เทมเพลต"</b> + <b>"AI ช่วยร่าง"</b> ใต้กล่องพิมพ์ — ตอบ 5 คนพร้อมกันได้ใน 30 วินาที.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 9. CALENDAR / INTERVIEWS ─────────────────── */}
      <DCSection
        id="calendar"
        title="09 · ปฏิทินสัมภาษณ์"
        subtitle="เห็น conflict · เห็น group session · scorecard ตอนสัมภาษณ์">
        <DCArtboard id="cal-desktop" label="A · Week View (Desktop)" width={1500} height={920}>
          <CalendarDesktop />
        </DCArtboard>
        <DCArtboard id="cal-mobile" label="B · วันนี้ (Mobile)" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <CalendarMobile />
          </div>
        </DCArtboard>
        <DCArtboard id="cal-scorecard" label="C · Scorecard (มือถือ ระหว่างสัมภาษณ์)" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <InterviewScorecard />
          </div>
        </DCArtboard>
      </DCSection>

      {/* ─────────────────── 10. EXEC DASHBOARD ─────────────────── */}
      <DCSection
        id="exec"
        title="10 · Dashboard ผู้บริหาร"
        subtitle="KPIs · funnel trend · source ROI · time-to-hire · HR performance">
        <DCArtboard id="exec-main" label="Dashboard · ภาพรวม 30 วัน" width={1500} height={1080}>
          <ExecDashboard />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={1}>
          5 KPI บนสุด + 3 charts + 2 leaderboards · เปิดดู 5 วิ
          ก็รู้ว่าเดือนนี้ดีไม่ดี · channel ไหนเวิร์ค.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 11. TALENT POOL + AI RULES ─────────────────── */}
      <DCSection
        id="ops"
        title="11 · Talent Pool + Auto-screen Rules"
        subtitle="ลด HR ต้องนั่งดูใบสมัครทีละใบ · เก็บคนเก่งไว้เรียกกลับ">
        <DCArtboard id="ops-pool" label="A · Talent Pool" width={1500} height={900}>
          <TalentPoolDesktop />
        </DCArtboard>
        <DCArtboard id="ops-rules" label="B · Auto-screen Rules" width={1500} height={900}>
          <AutoScreenRules />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={-1}>
          <b>AI score ≥ 85 → ข้ามคัดกรอง</b> ลด HR งาน 60%.
          + รวบเก็บคนคะแนนดีไว้ pool เพื่อเรียกใช้ครั้งถัดไป.
        </DCPostIt>
      </DCSection>

      {/* ─────────────────── 12. REFERRAL ─────────────────── */}
      <DCSection
        id="referral"
        title="12 · โปรแกรมแนะนำเพื่อน"
        subtitle="ช่องทาง conversion สูงสุดใน F&B · cost-per-hire ต่ำกว่า ads 3-5x">
        <DCArtboard id="ref-mobile" label="A · พนักงาน (Mobile)" width={360} height={760}>
          <div className="recruit" style={{ width: "100%", height: "100%", background: "#f7f8fb", overflow: "hidden", borderRadius: 28, display: "flex", flexDirection: "column" }}>
            <ReferralMobile />
          </div>
        </DCArtboard>
        <DCArtboard id="ref-admin" label="B · Admin (Desktop)" width={1500} height={900}>
          <ReferralAdmin />
        </DCArtboard>
      </DCSection>

      {/* ─────────────────── 13. SETTINGS · PERMISSION + PDPA ─────────────────── */}
      <DCSection
        id="settings"
        title="13 · ตั้งค่า · สิทธิ์ + PDPA"
        subtitle="Role-based access + Compliance ตามกฎหมายไทย">
        <DCArtboard id="settings-perm" label="A · Permission / Roles" width={1500} height={1000}>
          <PermissionSettings />
        </DCArtboard>
        <DCArtboard id="settings-pdpa" label="B · PDPA / Privacy" width={1500} height={1080}>
          <PDPASettings />
        </DCArtboard>
        <DCPostIt top={60} right={-230} width={220} rotate={2}>
          <b>PDPA</b> = ต้องมี! ค่าปรับสูงสุด ฿5M.
          ตัวที่ขาดบ่อย: data retention auto-delete, right to erasure flow, audit log.
        </DCPostIt>
      </DCSection>
    </DesignCanvas>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<RecruitApp />);
