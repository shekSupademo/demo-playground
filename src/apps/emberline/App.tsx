import {
  ArrowUp,
  Bot,
  Building2,
  CalendarClock,
  ChartNoAxesColumn,
  ChevronDown,
  CircleCheck,
  CircleHelp,
  Clock,
  Columns3,
  Download,
  ExternalLink,
  Eye,
  Filter,
  Flame,
  Layers,
  LayoutGrid,
  Lightbulb,
  Mail,
  MessageSquarePlus,
  MessagesSquare,
  PanelLeft,
  Plus,
  RotateCcw,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Star,
  Target,
  UserSearch,
  Users,
  Waypoints,
  X,
} from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { useDocumentTitle } from "../../kit";
import { cx, Dialog, useToasts } from "../../ui";

const nav = [
  { title: "", items: [["Pulse", LayoutGrid]] },
  {
    title: "Reports",
    items: [
      ["Attribution Report", Target],
      ["Cohort Reports", Layers],
      ["Analyst", MessagesSquare],
      ["AI Agents and MCP", Bot],
      ["5 Forces Analysis", Waypoints],
      ["Customer Explorer", Users],
      ["Persona Attribution", UserSearch],
    ],
  },
  { title: "Settings", items: [["Settings", Settings]] },
  { title: "Legacy", items: [["Legacy Emberline", ExternalLink]] },
] as const;

type Page = (typeof nav)[number]["items"][number][0];

const slug = (page: string) => page.toLowerCase().replaceAll(" ", "-");
const pageFromHash = (): Page =>
  nav
    .flatMap((group) => group.items.map(([name]) => name))
    .find((name) => `#${slug(name)}` === window.location.hash) ?? "Pulse";

const card = "rounded-xl border border-slate-200 bg-white";
const button =
  "inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50";
const toggleSwitch =
  "relative h-5 w-9 shrink-0 cursor-pointer appearance-none rounded-full bg-slate-300 transition-colors checked:bg-blue-600 before:absolute before:top-0.5 before:left-0.5 before:size-4 before:rounded-full before:bg-white before:transition-transform checked:before:translate-x-4";
const primary =
  "inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-700";

