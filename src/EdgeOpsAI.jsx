import React, { useState, useMemo } from "react";
import {
  LayoutGrid, Truck, HeartPulse, Sparkles, Wrench, Users2, Boxes,
  ClipboardList, UserSquare2, Box, FileBarChart2, Bell, Settings,
  Search, ChevronDown, Sun, Moon, Bot, X, ChevronRight, ChevronLeft,
  TriangleAlert, CircleCheck, CircleAlert, Circle, Fuel, Gauge,
  Thermometer, Droplets, Activity, Zap, Send, Command, MapPin,
  Clock, ArrowUpRight, ArrowDownRight, Check, XIcon, Pencil,
  Filter, Download, Calendar, Star, ShieldCheck, PlusCircle,
} from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, PieChart, Pie, Cell,
  BarChart, Bar, RadialBarChart, RadialBar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

/* ============================== DESIGN TOKENS ============================== */
const C = {
  bg: "#0F172A",
  bgSoft: "#0B1220",
  card: "#1E293B",
  cardSoft: "#172236",
  border: "#27344a",
  primary: "#2563EB",
  primarySoft: "#3B82F6",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
  text: "#F8FAFC",
  muted: "#94A3B8",
};

const NAV = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid },
  { key: "fleet", label: "Fleet Overview", icon: Truck },
  { key: "health", label: "Machine Health", icon: HeartPulse },
  { key: "ai", label: "AI Recommendations", icon: Sparkles, badge: 4 },
  { key: "maintenance", label: "Maintenance Center", icon: Wrench },
  { key: "resources", label: "Resource Management", icon: Users2 },
  { key: "inventory", label: "Inventory", icon: Boxes },
  { key: "po", label: "Purchase Orders", icon: ClipboardList },
  { key: "personnel", label: "Personnel", icon: UserSquare2 },
  { key: "twin", label: "Digital Twin", icon: Box },
  { key: "reports", label: "Reports", icon: FileBarChart2 },
  { key: "notifications", label: "Notifications", icon: Bell, badge: 12 },
  { key: "settings", label: "Settings", icon: Settings },
];

/* ============================== MOCK DATA ============================== */
const healthTrend = [
  { m: "Jan", health: 91 }, { m: "Feb", health: 89 }, { m: "Mar", health: 92 },
  { m: "Apr", health: 87 }, { m: "May", health: 85 }, { m: "Jun", health: 88 },
  { m: "Jul", health: 84 }, { m: "Aug", health: 90 }, { m: "Sep", health: 93 },
  { m: "Oct", health: 91 }, { m: "Nov", health: 88 }, { m: "Dec", health: 94 },
];
const failurePrediction = [
  { m: "W1", risk: 12 }, { m: "W2", risk: 18 }, { m: "W3", risk: 15 },
  { m: "W4", risk: 27 }, { m: "W5", risk: 34 }, { m: "W6", risk: 29 },
  { m: "W7", risk: 41 }, { m: "W8", risk: 38 },
];
const statusPie = [
  { name: "Healthy", value: 142, color: C.success },
  { name: "Warning", value: 31, color: C.warning },
  { name: "Critical", value: 9, color: C.danger },
];
const utilization = [
  { m: "Mon", u: 68 }, { m: "Tue", u: 74 }, { m: "Wed", u: 71 },
  { m: "Thu", u: 82 }, { m: "Fri", u: 79 }, { m: "Sat", u: 54 }, { m: "Sun", u: 41 },
];
const alerts = [
  { sev: "critical", text: "EX-07 hydraulic pressure dropped below threshold", time: "2m ago" },
  { sev: "warning", text: "BH-14 engine temperature trending upward", time: "11m ago" },
  { sev: "info", text: "PO-2291 approved by procurement", time: "24m ago" },
  { sev: "warning", text: "DZ-22 fuel level below 15%", time: "38m ago" },
  { sev: "critical", text: "CR-03 vibration anomaly detected", time: "1h ago" },
];
const aiDecisions = [
  { text: "Rerouted DZ-11 to Site B to balance utilization", conf: 96 },
  { text: "Flagged EX-07 for immediate hydraulic inspection", conf: 91 },
  { text: "Recommended mechanic J. Alvarez for BH-14 task", conf: 88 },
];
const fleet = [
  { id: "EX-07", type: "Excavator", project: "Site A — Overpass", operator: "R. Alvarez", location: "Site A, Bay 3", fuel: 22, health: 41, status: "Critical", rul: "38 hrs", fail: 82 },
  { id: "BH-14", type: "Backhoe", project: "Site B — Trenching", operator: "M. Chen", location: "Site B, Zone 2", fuel: 64, health: 68, status: "Warning", rul: "410 hrs", fail: 34 },
  { id: "DZ-22", type: "Dozer", project: "Site A — Grading", operator: "K. Osei", location: "Site A, Bay 1", fuel: 14, health: 74, status: "Warning", rul: "520 hrs", fail: 27 },
  { id: "CR-03", type: "Crane", project: "Site C — Lift Ops", operator: "T. Nguyen", location: "Site C, Dock 4", fuel: 88, health: 39, status: "Critical", rul: "22 hrs", fail: 89 },
  { id: "LD-09", type: "Loader", project: "Site B — Hauling", operator: "S. Park", location: "Site B, Zone 4", fuel: 77, health: 95, status: "Healthy", rul: "1,240 hrs", fail: 4 },
  { id: "DZ-11", type: "Dozer", project: "Site A — Grading", operator: "A. Kim", location: "Site A, Bay 2", fuel: 91, health: 97, status: "Healthy", rul: "1,510 hrs", fail: 2 },
  { id: "EX-19", type: "Excavator", project: "Site C — Foundation", operator: "L. García", location: "Site C, Dock 1", fuel: 55, health: 88, status: "Healthy", rul: "980 hrs", fail: 9 },
];
const recommendations = [
  {
    id: 1, machine: "EX-07", priority: "Critical", conf: 94, fail: 82, rul: "38 hrs",
    component: "Hydraulic Pump Assembly", replacement: "EX-19 (standby)",
    mechanic: "J. Alvarez", parts: "Pump seal kit, hydraulic fluid (20L)",
    poStatus: "Pending Approval", downtime: "14.5 hrs saved",
    explain: "Vibration signature and pressure decay match failure pattern F-221 observed in 3 prior EX-series units, each within 48 hrs of a pump seal failure. Model weighted sensor drift over the last 72 hours at 3.4x baseline.",
  },
  {
    id: 2, machine: "BH-14", priority: "High", conf: 88, fail: 34, rul: "410 hrs",
    component: "Engine Cooling System", replacement: "—",
    mechanic: "M. Chen", parts: "Coolant, thermostat housing",
    poStatus: "Approved", downtime: "6 hrs saved",
    explain: "Coolant temperature has trended 9°C above the rolling 30-day average during equivalent load cycles, suggesting early thermostat degradation.",
  },
  {
    id: 3, machine: "CR-03", priority: "Critical", conf: 91, fail: 89, rul: "22 hrs",
    component: "Boom Cable Tension System", replacement: "Site C reserve unit",
    mechanic: "T. Nguyen", parts: "Cable assembly, tension sensor",
    poStatus: "Draft", downtime: "20 hrs saved",
    explain: "Tension sensor readings show asymmetric load distribution consistent with cable fray patterns in the historical failure dataset (n=214, precision 0.91).",
  },
  {
    id: 4, machine: "DZ-22", priority: "Medium", conf: 76, fail: 27, rul: "520 hrs",
    component: "Fuel Filtration Unit", replacement: "—",
    mechanic: "K. Osei", parts: "Fuel filter, sediment trap",
    poStatus: "Not Required", downtime: "3 hrs saved",
    explain: "Minor fuel pressure fluctuation detected; recommend routine filter service at next scheduled window rather than emergency dispatch.",
  },
];
const inventoryItems = [
  { name: "Hydraulic Pump Seal Kit", sku: "HPX-2214", qty: 6, min: 10, reserved: 2, status: "Low" },
  { name: "Coolant (20L)", sku: "CLT-0090", qty: 42, min: 15, reserved: 4, status: "Good" },
  { name: "Cable Tension Sensor", sku: "CTS-3381", qty: 3, min: 5, reserved: 1, status: "Low" },
  { name: "Fuel Filter Std.", sku: "FFS-1120", qty: 58, min: 20, reserved: 6, status: "Good" },
  { name: "Track Roller Assembly", sku: "TRA-7742", qty: 0, min: 4, reserved: 0, status: "Critical" },
];
const purchaseOrders = [
  { id: "PO-2291", supplier: "Northline Industrial Supply", items: 3, total: "$8,420", status: "Approved", eta: "Jul 09" },
  { id: "PO-2292", supplier: "Meridian Parts Co.", items: 1, total: "$2,150", status: "Pending", eta: "Jul 14" },
  { id: "PO-2293", supplier: "Atlas Hydraulics", items: 5, total: "$14,980", status: "Draft", eta: "—" },
  { id: "PO-2288", supplier: "Northline Industrial Supply", items: 2, total: "$3,760", status: "Delivered", eta: "Jun 29" },
];
const personnel = [
  { name: "J. Alvarez", role: "Senior Mechanic", exp: "9 yrs", assignment: "EX-07 Hydraulic Repair", avail: "On Site", score: 96, skills: ["Hydraulics", "Diesel", "Electrical"] },
  { name: "M. Chen", role: "Field Technician", exp: "5 yrs", assignment: "BH-14 Cooling Service", avail: "On Site", score: 91, skills: ["Cooling Systems", "Diagnostics"] },
  { name: "T. Nguyen", role: "Crane Specialist", exp: "12 yrs", assignment: "CR-03 Cable Inspection", avail: "En Route", score: 98, skills: ["Rigging", "Cable Systems"] },
  { name: "K. Osei", role: "Mechanic", exp: "4 yrs", assignment: "Unassigned", avail: "Available", score: 84, skills: ["Fuel Systems", "Preventive Maint."] },
  { name: "S. Park", role: "Operator", exp: "7 yrs", assignment: "LD-09 Hauling", avail: "On Site", score: 93, skills: ["Heavy Haul", "Site Safety"] },
  { name: "A. Kim", role: "Operator", exp: "3 yrs", assignment: "DZ-11 Grading", avail: "On Site", score: 88, skills: ["Grading", "GPS Systems"] },
];
const notifications = [
  { cat: "Critical", text: "CR-03 boom cable tension anomaly requires immediate inspection", time: "8:42 AM" },
  { cat: "AI Decision", text: "AI recommended replacement mechanic for EX-07 — awaiting approval", time: "8:20 AM" },
  { cat: "Purchase Order", text: "PO-2291 approved and sent to Northline Industrial Supply", time: "7:55 AM" },
  { cat: "Maintenance", text: "Scheduled service window opened for Site B fleet", time: "7:30 AM" },
  { cat: "Warning", text: "DZ-22 fuel level below 15% threshold", time: "6:58 AM" },
  { cat: "Info", text: "Weekly utilization report generated for Site A", time: "6:00 AM" },
];

