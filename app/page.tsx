import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Scale,
  BookOpen,
  FolderKanban,
  Landmark,
  Users,
  Receipt,
  Settings,
  ArrowRight,
  Check,
  X,
  Shield,
  Zap,
  LineChart,
  ChevronRight,
  LayoutDashboard,
  ShoppingCart,
  FileText,
  Banknote,
  BookText,
  CheckSquare,
  DollarSign,
} from "lucide-react";

/* ─── Brand colors ─── */
const NAVY = "#223C5B";
const TEAL = "#366772";
const CELESTE = "#90B1C2";
const COPPER = "#D4804A";

/* ─── Modules data ─── */
const modules = [
  {
    icon: BarChart3,
    title: "Dashboard Ejecutivo",
    description:
      "Resumen financiero en tiempo real: saldos de caja y bancos, estado de resultados del mes, cobranzas y pagos pendientes, cotizaciones actualizadas.",
    color: NAVY,
  },
  {
    icon: Receipt,
    title: "Operaciones",
    description:
      "Gestión completa de ventas y compras con generación automática de asientos contables de partida doble. Seguimiento de cobros y pagos parciales.",
    color: TEAL,
  },
  {
    icon: TrendingUp,
    title: "Estado de Resultados",
    description:
      "Reportes de rentabilidad mensual y anual con ingresos, costos y gastos operativos. Comparación multi-mes y conversión multi-moneda.",
    color: COPPER,
  },
  {
    icon: Wallet,
    title: "Flujo de Fondos",
    description:
      "Movimiento real de efectivo y proyección financiera a 6 meses basada en operaciones pendientes y costos recurrentes.",
    color: NAVY,
  },
  {
    icon: Scale,
    title: "Balance General",
    description:
      "Activo, Pasivo y Patrimonio Neto siempre cuadrado. Incorpora automáticamente el resultado neto del período actual y anteriores.",
    color: TEAL,
  },
  {
    icon: BookOpen,
    title: "Cuentas Corrientes",
    description:
      "Análisis de antigüedad de deudores y acreedores por cuenta, con saldos pendientes y estado de pagos detallado.",
    color: COPPER,
  },
  {
    icon: FolderKanban,
    title: "Rentabilidad por Proyecto",
    description:
      "Rentabilidad a nivel de proyecto: ingresos y gastos asignados a cada proyecto para análisis de ROI preciso.",
    color: NAVY,
  },
  {
    icon: Landmark,
    title: "Conciliación Bancaria",
    description:
      "Cruce de extractos bancarios contra registros contables para identificar discrepancias y garantizar la integridad de datos.",
    color: TEAL,
  },
  {
    icon: Receipt,
    title: "Fondos a Rendir",
    description:
      "Gestión de anticipos de fondos a empleados y contratistas, rendiciones y procesamiento automático de reembolsos.",
    color: COPPER,
  },
  {
    icon: Users,
    title: "Empleados",
    description:
      "Gestión centralizada de sueldos, anticipos y préstamos con registros contables integrados automáticamente.",
    color: NAVY,
  },
  {
    icon: Settings,
    title: "Configuración",
    description:
      "Clientes, proveedores, proyectos, costos recurrentes, plan de cuentas personalizable y branding organizacional.",
    color: TEAL,
  },
];

/* ─── Pricing included/not ─── */
const included = [
  "Onboarding completo sin costo (normalización, migración, capacitación)",
  "Personalización del plan de cuentas contable",
  "Branding personalizado (logo, colores, dominio propio)",
  "Hasta 5 usuarios incluidos",
  "Todos los módulos core (Operaciones, EERR, Cashflow, Balance, Conciliación, etc.)",
  "Soporte por email/chat",
];

const notIncluded = [
  "Módulos custom — cotización aparte",
  "Usuarios adicionales (>5) — presupuesto personalizado",
];