export default function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [collapsed, setCollapsed] = useState(false);
  const [toasts, toast] = useToasts();
  useDocumentTitle(`${page} · Emberline`);

  useEffect(() => {
    const sync = () => setPage(pageFromHash());
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const go = (next: Page) => {
    window.location.hash = slug(next);
    setPage(next);
  };

  return (
    <div className="flex h-dvh bg-slate-50 text-slate-900">
      <aside
        className={cx(
          "flex shrink-0 flex-col overflow-y-auto bg-slate-900 text-slate-400",
          collapsed ? "w-16" : "w-54",
        )}
      >
        <div className="flex h-14 items-center gap-2 border-b border-white/10 px-5 text-sm font-semibold text-white">
          <Flame className="size-6 shrink-0 fill-orange-500 text-orange-500" />
          <span className={cx(collapsed && "sr-only")}>Emberline</span>
        </div>
        <nav className="flex-1 px-3 py-3">
          {nav.map((group) => (
            <div key={group.title} className="mb-4">
              {group.title && !collapsed && (
                <p className="px-2 pb-2 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
                  {group.title}
                </p>
              )}
              {group.items.map(([name, Icon]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-current={page === name ? "page" : undefined}
                  onClick={() => go(name)}
                  className={cx(
                    "flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-sm whitespace-nowrap",
                    page === name
                      ? "bg-blue-600 text-white"
                      : "hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  {!collapsed && <span className="truncate">{name}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="px-5 py-3 text-left text-sm text-slate-500 hover:text-white"
        >
          {collapsed ? "›" : "‹ Collapse"}
        </button>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col border-t-4 border-amber-500">
        <header className="relative flex h-10 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 text-xs text-slate-600">
          <span className="flex items-center gap-2">
            <PanelLeft className="size-4" aria-hidden /> {page}
          </span>
          <span className="absolute top-0 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-b-lg bg-amber-500 px-4 py-1 font-medium text-white max-md:hidden">
            <Eye className="size-3.5" aria-hidden /> Impersonation Mode
          </span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 max-sm:hidden">
              <CircleCheck className="size-4 text-emerald-500" aria-hidden />
              Data through Nov 30, 2026
            </span>
            <Building2 className="size-4" aria-hidden />
            <span className="font-semibold">NRC</span>
          </span>
        </header>
        <main className="min-h-0 flex-1 overflow-auto px-6 py-5">
          {page === "Pulse" ? (
            <Pulse go={go} />
          ) : page === "Attribution Report" ? (
            <Attribution go={go} />
          ) : page === "Analyst" ? (
            <Analyst toast={toast} />
          ) : (
            <>
              <h1 className="text-xl font-semibold">{page}</h1>
              <p
                className={cx(
                  card,
                  "mt-4 p-10 text-center text-sm text-slate-500",
                )}
              >
                Nothing to show here yet.
              </p>
            </>
          )}
        </main>
      </div>
      {toasts}
    </div>
  );
}

function Title({ children, sub }: { children: ReactNode; sub: string }) {
  return (
    <div>
      <h1 className="flex items-center gap-2 text-xl font-semibold">
        {children}
        <CircleHelp className="size-4 text-slate-400" aria-hidden />
      </h1>
      <p className="text-sm text-slate-500">{sub}</p>
    </div>
  );
}

function Ask({ suggestions }: { suggestions: string[] }) {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  return (
    <div className="mx-auto w-full max-w-4xl rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-center">
      <h2 className="flex items-center justify-center gap-2 font-semibold">
        <Sparkles className="size-4 text-blue-600" aria-hidden />
        Ask Emberline about your marketing
      </h2>
      <p className="text-sm text-slate-500">
        Answered from your Emberline account data.
      </p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          setAsked(question);
          setQuestion("");
        }}
      >
        <input
          aria-label="Ask a question"
          placeholder="Ask anything about your marketing performance..."
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm"
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={!question}
          className={cx(primary, "disabled:opacity-40")}
        >
          <ArrowUp className="size-4" />
        </button>
      </form>
      <div className="mt-2 flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => setQuestion(suggestion)}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 hover:border-blue-300"
          >
            {suggestion}
          </button>
        ))}
      </div>
      {asked && (
        <p className={cx(card, "mt-3 p-3 text-left text-sm")}>
          <strong>{asked}</strong>
          <br />
          Meta Ads BOF is pacing to the best 90-day return. Start there.
        </p>
      )}
    </div>
  );
}

function Spark({
  points,
  color = "#2563eb",
}: {
  points: number[];
  color?: string;
}) {
  const max = Math.max(...points);
  const path = points
    .map(
      (value, i) =>
        `${(i / (points.length - 1)) * 200},${48 - (value / max) * 44}`,
    )
    .join(" ");
  return (
    <svg
      viewBox="0 0 200 50"
      preserveAspectRatio="none"
      className="mt-2 h-14 w-full"
      aria-hidden
    >
      <polyline
        points={path}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const snapshot = [
  {
    label: "Ad Spend",
    value: "$31,480",
    trend: "+412%",
    color: "#2563eb",
    points: [5, 4, 6, 5, 5, 4, 6, 5, 7, 6, 28, 22, 34],
  },
  {
    label: "New Visits %",
    value: "31%",
    trend: "+8%",
    color: "#059669",
    points: [24, 18, 12, 15, 11, 27, 22, 25, 21, 23, 31, 26, 24],
  },
  {
    label: "New Customers",
    value: "284",
    trend: "+96%",
    color: "#059669",
    points: [12, 18, 10, 22, 17, 14, 26, 21, 19, 30, 28, 52, 71],
  },
  {
    label: "Total Customers",
    value: "836",
    trend: "+64%",
    color: "#059669",
    points: [40, 52, 38, 95, 48, 55, 61, 44, 70, 66, 90, 160, 210],
  },
];

const lag = [
  ["0 Days", 64.2],
  ["1 Day", 5.3],
  ["2 - 7 Days", 8.1],
  ["8 - 14 Days", 4.0],
  ["15 - 30 Days", 5.2],
  ["31 - 60 Days", 5.4],
  ["61 - 90 Days", 3.9],
  ["91 - 180 Days", 2.7],
  ["More than 180 days", 1.2],
] as const;

function Pulse({ go }: { go: (page: Page) => void }) {
  const [timing, setTiming] = useState(false);
  return (
    <div className="space-y-4">
      <Title sub="Your daily marketing briefing — Tuesday, December 1, 2026">
        Pulse
      </Title>
      <Ask
        suggestions={[
          "What should I focus on?",
          "What's improving?",
          "Where should I scale?",
        ]}
      />
      <button
        type="button"
        onClick={() => setTiming(true)}
        className={cx(
          card,
          "flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:border-blue-300",
        )}
      >
        <Clock className="size-4 text-blue-600" aria-hidden />
        <strong>Your New Customers convert quickly</strong>
        <span className="text-slate-500">
          0 Days avg. conversion lag • 77.6% within 7 days
        </span>
      </button>
      <section className={cx(card, "p-5")}>
        <h2 className="font-semibold">Business Snapshot</h2>
        <p className="text-xs text-slate-500">
          Overall Business Performance · Last 7 Days · Nov 24 – Nov 30, 2026 vs
          Nov 17 – Nov 23, 2026
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {snapshot.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-slate-100 p-4"
            >
              <p className="text-xs text-slate-500 uppercase">{metric.label}</p>
              <p className="text-2xl font-semibold">{metric.value}</p>
              <Spark points={metric.points} color={metric.color} />
              <p className="text-xs font-medium text-emerald-600">
                {metric.trend} vs previous period
              </p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => go("Attribution Report")}
          className={cx(button, "mt-3")}
        >
          View attribution
        </button>
      </section>

      <Dialog
        open={timing}
        onClose={() => setTiming(false)}
        title="Customer Conversion Timing"
        placement="side"
        className="w-full max-w-xl overflow-y-auto p-6 text-slate-900"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setTiming(false)}
          className="absolute top-4 right-4"
        >
          <X className="size-4" />
        </button>
        <p className="mt-1 text-sm text-slate-500">
          Understand how long it typically takes new visitors to become New
          Customers.
        </p>
        <p className="mt-2 inline-block rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
          Based on the last 365 days
        </p>
        <div className={cx(card, "mt-4 p-4")}>
          <p className="text-xs text-slate-500 uppercase">
            Average conversion lag
          </p>
          <p className="text-3xl font-semibold">0 Days</p>
          <p className="text-sm text-slate-500">
            On average, New Customers place their first order 0 days after their
            first recorded visit.
          </p>
        </div>
        <h3 className="mt-5 text-sm font-semibold">
          Time to Become a New Customer
        </h3>
        <p className="text-xs text-slate-500">
          Of New Customers, how long after their first recorded visit did they
          place their first order?
        </p>
        <ul className="mt-3 space-y-2 text-xs">
          {lag.map(([label, percent]) => (
            <li key={label} className="flex items-center gap-3">
              <span className="w-28 text-slate-500">{label}</span>
              <span className="h-3 flex-1 rounded bg-slate-100">
                <span
                  className="block h-3 rounded bg-blue-600"
                  style={{ width: `${(percent / lag[0][1]) * 100}%` }}
                />
              </span>
              <span className="w-10 text-right font-medium">
                {percent.toFixed(1)}%
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["New visits", "486,210"],
            ["New customers", "3,412"],
            ["First-order revenue", "$982,447.30"],
          ].map(([label, value]) => (
            <div key={label} className={cx(card, "p-3")}>
              <p className="text-[11px] text-slate-500 uppercase">{label}</p>
              <p className="text-sm font-semibold">{value}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-xl bg-slate-100 p-4 text-sm">
          <p className="text-xs text-slate-500 uppercase">
            What this tells you
          </p>
          <p className="mt-1 flex items-center gap-2 font-semibold">
            <Lightbulb className="size-4 text-blue-600" aria-hidden /> Most of
            your New Customers convert quickly.
          </p>
        </div>
      </Dialog>
    </div>
  );
}

const ranges = [
  {
    label: "Last 7 Days",
    dates: "Nov 24 – Nov 30, 2026",
    versus: "Nov 17 – Nov 23, 2026",
    scale: 1,
    pacing: 1.7,
    compare: "Day over Day",
  },
  {
    label: "Oct 1 – Oct 7, 2026",
    dates: "Oct 1 – Oct 7, 2026",
    versus: "Sep 24 – Sep 30, 2026",
    scale: 0.82,
    pacing: 1.12,
    compare: "Day over Day",
  },
  {
    label: "Oct 1 – Oct 31, 2026",
    dates: "Oct 1 – Oct 31, 2026",
    versus: "Aug 31 – Sep 30, 2026",
    scale: 3.4,
    pacing: 1.2,
    compare: "Week over Week",
  },
  {
    label: "Quarter to Date",
    dates: "Oct 1 – Nov 30, 2026",
    versus: "Aug 1 – Sep 30, 2026",
    scale: 7.1,
    pacing: 1.45,
    compare: "Month over Month",
  },
];

type Row = {
  name: string;
  parent?: string;
  spend: number;
  aov: number;
  ltv: number;
  customers: number;
  share: number;
  trend: number;
  quarterBoost?: number;
};

const levels = [
  {
    tab: "Channels",
    column: "Channel",
    rows: [
      {
        name: "Meta Ads",
        spend: 24800,
        aov: 236.4,
        ltv: 588.2,
        customers: 96.3,
        share: 74.2,
        trend: 38,
      },
      {
        name: "Google Ads",
        spend: 3100,
        aov: 291.1,
        ltv: 1420,
        customers: 6.4,
        share: 33.1,
        trend: -22,
      },
      {
        name: "AI Assistants",
        spend: 0,
        aov: 352.9,
        ltv: 512.4,
        customers: 2.1,
        share: 86.4,
        trend: 54,
      },
      {
        name: "Email",
        spend: 0,
        aov: 241.8,
        ltv: 1380,
        customers: 38.5,
        share: 21.7,
        trend: 17,
      },
      {
        name: "Influencers and Affiliates",
        spend: 0,
        aov: 688.5,
        ltv: 1210,
        customers: 0.4,
        share: 8.3,
        trend: -9,
      },
    ],
  },
  {
    tab: "Campaigns",
    column: "Campaign",
    rows: [
      {
        name: "NRC_Purchase - Prospecting",
        spend: 8100,
        aov: 254.2,
        ltv: 1180,
        customers: 31.2,
        share: 67.4,
        trend: 24,
      },
      {
        name: "ADV+ - Purchase - Main",
        spend: 6900,
        aov: 249.7,
        ltv: 664.1,
        customers: 22.8,
        share: 86.1,
        trend: -31,
      },
      {
        name: "Social-Lead-Gen",
        spend: 420,
        aov: 198.3,
        ltv: 207.6,
        customers: 0.9,
        share: 100,
        trend: 12,
      },
      {
        name: "Retargeting - Evergreen",
        spend: 260,
        aov: 221.4,
        ltv: 390.8,
        customers: 1.6,
        share: 41.5,
        trend: -6,
      },
    ],
  },
  {
    tab: "Ad Sets / Ad Groups",
    column: "Ad Sets / Ad Group",
    rows: [
      {
        name: "TOF",
        parent: "ADV+ - Purchase - Main",
        spend: 2900,
        aov: 266.1,
        ltv: 701.3,
        customers: 9.4,
        share: 88.6,
        trend: 31,
      },
      {
        name: "MOF",
        parent: "ADV+ - Purchase - Main",
        spend: 2400,
        aov: 233.5,
        ltv: 598.7,
        customers: 7.1,
        share: 76.2,
        trend: -18,
        quarterBoost: 0.95,
      },
      {
        name: "BOF",
        parent: "ADV+ - Purchase - Main",
        spend: 2200,
        aov: 261.9,
        ltv: 1090,
        customers: 12.6,
        share: 78.8,
        trend: -7,
        quarterBoost: 1.45,
      },
    ],
  },
  {
    tab: "Ads / Keywords",
    column: "Ad / Keyword",
    rows: [
      {
        name: "UGC unboxing 15s",
        parent: "TOF",
        spend: 1300,
        aov: 258.4,
        ltv: 640.2,
        customers: 4.8,
        share: 90.1,
        trend: 19,
      },
      {
        name: "Founder story 30s",
        parent: "TOF",
        spend: 940,
        aov: 271.6,
        ltv: 722.5,
        customers: 3.1,
        share: 84.7,
        trend: -12,
      },
      {
        name: "Static offer carousel",
        parent: "TOF",
        spend: 660,
        aov: 244.9,
        ltv: 560.4,
        customers: 1.5,
        share: 71.3,
        trend: 8,
      },
    ],
  },
] satisfies { tab: string; column: string; rows: Row[] }[];

const columns = [
  "Ad Spend",
  "NCAC",
  "AOV",
  "LTV",
  "New Customers",
  "ROAS",
  "Revenue",
  "Sales",
  "New Customer %",
];

const short = (value: number) =>
  value >= 1000
    ? `$${(value / 1000).toFixed(value >= 10000 ? 1 : 2)}k`
    : `$${value.toFixed(value && 2)}`;
const count = (value: number) => String(Math.round(value * 100) / 100);

function Predicted({ value, label }: { value: string; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      data-testid="predicted"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen(true)}
      className="relative block w-full text-right text-[11px] text-slate-400 hover:text-blue-600"
    >
      Predicted Future: {value}
      {open && (
        <span
          role="tooltip"
          className={cx(
            card,
            "absolute top-full right-0 z-10 block w-64 p-3 text-left text-slate-700 shadow-xl",
          )}
        >
          <strong className="text-xs">Pacing to {value} by day 90</strong>
          <span className="block text-[11px] text-slate-500">{label}</span>
          <Spark points={[8, 31, 46, 55, 63, 69, 74, 78, 81, 84, 86, 88]} />
          <span className="flex justify-between text-[10px] text-slate-400">
            <span>Day 0</span>
            <span>Day 30</span>
            <span>Day 90</span>
          </span>
        </span>
      )}
    </button>
  );
}

function Delta({ value }: { value: number }) {
  return (
    <span
      className={cx(
        "block text-[11px] font-medium",
        value < 0 ? "text-red-500" : "text-emerald-600",
      )}
    >
      {value < 0 ? "↘" : "↗ +"}
      {value.toFixed(1)}%
    </span>
  );
}

function Attribution({ go }: { go: (page: Page) => void }) {
  const [range, setRange] = useState(ranges[0]);
  const [picking, setPicking] = useState(false);
  const [level, setLevel] = useState(0);
  const [selected, setSelected] = useState<string[]>(["Meta Ads"]);
  const [daily, setDaily] = useState(false);
  const { column, rows } = levels[level];

  const computed = (rows as Row[])
    .map((row) => {
      const scale =
        range.scale *
        (range.label === "Quarter to Date" ? (row.quarterBoost ?? 1) : 1);
      const spend = row.spend * scale;
      const customers = row.customers * scale;
      const sales = customers * 1.34;
      const revenue = sales * row.aov;
      return {
        ...row,
        spend,
        customers,
        sales,
        revenue,
        ncac: spend / customers,
        roas: spend ? revenue / spend : 0,
      };
    })
    .sort((a, b) => b.spend - a.spend);

  const toggle = (name: string) =>
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );

  return (
    <div className="space-y-3">
      <Title sub="Marketing performance attributed to click date with lag-aware projected revenue">
        Attribution Report
      </Title>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Home</h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go("Analyst")}
            className={primary}
          >
            <Sparkles className="size-4" aria-hidden /> Ask AI
          </button>
          <button type="button" className={button}>
            <LayoutGrid className="size-4" aria-hidden /> Modules
          </button>
          <button type="button" className={button}>
            <Download className="size-4" aria-hidden /> Export
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative">
          <button
            type="button"
            aria-label="Date range"
            aria-expanded={picking}
            onClick={() => setPicking(!picking)}
            className={button}
          >
            <SlidersHorizontal className="size-4 text-blue-600" aria-hidden />
            {range.label} <span className="font-normal text-slate-400">vs</span>{" "}
            Previous Period
            <ChevronDown className="size-3.5" aria-hidden />
          </button>
          {picking && (
            <div
              role="menu"
              className={cx(card, "absolute z-20 mt-1 w-56 p-1 shadow-lg")}
            >
              {ranges.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setRange(option);
                    setPicking(false);
                  }}
                  className={cx(
                    "block w-full rounded-md px-3 py-2 text-left text-sm hover:bg-slate-100",
                    option === range && "font-semibold text-blue-600",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <button type="button" className={button}>
          <Users className="size-4" aria-hidden /> All Customers
        </button>
        <button type="button" className={button}>
          <Filter className="size-4" aria-hidden /> 0 Filters
        </button>
        <button type="button" className={button}>
          <SlidersHorizontal className="size-4" aria-hidden /> Attribution
          Settings
        </button>
        <button
          type="button"
          onClick={() => {
            setRange(ranges[0]);
            setLevel(0);
            setSelected(["Meta Ads"]);
          }}
          className={button}
        >
          <RotateCcw className="size-4" aria-hidden /> Reset
        </button>
      </div>
      <p className="text-[11px] text-slate-500">
        {range.dates} vs {range.versus} | USING: U-Shaped (40/20/40) · 50%
        View-Through · Net Revenue · Subscriptions Included
      </p>

      <section className={cx(card, "pt-4")}>
        <div className="px-4">
          <h3 className="text-sm font-semibold">Attribution Breakdown</h3>
          <p className="text-xs text-slate-500">
            Results generated from marketing activity during ·{" "}
            <strong className="text-slate-800">{range.dates}</strong>
          </p>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1 border-b border-slate-200 px-4">
          {levels.map((entry, i) => (
            <button
              key={entry.tab}
              type="button"
              aria-pressed={level === i}
              onClick={() => setLevel(i)}
              className={cx(
                "border-b-2 px-3 py-2 text-xs font-medium",
                level === i
                  ? "border-blue-600 text-slate-900"
                  : "border-transparent text-slate-500",
              )}
            >
              {entry.tab}
              {i > 0 && (
                <span className="ml-1.5 font-normal text-slate-400">
                  for 1 {i === 1 ? "Channel" : "Campaign"}
                </span>
              )}
              {entry.rows.some((row) => selected.includes(row.name)) && (
                <span className="ml-1.5 rounded-full bg-blue-600 px-1.5 text-white">
                  {entry.rows.filter((row) => selected.includes(row.name)).length}
                </span>
              )}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 py-1 text-xs text-slate-500">
            {range.compare}
            <input
              type="checkbox"
              role="switch"
              className={toggleSwitch}
              checked={daily}
              onChange={() => setDaily(!daily)}
            />
          </label>
          <button type="button" className={cx(button, "text-xs")}>
            <Columns3 className="size-3.5" aria-hidden /> Columns
          </button>
          <button type="button" className={cx(button, "text-xs")}>
            <Download className="size-3.5" aria-hidden /> CSV
          </button>
        </div>
        <div className="overflow-x-auto pb-24">
          <table className="w-full min-w-4xl text-right text-sm">
            <thead className="bg-slate-50 text-[11px] text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3 text-left font-medium">{column}</th>
                {columns.map((name) => (
                  <th key={name} className="px-3 py-3 font-medium">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {computed.map((row) => (
                <tr key={row.name} className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-left">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        aria-label={`Select ${row.name}`}
                        checked={selected.includes(row.name)}
                        onChange={() => toggle(row.name)}
                      />
                      <span>
                        <span
                          data-testid="row-name"
                          className="block font-medium"
                        >
                          {row.name}
                        </span>
                        {row.parent && (
                          <span className="block text-[11px] text-slate-400">
                            {row.parent}
                          </span>
                        )}
                      </span>
                    </label>
                  </td>
                  <td className="px-3">
                    {short(row.spend)}
                    {row.spend > 0 && (
                      <Delta value={Math.abs(row.trend) * 2.3} />
                    )}
                  </td>
                  <td className="px-3">
                    ${row.ncac.toFixed(2)}
                    <Predicted
                      label={`NCAC · ${row.name}`}
                      value={`$${(row.ncac / range.pacing).toFixed(2)}`}
                    />
                  </td>
                  <td className="px-3">
                    ${row.aov.toFixed(2)}
                    <Delta value={row.trend / 4} />
                  </td>
                  <td className="px-3">
                    {short(row.ltv)}
                    <Delta value={row.trend / 2} />
                  </td>
                  <td className="px-3">
                    <span className="text-blue-600 underline">
                      {count(row.customers)}
                    </span>
                    <Predicted
                      label={`New customers · ${row.name}`}
                      value={count(row.customers * range.pacing)}
                    />
                  </td>
                  <td className="px-3">
                    {row.roas ? `${row.roas.toFixed(2)}x` : "—"}
                    <Predicted
                      label={`ROAS · ${row.name}`}
                      value={
                        row.roas
                          ? `${(row.roas * range.pacing).toFixed(2)}x`
                          : "—"
                      }
                    />
                  </td>
                  <td className="px-3">
                    {short(row.revenue)}
                    <Predicted
                      label={`Revenue · ${row.name}`}
                      value={short(row.revenue * range.pacing)}
                    />
                  </td>
                  <td className="px-3">
                    <span className="text-blue-600 underline">
                      {row.sales.toFixed(1)}
                    </span>
                    <Predicted
                      label={`Sales · ${row.name}`}
                      value={(row.sales * range.pacing).toFixed(1)}
                    />
                  </td>
                  <td className="px-3">{row.share.toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const categories = [
  "All",
  "Scale Profitably",
  "Cut Waste",
  "Find Winners",
  "Grow LTV",
  "Stakeholder Communication",
];

const questions = [
  {
    category: "Scale Profitably",
    title:
      "If I add budget next week, where does it return the most new revenue?",
    about: "The single best home for your next marginal dollar.",
    favorite: true,
  },
  {
    category: "Cut Waste",
    title: "Which ad sets are burning budget without bringing new customers?",
    about: "The specific ad sets spending without acquiring customers.",
    favorite: true,
  },
  {
    category: "Stakeholder Communication",
    title: "What should I tell my client/boss about last month's spend?",
    about:
      "A defensible explanation of where the money went and what it produced.",
    favorite: true,
  },
  {
    category: "Grow LTV",
    title: "Which campaigns look expensive on first click but win on LTV?",
    about: "Campaigns worth more than their nCAC suggests once LTV is counted.",
    favorite: true,
  },
  {
    category: "Scale Profitably",
    title: "Where should I scale this week?",
    about: "The campaigns where more budget returns the most profit.",
    favorite: true,
  },
  {
    category: "Scale Profitably",
    title: "What is Meta's true new-customer acquisition cost?",
    about: "Acquisition cost with repeat buyers removed.",
    favorite: false,
  },
  {
    category: "Scale Profitably",
    title: "Which channel can absorb more spend before CAC climbs?",
    about: "Headroom by channel.",
    favorite: false,
  },
  {
    category: "Scale Profitably",
    title: "Which campaigns are profitable enough to double?",
    about: "Campaigns whose 90-day return can take twice the budget.",
    favorite: false,
  },
  {
    category: "Find Winners",
    title: "Which new ads are already beating the account average?",
    about: "Early winners worth more budget.",
    favorite: false,
  },
];

function Analyst({ toast }: { toast: (message: string) => void }) {
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState(() =>
    questions.filter((q) => q.favorite).map((q) => q.title),
  );
  const [open, setOpen] = useState("");
  const [scheduling, setScheduling] = useState(false);
  const visible = questions.filter(
    (q) => category === "All" || q.category === category,
  );

  const grid = (heading: string, list: typeof questions) =>
    list.length > 0 && (
      <section>
        <h2 className="border-b border-slate-200 pb-2 text-xs font-medium tracking-wider text-slate-500 uppercase">
          {heading}
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {list.map((q) => (
            <article key={q.title} className={cx(card, "p-5")}>
              <div className="flex items-center gap-3 text-[11px] uppercase">
                <span className="rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-600">
                  ● Ready
                </span>
                <span className="ml-auto text-slate-500">{q.category}</span>
                <button
                  type="button"
                  aria-label={`Favorite: ${q.title}`}
                  aria-pressed={favorites.includes(q.title)}
                  onClick={() =>
                    setFavorites((current) =>
                      current.includes(q.title)
                        ? current.filter((t) => t !== q.title)
                        : [...current, q.title],
                    )
                  }
                >
                  <Star
                    className={cx(
                      "size-4",
                      favorites.includes(q.title)
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300",
                    )}
                  />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setOpen(open === q.title ? "" : q.title)}
                className="mt-2 text-left text-base font-medium hover:text-blue-700"
              >
                {q.title}
              </button>
              <p className="mt-1 text-sm text-slate-500">{q.about}</p>
              {open === q.title && (
                <p className="mt-3 rounded-lg bg-blue-50 p-3 text-sm">
                  Meta Ads BOF is pacing to a 2.6x return by day 90. Move budget
                  there from MOF first.
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Title sub="Pre-built questions about your account. Click any question to ask it.">
          Analyst{" "}
          <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] text-amber-600">
            BETA
          </span>
        </Title>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setScheduling(true)}
            className={button}
          >
            <CalendarClock className="size-4" aria-hidden /> Schedule Analysis
          </button>
          <button type="button" className={button}>
            <Plus className="size-4" aria-hidden /> Create question
          </button>
          <button type="button" className={primary}>
            <MessageSquarePlus className="size-4" aria-hidden /> Ask your own
          </button>
        </div>
      </div>
      <Ask
        suggestions={[
          "Which campaigns are underperforming?",
          "Where are my best new customers coming from?",
          "Where should I shift budget next?",
        ]}
      />
      <div className="flex flex-wrap gap-2">
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
            className={cx(
              "rounded-full border px-3 py-1 text-xs font-medium uppercase",
              category === name
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-600",
            )}
          >
            {name}{" "}
            <span className="opacity-60">
              {
                questions.filter((q) => name === "All" || q.category === name)
                  .length
              }
            </span>
          </button>
        ))}
      </div>
      {grid(
        "Favorites",
        visible.filter((q) => favorites.includes(q.title)),
      )}
      {grid(
        "Available questions",
        visible.filter((q) => !favorites.includes(q.title)),
      )}
      <Schedule
        open={scheduling}
        onClose={() => setScheduling(false)}
        favorites={questions.filter((q) => favorites.includes(q.title))}
        onSave={(name) => {
          setScheduling(false);
          toast(`Saved ${name}`);
        }}
      />
    </div>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const field =
  "mt-1 block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 normal-case";
const caption =
  "block text-[11px] font-medium tracking-wider text-slate-500 uppercase";

function Schedule({
  open,
  onClose,
  favorites,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  favorites: typeof questions;
  onSave: (name: string) => void;
}) {
  const [name, setName] = useState("Analysis 1");
  const [scheduled, setScheduled] = useState(true);
  const [frequency, setFrequency] = useState("Weekly");
  const [time, setTime] = useState("8:00 AM");
  const [day, setDay] = useState("Mon");
  const [email, setEmail] = useState(true);
  const [slack, setSlack] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="Scheduled analysis"
      className="w-full max-w-4xl rounded-xl p-6 text-slate-900"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute top-4 right-4"
      >
        <X className="size-4" />
      </button>
      <p className="text-sm text-slate-500">
        AI answers to your favorited questions, delivered on a schedule.
      </p>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-end gap-4">
            <label className={cx(caption, "flex-1")}>
              Name
              <input
                className={field}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="flex items-center gap-2 pb-2 text-sm">
              <input
                type="checkbox"
                role="switch"
                className={toggleSwitch}
                checked={scheduled}
                onChange={() => setScheduled(!scheduled)}
              />
              Send on a schedule
            </label>
          </div>
          <p className="text-sm text-slate-500">
            {scheduled
              ? `${frequency} on ${day} at ${time}`
              : "Sent only when you run it"}
          </p>
          <div className="grid grid-cols-2 gap-3">
            <label className={caption}>
              Frequency
              <select
                className={field}
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
              >
                {["Daily", "Weekly", "Monthly"].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className={caption}>
              Send time
              <select
                className={field}
                value={time}
                onChange={(e) => setTime(e.target.value)}
              >
                {["7:00 AM", "8:00 AM", "9:00 AM", "5:00 PM"].map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
          <p className={caption}>Days of week</p>
          <div className="flex gap-1">
            {days.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={day === option}
                onClick={() => setDay(option)}
                className={cx(
                  "flex-1 rounded-lg border py-1.5 text-xs",
                  day === option
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200",
                )}
              >
                {option}
              </button>
            ))}
          </div>
          <p className={caption}>Deliver to</p>
          <label className={cx(card, "flex items-center gap-2 p-3 text-sm")}>
            <Mail className="size-4" aria-hidden />
            Email{" "}
            <span className="text-xs text-slate-400">
              alex.rivera@example.com
            </span>
            <input
              type="checkbox"
              role="switch"
              className={cx(toggleSwitch, "ml-auto")}
              checked={email}
              onChange={() => setEmail(!email)}
            />
          </label>
          <label className={cx(card, "flex items-center gap-2 p-3 text-sm")}>
            <ChartNoAxesColumn className="size-4" aria-hidden />
            Slack
            <input
              type="checkbox"
              role="switch"
              className={cx(toggleSwitch, "ml-auto")}
              checked={slack}
              onChange={() => setSlack(!slack)}
            />
          </label>
        </div>
        <div>
          <p className="flex justify-between">
            <span className={caption}>
              Questions to include — from your favorites
            </span>
            <span className="text-xs text-slate-400">
              {picked.length} selected
            </span>
          </p>
          <div className={cx(card, "mt-2 space-y-1 p-2")}>
            {favorites.map((q) => (
              <label
                key={q.title}
                className="flex gap-3 rounded-lg p-2 text-sm hover:bg-slate-50"
              >
                <input
                  type="checkbox"
                  className="mt-1"
                  checked={picked.includes(q.title)}
                  onChange={() =>
                    setPicked((current) =>
                      current.includes(q.title)
                        ? current.filter((t) => t !== q.title)
                        : [...current, q.title],
                    )
                  }
                />
                <span>
                  {q.title}
                  <span className="block text-[11px] text-slate-400 uppercase">
                    {q.category}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <button type="button" onClick={onClose} className={button}>
          Back
        </button>
        <button type="button" onClick={() => onSave(name)} className={primary}>
          Save analysis
        </button>
      </div>
    </Dialog>
  );
}