const sevColor = { critical: C.danger, warning: C.warning, info: C.primarySoft };
const statusColor = { Critical: C.danger, Warning: C.warning, Healthy: C.success, Good: C.success, Low: C.warning, Approved: C.success, Pending: C.warning, Draft: C.muted, Delivered: C.primarySoft, "Not Required": C.muted };

/* ============================== SMALL PRIMITIVES ============================== */
function Badge({ children, color }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ background: `${color}1A`, color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
      {children}
    </span>
  );
}

function Card({ children, className = "", style = {} }) {
  return (
    <div
      className={`rounded-2xl border ${className}`}
      style={{ background: C.card, borderColor: C.border, ...style }}
    >
      {children}
    </div>
  );
}

function KpiCard({ label, value, delta, up, icon: Icon, tint }) {
  return (
    <Card className="p-5 flex flex-col gap-3 hover:border-[#3B4A66] transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${tint}1A` }}>
          <Icon size={18} style={{ color: tint }} />
        </div>
        {delta && (
          <span className="flex items-center gap-1 text-xs font-medium" style={{ color: up ? C.success : C.danger }}>
            {up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {delta}
          </span>
        )}
      </div>
      <div>
        <div className="text-2xl font-semibold tracking-tight" style={{ color: C.text }}>{value}</div>
        <div className="text-sm mt-0.5" style={{ color: C.muted }}>{label}</div>
      </div>
    </Card>
  );
}

function SectionTitle({ title, subtitle, right }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-[15px] font-semibold" style={{ color: C.text }}>{title}</h3>
        {subtitle && <p className="text-xs mt-0.5" style={{ color: C.muted }}>{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

function TooltipBox({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border px-3 py-2 text-xs" style={{ background: "#0B1220", borderColor: C.border, color: C.text }}>
      <div style={{ color: C.muted }} className="mb-1">{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color }}>{p.name}: {p.value}</div>
      ))}
    </div>
  );
}

