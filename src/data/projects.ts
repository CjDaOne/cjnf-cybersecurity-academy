import type { CjnfProject } from '../types/academy';

export const CJNF_PROJECTS: CjnfProject[] = [
  {
    "id": "p1",
    "num": "PROJECT 1",
    "title": "Secure Enterprise Network Lab",
    "subtitle": "Foundation Project · Infrastructure Security",
    "domains": "Maps to SY0-801 Domains 1.0 & 3.0",
    "concepts": "CIA triad, network segmentation (VLANs), Zero Trust boundaries, least privilege firewall rules, DNS filtering, and encrypted remote access (VPN).",
    "prereqs": {
      "entry": "8GB RAM PC, diagrams.net (free), 1 lightweight Linux/OPNsense VM or network simulator. Cost: $0.",
      "intermediate": "16GB RAM host, VirtualBox, OPNsense ISO, 2 small VMs (Ubuntu Client + Server). Cost: $0.",
      "advanced": "Proxmox VE host or cloud VPC, OPNsense, 3+ VLANs, WireGuard/IPsec, automated rule backup. Cost: $0–$20/mo."
    },
    "arch": "Internet (WAN) ──► [OPNsense Firewall / VPN] ──┬── VLAN 10: Users (Restricted)\n                                                 ├── VLAN 20: Servers / DMZ\n                                                 └── VLAN 30: Management (Admin Only)",
    "tasks": [
      "Deploy firewall using OPNsense or pfSense with WAN/LAN/OPT interfaces",
      "Create separate VLANs for Users (10), Servers (20), and Management (30)",
      "Configure DNS filtering (Unbound/blocklists) and inter-VLAN deny-by-default rules",
      "Configure WireGuard or OpenVPN for secure remote administration",
      "Draw architecture diagram and document every firewall rule"
    ],
    "challenge": "Independent Challenge (No Solution Provided): Block all direct traffic from VLAN 10 (Users) to VLAN 30 (Management), EXCEPT allow SSH (TCP 22) from a single designated Admin Jump Host IP, and log every blocked attempt.",
    "validation": "Run `ping` and `nc -zv <mgmt_ip> 22` from a User VLAN host (must fail/drop) and from the Jump Host (must succeed). Inspect OPNsense Firewall > Log Files > Live View.",
    "troubleshooting": "• Can't reach internet from VLAN: Check Outbound NAT & DNS resolver ACLs.\n• Locked out of WebGUI: Verify Management VLAN anti-lockout rule or console shell.",
    "evidence": "Architecture diagram PNG, sanitized firewall rule export (no secrets), threat model markdown, and test validation screenshots.",
    "reflectionPrompt": "What worked, what failed during testing, and how would you explain your VLAN & VPN design to a hiring manager?"
  },
  {
    "id": "p2",
    "num": "PROJECT 2",
    "title": "Security Operations Center (SOC) Mini-Lab",
    "subtitle": "Detection & Response · Security Operations (27%)",
    "domains": "Maps to SY0-801 Domains 2.0 & 4.0",
    "concepts": "SIEM log aggregation, Indicators of Compromise (IoCs), alert tuning, Living-off-the-Land detection, and Incident Response playbooks.",
    "prereqs": {
      "entry": "8GB RAM PC, Wazuh OVA/Docker single-node or free Wazuh trial + 1 Linux endpoint. Cost: $0.",
      "intermediate": "16GB RAM host, Wazuh Manager + Linux & Windows 10/11 evaluation endpoints. Cost: $0.",
      "advanced": "Dedicated Wazuh cluster + Sysmon + custom Sigma/Wazuh XML rules + Python alert enrichment. Cost: $0."
    },
    "arch": "[Windows + Linux Endpoints (Wazuh Agent + Sysmon)] ──(TCP 1514/1515)──► [Wazuh SIEM & Dashboard] ──► [IR Playbooks]",
    "tasks": [
      "Deploy Wazuh SIEM manager and dashboard",
      "Enroll Linux and Windows endpoints with centralized log collection",
      "Configure failed login (brute-force/spraying) and suspicious process rules",
      "Run authorized isolated simulations (failed SSH/RDP logins, encoded PowerShell)",
      "Document alert tuning and an Incident Response playbook"
    ],
    "challenge": "Independent Challenge: Write a custom Wazuh detection rule that triggers a High-Severity alert whenever `powershell.exe` is launched with `-EncodedCommand` or `-enc` by any non-admin user.",
    "validation": "Execute a benign test command (`powershell -EncodedCommand ZQBjAGgAbwAgACIAaABlAGwAbABvACIA`) on your lab VM and verify the alert fires in Wazuh within 60 seconds.",
    "troubleshooting": "• Agent shows Disconnected: Verify TCP 1514/1515 firewall rules and agent key registration.\n• No Windows process logs: Enable Audit Process Creation (Event ID 4688) or Sysmon.",
    "evidence": "Custom detection rule XML/YAML, sample JSON event log, simulated incident report, and documented IR procedure.",
    "reflectionPrompt": "Which alerts produced false positives, how did you tune them, and what is your containment step order?"
  },
  {
    "id": "p3",
    "num": "PROJECT 3",
    "title": "Identity and Access Management (IAM)",
    "subtitle": "Enterprise Identity Security",
    "domains": "Maps to SY0-801 Domains 1.0, 3.0 & 4.0",
    "concepts": "AAA, RBAC, MFA, password policies, administrative tiering, automated provisioning/offboarding, and periodic access reviews.",
    "prereqs": {
      "entry": "Samba AD in a single Ubuntu VM or FreeIPA container + CSV-driven onboarding script. Cost: $0.",
      "intermediate": "Windows Server Evaluation (180-day free) or Samba AD + 1 client VM + PowerShell/Python. Cost: $0.",
      "advanced": "Multi-OU AD + gMSA service accounts + MFA integration + automated access review reports. Cost: $0."
    },
    "arch": "[HR CSV Input] ──► [Provisioning Script] ──► [Samba AD / Active Directory (IT, Ops, Finance, Mgmt OUs)] ──► [Access Review Audit]",
    "tasks": [
      "Deploy Active Directory or Samba AD with IT, Operations, Finance, and Management OUs",
      "Configure RBAC security groups, password complexity/lockout policies, and MFA",
      "Separate standard user accounts from privileged admin accounts",
      "Build onboarding and offboarding automation scripts (disable + revoke groups)",
      "Perform and document a periodic access review"
    ],
    "challenge": "Independent Challenge: Simulate an employee transferring from Finance to IT (privilege creep scenario). Write an audit script that flags any user belonging to groups across two different departments.",
    "validation": "Run your onboarding script with a 5-user CSV, verify OU/group membership (`Get-ADUser` or `samba-tool user list`), then run your offboarding script and confirm login is blocked.",
    "troubleshooting": "• AD join fails: Point client DNS directly to the Domain Controller IP, not public DNS.\n• Script permission denied: Run elevated or verify delegated OU permissions.",
    "evidence": "Identity architecture diagram, RBAC access control matrix, sanitized provisioning/audit scripts, and access review report.",
    "reflectionPrompt": "How does your offboarding automation prevent orphaned accounts and privilege creep?"
  },
  {
    "id": "p4",
    "num": "PROJECT 4",
    "title": "Vulnerability Management and Hardening",
    "subtitle": "Security Assessment",
    "domains": "Maps to SY0-801 Domains 2.0 & 4.0",
    "concepts": "Credentialed vs. non-credentialed scanning, CVE identification, CVSS risk prioritization, system hardening baselines, and remediation verification.",
    "prereqs": {
      "entry": "Ubuntu VM + Lynis local security auditing + Nmap baseline port scan. Cost: $0.",
      "intermediate": "Greenbone/OpenVAS (Docker) or Nessus Essentials (free up to 16 IPs) + 1–2 intentionally vulnerable lab VMs. Cost: $0.",
      "advanced": "Automated Greenbone scans + Ansible/Bash/PowerShell hardening playbooks + executive risk delta report. Cost: $0."
    },
    "arch": "[Greenbone / Nessus Scanner] ──(Credentialed Scan)──► [Vulnerable Lab Targets] ──► [CVSS Triage] ──► [Patch & Re-Scan]",
    "tasks": [
      "Deploy Greenbone/OpenVAS or Nessus Essentials (scan your own lab VMs only)",
      "Run baseline hardening checks (e.g., Lynis) and an initial credentialed scan",
      "Identify CVEs and prioritize remediation using CVSS + asset criticality",
      "Apply patches, disable insecure services/protocols, and re-scan to verify"
    ],
    "challenge": "Independent Challenge: Compare a non-credentialed scan vs. a credentialed scan on the same lab VM. Document at least 3 vulnerabilities that only appeared once credentials were supplied.",
    "validation": "Export before-and-after scan PDFs/CSVs showing measurable reduction in High/Critical CVEs and improved Lynis hardening index score.",
    "troubleshooting": "• Empty scan results: Verify target is reachable and feed/NVT database finished syncing.\n• Credentialed scan fails: Confirm SSH/WinRM is enabled for the scanner IP.",
    "evidence": "Initial assessment report, CVSS remediation plan, before-and-after scan comparison, and 1-page executive risk summary.",
    "reflectionPrompt": "Why are credentialed scans essential, and how did you decide which vulnerabilities to patch first?"
  },
  {
    "id": "p5",
    "num": "PROJECT 5",
    "title": "DoD Contractor Security & Compliance Readiness Lab",
    "subtitle": "CJNF Business Differentiator · GRC & Automation",
    "domains": "Maps to SY0-801 Domains 1.0 & 5.0",
    "concepts": "NIST SP 800-171 control families, System Security Plan (SSP), Plan of Action & Milestones (POA&M), risk registers, and auditable evidence traceability.",
    "prereqs": {
      "entry": "Markdown editor, spreadsheet tool, NIST SP 800-171 Rev 3 PDF, fictional company profile. Cost: $0.",
      "intermediate": "GitHub repo + Python/Markdown evidence tracker mapping Projects 1–4 outputs to 800-171 controls. Cost: $0.",
      "advanced": "Automated Python compliance CLI generating SSP/POA&M status reports from JSON/YAML control files. Cost: $0."
    },
    "arch": "[Fictional FCI/CUI Scope] ──► [NIST SP 800-171 Assessment] ──► [SSP + POA&M + Risk Register] ──► [Traceable Evidence Repo]",
    "tasks": [
      "Define a fictional contractor environment (never place real CUI in a home lab)",
      "Assess 15+ NIST SP 800-171 controls mapped back to Projects 1–4",
      "Draft a System Security Plan (SSP) and Plan of Action & Milestones (POA&M)",
      "Create an asset inventory, access control policy, IR plan, and risk register"
    ],
    "challenge": "Independent Challenge: Identify 3 gaps in your fictional contractor environment (e.g., missing MFA or unencrypted backups), write formal POA&M entries with milestones/owners, and link compensating controls.",
    "validation": "Cross-check every \"Implemented\" control in your SSP against a concrete evidence file (screenshot, config, or script) in your repository.",
    "troubleshooting": "• Scope creep: Clearly separate fictional FCI/CUI systems from out-of-scope systems.\n• Generic policies: Tie every policy statement to a verifiable technical control.",
    "evidence": "Mock SSP, POA&M spreadsheet/markdown, risk register, policy templates, and evidence traceability matrix. (Educational simulation only—not a CMMC certification.)",
    "reflectionPrompt": "How could CJNF Solutions turn this evidence-tracking workflow into a repeatable service for small contractors?"
  }
];
