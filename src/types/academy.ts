export type ViewId =
  | 'dashboard'
  | 'modules'
  | 'cjnf'
  | 'pbqs'
  | 'flashcards'
  | 'exam'
  | 'video';

export type DomainId = 'D1' | 'D2' | 'D3' | 'D4' | 'D5';
export type LearningTierId = 'entry' | 'intermediate' | 'advanced';

export interface Domain {
  id: DomainId;
  num: string;
  name: string;
  weight: number;
  color: string;
  projects: string;
  desc: string;
}

export interface LearningTierInfo {
  label: string;
  banner: string;
}

export interface PilotStep {
  id: string;
  title: string;
  desc: string;
}

export interface CjnfProject {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  domains: string;
  concepts: string;
  prereqs: Record<LearningTierId, string>;
  arch: string;
  tasks: string[];
  challenge: string;
  validation: string;
  troubleshooting: string;
  evidence: string;
  reflectionPrompt: string;
}

export interface ObjectiveCheck {
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface Objective {
  id: string;
  domain: DomainId;
  title: string;
  badges: string[];
  summary: string;
  keyPoints: string[];
  examTip: string;
  check: ObjectiveCheck;
}

export interface PbqRow {
  scenario: string;
  riskOpts: string[];
  riskAns: string;
  ctrlOpts: string[];
  ctrlAns: string;
}

export interface PbqLab {
  id: string;
  title: string;
  desc: string;
  logSnippet?: string;
  rows: PbqRow[];
}

export interface Flashcard {
  term: string;
  domain: DomainId;
  v8: boolean;
  def: string;
  tip: string;
}

export interface ExamQuestion {
  d: DomainId;
  obj: string;
  v8: boolean;
  q: string;
  opts: string[];
  ans: number;
  exp: string;
}

export interface VideoChapter {
  time: string;
  sec: number;
  title: string;
  domain: string;
  note: string;
}

export interface StudyWeek {
  id: string;
  title: string;
  desc: string;
}

export interface CisaKevEntry {
  cveID: string;
  vendorProject: string;
  product: string;
  vulnerabilityName: string;
  dateAdded: string;
  dueDate: string;
  knownRansomwareCampaignUse: string;
  shortDescription: string;
  requiredAction: string;
}

export interface NistControl {
  id: string;
  family: string;
  title: string;
  statement: string;
  mappedProject: string;
}

export type SocLogSource = 'Wazuh / Sysmon' | 'Linux Auth / SSH' | 'Firewall / NetFlow';
export type SocLogSeverity = 'Critical' | 'High' | 'Medium' | 'Low';
export type SocVerdict = 'tp' | 'fp';

export interface SocLogEntry {
  id: string;
  timestamp: string;
  source: SocLogSource;
  eventId: string;
  severity: SocLogSeverity;
  host: string;
  user: string;
  srcIp: string;
  destIp?: string;
  mitreId: string;
  mitreTactic: string;
  summary: string;
  rawLog: string;
  expectedVerdict: SocVerdict;
  triageRationale: string;
}

export interface PersistedAcademyState {
  mastered: Record<string, boolean>;
  knownCards: Record<string, boolean>;
  studyChecks: Record<string, boolean>;
  projTasks: Record<string, boolean>;
  projDone: Record<string, boolean>;
  projReflections: Record<string, string>;
  pilotChecks: Record<string, boolean>;
  kevTriaged: Record<string, boolean>;
  nistChecks: Record<string, boolean>;
  socVerdicts: Record<string, SocVerdict>;
  learningTier: LearningTierId;
  bestScore: number | null;
}

export type ExamMode = 'sprint' | 'full' | 'ai' | DomainId;
