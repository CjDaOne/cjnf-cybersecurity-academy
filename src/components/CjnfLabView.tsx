import { Activity, CheckCircle2, Circle, Landmark, ShieldAlert, ClipboardCheck } from 'lucide-react';
import { useState } from 'react';
import { CISA_KEV_CATALOG_VERSION, CISA_KEV_SAMPLE } from '../data/cisaKev';
import { LEARNING_TIERS, PILOT_STEPS } from '../data/domains';
import { NIST_800_171_CONTROLS } from '../data/nist800171';
import { CJNF_PROJECTS } from '../data/projects';
import { SOC_LOG_DATASET } from '../data/socLogs';
import type { LearningTierId, SocLogSource, SocVerdict } from '../types/academy';

interface CjnfLabViewProps {
  learningTier: LearningTierId;
  projTasks: Record<string, boolean>;
  projDone: Record<string, boolean>;
  projReflections: Record<string, string>;
  pilotChecks: Record<string, boolean>;
  kevTriaged: Record<string, boolean>;
  nistChecks: Record<string, boolean>;
  socVerdicts: Record<string, SocVerdict>;
  onSelectTier: (tier: LearningTierId, label: string) => void;
  onToggleProjTask: (key: string) => void;
  onToggleProjectDone: (id: string) => void;
  onSaveReflection: (pid: string, val: string) => void;
  onTogglePilotStep: (id: string) => void;
  onToggleKevTriaged: (cveId: string) => void;
  onToggleNistControl: (ctrlId: string) => void;
  onSetSocVerdict: (logId: string, verdict: SocVerdict) => void;
  onToast: (msg: string) => void;
}

const REPO_TREE = `cjnf-cybersecurity-lab/
├── 01-secure-network/
├── 02-soc-monitoring/
├── 03-identity-access/
├── 04-vulnerability-management/
├── 05-dod-compliance-lab/
├── documentation/
├── architecture/
└── README.md`;