/* ============================== SHELL ============================== */
export default function EdgeOpsAI() {
  const [page, setPage] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [drawerMachine, setDrawerMachine] = useState(null);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  const pageTitle = NAV.find((n) => n.key === page)?.label ?? "Dashboard";

  return (
    <div className="w-full h-full min-h-[820px] flex font-sans" style={{ background: C.bg, color: C.text }}>
      {/* Google Fonts import (Inter + JetBrains Mono for data) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .font-sans { font-family: 'Inter', ui-sans-serif, system-ui, sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-thumb { background: #27344a; border-radius: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        .scrollhide::-webkit-scrollbar { display: none; }
      `}</style>

      {/* ============ SIDEBAR ============ */}
      <aside
        className="h-full flex flex-col shrink-0 transition-all duration-300 border-r"
        style={{ width: collapsed ? 76 : 248, background: C.bgSoft, borderColor: C.border }}
      >
        <div className="flex items-center gap-2.5 px-5 py-5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `linear-gradient(135deg, ${C.primary}, #1D4ED8)` }}>
            <Zap size={16} color="#fff" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-[14px] font-bold tracking-tight">EdgeOps AI</div>
              <div className="text-[10px] font-mono" style={{ color: C.muted }}>OPERATIONS COMMAND</div>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto scrollhide px-3 space-y-0.5 mt-1">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = page === item.key;
            return (
              <button
                key={item.key}
                onClick={() => setPage(item.key)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-150 relative group"
                style={{
                  background: active ? `${C.primary}1F` : "transparent",
                  color: active ? "#DBEAFE" : C.muted,
                }}
                onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "#16223A"; }}
                onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
              >
                {active && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full" style={{ background: C.primary }} />}
                <Icon size={17} style={{ color: active ? C.primarySoft : C.muted }} className="shrink-0" />
                {!collapsed && <span className="flex-1 text-left truncate">{item.label}</span>}
                {!collapsed && item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: active ? C.primary : "#27344a", color: "#fff" }}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t" style={{ borderColor: C.border }}>
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium transition-colors"
            style={{ color: C.muted, background: "#16223A" }}
          >
            {collapsed ? <ChevronRight size={14} /> : <><ChevronLeft size={14} /> Collapse</>}
          </button>
        </div>
      </aside>

      {/* ============ MAIN ============ */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* TOP NAVBAR */}
        <header
          className="h-16 shrink-0 flex items-center justify-between px-6 border-b gap-4"
          style={{ borderColor: C.border, background: "rgba(15,23,42,0.85)", backdropFilter: "blur(12px)" }}
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="text-[13px]" style={{ color: C.muted }}>
              <span className="font-mono text-[11px]">EdgeOps</span> <ChevronRight size={11} className="inline -mt-0.5" /> <span style={{ color: C.text }} className="font-medium">{pageTitle}</span>
            </div>
          </div>

          <div className="flex-1 max-w-md">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border" style={{ background: C.cardSoft, borderColor: C.border }}>
              <Search size={15} style={{ color: C.muted }} />
              <input
                placeholder="Search machines, orders, personnel…"
                className="bg-transparent outline-none text-[13px] flex-1 placeholder:text-[#64748B]"
                style={{ color: C.text }}
              />
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border" style={{ color: C.muted, borderColor: C.border }}>⌘K</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl border text-[13px] font-medium" style={{ borderColor: C.border, color: C.text, background: C.cardSoft }}>
              <MapPin size={14} style={{ color: C.primarySoft }} /> Site A — Overpass <ChevronDown size={13} style={{ color: C.muted }} />
            </button>
            <div className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl" style={{ background: `${C.success}14` }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: C.success }} />
              <span className="text-[12px] font-medium" style={{ color: C.success }}>AI Online</span>
            </div>
            <button onClick={() => setTheme((t) => t === "dark" ? "light" : "dark")} className="w-9 h-9 rounded-xl flex items-center justify-center border" style={{ borderColor: C.border, background: C.cardSoft }}>
              {theme === "dark" ? <Moon size={15} style={{ color: C.muted }} /> : <Sun size={15} style={{ color: C.muted }} />}
            </button>
            <button onClick={() => setNotifOpen((o) => !o)} className="w-9 h-9 rounded-xl flex items-center justify-center border relative" style={{ borderColor: C.border, background: C.cardSoft }}>
              <Bell size={15} style={{ color: C.muted }} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: C.danger }} />
            </button>
            <div className="hidden sm:block text-right leading-tight mr-1">
              <div className="text-[11px] font-mono" style={{ color: C.muted }}>{new Date().toLocaleDateString(undefined, { month: "short", day: "numeric" })}</div>
            </div>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[12px] font-semibold" style={{ background: `linear-gradient(135deg, ${C.primary}, #1D4ED8)` }}>
              PM
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-6" style={{ background: C.bg }}>
          {page === "dashboard" && <DashboardPage onOpenMachine={setDrawerMachine} />}
          {page === "fleet" && <FleetPage onOpenMachine={setDrawerMachine} />}
          {page === "health" && <HealthPage />}
          {page === "ai" && <AIRecommendationsPage />}
          {page === "maintenance" && <MaintenancePage />}
          {page === "resources" && <ResourcesPage />}
          {page === "inventory" && <InventoryPage />}
          {page === "po" && <PurchaseOrdersPage />}
          {page === "personnel" && <PersonnelPage />}
          {page === "twin" && <DigitalTwinPage />}
          {page === "reports" && <ReportsPage />}
          {page === "notifications" && <NotificationsPage />}
          {page === "settings" && <SettingsPage />}
        </main>
      </div>

      {/* NOTIFICATION PANEL */}
      {notifOpen && (
        <div className="absolute top-16 right-6 w-80 rounded-2xl border shadow-2xl z-40 overflow-hidden" style={{ background: C.card, borderColor: C.border }}>
          <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: C.border }}>
            <span className="text-sm font-semibold">Notifications</span>
            <button onClick={() => setNotifOpen(false)}><X size={15} style={{ color: C.muted }} /></button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.slice(0, 5).map((n, i) => (
              <div key={i} className="px-4 py-3 border-b text-[12.5px]" style={{ borderColor: C.border }}>
                <div className="flex items-center justify-between mb-1">
                  <Badge color={n.cat === "Critical" ? C.danger : n.cat === "Warning" ? C.warning : C.primarySoft}>{n.cat}</Badge>
                  <span style={{ color: C.muted }} className="text-[11px]">{n.time}</span>
                </div>
                <p style={{ color: C.text }}>{n.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MACHINE DETAIL DRAWER */}
      {drawerMachine && <MachineDrawer machine={drawerMachine} onClose={() => setDrawerMachine(null)} />}

      {/* AI COPILOT */}
      <CopilotWidget open={copilotOpen} setOpen={setCopilotOpen} />
    </div>
  );
}