/* ─── Main Page ─── */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ─── Navbar ─── */}
      <nav className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <img src="/nautom-icon.svg" alt="Nautom" className="h-8 w-auto" />
            <div className="h-6 w-px bg-[#d1d5db]" />
            <img
              src="/quanta-isotipo.svg"
              alt="Quanta"
              className="h-8 w-8"
            />
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#funcionalidades"
              className="text-sm font-medium text-[#6b7280] transition-colors hover:text-[#111827]"
            >
              Funcionalidades
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-[#6b7280] transition-colors hover:text-[#111827]"
            >
              Precios
            </a>
            <a
              href="#scope"
              className="text-sm font-medium text-[#6b7280] transition-colors hover:text-[#111827]"
            >
              Alcance
            </a>
            <a
              href="https://app.gestion.nautom.com"
              className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ backgroundColor: NAVY }}
            >
              Ingresar
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(160deg, ${NAVY}06 0%, transparent 40%, ${COPPER}04 100%)`,
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 md:pb-12 md:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            {/* Pill badge */}
            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{
                borderColor: `${NAVY}20`,
                color: NAVY,
                backgroundColor: `${NAVY}06`,
              }}
            >
              <Zap className="h-3.5 w-3.5" />
              Plataforma de gestión financiera
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-[#111827] md:text-[3.5rem] md:leading-[1.1]">
              La gestión financiera
              <br />
              que tu empresa{" "}
              <span
                className="relative"
                style={{ color: NAVY }}
              >
                necesita
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1 5.5C40 2 80 1 100 2.5C120 4 160 6.5 199 3"
                    stroke={COPPER}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.6"
                  />
                </svg>
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#6b7280] md:text-xl">
              Contabilidad de partida doble automatizada, flujo de fondos en
              tiempo real, reportes ejecutivos y conciliación bancaria.
              Diseñada para PyMEs argentinas.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:shadow-xl"
                style={{
                  backgroundColor: NAVY,
                  boxShadow: `0 8px 30px ${NAVY}30`,
                }}
              >
                Ver planes y precios
                <ChevronRight className="h-5 w-5" />
              </a>
              <a
                href="#funcionalidades"
                className="inline-flex items-center gap-2 rounded-xl border border-[#d1d5db] bg-white px-8 py-4 text-base font-semibold text-[#374151] transition-all hover:border-[#9ca3af] hover:bg-[#f9fafb]"
              >
                Explorar funcionalidades
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-[#9ca3af]">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Datos encriptados</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Setup en 72hs</span>
              </div>
              <div className="flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                <span>Partida doble automática</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Product Mockup ─── */}
        <div className="mx-auto max-w-7xl px-6 pb-20 pt-10 md:pb-28 md:pt-14">
          <div
            className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#e5e7eb] shadow-2xl md:rounded-3xl"
            style={{ boxShadow: `0 25px 80px ${NAVY}15, 0 8px 30px rgba(0,0,0,0.08)` }}
          >
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-[#e5e7eb] bg-[#f9fafb] px-4 py-2.5">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-[#e5e7eb]" />
                <div className="h-3 w-3 rounded-full bg-[#e5e7eb]" />
                <div className="h-3 w-3 rounded-full bg-[#e5e7eb]" />
              </div>
              <div className="ml-3 flex h-7 flex-1 items-center rounded-md bg-white px-3 text-xs text-[#9ca3af] border border-[#e5e7eb]">
                app.gestion.nautom.com
              </div>
            </div>

            {/* App content */}
            <div className="flex bg-white">
              {/* Sidebar */}
              <div className="hidden w-56 shrink-0 border-r border-[#e5e7eb] bg-[#fafafa] md:block">
                {/* Org brand */}
                <div className="flex items-center gap-2.5 border-b border-[#e5e7eb] px-4 py-3">
                  <div
                    className="flex h-7 w-7 items-center justify-center rounded-md"
                    style={{ backgroundColor: "#0049ff" }}
                  >
                    <span className="text-xs font-bold text-white">N</span>
                  </div>
                  <span className="text-sm font-semibold text-[#111827]">
                    Nautom
                  </span>
                </div>

                {/* Nav items */}
                <div className="space-y-0.5 p-2">
                  {[
                    { icon: LayoutDashboard, label: "Dashboard", active: true },
                    { icon: ShoppingCart, label: "Operaciones", active: false },
                    { icon: FileText, label: "Estado de Resultados", active: false },
                    { icon: Banknote, label: "Flujo de Fondos", active: false },
                    { icon: Scale, label: "Balance General", active: false },
                    { icon: BookText, label: "Cuentas Corrientes", active: false },
                    { icon: TrendingUp, label: "Rentabilidad", active: false },
                    { icon: CheckSquare, label: "Conciliación", active: false },
                    { icon: Wallet, label: "Fondos a Rendir", active: false },
                    { icon: Users, label: "Empleados", active: false },
                    { icon: Settings, label: "Configuración", active: false },
                  ].map((item) => {
                    const NavIcon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5"
                        style={
                          item.active
                            ? {
                                backgroundColor: "#0f172a",
                                color: "white",
                              }
                            : { color: "#6b7280" }
                        }
                      >
                        <NavIcon className="h-3.5 w-3.5" />
                        <span className="text-[11px] font-medium">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Main content area */}
              <div className="flex-1 p-5 md:p-6">
                {/* Header */}
                <div className="mb-5">
                  <h3 className="text-base font-bold text-[#111827] md:text-lg">
                    Dashboard
                  </h3>
                  <p className="text-[11px] text-[#9ca3af]">
                    Resumen financiero de Nautom
                  </p>
                </div>

                {/* KPI Grid */}
                <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                  {[
                    {
                      icon: Wallet,
                      label: "Saldo Total",
                      value: "$ 8.450.200",
                      iconColor: "#6b7280",
                    },
                    {
                      icon: TrendingUp,
                      label: "Ingresos del Mes",
                      value: "$ 3.280.000",
                      iconColor: "#16a34a",
                      valueColor: "#16a34a",
                    },
                    {
                      icon: TrendingDown,
                      label: "Egresos del Mes",
                      value: "$ 1.940.500",
                      iconColor: "#dc2626",
                      valueColor: "#dc2626",
                    },
                    {
                      icon: DollarSign,
                      label: "Resultado Neto",
                      value: "$ 1.339.500",
                      iconColor: "#6b7280",
                      valueColor: "#16a34a",
                      subtitle: "Rentabilidad: 40.8%",
                    },
                  ].map((kpi) => {
                    const KpiIcon = kpi.icon;
                    return (
                      <div
                        key={kpi.label}
                        className="rounded-lg border border-[#e5e7eb] bg-white p-3"
                      >
                        <div className="mb-1 flex items-center gap-1.5">
                          <KpiIcon
                            className="h-3 w-3"
                            style={{ color: kpi.iconColor }}
                          />
                          <span className="text-[10px] text-[#9ca3af]">
                            {kpi.label}
                          </span>
                        </div>
                        <div
                          className="text-sm font-bold md:text-base"
                          style={{ color: kpi.valueColor || "#111827" }}
                        >
                          {kpi.value}
                        </div>
                        {kpi.subtitle && (
                          <div className="mt-0.5 text-[9px] text-[#9ca3af]">
                            {kpi.subtitle}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Two columns: Saldos + EERR */}
                <div className="grid gap-3 md:grid-cols-2">
                  {/* Saldos por Cuenta */}
                  <div className="rounded-lg border border-[#e5e7eb] p-4">
                    <h4 className="mb-3 text-xs font-semibold text-[#111827]">
                      Saldos por Cuenta
                    </h4>
                    <div className="space-y-2">
                      {[
                        { icon: Banknote, name: "Caja ARS", value: "$ 1.250.000" },
                        { icon: Landmark, name: "Banco Galicia", value: "$ 4.830.200" },
                        { icon: Landmark, name: "Banco Macro", value: "$ 2.120.000" },
                        { icon: Banknote, name: "Caja USD", value: "USD 250" },
                      ].map((acc) => {
                        const AccIcon = acc.icon;
                        return (
                          <div
                            key={acc.name}
                            className="flex items-center justify-between"
                          >
                            <div className="flex items-center gap-2">
                              <AccIcon className="h-3 w-3 text-[#9ca3af]" />
                              <span className="text-[11px] text-[#6b7280]">
                                {acc.name}
                              </span>
                            </div>
                            <span className="text-[11px] font-medium text-[#111827]">
                              {acc.value}
                            </span>
                          </div>
                        );
                      })}
                      <div className="border-t border-[#e5e7eb] pt-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#111827]">
                            Total
                          </span>
                          <span className="text-[11px] font-bold text-[#111827]">
                            $ 8.450.200
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* EERR del Mes */}
                  <div className="rounded-lg border border-[#e5e7eb] p-4">
                    <h4 className="mb-3 text-xs font-semibold text-[#111827]">
                      EERR del Mes
                    </h4>
                    <div className="space-y-1.5">
                      {[
                        { label: "Ingresos", value: "$ 3.280.000", bold: false },
                        { label: "Costos Mercadería", value: "-$ 680.000", bold: false },
                        { label: "Resultado Bruto", value: "$ 2.600.000", bold: true },
                        { label: "Gastos Fijos", value: "-$ 520.400", bold: false },
                        { label: "Personal", value: "-$ 640.100", bold: false },
                        { label: "Impuestos", value: "-$ 100.000", bold: false },
                      ].map((row) => (
                        <div
                          key={row.label}
                          className={`flex items-center justify-between ${
                            row.bold ? "border-t border-[#e5e7eb] pt-1.5" : ""
                          }`}
                        >
                          <span
                            className={`text-[11px] ${
                              row.bold
                                ? "font-semibold text-[#111827]"
                                : "text-[#6b7280]"
                            }`}
                          >
                            {row.label}
                          </span>
                          <span
                            className={`text-[11px] ${
                              row.bold
                                ? "font-bold text-[#111827]"
                                : "text-[#111827]"
                            }`}
                          >
                            {row.value}
                          </span>
                        </div>
                      ))}
                      <div className="border-t border-[#e5e7eb] pt-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#111827]">
                            Resultado Neto
                          </span>
                          <span className="text-xs font-bold text-[#16a34a]">
                            $ 1.339.500
                          </span>
                        </div>
                        <div className="flex justify-end">
                          <span className="text-[9px] text-[#9ca3af]">
                            Rentabilidad: 40.8%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Metrics bar ─── */}
      <section
        className="border-y border-[#e5e7eb]"
        style={{ background: `linear-gradient(135deg, ${NAVY}04, ${TEAL}06)` }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {[
            { value: "100%", label: "Contabilidad automatizada" },
            { value: "A=P+PN", label: "Balance siempre cuadrado" },
            { value: "6 meses", label: "Proyección de cashflow" },
            { value: "Multi-$", label: "Soporte multi-moneda" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl font-bold md:text-3xl"
                style={{ color: NAVY }}
              >
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-[#6b7280]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Features Grid ─── */}
      <section id="funcionalidades" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
              style={{ backgroundColor: TEAL }}
            >
              Plataforma completa
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] md:text-5xl">
              Todo lo que necesitás para gestionar tus finanzas
            </h2>
            <p className="mt-4 text-lg text-[#6b7280]">
              11 módulos integrados que cubren desde la operación diaria hasta
              los reportes ejecutivos de tu empresa.
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {modules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="group relative rounded-2xl border border-[#e5e7eb] bg-white p-6 transition-all hover:border-[#d1d5db] hover:shadow-lg"
                >
                  <div
                    className="mb-4 inline-flex rounded-xl p-3"
                    style={{ backgroundColor: `${mod.color}10` }}
                  >
                    <Icon
                      className="h-6 w-6"
                      style={{ color: mod.color }}
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-[#111827]">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b7280]">
                    {mod.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section
        className="py-20 md:py-28"
        style={{ background: `linear-gradient(180deg, ${NAVY}03, white)` }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: COPPER, backgroundColor: `${COPPER}15` }}
            >
              Cómo funciona
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] md:text-5xl">
              De cero a operativo en 72 horas
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Onboarding",
                description:
                  "Normalizamos tus datos, migramos tu información histórica y personalizamos el plan de cuentas a tu negocio. Sin costo adicional.",
              },
              {
                step: "02",
                title: "Configuración",
                description:
                  "Configuramos tu branding (logo, colores, dominio propio), damos de alta clientes, proveedores y proyectos. Capacitamos a tu equipo.",
              },
              {
                step: "03",
                title: "Operación",
                description:
                  "Empezás a cargar operaciones y el sistema genera automáticamente toda la contabilidad, reportes y proyecciones en tiempo real.",
              },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div
                  className="mb-4 text-5xl font-black"
                  style={{ color: `${NAVY}15` }}
                >
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[#111827]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[#6b7280] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Double entry highlight ─── */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-3xl border border-[#e5e7eb]">
            <div className="grid md:grid-cols-2">
              {/* Left: Visual */}
              <div
                className="flex flex-col items-center justify-center p-10 md:p-16"
                style={{
                  background: `linear-gradient(135deg, ${NAVY} 0%, ${TEAL} 100%)`,
                }}
              >
                <div className="text-center text-white">
                  <div className="mb-4 font-mono text-sm uppercase tracking-widest opacity-60">
                    Contabilidad de partida doble
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-6 rounded-xl bg-white/10 px-6 py-3 backdrop-blur-sm">
                      <span className="text-sm opacity-80">Debe</span>
                      <span className="font-mono text-lg font-bold">
                        $ 150,000
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-6 rounded-xl bg-white/10 px-6 py-3 backdrop-blur-sm">
                      <span className="text-sm opacity-80">Haber</span>
                      <span className="font-mono text-lg font-bold">
                        $ 150,000
                      </span>
                    </div>
                    <div
                      className="flex items-center justify-center gap-2 pt-2"
                    >
                      <Check className="h-5 w-5" style={{ color: "#4ade80" }} />
                      <span className="text-sm font-medium" style={{ color: "#4ade80" }}>
                        Asiento balanceado
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Right: Copy */}
              <div className="flex flex-col justify-center p-10 md:p-16">
                <h2 className="text-3xl font-bold text-[#111827]">
                  Cada operación genera su contabilidad automáticamente
                </h2>
                <p className="mt-4 text-[#6b7280] leading-relaxed">
                  No necesitás un contador cargando asientos manualmente. Cada
                  venta, compra, cobro o pago genera automáticamente los
                  asientos de partida doble correspondientes. El sistema
                  garantiza que el balance siempre cuadre con validación a
                  nivel de base de datos.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "Venta → Asiento de devengado automático",
                    "Cobro → Asiento de percibido con liquidación parcial",
                    "Compra → Devengado + pago con tracking de estado",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div
                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${TEAL}15` }}
                      >
                        <Check
                          className="h-3 w-3"
                          style={{ color: TEAL }}
                        />
                      </div>
                      <span className="text-sm text-[#374151]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Pricing ─── */}
      <section
        id="pricing"
        className="py-20 md:py-28"
        style={{ background: `linear-gradient(180deg, ${NAVY}04, white)` }}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
              style={{ backgroundColor: COPPER }}
            >
              Pricing
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] md:text-5xl">
              Inversión clara, sin sorpresas
            </h2>
            <p className="mt-4 text-lg text-[#6b7280]">
              Un plan completo que incluye todo lo que tu empresa necesita para
              profesionalizar su gestión financiera.
            </p>
          </div>

          <div className="mx-auto mt-16 max-w-lg">
            <div
              className="relative overflow-hidden rounded-3xl border-2 bg-white shadow-xl"
              style={{ borderColor: NAVY }}
            >
              {/* Badge */}
              <div
                className="absolute right-6 top-6 rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: COPPER }}
              >
                Plan Profesional
              </div>

              <div className="p-8 md:p-10">
                {/* Setup */}
                <div className="mb-8">
                  <div className="text-sm font-medium uppercase tracking-wider text-[#9ca3af]">
                    Set-Up Inicial
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span
                      className="text-4xl font-bold"
                      style={{ color: NAVY }}
                    >
                      $450.000
                    </span>
                    <span className="text-[#9ca3af]">ARS</span>
                  </div>
                  <div className="text-sm text-[#6b7280]">
                    Pago único de implementación
                  </div>
                </div>

                {/* Divider */}
                <div className="mb-8 border-t border-[#e5e7eb]" />

                {/* Monthly */}
                <div className="mb-8">
                  <div className="text-sm font-medium uppercase tracking-wider text-[#9ca3af]">
                    Fee Mensual
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span
                      className="text-4xl font-bold"
                      style={{ color: NAVY }}
                    >
                      $100.000
                    </span>
                    <span className="text-[#9ca3af]">ARS / mes</span>
                  </div>
                  <div className="text-sm text-[#6b7280]">
                    Licencia, hosting e infraestructura incluidos
                  </div>
                </div>

                {/* Divider */}
                <div className="mb-8 border-t border-[#e5e7eb]" />

                {/* Included */}
                <div className="space-y-3">
                  <div className="mb-4 text-sm font-semibold text-[#111827]">
                    Qué incluye
                  </div>
                  {included.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${TEAL}15` }}
                      >
                        <Check
                          className="h-3 w-3"
                          style={{ color: TEAL }}
                        />
                      </div>
                      <span className="text-sm text-[#374151]">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Not included */}
                <div className="mt-6 space-y-3">
                  {notIncluded.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f3f4f6]">
                        <X className="h-3 w-3 text-[#9ca3af]" />
                      </div>
                      <span className="text-sm text-[#9ca3af]">{item}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="mailto:contacto@nautom.com?subject=Consulta%20Gesti%C3%B3n%20Financiera"
                  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl py-4 text-base font-semibold text-white transition-all hover:opacity-90"
                  style={{
                    backgroundColor: NAVY,
                    boxShadow: `0 4px 20px ${NAVY}30`,
                  }}
                >
                  Solicitar demo
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Scope ─── */}
      <section id="scope" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <div
              className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: NAVY, backgroundColor: `${NAVY}10` }}
            >
              Alcance
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#111827] md:text-5xl">
              ¿Qué abarca la plataforma?
            </h2>
          </div>

          <div className="mx-auto mt-16 max-w-5xl">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Core modules */}
              <div className="rounded-2xl border border-[#e5e7eb] bg-white p-8">
                <h3
                  className="mb-6 text-lg font-semibold"
                  style={{ color: NAVY }}
                >
                  Módulos Core
                </h3>
                <div className="space-y-4">
                  {[
                    "Operaciones (Ventas + Compras)",
                    "Estado de Resultados (EERR)",
                    "Flujo de Fondos (Cashflow)",
                    "Balance General",
                    "Cuentas Corrientes (Mayores)",
                    "Rentabilidad por Proyecto",
                    "Conciliación Bancaria",
                    "Fondos a Rendir",
                    "Gestión de Empleados",
                    "Dashboard Ejecutivo",
                    "Configuración multi-tenant",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0" style={{ color: TEAL }} />
                      <span className="text-sm text-[#374151]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Platform features */}
              <div className="rounded-2xl border border-[#e5e7eb] bg-white p-8">
                <h3
                  className="mb-6 text-lg font-semibold"
                  style={{ color: NAVY }}
                >
                  Características de la Plataforma
                </h3>
                <div className="space-y-4">
                  {[
                    "Contabilidad de partida doble automática",
                    "Multi-moneda (ARS/USD) con cotización en tiempo real",
                    "Multi-tenant con aislamiento completo",
                    "Branding personalizado por organización",
                    "Responsive (mobile + desktop)",
                    "Hosting en la nube (Vercel + Supabase)",
                    "Backups automáticos diarios",
                    "Encriptación de datos en tránsito y reposo",
                    "Row-Level Security (RLS) por organización",
                    "Dominio propio configurable",
                    "Onboarding y capacitación incluidos",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <Check className="h-4 w-4 shrink-0" style={{ color: TEAL }} />
                      <span className="text-sm text-[#374151]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Roadmap teaser */}
            <div
              className="mt-8 rounded-2xl border border-dashed p-8 text-center"
              style={{ borderColor: CELESTE }}
            >
              <h3 className="text-lg font-semibold text-[#111827]">
                Próximamente
              </h3>
              <p className="mt-2 text-sm text-[#6b7280]">
                Exportación a Excel/PDF &middot; Reportes ejecutivos con
                análisis AI &middot; Checklist de cierre mensual &middot;
                Comprobantes digitalizados &middot; Gestión de usuarios e
                invitaciones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA Section ─── */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div
            className="overflow-hidden rounded-3xl px-8 py-16 text-center md:px-16"
            style={{
              background: `linear-gradient(135deg, ${NAVY} 0%, ${TEAL} 100%)`,
            }}
          >
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Profesionalizá la gestión financiera de tu empresa
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Solicitá una demo personalizada y te mostramos cómo la plataforma
              se adapta a las necesidades de tu negocio.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="mailto:contacto@nautom.com?subject=Consulta%20Gesti%C3%B3n%20Financiera"
                className="inline-flex items-center gap-2 rounded-xl px-8 py-4 text-base font-semibold transition-all hover:opacity-90"
                style={{
                  backgroundColor: COPPER,
                  color: "white",
                }}
              >
                Agendar demo
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="mailto:contacto@nautom.com?subject=Consulta%20Precios"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10"
              >
                Contactar ventas
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-[#e5e7eb] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Co-brand */}
            <div className="flex items-center gap-4">
              <img
                src="/nautom-logo.svg"
                alt="Nautom"
                className="h-4 w-auto opacity-60"
              />
              <div className="h-4 w-px bg-[#d1d5db]" />
              <img
                src="/quanta-wordmark.svg"
                alt="Quanta"
                className="h-5 w-auto opacity-60"
              />
            </div>
            <div className="text-sm text-[#9ca3af]">
              Tecnología{" "}
              <span className="font-medium text-[#6b7280]">Nautom</span>{" "}
              &middot; Impulso{" "}
              <span className="font-medium text-[#6b7280]">Quanta</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
