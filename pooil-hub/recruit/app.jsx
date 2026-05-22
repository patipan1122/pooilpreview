// CashHub Redesign — root design canvas

const App = () => {
  return (
    <DesignCanvas>
      {/* Dashboard */}
      <DCSection id="dashboard" title="Dashboard · ภาพรวมยอดสาขา"
                 subtitle="หน้าเปิดเช้ามาดูภาพรวม · ใครเติบโต ใครน่าห่วง">
        <DCArtboard id="d-v1" label="V1 · Refined matrix" width={1400} height={1060}>
          <DashboardV1 />
        </DCArtboard>
        <DCArtboard id="d-v2" label="V2 · Executive briefing" width={1400} height={1180}>
          <DashboardV2 />
        </DCArtboard>
        <DCPostIt top={40} right={-220} width={210} rotate={2}>
          ทั้งสองแบบรับ&nbsp;<b>toggle ฿/ปริมาณ</b>&nbsp;ตามที่อยากได้.
          V1 = ใกล้ของเดิมสุด เปลี่ยนน้อย.
          V2 = ออกแบบสำหรับเปิดดู 5 วินาทีตอนเช้า.
        </DCPostIt>
      </DCSection>

      {/* Heatmap */}
      <DCSection id="heatmap" title="Heatmap · ปฏิทินสาขา × วัน"
                 subtitle="ใครกรอกแล้ว/ยังไม่กรอก · + sketch flow Bank Reconcile">
        <DCArtboard id="h-v1" label="V1 · Action-first" width={1400} height={1100}>
          <HeatmapV1 />
        </DCArtboard>
        <DCArtboard id="h-v2" label="V2 · + Bank Reconcile" width={1400} height={1180}>
          <HeatmapV2 />
        </DCArtboard>
        <DCPostIt top={40} right={-220} width={210} rotate={-1}>
          V2 เป็น <b>sketch</b> ว่า Bank Reconcile จะอยู่ตรงไหน — เป็น tab ร่วมกับ Heatmap (filter context เดียวกัน).
          ดูใน right rail ว่าผมเสนอ flow 4 ขั้นยังไง.
        </DCPostIt>
      </DCSection>

      {/* Form builder */}
      <DCSection id="form" title="Form Builder · ฟอร์มกรอกยอด"
                 subtitle="ปรับฟอร์มที่พนักงานกรอก พร้อมพรีวิวมือถือสด">
        <DCArtboard id="f-v1" label="V1 · 3-pane editor" width={1400} height={1060}>
          <FormBuilderV1 />
        </DCArtboard>
        <DCPostIt top={40} right={-220} width={210} rotate={1}>
          จัด layout เป็น 3 ส่วน: เลือกสาขา → ตั้งค่า field → preview มือถือ.
          เน้น <b>flow</b> ซ้าย-กลาง-ขวา ทำให้รู้ว่าเปลี่ยนแล้วใครเห็นอะไรทันที.
        </DCPostIt>
      </DCSection>
    </DesignCanvas>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