/* ============================== DASHBOARD ============================== */
function DashboardPage({ onOpenMachine }) {
  const kpis = [
    { label: "Total Machines", value: "182", icon: Truck, tint: C.primarySoft, delta: "3.2%", up: true },
    { label: "Healthy Machines", value: "142", icon: CircleCheck, tint: C.success, delta: "1.1%", up: true },
    { label: "Warning Machines", value: "31", icon: TriangleAlert, tint: C.warning, delta: "4.5%", up: false },
    { label: "Critical Machines", value: "9", icon: CircleAlert, tint: C.danger, delta: "2 new", up: false },
    { label: "Active Projects", value: "14", icon: LayoutGrid, tint: C.primarySoft },
    { label: "Mechanics Available", value: "23", icon: Users2, tint: C.success },
    { label: "Pending Purchase Orders", value: "7", icon: ClipboardList, tint: C.warning },
    { label: "Today's AI Recommendations", value: "4", icon: Sparkles, tint: C.primarySoft },
  ];

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Machine Health Trend" subtitle="Fleet-wide average health score, last 12 months" />
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={healthTrend}>
              <defs>
                <linearGradient id="healthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={C.primary} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={C.primary} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} domain={[70, 100]} />
              <Tooltip content={<TooltipBox />} />
              <Area type="monotone" dataKey="health" name="Health" stroke={C.primarySoft} strokeWidth={2.5} fill="url(#healthGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Machine Status" />
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" innerRadius={52} outerRadius={75} paddingAngle={3}>
                {statusPie.map((s, i) => <Cell key={i} fill={s.color} stroke="none" />)}
              </Pie>
              <Tooltip content={<TooltipBox />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-2 mt-2">
            {statusPie.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2" style={{ color: C.muted }}>
                  <span className="w-2 h-2 rounded-full" style={{ background: s.color }} /> {s.name}
                </span>
                <span className="font-medium" style={{ color: C.text }}>{s.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Failure Prediction" subtitle="Model-estimated risk index, next 8 weeks" />
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={failurePrediction}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TooltipBox />} />
              <Line type="monotone" dataKey="risk" name="Risk Index" stroke={C.warning} strokeWidth={2.5} dot={{ r: 3, fill: C.warning }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Equipment Utilization" subtitle="This week" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={utilization}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TooltipBox />} />
              <Bar dataKey="u" name="Utilization %" fill={C.primary} radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5">
          <SectionTitle title="Live Alerts Feed" right={<span className="text-xs" style={{ color: C.primarySoft }}>View all</span>} />
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: sevColor[a.sev] }} />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px]" style={{ color: C.text }}>{a.text}</p>
                  <p className="text-[11px] mt-0.5" style={{ color: C.muted }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <SectionTitle title="Recent AI Decisions" right={<Sparkles size={15} style={{ color: C.primarySoft }} />} />
          <div className="space-y-3">
            {aiDecisions.map((d, i) => (
              <div key={i} className="flex items-center justify-between gap-3 p-3 rounded-xl" style={{ background: C.cardSoft }}>
                <p className="text-[13px] flex-1" style={{ color: C.text }}>{d.text}</p>
                <span className="text-[11px] font-mono font-semibold shrink-0" style={{ color: C.success }}>{d.conf}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle title="Recent Activities & Upcoming Tasks" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.muted }}>Timeline</h4>
            {["EX-07 flagged for inspection", "PO-2291 approved", "Mechanic assigned to BH-14"].map((t, i) => (
              <div key={i} className="flex gap-3 text-[13px]">
                <span className="w-1.5 h-1.5 rounded-full mt-1.5" style={{ background: C.primarySoft }} />
                <span style={{ color: C.text }}>{t}</span>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.muted }}>Maintenance Schedule</h4>
            {["EX-07 — Hydraulic Repair, Today 2:00 PM", "BH-14 — Cooling Service, Tomorrow 9:00 AM"].map((t, i) => (
              <div key={i} className="flex gap-3 text-[13px]"><Wrench size={14} className="mt-0.5" style={{ color: C.warning }} /><span style={{ color: C.text }}>{t}</span></div>
            ))}
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide" style={{ color: C.muted }}>Quick Actions</h4>
            {["Approve pending recommendation", "Dispatch mechanic", "Create purchase order"].map((t, i) => (
              <button key={i} className="w-full text-left text-[13px] px-3 py-2 rounded-lg transition-colors" style={{ background: C.cardSoft, color: C.text }}>{t}</button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

/* ============================== FLEET ============================== */
function FleetPage({ onOpenMachine }) {
  const [q, setQ] = useState("");
  const filtered = fleet.filter((f) => (f.id + f.type + f.operator).toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="max-w-[1600px] mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border w-80" style={{ background: C.cardSoft, borderColor: C.border }}>
          <Search size={15} style={{ color: C.muted }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search fleet…" className="bg-transparent outline-none text-[13px] flex-1" style={{ color: C.text }} />
        </div>
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-medium border" style={{ borderColor: C.border, color: C.muted }}>
          <Filter size={14} /> Filters
        </button>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b" style={{ borderColor: C.border }}>
                {["Machine ID", "Type", "Project", "Operator", "Location", "Fuel", "Health", "Status", "RUL", "Failure %"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-medium text-xs uppercase tracking-wide" style={{ color: C.muted }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((f) => (
                <tr key={f.id} onClick={() => onOpenMachine(f)} className="border-b cursor-pointer transition-colors hover:bg-[#16223A]" style={{ borderColor: C.border }}>
                  <td className="px-4 py-3 font-mono font-semibold" style={{ color: C.text }}>{f.id}</td>
                  <td className="px-4 py-3" style={{ color: C.text }}>{f.type}</td>
                  <td className="px-4 py-3" style={{ color: C.muted }}>{f.project}</td>
                  <td className="px-4 py-3" style={{ color: C.muted }}>{f.operator}</td>
                  <td className="px-4 py-3" style={{ color: C.muted }}>{f.location}</td>
                  <td className="px-4 py-3">
                    <div className="w-16 h-1.5 rounded-full" style={{ background: "#27344a" }}>
                      <div className="h-full rounded-full" style={{ width: `${f.fuel}%`, background: f.fuel < 20 ? C.danger : C.primarySoft }} />
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono" style={{ color: f.health < 50 ? C.danger : f.health < 75 ? C.warning : C.success }}>{f.health}%</td>
                  <td className="px-4 py-3"><Badge color={statusColor[f.status]}>{f.status}</Badge></td>
                  <td className="px-4 py-3" style={{ color: C.muted }}>{f.rul}</td>
                  <td className="px-4 py-3 font-mono" style={{ color: f.fail > 60 ? C.danger : C.muted }}>{f.fail}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function MachineDrawer({ machine, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-md h-full overflow-y-auto p-6 space-y-6" style={{ background: C.card, borderLeft: `1px solid ${C.border}` }}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold font-mono">{machine.id}</h2>
          <button onClick={onClose}><X size={18} style={{ color: C.muted }} /></button>
        </div>

        <div className="w-full h-40 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(135deg,#16223A,#0B1220)` }}>
          <Truck size={48} style={{ color: C.primarySoft }} />
        </div>

        <div className="grid grid-cols-2 gap-3 text-[13px]">
          {[["Operator", machine.operator], ["Project", machine.project], ["Engine Hours", "4,210 hrs"], ["Fuel", `${machine.fuel}%`]].map(([k, v]) => (
            <div key={k} className="p-3 rounded-xl" style={{ background: C.cardSoft }}>
              <div className="text-[11px] uppercase tracking-wide" style={{ color: C.muted }}>{k}</div>
              <div className="mt-1 font-medium" style={{ color: C.text }}>{v}</div>
            </div>
          ))}
        </div>

        <div>
          <SectionTitle title="Machine Health Score" />
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={100} height={100}>
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ v: machine.health, fill: machine.health < 50 ? C.danger : machine.health < 75 ? C.warning : C.success }]} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="v" background={{ fill: "#27344a" }} cornerRadius={10} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div>
              <div className="text-2xl font-bold font-mono" style={{ color: C.text }}>{machine.health}%</div>
              <div className="text-xs" style={{ color: C.muted }}>Overall Health</div>
            </div>
          </div>
        </div>

        <div>
          <SectionTitle title="Failure Prediction" />
          <div className="p-4 rounded-xl space-y-2" style={{ background: C.cardSoft }}>
            <div className="flex justify-between text-[13px]"><span style={{ color: C.muted }}>Failure Probability</span><span className="font-mono font-semibold" style={{ color: C.danger }}>{machine.fail}%</span></div>
            <div className="flex justify-between text-[13px]"><span style={{ color: C.muted }}>Remaining Useful Life</span><span className="font-mono font-semibold" style={{ color: C.text }}>{machine.rul}</span></div>
          </div>
        </div>

        <div>
          <SectionTitle title="Maintenance History" />
          <div className="space-y-3">
            {["Hydraulic fluid replaced — Jun 12", "Filter service — May 02", "Track alignment — Mar 18"].map((t, i) => (
              <div key={i} className="flex gap-3 text-[13px]"><Clock size={14} className="mt-0.5" style={{ color: C.muted }} /><span style={{ color: C.text }}>{t}</span></div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {["View Digital Twin", "View Live Sensors", "AI Explanation", "Maintenance History"].map((b) => (
            <button key={b} className="text-[12.5px] font-medium py-2.5 rounded-xl border transition-colors" style={{ borderColor: C.border, color: C.text }}>{b}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================== HEALTH ============================== */
function HealthPage() {
  const gauges = [
    { label: "Temperature", value: 78, unit: "°C", icon: Thermometer, color: C.warning },
    { label: "Oil Pressure", value: 62, unit: "psi", icon: Gauge, color: C.success },
    { label: "Hydraulic Pressure", value: 41, unit: "bar", icon: Droplets, color: C.danger },
    { label: "RPM", value: 88, unit: "%", icon: Activity, color: C.primarySoft },
    { label: "Battery Voltage", value: 95, unit: "%", icon: Zap, color: C.success },
    { label: "Fuel Consumption", value: 54, unit: "%", icon: Fuel, color: C.warning },
    { label: "Vibration", value: 33, unit: "Hz", icon: Activity, color: C.success },
  ];
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gauges.map((g) => (
          <Card key={g.label} className="p-4 flex items-center gap-4">
            <ResponsiveContainer width={64} height={64}>
              <RadialBarChart innerRadius="72%" outerRadius="100%" data={[{ v: g.value, fill: g.color }]} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="v" background={{ fill: "#27344a" }} cornerRadius={8} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div>
              <div className="text-lg font-bold font-mono" style={{ color: C.text }}>{g.value}<span className="text-xs ml-0.5" style={{ color: C.muted }}>{g.unit}</span></div>
              <div className="text-xs" style={{ color: C.muted }}>{g.label}</div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2">
          <SectionTitle title="Live Sensor Trend" subtitle="Temperature vs. hydraulic pressure" />
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={healthTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
              <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TooltipBox />} />
              <Line type="monotone" dataKey="health" name="Temp Index" stroke={C.warning} strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-5">
          <SectionTitle title="Risk Distribution" />
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={statusPie} dataKey="value" innerRadius={50} outerRadius={75} paddingAngle={3}>
                {statusPie.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Pie>
              <Tooltip content={<TooltipBox />} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-5">
        <SectionTitle title="Machine Health Heatmap" subtitle="Fleet-wide, by site" />
        <div className="grid grid-cols-12 gap-1.5">
          {Array.from({ length: 84 }).map((_, i) => {
            const v = Math.floor(Math.random() * 100);
            const color = v < 40 ? C.danger : v < 70 ? C.warning : C.success;
            return <div key={i} className="aspect-square rounded-md" style={{ background: `${color}55` }} title={`${v}%`} />;
          })}
        </div>
      </Card>
    </div>
  );
}

/* ============================== AI RECOMMENDATIONS ============================== */
function AIRecommendationsPage() {
  const [expanded, setExpanded] = useState(null);
  const prColor = { Critical: C.danger, High: C.warning, Medium: C.primarySoft };
  return (
    <div className="max-w-[1200px] mx-auto space-y-5">
      <div className="flex items-center gap-2 p-4 rounded-2xl" style={{ background: `${C.primary}14`, border: `1px solid ${C.primary}33` }}>
        <Sparkles size={18} style={{ color: C.primarySoft }} />
        <p className="text-[13px]" style={{ color: C.text }}>4 recommendations generated in the last 24 hours · avg. confidence 87%</p>
      </div>

      {recommendations.map((r) => (
        <Card key={r.id} className="p-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center font-mono font-bold text-sm" style={{ background: C.cardSoft, color: C.primarySoft }}>{r.machine.slice(0,2)}</div>
              <div>
                <div className="font-mono font-semibold" style={{ color: C.text }}>{r.machine}</div>
                <div className="text-xs" style={{ color: C.muted }}>{r.component}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge color={prColor[r.priority]}>{r.priority} Priority</Badge>
              <span className="text-[11px] font-mono font-semibold px-2 py-1 rounded-lg" style={{ background: `${C.success}1A`, color: C.success }}>{r.conf}% confidence</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {[["Failure Prob.", `${r.fail}%`], ["RUL", r.rul], ["Mechanic", r.mechanic], ["Downtime Saved", r.downtime]].map(([k, v]) => (
              <div key={k} className="p-3 rounded-xl" style={{ background: C.cardSoft }}>
                <div className="text-[10.5px] uppercase tracking-wide" style={{ color: C.muted }}>{k}</div>
                <div className="text-[13px] font-medium mt-0.5" style={{ color: C.text }}>{v}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3 text-[13px]">
            <div><span style={{ color: C.muted }}>Replacement — </span><span style={{ color: C.text }}>{r.replacement}</span></div>
            <div><span style={{ color: C.muted }}>Parts — </span><span style={{ color: C.text }}>{r.parts}</span></div>
            <div><span style={{ color: C.muted }}>PO Status — </span><Badge color={statusColor[r.poStatus] || C.muted}>{r.poStatus}</Badge></div>
          </div>

          <button onClick={() => setExpanded(expanded === r.id ? null : r.id)} className="text-xs font-medium mt-4 flex items-center gap-1" style={{ color: C.primarySoft }}>
            <Bot size={13} /> {expanded === r.id ? "Hide AI explanation" : "Why this recommendation?"}
          </button>
          {expanded === r.id && (
            <div className="mt-3 p-3.5 rounded-xl text-[13px] leading-relaxed" style={{ background: C.cardSoft, color: C.muted }}>{r.explain}</div>
          )}

          <div className="flex gap-3 mt-4">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold" style={{ background: C.success, color: "#052e12" }}><Check size={15} /> Approve</button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold" style={{ background: `${C.danger}1A`, color: C.danger }}><XIcon size={15} /> Reject</button>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold border" style={{ borderColor: C.border, color: C.text }}><Pencil size={14} /> Modify</button>
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ============================== MAINTENANCE CENTER ============================== */
function MaintenancePage() {
  const tasks = [
    { m: "EX-07", task: "Hydraulic Pump Replacement", when: "Today, 2:00 PM", bay: "Bay 3", status: "In Progress" },
    { m: "BH-14", task: "Cooling System Service", when: "Tomorrow, 9:00 AM", bay: "Bay 1", status: "Scheduled" },
    { m: "CR-03", task: "Cable Tension Inspection", when: "Jul 06, 11:00 AM", bay: "Dock 4", status: "Scheduled" },
    { m: "DZ-22", task: "Fuel Filter Service", when: "Jul 08, 8:00 AM", bay: "Bay 2", status: "Scheduled" },
  ];
  return (
    <div className="max-w-[1400px] mx-auto space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Open Work Orders" value="17" icon={Wrench} tint={C.primarySoft} />
        <KpiCard label="In Progress" value="5" icon={Activity} tint={C.warning} />
        <KpiCard label="Completed This Week" value="22" icon={CircleCheck} tint={C.success} />
        <KpiCard label="Overdue" value="2" icon={TriangleAlert} tint={C.danger} />
      </div>
      <Card className="p-5">
        <SectionTitle title="Maintenance Schedule" />
        <div className="space-y-3">
          {tasks.map((t, i) => (
            <div key={i} className="flex items-center justify-between p-3.5 rounded-xl" style={{ background: C.cardSoft }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs font-semibold" style={{ background: C.card, color: C.primarySoft }}>{t.m}</div>
                <div>
                  <div className="text-[13px] font-medium" style={{ color: C.text }}>{t.task}</div>
                  <div className="text-[11px]" style={{ color: C.muted }}>{t.when} · {t.bay}</div>
                </div>
              </div>
              <Badge color={t.status === "In Progress" ? C.warning : C.primarySoft}>{t.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================== RESOURCE MANAGEMENT ============================== */
function ResourcesPage() {
  const cats = [
    { label: "Mechanics", total: 34, avail: 12, icon: Wrench },
    { label: "Operators", total: 58, avail: 19, icon: Users2 },
    { label: "Tools", total: 210, avail: 174, icon: Boxes },
    { label: "Maintenance Bays", total: 8, avail: 3, icon: MapPin },
  ];
  return (
    <div className="max-w-[1400px] mx-auto space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cats.map((c) => (
          <Card key={c.label} className="p-5">
            <c.icon size={18} style={{ color: C.primarySoft }} className="mb-3" />
            <div className="text-xl font-semibold" style={{ color: C.text }}>{c.avail}<span className="text-sm font-normal" style={{ color: C.muted }}> / {c.total} available</span></div>
            <div className="text-sm mt-0.5" style={{ color: C.muted }}>{c.label}</div>
          </Card>
        ))}
      </div>

      <Card className="p-5">
        <SectionTitle title="Weekly Availability" subtitle="Personnel scheduling" right={<Calendar size={16} style={{ color: C.muted }} />} />
        <div className="grid grid-cols-8 gap-1 text-center">
          <div />
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="text-[11px] pb-2" style={{ color: C.muted }}>{d}</div>)}
          {["J. Alvarez", "M. Chen", "T. Nguyen", "K. Osei"].map((name) => (
            <React.Fragment key={name}>
              <div className="text-[11px] text-left pr-2 py-2 truncate" style={{ color: C.muted }}>{name}</div>
              {Array.from({ length: 7 }).map((_, i) => {
                const busy = Math.random() > 0.5;
                return <div key={i} className="h-6 rounded-md m-0.5" style={{ background: busy ? `${C.primary}55` : "#16223A" }} />;
              })}
            </React.Fragment>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================== INVENTORY ============================== */
function InventoryPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Total Parts" value="4,812" icon={Boxes} tint={C.primarySoft} />
        <KpiCard label="Low Stock" value="14" icon={TriangleAlert} tint={C.warning} />
        <KpiCard label="Reserved Parts" value="220" icon={ShieldCheck} tint={C.primarySoft} />
        <KpiCard label="Purchase Requests" value="6" icon={ClipboardList} tint={C.success} />
      </div>
      <Card className="overflow-hidden">
        <div className="px-5 pt-5"><SectionTitle title="Warehouse Inventory" right={<button className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg" style={{ background: C.primary }}><PlusCircle size={13} /> New Request</button>} /></div>
        <table className="w-full text-[13px]">
          <thead>
            <tr className="border-b" style={{ borderColor: C.border }}>
              {["Part", "SKU", "Qty on Hand", "Reserved", "Stock Level", "Status"].map((h) => <th key={h} className="text-left px-5 py-3 text-xs uppercase tracking-wide" style={{ color: C.muted }}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((it) => (
              <tr key={it.sku} className="border-b" style={{ borderColor: C.border }}>
                <td className="px-5 py-3 font-medium" style={{ color: C.text }}>{it.name}</td>
                <td className="px-5 py-3 font-mono" style={{ color: C.muted }}>{it.sku}</td>
                <td className="px-5 py-3" style={{ color: C.text }}>{it.qty}</td>
                <td className="px-5 py-3" style={{ color: C.muted }}>{it.reserved}</td>
                <td className="px-5 py-3 w-40">
                  <div className="w-full h-1.5 rounded-full" style={{ background: "#27344a" }}>
                    <div className="h-full rounded-full" style={{ width: `${Math.min(100, (it.qty / (it.min * 2)) * 100)}%`, background: statusColor[it.status] }} />
                  </div>
                </td>
                <td className="px-5 py-3"><Badge color={statusColor[it.status]}>{it.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

/* ============================== PURCHASE ORDERS ============================== */
function PurchaseOrdersPage() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Draft" value="3" icon={ClipboardList} tint={C.muted} />
        <KpiCard label="Pending Approval" value="4" icon={TriangleAlert} tint={C.warning} />
        <KpiCard label="Approved" value="9" icon={CircleCheck} tint={C.success} />
        <KpiCard label="Delivered" value="128" icon={Boxes} tint={C.primarySoft} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {purchaseOrders.map((po) => (
          <Card key={po.id} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono font-semibold" style={{ color: C.text }}>{po.id}</span>
              <Badge color={statusColor[po.status]}>{po.status}</Badge>
            </div>
            <div className="text-[13px]" style={{ color: C.muted }}>{po.supplier}</div>
            <div className="flex items-center justify-between mt-4 text-[13px]">
              <span style={{ color: C.text }}>{po.items} items · <span className="font-mono">{po.total}</span></span>
              <span style={{ color: C.muted }}>ETA {po.eta}</span>
            </div>
            <div className="flex gap-2 mt-2">
              {["Draft", "Sent", "Approved", "Delivered"].map((step, i) => {
                const order = ["Draft", "Pending", "Approved", "Delivered"];
                const done = order.indexOf(po.status) >= i;
                return <div key={step} className="h-1.5 flex-1 rounded-full" style={{ background: done ? C.primary : "#27344a" }} />;
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ============================== PERSONNEL ============================== */
function PersonnelPage() {
  return (
    <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
      {personnel.map((p) => (
        <Card key={p.name} className="p-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold" style={{ background: `linear-gradient(135deg, ${C.primary}, #1D4ED8)` }}>{p.name.split(" ").map(w=>w[0]).join("")}</div>
            <div>
              <div className="font-medium" style={{ color: C.text }}>{p.name}</div>
              <div className="text-xs" style={{ color: C.muted }}>{p.role} · {p.exp}</div>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-[13px]">
            <div className="flex justify-between"><span style={{ color: C.muted }}>Assignment</span><span style={{ color: C.text }}>{p.assignment}</span></div>
            <div className="flex justify-between items-center"><span style={{ color: C.muted }}>Availability</span><Badge color={p.avail === "Available" ? C.success : p.avail === "On Site" ? C.primarySoft : C.warning}>{p.avail}</Badge></div>
            <div className="flex justify-between items-center"><span style={{ color: C.muted }}>Performance</span><span className="flex items-center gap-1 font-mono font-semibold" style={{ color: C.text }}><Star size={12} fill={C.warning} style={{ color: C.warning }} />{p.score}</span></div>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {p.skills.map((s) => <span key={s} className="text-[11px] px-2 py-1 rounded-full" style={{ background: C.cardSoft, color: C.muted }}>{s}</span>)}
          </div>
        </Card>
      ))}
    </div>
  );
}

/* ============================== DIGITAL TWIN ============================== */
function DigitalTwinPage() {
  return (
    <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
      <Card className="lg:col-span-2 p-0 overflow-hidden flex flex-col">
        <div className="flex-1 min-h-[380px] flex flex-col items-center justify-center gap-3" style={{ background: `radial-gradient(circle at 50% 40%, #16223A, ${C.bgSoft})` }}>
          <Box size={56} style={{ color: C.primarySoft }} strokeWidth={1.2} />
          <p className="text-sm" style={{ color: C.muted }}>3D Digital Twin viewer — EX-07</p>
          <p className="text-xs font-mono" style={{ color: "#4B5B78" }}>3D rendering module not active in this preview</p>
        </div>
        <div className="p-5 border-t" style={{ borderColor: C.border }}>
          <SectionTitle title="Telemetry" />
          <ResponsiveContainer width="100%" height={140}>
            <AreaChart data={healthTrend}>
              <defs><linearGradient id="twinGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={C.primary} stopOpacity={0.3}/><stop offset="100%" stopColor={C.primary} stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<TooltipBox />} />
              <Area type="monotone" dataKey="health" stroke={C.primarySoft} fill="url(#twinGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <div className="space-y-5">
        <Card className="p-5">
          <SectionTitle title="Components" />
          {["Engine", "Hydraulic System", "Cooling System", "Undercarriage"].map((c, i) => (
            <div key={c} className="flex items-center justify-between py-2 text-[13px] border-b last:border-0" style={{ borderColor: C.border }}>
              <span style={{ color: C.text }}>{c}</span>
              <Badge color={i === 1 ? C.danger : C.success}>{i === 1 ? "Alert" : "Nominal"}</Badge>
            </div>
          ))}
        </Card>
        <Card className="p-5">
          <SectionTitle title="Sensors & Status" />
          <div className="grid grid-cols-2 gap-3 text-[13px]">
            {[["Sensors Online", "18/20"], ["Data Latency", "220ms"], ["Last Sync", "4s ago"], ["Status", "Active"]].map(([k, v]) => (
              <div key={k} className="p-3 rounded-xl" style={{ background: C.cardSoft }}>
                <div className="text-[10.5px] uppercase" style={{ color: C.muted }}>{k}</div>
                <div className="mt-0.5 font-medium" style={{ color: C.text }}>{v}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ============================== REPORTS ============================== */
function ReportsPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          {["Weekly", "Monthly", "Quarterly", "Annual"].map((p, i) => (
            <button key={p} className="px-3.5 py-2 rounded-xl text-[13px] font-medium" style={{ background: i === 1 ? C.primary : C.cardSoft, color: i === 1 ? "#fff" : C.muted }}>{p}</button>
          ))}
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-[13px] font-medium border" style={{ borderColor: C.border, color: C.text }}><Download size={14} /> Export Report</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KpiCard label="Uptime" value="97.2%" icon={Activity} tint={C.success} delta="0.8%" up />
        <KpiCard label="Avg. RUL" value="612 hrs" icon={Clock} tint={C.primarySoft} />
        <KpiCard label="Cost Avoided" value="$182K" icon={ShieldCheck} tint={C.success} delta="12%" up />
        <KpiCard label="MTTR" value="4.2 hrs" icon={Wrench} tint={C.warning} delta="0.6 hrs" up={false} />
      </div>

      <Card className="p-5">
        <SectionTitle title="Fleet Utilization Report" />
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={utilization}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis dataKey="m" tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: C.muted, fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<TooltipBox />} />
            <Bar dataKey="u" fill={C.primary} radius={[6,6,0,0]} name="Utilization %" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-5">
        <SectionTitle title="Recent Reports" />
        {["Site A Monthly Performance — Jun 2026", "Fleet Health Summary — Q2 2026", "Maintenance Cost Analysis — Jun 2026"].map((r) => (
          <div key={r} className="flex items-center justify-between py-2.5 border-b last:border-0 text-[13px]" style={{ borderColor: C.border }}>
            <span style={{ color: C.text }}>{r}</span>
            <Download size={14} style={{ color: C.muted }} />
          </div>
        ))}
      </Card>
    </div>
  );
}

/* ============================== NOTIFICATIONS ============================== */
function NotificationsPage() {
  const catColor = { Critical: C.danger, Warning: C.warning, Info: C.primarySoft, Maintenance: C.warning, "Purchase Orders": C.primarySoft, "AI Decision": C.success };
  return (
    <div className="max-w-[900px] mx-auto space-y-5">
      <div className="flex gap-2 flex-wrap">
        {["All", "Critical", "Warning", "Info", "Maintenance", "Purchase Orders", "AI Decisions"].map((c, i) => (
          <button key={c} className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ background: i === 0 ? C.primary : C.cardSoft, color: i === 0 ? "#fff" : C.muted }}>{c}</button>
        ))}
      </div>
      <Card className="p-5">
        <div className="relative pl-6">
          <div className="absolute left-[7px] top-1 bottom-1 w-px" style={{ background: C.border }} />
          {notifications.map((n, i) => (
            <div key={i} className="relative pb-6 last:pb-0">
              <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border-4" style={{ background: C.bg, borderColor: catColor[n.cat] || C.muted }} />
              <div className="flex items-center justify-between mb-1">
                <Badge color={catColor[n.cat] || C.muted}>{n.cat}</Badge>
                <span className="text-[11px]" style={{ color: C.muted }}>{n.time}</span>
              </div>
              <p className="text-[13.5px]" style={{ color: C.text }}>{n.text}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================== SETTINGS ============================== */
function SettingsPage() {
  const [tab, setTab] = useState("Profile");
  const tabs = ["Profile", "Preferences", "Notifications", "AI Settings", "Edge Devices", "Appearance", "Roles & Permissions"];
  return (
    <div className="max-w-[1200px] mx-auto flex gap-6">
      <div className="w-52 shrink-0 space-y-1">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className="w-full text-left px-3.5 py-2.5 rounded-xl text-[13px] font-medium" style={{ background: tab === t ? `${C.primary}1F` : "transparent", color: tab === t ? "#DBEAFE" : C.muted }}>{t}</button>
        ))}
      </div>
      <Card className="flex-1 p-6">
        <h3 className="text-base font-semibold mb-5" style={{ color: C.text }}>{tab}</h3>
        {tab === "Profile" && (
          <div className="space-y-4 max-w-md">
            {["Full Name", "Email", "Role", "Site Assignment"].map((f) => (
              <div key={f}>
                <label className="text-xs" style={{ color: C.muted }}>{f}</label>
                <div className="mt-1 px-3.5 py-2.5 rounded-xl border text-[13px]" style={{ borderColor: C.border, background: C.cardSoft, color: C.text }}>
                  {f === "Full Name" ? "Priya Menon" : f === "Email" ? "priya.menon@edgeops.ai" : f === "Role" ? "Fleet Operations Manager" : "Site A — Overpass"}
                </div>
              </div>
            ))}
          </div>
        )}
        {tab === "AI Settings" && (
          <div className="space-y-4 max-w-md">
            {["Auto-approve low-risk recommendations", "Enable predictive maintenance alerts", "Allow AI to auto-assign mechanics"].map((s) => (
              <div key={s} className="flex items-center justify-between py-2.5 border-b last:border-0" style={{ borderColor: C.border }}>
                <span className="text-[13px]" style={{ color: C.text }}>{s}</span>
                <div className="w-10 h-5.5 rounded-full p-0.5 flex items-center" style={{ background: C.primary }}>
                  <div className="w-4 h-4 rounded-full bg-white ml-auto" />
                </div>
              </div>
            ))}
          </div>
        )}
        {tab !== "Profile" && tab !== "AI Settings" && (
          <p className="text-sm" style={{ color: C.muted }}>Configuration options for {tab.toLowerCase()} appear here.</p>
        )}
      </Card>
    </div>
  );
}

/* ============================== AI COPILOT ============================== */
function CopilotWidget({ open, setOpen }) {
  const prompts = ["Show critical machines", "Why was EX-07 selected?", "Show today's maintenance", "What purchase orders are pending?"];
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi Priya — I'm your operations copilot. Ask me about fleet health, recommendations, or maintenance." },
  ]);
  const [input, setInput] = useState("");

  const send = (text) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }, { role: "ai", text: "Analyzing fleet data… EX-07 shows an 82% failure probability driven by hydraulic pressure decay. I've queued a recommendation." }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] rounded-2xl border shadow-2xl flex flex-col z-50 overflow-hidden" style={{ background: C.card, borderColor: C.border }}>
          <div className="flex items-center justify-between px-4 py-3.5 border-b" style={{ borderColor: C.border, background: C.cardSoft }}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: C.primary }}><Bot size={14} color="#fff" /></div>
              <span className="text-sm font-semibold">AI Copilot</span>
            </div>
            <button onClick={() => setOpen(false)}><X size={16} style={{ color: C.muted }} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-[13px] ${m.role === "user" ? "ml-auto" : ""}`} style={{ background: m.role === "user" ? C.primary : C.cardSoft, color: m.role === "user" ? "#fff" : C.text }}>
                {m.text}
              </div>
            ))}
          </div>
          <div className="p-3 border-t space-y-2" style={{ borderColor: C.border }}>
            <div className="flex flex-wrap gap-1.5">
              {prompts.map((p) => (
                <button key={p} onClick={() => send(p)} className="text-[11px] px-2.5 py-1.5 rounded-full" style={{ background: C.cardSoft, color: C.muted }}>{p}</button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Ask the copilot…" className="flex-1 px-3.5 py-2.5 rounded-xl outline-none text-[13px]" style={{ background: C.cardSoft, color: C.text }} />
              <button onClick={() => send(input)} className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.primary }}><Send size={14} color="#fff" /></button>
            </div>
          </div>
        </div>
      )}
      <button onClick={() => setOpen((o) => !o)} className="fixed bottom-6 right-6 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl z-50 transition-transform hover:scale-105" style={{ background: `linear-gradient(135deg, ${C.primary}, #1D4ED8)` }}>
        {open ? <X size={22} color="#fff" /> : <Bot size={22} color="#fff" />}
      </button>
    </>
  );
}
