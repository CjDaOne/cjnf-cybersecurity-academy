import type { Domain, LearningTierId, LearningTierInfo, PilotStep } from '../types/academy';

export const DOMAINS: Domain[] = [
  {
    "id": "D1",
    "num": "1.0",
    "name": "General Security Concepts",
    "weight": 16,
    "color": "#10b981",
    "projects": "Projects 1, 3, 5",
    "desc": "Security controls, CIA triad, Zero Trust, change management, and cryptography foundations."
  },
  {
    "id": "D2",
    "num": "2.0",
    "name": "Threats, Vulnerabilities, and Attacks",
    "weight": 24,
    "color": "#06b6d4",
    "projects": "Projects 2, 4",
    "desc": "Threat actors, 14 attack vectors, attack surfaces (incl. LLMs), IoCs, and Objective 2.6 AI risks."
  },
  {
    "id": "D3",
    "num": "3.0",
    "name": "Security Architecture",
    "weight": 19,
    "color": "#6366f1",
    "projects": "Projects 1, 3",
    "desc": "Cloud/hybrid/OT models, security zones, Zero Trust placement, data protection, and resilience."
  },
  {
    "id": "D4",
    "num": "4.0",
    "name": "Security Operations",
    "weight": 27,
    "color": "#f59e0b",
    "projects": "Projects 2, 3, 4",
    "desc": "Mitigating controls, asset & vulnerability management, SIEM/monitoring, IAM, SOAR/AI ops, and IR."
  },
  {
    "id": "D5",
    "num": "5.0",
    "name": "Security Program Management and Oversight",
    "weight": 14,
    "color": "#ec4899",
    "projects": "Project 5",
    "desc": "GRC artifacts, risk analysis, third-party risk, compliance, audits/pentesting, and awareness."
  }
];

export const LEARNING_TIERS: Record<LearningTierId, LearningTierInfo> = {
  "entry": {
    "label": "Entry Path (Free Tools · Minimal Hardware)",
    "banner": "Entry Path: Uses free tools (diagrams.net, single-VM Linux, Packet Tracer/cloud free tiers) on any 8GB RAM laptop ($0 cost) so beginners can master concepts without heavy virtualization."
  },
  "intermediate": {
    "label": "Intermediate Path (VirtualBox · Multi-Endpoint)",
    "banner": "Intermediate Path: Runs 2–3 VirtualBox VMs sequentially (16GB RAM recommended, $0 software) for OPNsense, Wazuh SIEM, Samba AD, and Greenbone labs."
  },
  "advanced": {
    "label": "Advanced Path (Proxmox · Scripting · Compliance Evidence)",
    "banner": "Advanced Path: Full multi-VLAN Proxmox/cloud lab with Python & PowerShell automation scripts and NIST SP 800-171 evidence packages."
  }
};

export const PILOT_STEPS: PilotStep[] = [
  {
    "id": "ps1",
    "title": "1. Recruit 5–10 pilot learners",
    "desc": "Target Security+ candidates, career changers, and IT support techs."
  },
  {
    "id": "ps2",
    "title": "2. Issue standardized Project 1 starter kit",
    "desc": "Give all pilot learners identical Entry/Intermediate setup instructions."
  },
  {
    "id": "ps3",
    "title": "3. Complete Project 1 (Secure Network Lab)",
    "desc": "Have learners build VLANs, firewall rules, DNS filtering, and VPN."
  },
  {
    "id": "ps4",
    "title": "4. Log friction & confusion points",
    "desc": "Record exact steps where learners get stuck or misconfigure rules."
  },
  {
    "id": "ps5",
    "title": "5. Verify independent demo & explanation",
    "desc": "Each learner must troubleshoot and explain their network without coaching."
  },
  {
    "id": "ps6",
    "title": "6. Refine instructions before scaling",
    "desc": "Update Project 1–5 guides based on real pilot outcomes."
  }
];
