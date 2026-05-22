// Shared UI primitives for CashHub redesign artboards
// Exports to window so all variant files can use them.

const { useState, useMemo, useRef } = React;

// ───────────────────────────── icons ─────────────────────────────
const Icon = ({ name, size = 16, stroke = 1.6, color = "currentColor" }) => {
  const props = { width: size, height: size, viewBox: "0 0 24 24", fill: "none",
                  stroke: color, strokeWidth: stroke, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "home":     return <svg {...props}><path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v9h14v-9"/></svg>;
    case "grid":     return <svg {...props}><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
    case "list":     return <svg {...props}><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>;
    case "trophy":   return <svg {...props}><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M4 5h4v3a3 3 0 0 1-3 3 1 1 0 0 1-1-1V5Z"/><path d="M16 5h4v5a1 1 0 0 1-1 1 3 3 0 0 1-3-3V5Z"/><path d="M10 14h4v3h-4z"/><path d="M8 20h8"/></svg>;
    case "heatmap":  return <svg {...props}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>;
    case "upload":   return <svg {...props}><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>;
    case "alert":    return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/></svg>;
    case "note":     return <svg {...props}><path d="M5 4h11l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z"/><path d="M8 12h7M8 16h5"/></svg>;
    case "missing":  return <svg {...props}><path d="M5 5l14 14M5 19 19 5"/></svg>;
    case "calendar": return <svg {...props}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg>;
    case "kiosk":    return <svg {...props}><rect x="4" y="3" width="16" height="14" rx="1"/><path d="M9 21h6M12 17v4"/></svg>;
    case "academy":  return <svg {...props}><path d="M3 8 12 4l9 4-9 4z"/><path d="M7 10v5c0 1 2 2 5 2s5-1 5-2v-5"/></svg>;
    case "pdf":      return <svg {...props}><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5"/></svg>;
    case "form":     return <svg {...props}><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>;
    case "settings": return <svg {...props}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .3 1.8l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.8-.3 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.1a1.65 1.65 0 0 0-1-1.5 1.65 1.65 0 0 0-1.8.3l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .3-1.8 1.65 1.65 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.65 1.65 0 0 0 1.5-1 1.65 1.65 0 0 0-.3-1.8l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.8.3H9a1.65 1.65 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.65 1.65 0 0 0 1 1.5 1.65 1.65 0 0 0 1.8-.3l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.3 1.8V9a1.65 1.65 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.65 1.65 0 0 0-1.5 1Z"/></svg>;
    case "users":    return <svg {...props}><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19a6 6 0 0 1 12 0"/><path d="M14 19a5 5 0 0 1 7 0"/></svg>;
    case "building": return <svg {...props}><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/></svg>;
    case "key":      return <svg {...props}><circle cx="8" cy="12" r="4"/><path d="M12 12h9M17 12v4M21 12v3"/></svg>;
    case "audit":    return <svg {...props}><path d="M9 4h6l5 5v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2"/><path d="M9 13l2 2 4-4"/></svg>;
    case "bell":     return <svg {...props}><path d="M6 9a6 6 0 1 1 12 0c0 4 2 6 2 6H4s2-2 2-6Z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>;
    case "shield":   return <svg {...props}><path d="M12 3 4 6v5c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z"/></svg>;
    case "db":       return <svg {...props}><ellipse cx="12" cy="5" rx="8" ry="2.5"/><path d="M4 5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5"/><path d="M4 11v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/></svg>;
    case "chevR":    return <svg {...props}><path d="m9 6 6 6-6 6"/></svg>;
    case "chevD":    return <svg {...props}><path d="m6 9 6 6 6-6"/></svg>;
    case "chevL":    return <svg {...props}><path d="m15 6-6 6 6 6"/></svg>;
    case "chevU":    return <svg {...props}><path d="m18 15-6-6-6 6"/></svg>;
    case "search":   return <svg {...props}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>;
    case "filter":   return <svg {...props}><path d="M4 5h16l-6 8v5l-4 2v-7z"/></svg>;
    case "money":    return <svg {...props}><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>;
    case "growth":   return <svg {...props}><path d="M3 17 9 11l4 4 8-8"/><path d="M14 4h7v7"/></svg>;
    case "decline":  return <svg {...props}><path d="M3 7 9 13l4-4 8 8"/><path d="M14 20h7v-7"/></svg>;
    case "phone":    return <svg {...props}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A14 14 0 0 1 4 7a2 2 0 0 1 1-3Z"/></svg>;
    case "msg":      return <svg {...props}><path d="M4 5h16v12H8l-4 4z"/></svg>;
    case "line":     return <svg {...props}><rect x="3" y="4" width="18" height="13" rx="3"/><path d="m8 21 4-4"/></svg>;
    case "bolt":     return <svg {...props}><path d="m13 3-8 11h6l-1 7 8-11h-6z"/></svg>;
    case "fuel":     return <svg {...props}><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M3 21h14"/><path d="M15 8h2a2 2 0 0 1 2 2v5a1 1 0 0 0 2 0V8l-2-2"/></svg>;
    case "store":    return <svg {...props}><path d="M3 9 4 4h16l1 5"/><path d="M4 9v11h16V9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>;
    case "coffee":   return <svg {...props}><path d="M4 8h13v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M17 9h2a2 2 0 0 1 0 4h-2"/><path d="M7 4v2M11 4v2"/></svg>;
    case "factory":  return <svg {...props}><path d="M3 21V11l5 3V11l5 3V11l8 3v7z"/><path d="M3 21h18"/></svg>;
    case "cart":     return <svg {...props}><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h3l3 12h10l2-8H7"/></svg>;
    case "game":     return <svg {...props}><rect x="3" y="8" width="18" height="10" rx="3"/><path d="M8 12v2M7 13h2M15 13h.01M17 13h.01"/></svg>;
    case "plus":     return <svg {...props}><path d="M12 5v14M5 12h14"/></svg>;
    case "dots":     return <svg {...props}><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>;
    case "x":        return <svg {...props}><path d="M5 5l14 14M5 19 19 5"/></svg>;
    case "check":    return <svg {...props}><path d="m5 12 5 5 9-11"/></svg>;
    case "lock":     return <svg {...props}><rect x="4" y="11" width="16" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>;
    case "drag":     return <svg {...props}><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></svg>;
    case "bank":     return <svg {...props}><path d="M3 10 12 4l9 6"/><path d="M5 10v9M19 10v9M9 10v9M15 10v9"/><path d="M3 21h18"/></svg>;
    case "link":     return <svg {...props}><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>;
    case "refresh": return <svg {...props}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>;
    case "download": return <svg {...props}><path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>;
    case "info":     return <svg {...props}><circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8v.5"/></svg>;
    case "spark":    return <svg {...props}><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6Z"/></svg>;
    default:         return <svg {...props}><circle cx="12" cy="12" r="3"/></svg>;
  }
};

