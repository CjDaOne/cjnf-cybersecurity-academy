import type { StudyWeek, VideoChapter } from '../types/academy';

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    "time": "0:00:00",
    "sec": 0,
    "title": "Welcome & Course Intro",
    "domain": "Intro",
    "note": "Course overview, how Security+ fits into cybersecurity & AI governance careers."
  },
  {
    "time": "0:01:44",
    "sec": 104,
    "title": "5-Domain Exam Blueprint Overview",
    "domain": "Overview",
    "note": "Walkthrough of the 5 Security+ domains and how Domain 1 underpins everything."
  },
  {
    "time": "0:28:06",
    "sec": 1686,
    "title": "Domain 1: General Security Concepts",
    "domain": "D1 (16% in V8)",
    "note": "NIST CSF 2.0, CIA Triad, Zero Trust, Control Categories/Types, Change Mgmt, Cryptography & PKI."
  },
  {
    "time": "8:38:05",
    "sec": 31085,
    "title": "Domain 2: Threats & Vulnerabilities",
    "domain": "D2 (24% in V8)",
    "note": "Threat actors, vectors, malware, social engineering. Pair with Module 2.6 here for new V8 AI risks!"
  },
  {
    "time": "14:23:38",
    "sec": 51818,
    "title": "Domain 3: Security Architecture",
    "domain": "D3 (19% in V8)",
    "note": "Cloud shared responsibility, VPNs (full vs split), IPsec, data protection, resilience & backups."
  },
  {
    "time": "19:00:04",
    "sec": 68404,
    "title": "Domain 4: Security Operations",
    "domain": "D4 (27% in V8)",
    "note": "OSINT, monitoring, IAM, vulnerability mgmt, hardening, automation & incident response."
  },
  {
    "time": "20:36:50",
    "sec": 74210,
    "title": "Domain 5: Program Management & Oversight",
    "domain": "D5 (14% in V8)",
    "note": "GRC policies, risk math, third-party risk, compliance, audits & security awareness."
  }
];

export const STUDY_PLAN: StudyWeek[] = [
  {
    "id": "w1",
    "title": "Week 1: Domain 1 (16%) + Project 1 (Secure Network Lab)",
    "desc": "Watch Video 0:28:06–8:38:05, master Obj 1.1–1.3, and build OPNsense VLANs + VPN."
  },
  {
    "id": "w2",
    "title": "Week 2: Domain 2 (24%) + New AI Obj 2.6 + Project 2 Start",
    "desc": "Watch Video 8:38:05–14:23:38, master Obj 2.1–2.6, and deploy Wazuh SIEM + endpoints."
  },
  {
    "id": "w3",
    "title": "Week 3: Domain 3 (19%) + Project 3 (IAM & AD Lab)",
    "desc": "Watch Video 14:23:38–19:00:04, master Obj 3.1–3.4, and automate Samba AD onboarding/offboarding."
  },
  {
    "id": "w4",
    "title": "Week 4: Domain 4 (27%) + Project 4 (Vuln Mgmt & Hardening)",
    "desc": "Watch Video 19:00:04–20:36:50, master Obj 4.1–4.8, and run Greenbone/OpenVAS + patching."
  },
  {
    "id": "w5",
    "title": "Week 5: Domain 5 (14%) + Project 5 (NIST 800-171 DoD Lab)",
    "desc": "Watch Video 20:36:50–End, master Obj 5.1–5.6, and draft mock SSP, POA&M & Risk Register."
  },
  {
    "id": "w6",
    "title": "Week 6: Full Mock Exams + GitHub Portfolio Polish",
    "desc": "Score 80%+ (750+ scaled) on Full Mock Exam and publish cjnf-cybersecurity-lab README."
  }
];
