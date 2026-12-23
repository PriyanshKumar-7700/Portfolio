export function DotGridPattern({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full text-slate-300/60 dark:text-slate-700/40 ${className}`}
    >
      <defs>
        <pattern
          id="hero-dot-grid"
          width="28"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="1.35" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hero-dot-grid)" />
    </svg>
  );
}

export function ProjectVisual({ projectId }) {
  if (projectId === 'fault-aware-fars') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-rose-50/60 via-white to-indigo-50 dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60 mb-5 flex items-center justify-center p-4">
        <svg
          viewBox="0 0 360 120"
          className="w-full h-full"
          role="img"
          aria-label="Fault-aware early warning and FARS proactive scheduler architecture"
        >
          {/* Pipeline arrows */}
          <path
            d="M84 60 H118 M214 60 H248"
            className="stroke-indigo-400 dark:stroke-sky-400"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            fill="none"
          />
          <circle cx="101" cy="60" r="3" className="fill-indigo-600 dark:fill-sky-400" />
          <circle cx="231" cy="60" r="3" className="fill-emerald-600 dark:fill-emerald-400" />

          {/* Node 1: HDFS Trace */}
          <rect
            x="10"
            y="26"
            width="74"
            height="68"
            rx="10"
            className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600"
            strokeWidth="1.5"
          />
          <text
            x="47"
            y="47"
            textAnchor="middle"
            className="fill-indigo-700 dark:fill-sky-300 text-[9px] font-mono font-bold"
          >
            HDFS_v1
          </text>
          <text
            x="47"
            y="62"
            textAnchor="middle"
            className="fill-slate-700 dark:fill-slate-200 text-[8px] font-mono"
          >
            11.18M logs
          </text>
          <text
            x="47"
            y="77"
            textAnchor="middle"
            className="fill-slate-500 dark:fill-slate-400 text-[7.5px] font-mono"
          >
            54 templates
          </text>

          {/* Node 2: Risk Scoring & Calibration */}
          <rect
            x="118"
            y="20"
            width="96"
            height="80"
            rx="12"
            className="fill-indigo-600 dark:fill-sky-500/20 stroke-indigo-700 dark:stroke-sky-400"
            strokeWidth="1.5"
          />
          <text
            x="166"
            y="42"
            textAnchor="middle"
            className="fill-white dark:fill-sky-200 text-[9px] font-mono font-bold"
          >
            RISK ENGINE
          </text>
          <rect x="130" y="50" width="72" height="15" rx="4" className="fill-white/20 dark:fill-sky-400/20" />
          <text
            x="166"
            y="60.5"
            textAnchor="middle"
            className="fill-white dark:fill-sky-200 text-[8px] font-mono font-semibold"
          >
            0.792 PR-AUC
          </text>
          <text
            x="166"
            y="82"
            textAnchor="middle"
            className="fill-indigo-100 dark:fill-sky-300 text-[7px] font-mono"
          >
            26m Median Lead
          </text>

          {/* Node 3: FARS Scheduler */}
          <rect
            x="248"
            y="22"
            width="102"
            height="76"
            rx="10"
            className="fill-white dark:fill-slate-800 stroke-emerald-500 dark:stroke-emerald-400/70"
            strokeWidth="1.5"
          />
          <text
            x="299"
            y="39"
            textAnchor="middle"
            className="fill-emerald-700 dark:fill-emerald-300 text-[9px] font-mono font-bold"
          >
            FARS SCHEDULER
          </text>
          <rect x="258" y="46" width="82" height="13" rx="4" className="fill-emerald-100 dark:fill-emerald-500/20" />
          <text
            x="299"
            y="55.5"
            textAnchor="middle"
            className="fill-emerald-800 dark:fill-emerald-200 text-[7.5px] font-mono font-semibold"
          >
            AVOID · CHECKPOINT
          </text>
          <rect x="258" y="63" width="82" height="13" rx="4" className="fill-amber-100 dark:fill-amber-500/20" />
          <text
            x="299"
            y="72.5"
            textAnchor="middle"
            className="fill-amber-900 dark:fill-amber-200 text-[7.5px] font-mono font-semibold"
          >
            MIGRATE (-64% INT)
          </text>
          <text
            x="299"
            y="89"
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-400 text-[7.5px] font-mono"
          >
            40-Node SimPy
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'cloud-data-storage') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60 mb-5 flex items-center justify-center p-4">
        <svg
          viewBox="0 0 360 120"
          className="w-full h-full"
          role="img"
          aria-label="Cloud data ingestion pipeline architecture diagram"
        >
          {/* Connection lines */}
          <path
            d="M72 60 H134 M206 60 H268"
            className="stroke-indigo-400 dark:stroke-sky-400"
            strokeWidth="2.5"
            strokeDasharray="5 4"
            fill="none"
          />
          <circle cx="103" cy="60" r="3.5" className="fill-indigo-600 dark:fill-sky-400" />
          <circle cx="237" cy="60" r="3.5" className="fill-emerald-600 dark:fill-emerald-400" />

          {/* Node 1: Multi-Source Ingest */}
          <rect
            x="14"
            y="32"
            width="64"
            height="56"
            rx="10"
            className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600"
            strokeWidth="1.5"
          />
          <rect x="24" y="44" width="44" height="6" rx="3" className="fill-indigo-500 dark:fill-sky-400" />
          <rect x="24" y="55" width="32" height="5" rx="2.5" className="fill-slate-300 dark:fill-slate-600" />
          <text
            x="46"
            y="77"
            textAnchor="middle"
            className="fill-slate-700 dark:fill-slate-200 text-[9px] font-mono font-semibold"
          >
            SOURCES
          </text>

          {/* Node 2: Flask + Validation */}
          <rect
            x="134"
            y="24"
            width="76"
            height="72"
            rx="12"
            className="fill-indigo-600 dark:fill-sky-500/20 stroke-indigo-700 dark:stroke-sky-400"
            strokeWidth="1.5"
          />
          <circle cx="172" cy="48" r="10" className="fill-white/20 dark:fill-sky-400/25" />
          <path
            d="M168 48 l3 3 6-6"
            className="stroke-white dark:stroke-sky-300"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <text
            x="172"
            y="73"
            textAnchor="middle"
            className="fill-white dark:fill-sky-200 text-[9px] font-mono font-bold"
          >
            FLASK API
          </text>
          <text
            x="172"
            y="85"
            textAnchor="middle"
            className="fill-indigo-100 dark:fill-sky-300 text-[8px] font-mono"
          >
            VALIDATION
          </text>

          {/* Node 3: AWS S3 + SQL + RAG */}
          <rect
            x="268"
            y="26"
            width="78"
            height="68"
            rx="10"
            className="fill-white dark:fill-slate-800 stroke-emerald-400 dark:stroke-emerald-500/60"
            strokeWidth="1.5"
          />
          <rect x="280" y="38" width="54" height="12" rx="4" className="fill-emerald-100 dark:fill-emerald-500/20" />
          <text
            x="307"
            y="47"
            textAnchor="middle"
            className="fill-emerald-800 dark:fill-emerald-300 text-[8px] font-mono font-bold"
          >
            AWS S3
          </text>
          <rect x="280" y="55" width="54" height="12" rx="4" className="fill-indigo-100 dark:fill-sky-500/20" />
          <text
            x="307"
            y="64"
            textAnchor="middle"
            className="fill-indigo-800 dark:fill-sky-300 text-[8px] font-mono font-bold"
          >
            SQL SCHEMA
          </text>
          <text
            x="307"
            y="83"
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-300 text-[8px] font-mono font-semibold"
          >
            RAG READY
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'inventory-management') {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-emerald-950/40 mb-5 flex items-center justify-center p-4">
        <svg
          viewBox="0 0 360 120"
          className="w-full h-full"
          role="img"
          aria-label="Exploratory data analysis chart and SQL reconciliation graphic"
        >
          {/* Grid lines */}
          <line x1="28" y1="22" x2="332" y2="22" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="28" y1="48" x2="332" y2="48" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="28" y1="74" x2="332" y2="74" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <line x1="28" y1="98" x2="332" y2="98" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />

          {/* Bar chart */}
          <rect x="44" y="64" width="22" height="34" rx="4" className="fill-indigo-200 dark:fill-sky-500/30" />
          <rect x="82" y="48" width="22" height="50" rx="4" className="fill-indigo-300 dark:fill-sky-500/45" />
          <rect x="120" y="54" width="22" height="44" rx="4" className="fill-indigo-400 dark:fill-sky-500/60" />
          <rect x="158" y="34" width="22" height="64" rx="4" className="fill-indigo-500 dark:fill-sky-400/80" />
          <rect x="196" y="42" width="22" height="56" rx="4" className="fill-emerald-500 dark:fill-emerald-400/80" />
          <rect x="234" y="26" width="22" height="72" rx="4" className="fill-emerald-600 dark:fill-emerald-400" />

          {/* Trend curve */}
          <path
            d="M55 62 L93 45 L131 52 L169 32 L207 40 L245 24"
            className="stroke-amber-600 dark:stroke-amber-400"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="169" cy="32" r="4" className="fill-amber-500 dark:fill-amber-300" />
          <circle cx="245" cy="24" r="4.5" className="fill-emerald-600 dark:fill-emerald-300" />

          {/* Metric pill inside graphic */}
          <rect
            x="272"
            y="24"
            width="66"
            height="60"
            rx="10"
            className="fill-white dark:fill-slate-800 stroke-slate-200 dark:stroke-slate-700"
            strokeWidth="1.5"
          />
          <text
            x="305"
            y="44"
            textAnchor="middle"
            className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-mono font-bold"
          >
            EDA + SQL
          </text>
          <text
            x="305"
            y="60"
            textAnchor="middle"
            className="fill-slate-700 dark:fill-slate-200 text-[8px] font-mono"
          >
            PANDAS
          </text>
          <text
            x="305"
            y="72"
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-400 text-[8px] font-mono"
          >
            ML-READY
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 dark:border-slate-700/80 dark:from-slate-900 dark:via-slate-900 dark:to-sky-950/50 mb-5 flex items-center justify-center p-4">
      <svg
        viewBox="0 0 360 120"
        className="w-full h-full"
        role="img"
        aria-label="Responsive React portfolio browser mockup"
      >
        {/* Browser window */}
        <rect
          x="28"
          y="12"
          width="304"
          height="96"
          rx="12"
          className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600"
          strokeWidth="1.5"
        />
        <line x1="28" y1="32" x2="332" y2="32" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.2" />
        <circle cx="44" cy="22" r="3" className="fill-rose-400" />
        <circle cx="55" cy="22" r="3" className="fill-amber-400" />
        <circle cx="66" cy="22" r="3" className="fill-emerald-400" />
        <rect x="115" y="17" width="130" height="10" rx="5" className="fill-slate-100 dark:fill-slate-900" />
        <text
          x="180"
          y="24.5"
          textAnchor="middle"
          className="fill-slate-600 dark:fill-slate-300 text-[7px] font-mono"
        >
          priyansh-kumar-7700.vercel.app
        </text>

        {/* Layout skeleton inside browser */}
        <rect x="46" y="45" width="142" height="12" rx="4" className="fill-indigo-600 dark:fill-sky-400" />
        <rect x="46" y="63" width="110" height="7" rx="3.5" className="fill-slate-200 dark:fill-slate-700" />
        <rect x="46" y="75" width="84" height="7" rx="3.5" className="fill-slate-200 dark:fill-slate-700" />
        <rect x="46" y="88" width="52" height="11" rx="5" className="fill-emerald-500/80 dark:fill-emerald-400/80" />

        {/* Right card preview */}
        <circle
          cx="274"
          cy="68"
          r="24"
          className="fill-indigo-100 dark:fill-sky-500/20 stroke-indigo-500 dark:stroke-sky-400"
          strokeWidth="2"
        />
        <text
          x="274"
          y="72"
          textAnchor="middle"
          className="fill-indigo-700 dark:fill-sky-300 text-[12px] font-mono font-bold"
        >
          &lt;PK/&gt;
        </text>
      </svg>
    </div>
  );
}