// ───────────────────────────── helpers ─────────────────────────────
const fmt = (n) => {
  if (n == null) return "—";
  if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1) + "M";
  if (Math.abs(n) >= 1_000) return (n / 1_000).toFixed(n % 1_000 === 0 ? 0 : 0) + "K";
  return String(n);
};
const fmtBaht = (n) => "฿" + fmt(n);

// ───────────────────────────── Section pill ─────────────────────────────
const SectionPill = ({ num, label }) => (
  <span className="ch-section-pill"><span className="num">{num}</span>{label}</span>
);

// ───────────────────────────── Title (two-tone) ─────────────────────────────
const Title = ({ first, accent, size = 48 }) => (
  <h1 className="ch-title" style={{ fontSize: size }}>
    {first} <span className="accent">{accent}</span>
  </h1>
);

// ───────────────────────────── Sparkline ─────────────────────────────
const Sparkline = ({ data, width = 80, height = 24, color = "var(--brand)", fill = false, smooth = true }) => {
  if (!data || !data.length) return null;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const stepX = width / Math.max(1, data.length - 1);
  const pts = data.map((v, i) => [i * stepX, height - ((v - min) / range) * (height - 4) - 2]);
  const d = smooth
    ? pts.reduce((acc, p, i) => {
        if (i === 0) return `M ${p[0]} ${p[1]}`;
        const prev = pts[i - 1];
        const cx = (prev[0] + p[0]) / 2;
        return acc + ` Q ${cx} ${prev[1]} ${cx} ${(prev[1] + p[1]) / 2} T ${p[0]} ${p[1]}`;
      }, "")
    : "M " + pts.map((p) => p.join(" ")).join(" L ");
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: "block" }}>
      {fill && (
        <path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill={color} opacity="0.12" />
      )}
      <path className="spark" d={d} stroke={color} strokeWidth="1.5" />
    </svg>
  );
};