export function CjnfLabView({
  learningTier,
  projTasks,
  projDone,
  projReflections,
  pilotChecks,
  kevTriaged,
  nistChecks,
  socVerdicts,
  onSelectTier,
  onToggleProjTask,
  onToggleProjectDone,
  onSaveReflection,
  onTogglePilotStep,
  onToggleKevTriaged,
  onToggleNistControl,
  onSetSocVerdict,
  onToast,
}: CjnfLabViewProps) {
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>({ p1: true });
  const [kevFilter, setKevFilter] = useState<'all' | 'ransomware'>('all');
  const [kevSearch, setKevSearch] = useState('');
  const [nistFilter, setNistFilter] = useState('all');
  const [socSourceFilter, setSocSourceFilter] = useState<'all' | SocLogSource>('all');
  const [socSearch, setSocSearch] = useState('');

  const [planHours, setPlanHours] = useState('10');
  const [planGoal, setPlanGoal] = useState('dual');
  const [planEnv, setPlanEnv] = useState('existing');
  const [planScript, setPlanScript] = useState('both');
  const [roadmap, setRoadmap] = useState<{
    weeks: number;
    hrs: number;
    orderText: string;
    envText: string;
    scriptText: string;
  } | null>(null);

  const doneCount = Object.values(projDone).filter(Boolean).length;
  const pilotDone = PILOT_STEPS.filter((s) => pilotChecks[s.id]).length;
  const kevDoneCount = CISA_KEV_SAMPLE.filter((k) => kevTriaged[k.cveID]).length;
  const nistDoneCount = NIST_800_171_CONTROLS.filter((c) => nistChecks[c.id]).length;
  const socTriagedCount = SOC_LOG_DATASET.filter((l) => Boolean(socVerdicts[l.id])).length;
  const socCorrectCount = SOC_LOG_DATASET.filter((l) => socVerdicts[l.id] === l.expectedVerdict).length;

  const filteredSocLogs = SOC_LOG_DATASET.filter((l) => {
    if (socSourceFilter !== 'all' && l.source !== socSourceFilter) return false;
    const q = socSearch.trim().toLowerCase();
    if (!q) return true;
    return `${l.id} ${l.eventId} ${l.host} ${l.user} ${l.srcIp} ${l.destIp ?? ''} ${l.mitreId} ${l.summary}`
      .toLowerCase()
      .includes(q);
  });

  const filteredKev = CISA_KEV_SAMPLE.filter((k) => {
    if (kevFilter === 'ransomware' && k.knownRansomwareCampaignUse !== 'Known') return false;
    const q = kevSearch.trim().toLowerCase();
    if (!q) return true;
    return `${k.cveID} ${k.vendorProject} ${k.product} ${k.vulnerabilityName}`
      .toLowerCase()
      .includes(q);
  });

  const nistFamilies = Array.from(new Set(NIST_800_171_CONTROLS.map((c) => c.family)));
  const filteredNist =
    nistFilter === 'all'
      ? NIST_800_171_CONTROLS
      : NIST_800_171_CONTROLS.filter((c) => c.family === nistFilter);

  const toggleOpen = (id: string) => {
    setOpenProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyRepoTree = async () => {
    try {
      await navigator.clipboard.writeText(REPO_TREE);
      onToast('Repo tree copied to clipboard');
    } catch {
      onToast('Unable to copy automatically — please copy manually');
    }
  };

  const handleBuildRoadmap = () => {
    const hrs = parseInt(planHours, 10);
    const weeks = hrs >= 20 ? 6 : hrs >= 15 ? 8 : hrs >= 10 ? 12 : 20;
    const envText =
      planEnv === 'cloud'
        ? 'Cloud VMs (AWS/Azure/Linode) for OPNsense, Wazuh, and Greenbone'
        : planEnv === 'upgrade'
          ? 'Upgraded local host (16–32GB RAM + SSD) running Proxmox or VirtualBox'
          : 'Entry/Intermediate sequential VMs (one lab active at a time on your existing PC)';
    const scriptText =
      planScript === 'python'
        ? 'Python (Wazuh log parsers, Greenbone API reports, NIST 800-171 evidence collector)'
        : planScript === 'powershell'
          ? 'PowerShell (AD/IAM onboarding & offboarding, Windows hardening, access review exports)'
          : 'Python + PowerShell (PowerShell for AD/IAM in Project 3; Python for SOC & 800-171 evidence in Projects 2, 4, 5)';
    const orderText =
      planGoal === 'cert'
        ? 'Focus 70% on SY0-801 Modules/Mocks first, then complete Projects 1–5.'
        : planGoal === 'services'
          ? 'Lead with Project 1 + Project 5 (NIST SP 800-171 tooling) while drilling Domain 4 & 2.'
          : 'Run Dual-Track: pair each SY0-801 Domain with its matching 9-part CJNF Lab Project sequentially.';

    setRoadmap({ weeks, hrs, orderText, envText, scriptText });
    onToast('Custom CJNF roadmap generated');
  };

  return (
    <section className="space-y-6">
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              CJNF Cybersecurity Academy · Engineering Labs
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-2">
              5-Project 9-Part Lab Framework &amp; DoD Roadmap
            </h2>
          </div>
          <span className="text-xs font-bold text-emerald-400 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800">
            {doneCount} / 5 Projects Complete
          </span>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-white">
                Select Your Accessibility Learning Path
              </div>
              <div className="text-[11px] text-slate-400">
                Tailors hardware, cost, and tooling across all 5 projects so you don&apos;t need
                expensive gear to start.
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['entry', 'intermediate', 'advanced'] as LearningTierId[]).map((tier) => {
                const active = learningTier === tier;
                const label =
                  tier === 'entry'
                    ? 'Entry (Free / Minimal HW)'
                    : tier === 'intermediate'
                      ? 'Intermediate (VMs / Multi-Host)'
                      : 'Advanced (Enterprise / Scripting)';
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => onSelectTier(tier, LEARNING_TIERS[tier].label)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      active
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-slate-700'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="text-xs text-cyan-200 bg-cyan-500/10 border border-cyan-500/25 rounded-lg p-2.5">
            {LEARNING_TIERS[learningTier].banner}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h3 className="text-base font-bold text-white">
            The Five Projects (Standard 9-Part Learning Framework)
          </h3>
          <span className="text-xs text-slate-400">
            Concepts → Prereqs → Arch → Guided → Challenge → Validation → Troubleshooting → Evidence → Reflection
          </span>
        </div>

        <div className="space-y-4">
          {CJNF_PROJECTS.map((p) => {
            const isDone = !!projDone[p.id];
            const isOpen = !!openProjects[p.id];
            const reflVal = projReflections[p.id] ?? '';

            return (
              <div
                key={p.id}
                className={`bg-slate-900 border ${
                  isDone ? 'border-emerald-500/50' : 'border-slate-800'
                } rounded-2xl p-5`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleOpen(p.id)}
                    aria-expanded={isOpen}
                    className="text-left flex-1 focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded-lg"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                        {p.num}
                      </span>
                      <span className="text-xs text-slate-400">{p.subtitle}</span>
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-indigo-500/15 text-indigo-300">
                        {p.domains}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-white mt-1">{p.title}</h4>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleProjectDone(p.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                        isDone
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                      }`}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Circle className="w-4 h-4" aria-hidden="true" />
                      )}
                      {isDone ? 'Complete' : 'Mark Complete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleOpen(p.id)}
                      aria-label={isOpen ? `Collapse ${p.title}` : `Expand ${p.title}`}
                      className={`p-1.5 text-xs text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    >
                      ▼
                    </button>
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                        <div className="font-bold text-emerald-400 mb-1">1. Concepts</div>
                        <p className="text-slate-300 leading-relaxed">{p.concepts}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                        <div className="font-bold text-cyan-400 mb-1">
                          2. Prerequisites ({learningTier.toUpperCase()})
                        </div>
                        <p className="text-slate-300 leading-relaxed">{p.prereqs[learningTier]}</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="font-bold text-indigo-400 mb-1.5">3. Architecture</div>
                      <pre className="text-[11px] font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                        {p.arch}
                      </pre>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
                      <div className="font-bold text-white">4. Guided Implementation</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {p.tasks.map((t, idx) => {
                          const key = `${p.id}_${idx}`;
                          const checked = !!projTasks[key];
                          return (
                            <label
                              key={key}
                              className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-900 border border-slate-800 cursor-pointer hover:border-slate-700"
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleProjTask(key)}
                                className="mt-0.5 accent-emerald-500 w-3.5 h-3.5 rounded"
                              />
                              <span
                                className={
                                  checked ? 'text-emerald-300 line-through' : 'text-slate-300'
                                }
                              >
                                {t}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {p.id === 'p2' && (
                      <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/30 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                            <div>
                              <div className="font-bold text-white">
                                Interactive Dataset: SOC Telemetry &amp; Alert Triage Drill (Wazuh / Sysmon / RFC 5424)
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Classify synthetic lab telemetry as True Positive (escalate) or False Positive (tune) using MITRE ATT&amp;CK context.
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-indigo-300">
                            {socTriagedCount} / {SOC_LOG_DATASET.length} Triaged ({socCorrectCount} Accurate)
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            aria-label="Filter SOC telemetry logs"
                            value={socSearch}
                            onChange={(e) => setSocSearch(e.target.value)}
                            placeholder="Filter Event ID, IP, MITRE ID, or host..."
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                          />
                          {(['all', 'Wazuh / Sysmon', 'Linux Auth / SSH', 'Firewall / NetFlow'] as const).map((srcOpt) => (
                            <button
                              key={srcOpt}
                              type="button"
                              onClick={() => setSocSourceFilter(srcOpt)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                socSourceFilter === srcOpt
                                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                                  : 'bg-slate-900 text-slate-300 border-slate-700'
                              }`}
                            >
                              {srcOpt === 'all' ? `All Sources (${SOC_LOG_DATASET.length})` : srcOpt}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                          {filteredSocLogs.map((log) => {
                            const userVerdict = socVerdicts[log.id];
                            const isCorrect = userVerdict === log.expectedVerdict;
                            const sevClass =
                              log.severity === 'Critical'
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                                : log.severity === 'High'
                                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                                  : log.severity === 'Medium'
                                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                                    : 'bg-slate-800 text-slate-300 border-slate-700';

                            return (
                              <div
                                key={log.id}
                                className={`p-3 rounded-lg border transition space-y-2 ${
                                  userVerdict
                                    ? isCorrect
                                      ? 'bg-emerald-950/20 border-emerald-500/40'
                                      : 'bg-rose-950/20 border-rose-500/40'
                                    : 'bg-slate-900 border-slate-800'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="font-mono font-bold text-indigo-300">{log.id}</span>
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${sevClass}`}>
                                      {log.severity}
                                    </span>
                                    <span className="font-semibold text-white">{log.summary}</span>
                                  </div>
                                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-cyan-300">
                                    {log.mitreId} · {log.mitreTactic}
                                  </span>
                                </div>

                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-400">
                                  <span>Time: <strong className="text-slate-200">{log.timestamp}</strong></span>
                                  <span>Event: <strong className="text-slate-200">{log.eventId}</strong></span>
                                  <span>Host: <strong className="text-slate-200">{log.host}</strong></span>
                                  <span>User: <strong className="text-slate-200">{log.user}</strong></span>
                                  <span>Src: <strong className="text-slate-200">{log.srcIp}</strong></span>
                                  {log.destIp && (
                                    <span>Dst: <strong className="text-slate-200">{log.destIp}</strong></span>
                                  )}
                                </div>

                                <pre className="p-2 rounded bg-slate-950 border border-slate-800 text-[10px] font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap break-all">
                                  {log.rawLog}
                                </pre>

                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => onSetSocVerdict(log.id, 'tp')}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                      userVerdict === 'tp'
                                        ? 'bg-rose-500/25 text-rose-200 border-rose-400'
                                        : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500'
                                    }`}
                                  >
                                    True Positive · Escalate
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onSetSocVerdict(log.id, 'fp')}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                                      userVerdict === 'fp'
                                        ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400'
                                        : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500'
                                    }`}
                                  >
                                    False Positive · Tune
                                  </button>
                                </div>

                                {userVerdict && (
                                  <div
                                    className={`p-2 rounded-lg text-[11px] border ${
                                      isCorrect
                                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                                        : 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                                    }`}
                                  >
                                    <strong>{isCorrect ? 'Accurate Triage:' : 'Review Triage:'}</strong>{' '}
                                    {log.triageRationale}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {p.id === 'p4' && (
                      <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-rose-400" aria-hidden="true" />
                            <div>
                              <div className="font-bold text-white">
                                Interactive Dataset: CISA KEV Triage Drill (Catalog v{CISA_KEV_CATALOG_VERSION})
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Practice prioritizing real-world Known Exploited Vulnerabilities by
                                ransomware risk and due date.
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-rose-300">
                            {kevDoneCount} / {CISA_KEV_SAMPLE.length} Triaged
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            aria-label="Filter CISA KEV entries"
                            value={kevSearch}
                            onChange={(e) => setKevSearch(e.target.value)}
                            placeholder="Filter CVE, vendor, or product..."
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setKevFilter((f) => (f === 'all' ? 'ransomware' : 'all'))
                            }
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                              kevFilter === 'ransomware'
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                : 'bg-slate-900 text-slate-300 border-slate-700'
                            }`}
                          >
                            {kevFilter === 'ransomware' ? 'Ransomware Known Only' : 'Show All 12'}
                          </button>
                        </div>

                        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                          {filteredKev.map((k) => {
                            const triaged = !!kevTriaged[k.cveID];
                            const isRansom = k.knownRansomwareCampaignUse === 'Known';
                            return (
                              <label
                                key={k.cveID}
                                className={`block p-3 rounded-lg border cursor-pointer transition ${
                                  triaged
                                    ? 'bg-emerald-950/20 border-emerald-500/40'
                                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={triaged}
                                      onChange={() => onToggleKevTriaged(k.cveID)}
                                      className="accent-emerald-500 w-3.5 h-3.5 rounded"
                                    />
                                    <span className="font-mono font-bold text-cyan-300">
                                      {k.cveID}
                                    </span>
                                    <span className="font-semibold text-white">
                                      {k.vendorProject} {k.product}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                        isRansom
                                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                          : 'bg-slate-800 text-slate-300'
                                      }`}
                                    >
                                      Ransomware: {k.knownRansomwareCampaignUse}
                                    </span>
                                    <span className="text-[10px] text-amber-300">
                                      Due: {k.dueDate}
                                    </span>
                                  </div>
                                </div>
                                <p className="text-[11px] text-slate-300 mt-1.5">
                                  {k.shortDescription}
                                </p>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {p.id === 'p5' && (
                      <div className="p-4 rounded-xl bg-slate-950 border border-cyan-500/30 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <ClipboardCheck className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                            <div>
                              <div className="font-bold text-white">
                                Interactive Dataset: NIST SP 800-171 Rev 3 Control Mapping
                              </div>
                              <div className="text-[11px] text-slate-400">
                                Map official SP 800-171 Rev 3 controls to your fictional SSP &amp;
                                Projects 1–4 evidence.
                              </div>
                            </div>
                          </div>
                          <span className="text-[11px] font-bold text-cyan-300">
                            {nistDoneCount} / {NIST_800_171_CONTROLS.length} Mapped
                          </span>
                        </div>

                        <div>
                          <label htmlFor="nist-family-filter" className="sr-only">
                            Filter NIST 800-171 family
                          </label>
                          <select
                            id="nist-family-filter"
                            value={nistFilter}
                            onChange={(e) => setNistFilter(e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                          >
                            <option value="all">
                              All Control Families ({NIST_800_171_CONTROLS.length})
                            </option>
                            {nistFamilies.map((fam) => (
                              <option key={fam} value={fam}>
                                {fam}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                          {filteredNist.map((ctrl) => {
                            const mapped = !!nistChecks[ctrl.id];
                            return (
                              <label
                                key={ctrl.id}
                                className={`block p-3 rounded-lg border cursor-pointer transition ${
                                  mapped
                                    ? 'bg-emerald-950/20 border-emerald-500/40'
                                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                                }`}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="checkbox"
                                      checked={mapped}
                                      onChange={() => onToggleNistControl(ctrl.id)}
                                      className="accent-emerald-500 w-3.5 h-3.5 rounded"
                                    />
                                    <span className="font-mono font-bold text-emerald-300">
                                      {ctrl.id}
                                    </span>
                                    <span className="font-semibold text-white">{ctrl.title}</span>
                                  </div>
                                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/15 text-indigo-300">
                                    {ctrl.mappedProject}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-300 mt-1.5">
                                  {ctrl.statement}
                                </p>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200">
                      <div className="font-bold text-amber-300 mb-1">
                        5. Independent Challenge (Unassisted)
                      </div>
                      <p className="leading-relaxed">{p.challenge}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                        <div className="font-bold text-emerald-400 mb-1">6. Validation</div>
                        <p className="text-slate-300 leading-relaxed">{p.validation}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                        <div className="font-bold text-rose-400 mb-1">7. Troubleshooting</div>
                        <pre className="text-[11px] font-sans whitespace-pre-wrap text-slate-300 leading-relaxed">
                          {p.troubleshooting}
                        </pre>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                      <div className="font-bold text-cyan-300 mb-1">
                        8. Evidence (Portfolio Artifacts)
                      </div>
                      <p className="text-slate-300 leading-relaxed">{p.evidence}</p>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1.5">
                      <label htmlFor={`refl-${p.id}`} className="block font-bold text-indigo-300">
                        9. Learner Reflection ({p.reflectionPrompt})
                      </label>
                      <textarea
                        id={`refl-${p.id}`}
                        value={reflVal}
                        onChange={(e) => onSaveReflection(p.id, e.target.value)}
                        rows={2}
                        placeholder="Record what worked, what broke, and how you fixed it..."
                        className="w-full p-2.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-900 border border-indigo-500/30 rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">
              Academy Pilot Launch Tracker (5–10 Learners · Project 1)
            </h3>
            <p className="text-xs text-slate-400">
              Validate that learners can independently build, troubleshoot, and explain Project 1
              before scaling.
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-300">
            {pilotDone} / {PILOT_STEPS.length} Steps
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PILOT_STEPS.map((s) => {
            const checked = !!pilotChecks[s.id];
            return (
              <label
                key={s.id}
                className={`flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border ${
                  checked ? 'border-indigo-500/40' : 'border-slate-800'
                } cursor-pointer text-xs`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onTogglePilotStep(s.id)}
                  className="mt-0.5 accent-indigo-500 w-3.5 h-3.5 rounded"
                />
                <div>
                  <div
                    className={`font-bold ${
                      checked ? 'text-indigo-300 line-through' : 'text-white'
                    }`}
                  >
                    {s.title}
                  </div>
                  <div className="text-slate-400 mt-0.5">{s.desc}</div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Landmark className="w-4 h-4 text-amber-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-white">
            Defense Contracting &amp; Clearance Landscape
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-6 overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800 rounded-xl overflow-hidden">
              <thead className="bg-slate-950 text-slate-300">
                <tr>
                  <th className="p-3 border-b border-slate-800">Item</th>
                  <th className="p-3 border-b border-slate-800">What It Means</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-3 font-semibold text-emerald-300">Security+ (SY0-801)</td>
                  <td className="p-3">Professional cybersecurity certification (baseline credential).</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-cyan-300">Personnel Clearance (PCL)</td>
                  <td className="p-3">
                    Individual eligibility to access classified info (requires employer/sponsor
                    initiation).
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-amber-300">Facility Clearance (FCL)</td>
                  <td className="p-3">
                    Company eligibility for classified work; DCSA requires sponsorship from a GCA or
                    cleared contractor.
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="text-[11px] text-amber-200/90 mt-2.5 bg-amber-500/10 border border-amber-500/25 rounded-lg p-2.5">
              <strong>Key DCSA Rule:</strong> Neither individuals nor CJNF can self-apply for
              PCL/FCL. Target unclassified &amp; FCI/CUI work first before pursuing sponsored
              classified opportunities.
            </p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-emerald-500/30">
              <div className="text-[11px] font-bold text-emerald-400">FIRST TARGET</div>
              <div className="font-bold text-white mt-1">Unclassified Gov Contracting</div>
              <p className="text-slate-400 mt-1">
                Software dev, automation, integrations, IT support, and unclassified services.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-cyan-500/30">
              <div className="text-[11px] font-bold text-cyan-400">SECOND TARGET</div>
              <div className="font-bold text-white mt-1">FCI / CUI Contracting</div>
              <p className="text-slate-400 mt-1">
                Federal Contract Info &amp; Controlled Unclassified Info with NIST SP 800-171
                safeguarding.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-700">
              <div className="text-[11px] font-bold text-slate-400">THIRD TARGET</div>
              <div className="font-bold text-white mt-1">Classified Contracting</div>
              <p className="text-slate-400 mt-1">
                Requires sponsored PCL and FCL via a government activity or cleared prime
                contractor.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <h3 className="text-sm font-bold text-white">
            Low-Cost / Open-Source Lab Stack &amp; Official References
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Virtualization:</span>{' '}
              <strong className="text-white">VirtualBox or Proxmox</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Firewall:</span>{' '}
              <strong className="text-white">OPNsense / pfSense</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">SIEM / XDR:</span>{' '}
              <strong className="text-white">Wazuh</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Vuln Scanning:</span>{' '}
              <strong className="text-white">Greenbone / OpenVAS</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Identity:</span>{' '}
              <strong className="text-white">Samba AD / Win Server Eval</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Linux &amp; Audit:</span>{' '}
              <strong className="text-white">Ubuntu, Lynis, Wireshark</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Automation:</span>{' '}
              <strong className="text-white">Python, Bash, PowerShell</strong>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Compliance:</span>{' '}
              <strong className="text-white">NIST SP 800-171, Markdown</strong>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2 text-[11px]">
            <a
              href="https://www.comptia.org/en-us/certifications/security/v8/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
            >
              CompTIA SY0-801 V8 ↗
            </a>
            <a
              href="https://csrc.nist.gov/pubs/sp/800/171/r3/final"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
            >
              NIST SP 800-171 Rev 3 ↗
            </a>
            <a
              href="https://www.dcsa.mil/FCL/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
            >
              DCSA Facility Clearances ↗
            </a>
            <a
              href="https://dodcio.defense.gov/CMMC/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
            >
              CMMC Program ↗
            </a>
            <a
              href="https://apex.ohio.edu/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300"
            >
              Ohio APEX Accelerator ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">GitHub Portfolio Structure</h3>
            <button
              type="button"
              onClick={handleCopyRepoTree}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-200 border border-slate-700"
            >
              Copy Tree
            </button>
          </div>
          <pre className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
            {REPO_TREE}
          </pre>
        </div>
      </div>

      <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-5 sm:p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-white">
            CJNF Cybersecurity Development Plan Generator
          </h3>
          <p className="text-xs text-slate-400">
            Select your weekly bandwidth, primary goal, lab hardware, and scripting preference to
            generate your tailored roadmap.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label htmlFor="plan-hours" className="block text-slate-400 mb-1 font-medium">
              1. Weekly Study &amp; Lab Time
            </label>
            <select
              id="plan-hours"
              value={planHours}
              onChange={(e) => setPlanHours(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            >
              <option value="5">5 hours / week</option>
              <option value="10">10 hours / week</option>
              <option value="15">15 hours / week</option>
              <option value="20">20+ hours / week</option>
            </select>
          </div>
          <div>
            <label htmlFor="plan-goal" className="block text-slate-400 mb-1 font-medium">
              2. Primary Objective
            </label>
            <select
              id="plan-goal"
              value={planGoal}
              onChange={(e) => setPlanGoal(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            >
              <option value="dual">Security+ &amp; DoD Subcontracting</option>
              <option value="cert">Security+ Certification First</option>
              <option value="services">Build CJNF Services First</option>
            </select>
          </div>
          <div>
            <label htmlFor="plan-env" className="block text-slate-400 mb-1 font-medium">
              3. Lab Environment
            </label>
            <select
              id="plan-env"
              value={planEnv}
              onChange={(e) => setPlanEnv(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            >
              <option value="existing">Use my existing computer</option>
              <option value="upgrade">Add RAM / storage or equipment</option>
              <option value="cloud">Prefer cloud-based labs</option>
            </select>
          </div>
          <div>
            <label htmlFor="plan-script" className="block text-slate-400 mb-1 font-medium">
              4. Preferred Scripting
            </label>
            <select
              id="plan-script"
              value={planScript}
              onChange={(e) => setPlanScript(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
            >
              <option value="both">Both Python &amp; PowerShell</option>
              <option value="python">Python</option>
              <option value="powershell">PowerShell</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleBuildRoadmap}
            className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition"
          >
            Build My Development Roadmap
          </button>
        </div>

        {roadmap && (
          <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/40 space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-emerald-400 text-sm">
                Personalized CJNF Roadmap · ~{roadmap.weeks} Weeks ({roadmap.hrs} hrs/week)
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                Tier: {learningTier.toUpperCase()}
              </span>
            </div>
            <p className="text-slate-300">
              <strong>Execution Strategy:</strong> {roadmap.orderText}
            </p>
            <p className="text-slate-300">
              <strong>Lab Infrastructure:</strong> {roadmap.envText}
            </p>
            <p className="text-slate-300">
              <strong>Automation Stack:</strong> {roadmap.scriptText}
            </p>
            <p className="text-slate-400 pt-1">
              <strong>Next Step:</strong> Start with Project 1 (OPNsense + VLANs) alongside Domain
              1 &amp; 3 modules, then advance sequentially through Project 5.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