// ───────────────────────────── Sidebar (collapsed icon rail) ─────────────────────────────
const Sidebar = ({ active = "dashboard", expanded = false }) => {
  const items = [
    { id: "home", icon: "home", label: "หน้าหลัก" },
    { id: "dashboard", icon: "grid", label: "ภาพรวม", section: "CashHub" },
    { id: "reports", icon: "list", label: "รายงาน" },
    { id: "leaderboard", icon: "trophy", label: "Leaderboard" },
    { id: "heatmap", icon: "heatmap", label: "Heatmap" },
    { id: "import", icon: "upload", label: "นำเข้า" },
    { id: "missing", icon: "alert", label: "เงินขาด" },
    { id: "notes", icon: "note", label: "โน้ตจาก Staff" },
    { id: "absent", icon: "missing", label: "ขาดส่งรายงาน" },
    { id: "compare", icon: "calendar", label: "เทียบเดือน" },
    { id: "kiosk", icon: "kiosk", label: "Kiosk รอบเก็บ" },
    { id: "academy", icon: "academy", label: "ศูนย์อบรม" },
    { id: "pdf", icon: "pdf", label: "รายงานเดือน" },
    { id: "form", icon: "form", label: "ฟอร์มกรอกยอด" },
    { id: "settings", icon: "settings", label: "ตั้งค่า CashHub", section: "จัดการ" },
    { id: "team", icon: "users", label: "ทีม & สาขา", badge: 15 },
    { id: "co", icon: "building", label: "บริษัท" },
    { id: "access", icon: "key", label: "คำขอเข้าใช้งาน", badge: 16 },
    { id: "audit", icon: "audit", label: "Audit Log", section: "ระบบ" },
  ];
  return (
    <aside style={{
      width: expanded ? 220 : 56, flex: "0 0 auto",
      background: "white", borderRight: "1px solid var(--border)",
      padding: "16px 8px", display: "flex", flexDirection: "column", gap: 2, alignItems: "stretch",
      transition: "width .2s",
    }}>
      {items.map((it) => (
        <React.Fragment key={it.id}>
          {it.section && (
            <div style={{ fontSize: 9.5, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".12em",
                          padding: expanded ? "12px 10px 6px" : "12px 0 6px", textAlign: expanded ? "left" : "center" }}>
              {expanded ? it.section : "·"}
            </div>
          )}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: expanded ? "8px 10px" : "9px 0", justifyContent: expanded ? "flex-start" : "center",
            borderRadius: 8,
            background: active === it.id ? "var(--brand-50)" : "transparent",
            color: active === it.id ? "var(--brand)" : "var(--text-2)",
            fontSize: 12.5, fontWeight: active === it.id ? 600 : 500, position: "relative",
          }}>
            <Icon name={it.icon} size={17} />
            {expanded && <span style={{ flex: 1 }}>{it.label}</span>}
            {it.badge && (
              <span style={{
                background: "var(--danger)", color: "white", fontSize: 9.5, fontWeight: 700,
                padding: "1px 5px", borderRadius: 999, position: expanded ? "static" : "absolute",
                top: expanded ? "auto" : 4, right: expanded ? "auto" : 6,
              }}>{it.badge}</span>
            )}
          </div>
        </React.Fragment>
      ))}
    </aside>
  );
};

// ───────────────────────────── Top brand bar ─────────────────────────────
const BrandBar = ({ tab = "CashHub" }) => (
  <div style={{ height: 52, borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center",
                padding: "0 16px", gap: 16, background: "white" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 26, height: 26, background: "#111", color: "white", borderRadius: 6, display: "grid", placeItems: "center",
                    fontSize: 13, fontWeight: 700 }}>P</div>
      <div>
        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1, color: "var(--text)" }}>Pooilgroup</div>
        <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>Command Center</div>
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8,
                  background: "var(--bg-2)", border: "1px solid var(--border)",
                  padding: "5px 12px", borderRadius: 8 }}>
      <span style={{ fontSize: 14 }}>💰</span>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1 }}>{tab}</div>
        <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>ยอดสาขารายวัน</div>
      </div>
      <Icon name="chevD" size={13} color="var(--text-3)" />
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8,
                  background: "var(--bg-2)", border: "1px solid var(--border)",
                  padding: "5px 12px", borderRadius: 8 }}>
      <span style={{ width: 18, height: 18, background: "#fff7e8", border: "1px solid #f5d68a", borderRadius: 4, display: "grid", placeItems: "center", fontSize: 10 }}>⛽</span>
      <div>
        <div style={{ fontSize: 10, color: "var(--text-3)", lineHeight: 1 }}>บริษัท</div>
        <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 2, lineHeight: 1 }}>Pooil Oil</div>
      </div>
      <Icon name="chevD" size={13} color="var(--text-3)" />
    </div>
    <div style={{ flex: 1 }} />
    <div style={{ position: "relative", padding: 8 }}>
      <Icon name="bell" size={18} color="var(--text-2)" />
      <span style={{ position: "absolute", top: 2, right: 2, background: "var(--danger)", color: "white",
                     fontSize: 9, fontWeight: 700, padding: "1px 4px", borderRadius: 999 }}>17</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: 28, height: 28, background: "#a855f7", color: "white", borderRadius: 999,
                    display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>P</div>
      <div>
        <div style={{ fontSize: 12.5, fontWeight: 600, lineHeight: 1 }}>patipan tantikul</div>
        <div style={{ fontSize: 10, color: "var(--text-3)", marginTop: 2 }}>Super Admin</div>
      </div>
    </div>
  </div>
);

// ───────────────────────────── Approval banner (refined) ─────────────────────────────
const ApprovalBanner = () => (
  <div style={{
    margin: "12px 24px 0", background: "var(--navy)", color: "white",
    borderRadius: 12, padding: "10px 16px", display: "flex", alignItems: "center", gap: 16,
    fontSize: 13,
  }}>
    <span style={{ width: 22, height: 22, background: "rgba(255,255,255,.15)", borderRadius: 999, display: "grid", placeItems: "center" }}>
      <Icon name="check" size={13} color="white" />
    </span>
    <span><b className="tnum">1,039</b> รายการรออนุมัติ</span>
    <span style={{ opacity: .5 }}>·</span>
    <span style={{ opacity: .8 }}>💰 <b className="tnum">1,023</b> รายงาน</span>
    <span style={{ opacity: .5 }}>·</span>
    <span style={{ opacity: .8 }}>👤 <b className="tnum">16</b> คำขอเข้าร่วม</span>
    <div style={{ flex: 1 }} />
    <button style={{ background: "white", color: "var(--navy)", padding: "5px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, border: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
      อนุมัติรายงาน <Icon name="chevR" size={12} />
    </button>
    <button style={{ background: "rgba(255,255,255,.12)", color: "white", padding: "5px 12px", borderRadius: 6, fontSize: 12, fontWeight: 600, border: 0, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
      คำขอเข้าใช้งาน <Icon name="chevR" size={12} />
    </button>
    <Icon name="x" size={14} color="white" />
  </div>
);

// ───────────────────────────── Business type seed data ─────────────────────────────
// Used by multiple dashboard variants.
const BUSINESS_TYPES = [
  { key: "ev", icon: "bolt", name: "EV Station", branches: 10, color: "#22c55e",
    months: [0, 0, 0, 0, 0, 0, 1000000, 817000, 1100000, 2200000, 964000],
    qty: [0, 0, 0, 0, 0, 0, 12400, 9800, 13600, 26200, 11500], qtyUnit: "kWh" },
  { key: "fuel", icon: "fuel", name: "ปั๊มน้ำมัน", branches: 4, color: "#ef4444",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], qty: [], qtyUnit: "L" },
  { key: "gas", icon: "factory", name: "ปั๊มแก๊ส", branches: 2, color: "#3b82f6",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 79000, 107000], qty: [0,0,0,0,0,0,0,0,0,3100,4180], qtyUnit: "kg" },
  { key: "factory", icon: "factory", name: "โรงบรรจุก๊าซ", branches: 2, color: "#a855f7",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 882000, 1100000], qty: [0,0,0,0,0,0,0,0,0,17800,22100], qtyUnit: "ถัง" },
  { key: "cafe", icon: "coffee", name: "Café Amazon", branches: 2, color: "#92400e",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 30000, 38000], qty: [0,0,0,0,0,0,0,0,0,950,1180], qtyUnit: "แก้ว" },
  { key: "seven", icon: "store", name: "7-Eleven", branches: 1, color: "#16a34a",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], qty: [], qtyUnit: "ออเดอร์" },
  { key: "shop", icon: "cart", name: "ร้านค้าแก๊ส", branches: 1, color: "#f59e0b",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], qty: [], qtyUnit: "ถัง" },
  { key: "kiosk", icon: "game", name: "ตู้คีบ", branches: 1, color: "#ec4899",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], qty: [], qtyUnit: "เกม" },
  { key: "academy", icon: "academy", name: "ศูนย์ฝึกอบรม", branches: 1, color: "#0891b2",
    months: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], qty: [], qtyUnit: "คน" },
];

const MONTHS = ["ส.ค. 68", "ก.ย. 68", "ต.ค. 68", "พ.ย. 68", "ธ.ค. 68", "ม.ค. 69", "ก.พ. 69", "มี.ค. 69", "เม.ย. 69", "พ.ค. 69"];
const MONTHS_FULL = ["ส.ค. 68", "ก.ย. 68", "ต.ค. 68", "พ.ย. 68", "ธ.ค. 68", "ม.ค. 69", "ก.พ. 69", "มี.ค. 69", "เม.ย. 69", "พ.ค. 69"];

Object.assign(window, {
  Icon, fmt, fmtBaht, SectionPill, Title, Sparkline,
  Sidebar, BrandBar, ApprovalBanner,
  BUSINESS_TYPES, MONTHS, MONTHS_FULL,
});
