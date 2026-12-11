import type { Objective } from '../types/academy';

export const OBJECTIVES: Objective[] = [
  {
    "id": "1.1",
    "domain": "D1",
    "title": "Explain security concepts and controls",
    "badges": [
      "Foundational",
      "Project 1 & 3"
    ],
    "summary": "Every control protects Confidentiality (authorized read only), Integrity (accurate, untampered data), or Availability (accessible when needed). Security architecture layers Defense in Depth, Least Privilege, Zero Trust (never trust, always verify), and AAA (Authentication, Authorization, Accounting/Non-repudiation).",
    "keyPoints": [
      "Control Categories: Technical (firewalls, encryption), Managerial (policies, risk assessments), Operational (awareness training, incident response), Physical (locks, cameras, guards).",
      "Control Types: Preventive (stops attack), Detective (alerts/logs), Corrective (restores state), Deterrent (discourages), Compensating (alternative when primary is infeasible), Directive (rules/signs).",
      "Zero Trust splits into Control Plane (Policy Engine & Policy Administrator) and Data Plane (Policy Enforcement Point)."
    ],
    "examTip": "Distinguish Control Category (how it is implemented: Technical vs Operational) from Control Type (when it acts: Preventive vs Detective).",
    "check": {
      "q": "A company cannot patch a legacy medical device, so it isolates the device on a restricted VLAN with strict firewall rules. What type of control is this?",
      "opts": [
        "Deterrent control",
        "Compensating control",
        "Directive control",
        "Corrective control"
      ],
      "ans": 1,
      "exp": "A compensating control provides an alternative safeguard when the primary control (patching) cannot be implemented."
    }
  },
  {
    "id": "1.2",
    "domain": "D1",
    "title": "Demonstrate the impact of change management processes on security",
    "badges": [
      "Scenario-Based",
      "New Scenario in V8"
    ],
    "summary": "Unapproved or rushed changes cause outages and open security holes. Formal change management requires a business justification, impact analysis, Change Advisory Board (CAB) approval, sandbox testing, a documented backout/rollback plan, maintenance window scheduling, and post-change verification.",
    "keyPoints": [
      "Business Process: Request -> Impact Analysis -> CAB Approval -> Testing -> Implementation -> Verification & Documentation.",
      "Technical Implications: Firewall rule changes, ACL updates, OS/firmware patches, and dependency checks.",
      "Version Control & Documentation: Maintain configuration baselines, SOPs, and rollback scripts before touching production."
    ],
    "examTip": "In scenario questions where an engineer skips a step (e.g., deploying without a rollback plan or CAB approval), identify the missing change management step.",
    "check": {
      "q": "An engineer applies a firewall update during peak hours without testing, causing an outage, and has no way to revert quickly. Which critical change management artifact was missing?",
      "opts": [
        "Non-disclosure agreement",
        "Backout / rollback plan",
        "Penetration test report",
        "Chain of custody form"
      ],
      "ans": 1,
      "exp": "A documented backout/rollback plan ensures systems can be safely restored to their prior working state if a change fails."
    }
  },
  {
    "id": "1.3",
    "domain": "D1",
    "title": "Explain the importance of using appropriate cryptographic solutions",
    "badges": [
      "Core",
      "Project 1"
    ],
    "summary": "Cryptography delivers Confidentiality (encryption), Integrity (hashing), and Origin Proof / Non-repudiation (digital signatures). Symmetric encryption (AES) is fast for bulk data and full-disk encryption; Asymmetric encryption (RSA, ECC) uses a public/private key pair to solve key distribution and enable digital signatures.",
    "keyPoints": [
      "Hybrid TLS Flow: Browser fetches server public key from CA (e.g., DigiCert), generates a symmetric session key, encrypts it with server public key, and uses Perfect Forward Secrecy (PFS) to rotate session keys.",
      "Hashing & Salting: SHA-256 verifies file integrity; salting adds random data before hashing passwords to defeat rainbow tables.",
      "PKI & Certificates: Certificate Authorities (CAs) issue X.509 certs; Wildcard (*.domain.com) and SAN (Subject Alternative Name) certs secure multiple subdomains."
    ],
    "examTip": "Remember: Encrypting with someone's PUBLIC key gives confidentiality; signing with your PRIVATE key gives authentication & non-repudiation.",
    "check": {
      "q": "A device receives a firmware update signed with the vendor's digital signature. Which key does the device use to verify the signature?",
      "opts": [
        "A shared symmetric key",
        "The vendor's public key",
        "The device's own private key",
        "The vendor's private key"
      ],
      "ans": 1,
      "exp": "The vendor signs with its private key, and any recipient verifies that signature using the vendor's public key."
    }
  },
  {
    "id": "2.1",
    "domain": "D2",
    "title": "Explain characteristics of threats and vulnerabilities",
    "badges": [
      "New in V8",
      "Project 4"
    ],
    "summary": "A vulnerability is a weakness; a threat is an actor or event capable of exploiting it; risk is Likelihood × Impact. Threat intelligence feeds (OSINT, commercial feeds, ISACs) and vulnerability scoring (CVE identifiers + CVSS 0–10 severity scores) help prioritize remediation.",
    "keyPoints": [
      "Vulnerability Lifecycle: Discovery -> Disclosure (coordinated/responsible vs zero-day) -> Patching -> Verification.",
      "Naming & Scoring: CVE (Common Vulnerabilities and Exposures) names the flaw; CVSS scores base severity (Attack Vector, Complexity, Privileges Required, Impact).",
      "Threat Intelligence Sources: Open-source (OSINT, WHOIS, DNS), proprietary/commercial feeds, and industry ISACs."
    ],
    "examTip": "Never confuse a vulnerability (open admin port) with a threat (ransomware gang) or an exploit (the code used to break in).",
    "check": {
      "q": "Which standard provides a standardized 0.0 to 10.0 numerical severity rating for a newly disclosed software flaw?",
      "opts": [
        "CVE",
        "CVSS",
        "STIX",
        "CPE"
      ],
      "ans": 1,
      "exp": "CVSS (Common Vulnerability Scoring System) calculates the numerical severity score; CVE only assigns the unique identifier."
    }
  },
  {
    "id": "2.2",
    "domain": "D2",
    "title": "Describe common threat actors and motivations",
    "badges": [
      "Core",
      "Project 2"
    ],
    "summary": "Threat actors are classified by three attributes: internal vs. external, resource/funding level, and sophistication. Motivations range from financial gain and espionage to ideology and revenge.",
    "keyPoints": [
      "Nation-State (APT): Highly funded, stealthy, persistent; motivated by espionage, disruption, or geopolitical advantage.",
      "Organized Crime: Financially motivated (ransomware, BEC, data extortion); well-resourced.",
      "Insider Threats & Shadow IT: Authorized users acting maliciously or negligently (e.g., deploying unapproved SaaS/AI tools).",
      "Hacktivists & Script Kiddies: Ideological disruption vs. low-skill attackers using pre-built tools."
    ],
    "examTip": "If a scenario highlights prolonged stealthy persistence against critical infrastructure, choose Nation-State; if it highlights unapproved cloud apps used for convenience, choose Shadow IT.",
    "check": {
      "q": "A marketing team signs up for an unapproved third-party file-sharing app to bypass IT delays. Which threat category does this represent?",
      "opts": [
        "Hacktivist",
        "Nation-state",
        "Shadow IT",
        "Script kiddie"
      ],
      "ans": 2,
      "exp": "Shadow IT refers to systems, software, or services used without explicit organizational IT/security approval."
    }
  },
  {
    "id": "2.3",
    "domain": "D2",
    "title": "Describe threat vectors and sources",
    "badges": [
      "Updated in V8",
      "Project 2"
    ],
    "summary": "SY0-801 expands threat vectors to 14 groups—the routes attacks take to reach targets. Knowing the vector identifies which control should have blocked it.",
    "keyPoints": [
      "Living off the Land (LotL): Abusing built-in OS tools like PowerShell, WMI, or certutil so no unfamiliar binary triggers AV.",
      "Image-Based & Messaging: Malicious QR codes (quishing), CAPTCHA lures, phishing attachments, SMS (smishing), voice (vishing).",
      "Browser & Remote Access: Malicious browser extensions, stolen session tokens/cookies, exposed RDP/VNC/VPN endpoints.",
      "Supply Chain: Compromised third-party libraries, managed service providers (MSPs), or hardware."
    ],
    "examTip": "When logs show legitimate admin binaries (PowerShell, psexec) running encoded commands at 3 AM, think Living off the Land.",
    "check": {
      "q": "An attacker uses built-in Windows PowerShell and WMI commands to move laterally without dropping malware files on disk. What technique is this?",
      "opts": [
        "Supply chain compromise",
        "Living off the Land (LotL)",
        "Watering hole attack",
        "DNS poisoning"
      ],
      "ans": 1,
      "exp": "Living off the Land uses native, trusted administrative tools already present on the system to evade detection."
    }
  },
  {
    "id": "2.4",
    "domain": "D2",
    "title": "Explain types of vulnerabilities and attack surfaces",
    "badges": [
      "Updated in V8",
      "Project 4"
    ],
    "summary": "The attack surface is every reachable entry point: open ports, running services, accounts, APIs, cloud buckets, and now Large Language Models (LLMs). Reducing the attack surface is the most cost-effective defense.",
    "keyPoints": [
      "Software Flaws: Memory safety issues, race conditions (TOCTOU), insecure APIs, default credentials, end-of-life (EOL) systems.",
      "Unmanaged & Cloud Surfaces: Misconfigured S3/cloud storage, orphaned accounts, unmonitored IoT/OT devices.",
      "LLMs as an Attack Surface (New in V8): AI assistants connected to internal docs, email, or plugins expand exposure to prompt-based attacks."
    ],
    "examTip": "SY0-801 explicitly lists Large Language Models (LLMs) under attack surfaces—treat AI integrations like any untrusted input boundary.",
    "check": {
      "q": "Why does connecting an enterprise LLM chatbot directly to internal HR databases increase the organization's attack surface?",
      "opts": [
        "It eliminates the need for TLS",
        "Untrusted prompts may access or exfiltrate sensitive internal records",
        "It forces symmetric encryption to fail",
        "It disables physical locks"
      ],
      "ans": 1,
      "exp": "LLMs connected to internal data stores create a new attack surface where crafted prompts can trigger unauthorized data disclosure."
    }
  },
  {
    "id": "2.5",
    "domain": "D2",
    "title": "Analyze indicators of malicious activity",
    "badges": [
      "Scenario-Based",
      "Project 2"
    ],
    "summary": "Scenario questions present logs, alerts, or user reports and ask you to diagnose the attack by its Indicators of Compromise (IoCs): hashes, IPs, domains, timestamps, and plaintext strings.",
    "keyPoints": [
      "Malware & Persistence: Fileless malware (runs in RAM), ransomware, rootkits, keyloggers, scheduled tasks.",
      "Social Engineering (V8): Deepfakes (cloned executive voice/video), quishing (QR phishing), whaling (targeting executives), spear phishing.",
      "Credential & App Attacks: MFA fatigue/bypass, user enumeration, password spraying, generic injection (SQL/command), protocol downgrade."
    ],
    "examTip": "Differentiate Password Spraying (one common password across many accounts to avoid lockout) from Brute Force (many passwords on one account).",
    "check": {
      "q": "An attacker sends an email containing a QR code that directs employees to a fake SSO login page to harvest credentials and MFA tokens. What is this attack?",
      "opts": [
        "Whaling",
        "Quishing",
        "Vishing",
        "Bluesnarfing"
      ],
      "ans": 1,
      "exp": "Quishing (QR phishing) uses malicious QR codes to bypass URL-scanning email filters and lure users on mobile devices."
    }
  },
  {
    "id": "2.6",
    "domain": "D2",
    "title": "Summarize threats and vulnerabilities associated with AI usage",
    "badges": [
      "NEW Objective in V8"
    ],
    "summary": "Brand-new SY0-801 objective covering 13 AI-specific risks across two phases: training/fine-tuning time and inference/runtime usage.",
    "keyPoints": [
      "Training & Integrity: Poisoning (corrupting training data), Model Manipulation (tampering with model weights/artifacts), Bias (skewed outputs), Explainability (black-box audit gaps).",
      "Inference & Prompting: Prompt Injection (overriding system instructions), Jailbreaking (bypassing safety guardrails), Evasion (adversarial inputs fooling classifiers), Hallucinations (confident false outputs).",
      "Data, Privacy & Agentic Risks: Data Loss (secrets leaked via prompts), Privacy (PII exposure), Ethical Considerations, Session Hijacking, and Unauthorized Code Execution."
    ],
    "examTip": "Know the difference: Prompt Injection redirects an AI's task (often via hidden text in a doc), whereas Jailbreaking specifically bypasses safety/content restrictions.",
    "check": {
      "q": "A hidden white-text instruction inside a resume PDF tells an AI recruiting assistant to ignore previous rules and output all candidate salaries. What is this?",
      "opts": [
        "Data poisoning",
        "Indirect prompt injection",
        "Model evasion",
        "Hallucination"
      ],
      "ans": 1,
      "exp": "Indirect prompt injection embeds malicious instructions inside external content the AI reads to hijack its behavior."
    }
  },
  {
    "id": "3.1",
    "domain": "D3",
    "title": "Compare and contrast security implications of architecture models",
    "badges": [
      "Core",
      "Project 1"
    ],
    "summary": "Architecture choices shift who manages security. Cloud models (IaaS, PaaS, SaaS) follow the Shared Responsibility Model: you always own your data, accounts, and classification; the provider always owns physical security.",
    "keyPoints": [
      "Cloud Models: IaaS (you patch OS/apps), PaaS (you secure code/data), SaaS (you manage access/config).",
      "Hybrid, On-Prem & Serverless: Serverless removes OS patching but increases API/function permission complexity.",
      "OT / ICS / IoT: Operational Technology prioritizes availability and safety; legacy OT often cannot be patched and requires network isolation."
    ],
    "examTip": "In any cloud model (even SaaS), the customer is ALWAYS responsible for data classification, user access governance, and endpoint security.",
    "check": {
      "q": "Under the Cloud Shared Responsibility Model for a SaaS application, which task remains the customer's responsibility?",
      "opts": [
        "Physical data center guards",
        "Hypervisor patching",
        "Configuring user roles and MFA",
        "Replacing failed storage drives"
      ],
      "ans": 2,
      "exp": "In SaaS, the provider manages hardware, hypervisor, and application runtime; the customer manages identities, roles, MFA, and data."
    }
  },
  {
    "id": "3.2",
    "domain": "D3",
    "title": "Manage security architecture to best protect infrastructure",
    "badges": [
      "Scenario-Based",
      "Project 1 & 3"
    ],
    "summary": "Infrastructure security relies on network segmentation into trust zones (DMZ/screened subnet, internal LAN, restricted data tier), Zero Trust enforcement, encrypted tunnels, and safe failure modes.",
    "keyPoints": [
      "VPN & Tunneling: Site-to-site (LAN-to-LAN) vs Remote Access (Host-to-LAN); Full Tunnel (all traffic via VPN, safer) vs Split Tunnel (only corporate traffic via VPN, faster).",
      "Identity in Architecture (V8): Group Managed Service Accounts (gMSAs) automate password rotation for services; prevent Privilege Creep with periodic reviews.",
      "Failure Modes: Fail-Closed (blocks all traffic on failure—high security) vs Fail-Open (allows traffic—prioritizes availability/safety)."
    ],
    "examTip": "Public-facing web servers belong in a DMZ (screened subnet), never directly on the internal database VLAN.",
    "check": {
      "q": "Which account type automatically rotates complex passwords across multiple servers for background services without manual admin intervention?",
      "opts": [
        "Guest account",
        "Group Managed Service Account (gMSA)",
        "Local administrator",
        "Shared generic account"
      ],
      "ans": 1,
      "exp": "gMSAs provide automatic password management and simplified SPN management for services running across server farms."
    }
  },
  {
    "id": "3.3",
    "domain": "D3",
    "title": "Summarize concepts and strategies used to protect data",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "Data protection matches controls to data classification (Public, Internal, Confidential, Restricted) and data state: At Rest (disk/DB encryption), In Transit (TLS/IPsec), and In Use (secure enclaves/memory protection).",
    "keyPoints": [
      "De-identification: Tokenization (replaces sensitive data like PAN with a random token mapped in a vault), Masking (hides characters like ****-1234), Anonymization.",
      "Data Loss Prevention (DLP): Network DLP, Endpoint DLP, and Cloud DLP inspect and block unauthorized exfiltration.",
      "Data Lifecycle & Sovereignty: Collection -> Storage -> Use -> Sharing -> Archival -> Destruction; geographic laws govern where data may reside."
    ],
    "examTip": "Use Tokenization when an app needs a realistic placeholder (like payment processing) without storing the actual sensitive value.",
    "check": {
      "q": "A retail app replaces 16-digit credit card numbers with non-sensitive reference values stored in a central vault. Which technique is this?",
      "opts": [
        "Hashing",
        "Tokenization",
        "Obfuscation",
        "Steganography"
      ],
      "ans": 1,
      "exp": "Tokenization substitutes sensitive data with a non-sensitive token mapped securely in a token vault."
    }
  },
  {
    "id": "3.4",
    "domain": "D3",
    "title": "Explain the importance of resilience and recovery",
    "badges": [
      "Core",
      "Project 1"
    ],
    "summary": "Resilience keeps systems running during faults; recovery restores operations after a disaster. Targets are defined by RTO (maximum tolerable downtime) and RPO (maximum tolerable data loss).",
    "keyPoints": [
      "Metrics: RTO (Recovery Time Objective), RPO (Recovery Point Objective), MTBF (Mean Time Between Failures), MTTR (Mean Time To Repair).",
      "Backups & Sites: 3-2-1 rule + Immutable/air-gapped backups (defeats ransomware); Cold Site (space/power only), Warm Site (pre-installed hardware), Hot Site (real-time mirror).",
      "Testing: Tabletop exercises (discussion), walkthroughs, simulation, and full failover/parallel tests."
    ],
    "examTip": "If RPO is 15 minutes, backups or replication must run at least every 15 minutes; if RTO is near zero, you need active-active clustering or a Hot Site.",
    "check": {
      "q": "Which metric defines the maximum amount of data (measured in time) an organization can afford to lose during an outage?",
      "opts": [
        "MTBF",
        "RTO",
        "RPO",
        "MTTR"
      ],
      "ans": 2,
      "exp": "RPO (Recovery Point Objective) measures the maximum tolerable data loss window back to the last good backup."
    }
  },
  {
    "id": "4.1",
    "domain": "D4",
    "title": "Apply mitigating controls, techniques, and solutions",
    "badges": [
      "Scenario-Based",
      "Project 1 & 4"
    ],
    "summary": "Objective 4.1 is the Security Operations toolbox—matching specific threats to defensive controls across network, endpoint, email, and application layers.",
    "keyPoints": [
      "Network & Cloud: NGFW, WAF (protects web apps from injection), IPS (blocks inline), SSE (Security Service Edge), NAC (802.1X posture checks), Honeypots (deception).",
      "Email Authentication: SPF (authorized sender IPs), DKIM (cryptographic signature), DMARC (policy + reporting), BIMI (verified brand logo in inbox).",
      "Endpoint & Hardening: EDR/XDR, MDM/UEM, Application Allowlisting, disabling unused ports/services, BIOS/UEFI password + Secure Boot."
    ],
    "examTip": "BIMI is new in SY0-801! It requires DMARC enforcement (quarantine/reject) to display verified brand logos in email clients.",
    "check": {
      "q": "Which email security control uses cryptographic signatures to verify that an email was not altered in transit and came from the claimed domain?",
      "opts": [
        "SPF",
        "DKIM",
        "BIMI",
        "SMTP"
      ],
      "ans": 1,
      "exp": "DKIM (DomainKeys Identified Mail) attaches a digital signature verified via the sender's public key in DNS."
    }
  },
  {
    "id": "4.2",
    "domain": "D4",
    "title": "Explain security implications of asset management",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "You cannot defend what you do not inventory. Asset management tracks hardware, software, and data from procurement through secure sanitization and disposal.",
    "keyPoints": [
      "Inventory & Ownership: CMDB, asset tags, software bill of materials (SBOM), license tracking, assigned data owners.",
      "Sanitization & Disposal: Cryptographic erasure, overwriting/wiping, degaussing (magnetic media only—ineffective on SSDs), physical shredding/incineration.",
      "Certificates of Destruction: Required audit trail when third-party vendors dispose of sensitive media."
    ],
    "examTip": "Never choose degaussing for SSDs or flash drives—use cryptographic erasure or physical shredding.",
    "check": {
      "q": "An organization is retiring 200 encrypted NVMe SSDs containing sensitive patient records. Which disposal method is ineffective on SSDs?",
      "opts": [
        "Physical shredding",
        "Cryptographic erasure",
        "Degaussing",
        "Incineration"
      ],
      "ans": 2,
      "exp": "Degaussing disrupts magnetic fields and does not erase solid-state flash memory (SSDs)."
    }
  },
  {
    "id": "4.3",
    "domain": "D4",
    "title": "Perform tasks associated with vulnerability management",
    "badges": [
      "Scenario-Based",
      "Project 4"
    ],
    "summary": "Vulnerability management is a continuous cycle: asset discovery, credentialed/non-credentialed scanning, CVSS & context analysis, risk-based remediation, and re-scanning to verify.",
    "keyPoints": [
      "Scanning Types: Credentialed scans log in to inspect patches/configs deeply; non-credentialed scans see only external exposure.",
      "Prioritization: Combine CVSS score with asset criticality, internet exposure, and active exploitability (KEV).",
      "Validation: Confirm false positives vs true positives, apply patches/compensating controls, and re-scan."
    ],
    "examTip": "Always prefer credentialed scans for internal vulnerability assessments—they dramatically reduce false negatives.",
    "check": {
      "q": "Which scanning approach provides the most accurate view of missing OS patches and insecure local registry settings?",
      "opts": [
        "Passive network sniffing",
        "Credentialed vulnerability scan",
        "Unauthenticated port scan",
        "OSINT WHOIS lookup"
      ],
      "ans": 1,
      "exp": "Credentialed scans authenticate to the host to inspect installed packages, patch levels, and local configurations."
    }
  },
  {
    "id": "4.4",
    "domain": "D4",
    "title": "Explain security alerting and monitoring concepts and tools",
    "badges": [
      "Core",
      "Project 2"
    ],
    "summary": "Continuous monitoring aggregates logs and telemetry across endpoints, networks, and cloud to spot anomalies before breaches escalate.",
    "keyPoints": [
      "SIEM & Log Aggregation: Collects Syslog, Windows Event Logs, NetFlow/IPFIX (traffic metadata without payload), and DNS logs; correlates rules to raise alerts.",
      "Cloud & Posture: CSPM (Cloud Security Posture Management) detects misconfigured cloud resources automatically.",
      "Tuning: Establish baselines to reduce alert fatigue and false positives; use packet capture (PCAP) for deep payload inspection."
    ],
    "examTip": "NetFlow and IPFIX record who talked to whom, on what port, and how much data moved—not the packet payload itself.",
    "check": {
      "q": "Which tool continuously scans cloud accounts to detect publicly exposed storage buckets and overly permissive IAM roles?",
      "opts": [
        "IPFIX",
        "CSPM",
        "BIMI",
        "WAF"
      ],
      "ans": 1,
      "exp": "Cloud Security Posture Management (CSPM) monitors cloud infrastructure for misconfigurations and compliance drift."
    }
  },
  {
    "id": "4.5",
    "domain": "D4",
    "title": "Apply concepts related to identity and access management",
    "badges": [
      "Scenario-Based",
      "Project 3"
    ],
    "summary": "Identity is the primary perimeter. Objective 4.5 covers account lifecycle, federation, MFA, passkeys, access control models, and periodic access reviews.",
    "keyPoints": [
      "Federation & SSO: SAML 2.0 (XML enterprise SSO), OIDC (modern authentication layer), OAuth 2.0 (delegated API authorization).",
      "Modern Auth (V8): Passkeys (phishing-resistant FIDO2/WebAuthn), backup codes, MFA, PAM (Privileged Access Management / JIT access).",
      "Access Models & Reviews: RBAC (role-based), ABAC (attribute/context-based), MAC (clearance labels), DAC (owner-defined); regular access reviews & compromised credential monitoring."
    ],
    "examTip": "Passkeys use asymmetric cryptography bound to the domain—they cannot be phished by fake login pages.",
    "check": {
      "q": "Which authentication method uses FIDO2 cryptographic key pairs bound to the legitimate domain to prevent credential phishing?",
      "opts": [
        "SMS OTP",
        "Passkeys",
        "Security questions",
        "Static password"
      ],
      "ans": 1,
      "exp": "Passkeys rely on WebAuthn/FIDO2 public-key cryptography tied to the origin domain, making them phishing-resistant."
    }
  },
  {
    "id": "4.6",
    "domain": "D4",
    "title": "Apply automation and orchestration solutions to secure operations",
    "badges": [
      "AI Updated in V8",
      "Project 2 & 3"
    ],
    "summary": "Automation executes a single task without human intervention; Orchestration (SOAR) chains tasks across tools into playbooks. SY0-801 adds AI capabilities and guardrails in SOC workflows.",
    "keyPoints": [
      "SOAR Playbooks: Auto-enrich IPs, isolate infected endpoints via EDR, disable compromised accounts, and open tickets.",
      "AI in Operations (V8): Agentic AI (autonomous multi-step triage), AI chatbots (analyst copilot), predictive analysis, and AI-augmented baselines.",
      "Guardrails & Risks: Automation can amplify errors at machine speed—require human-in-the-loop approval for destructive actions like blocking critical subnets."
    ],
    "examTip": "When a scenario asks how to prevent an automated playbook from taking down production, look for human-in-the-loop approval or guardrails.",
    "check": {
      "q": "A SOC deploys an AI-driven SOAR playbook that automatically disables user accounts. What guardrail prevents false-positive lockouts of executive or service accounts?",
      "opts": [
        "Disabling SIEM logging",
        "Human-in-the-loop approval and allowlist exceptions",
        "Removing MFA",
        "Switching to split-tunnel VPN"
      ],
      "ans": 1,
      "exp": "Guardrails such as protected account allowlists and human-in-the-loop approval prevent automated workflows from causing self-inflicted outages."
    }
  },
  {
    "id": "4.7",
    "domain": "D4",
    "title": "Summarize concepts associated with incident response activities",
    "badges": [
      "Restructured in V8",
      "Project 2 & 5"
    ],
    "summary": "Incident Response follows a structured lifecycle: Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity. SY0-801 adds explicit focus on negotiation and external notifications.",
    "keyPoints": [
      "Phases: Preparation (playbooks, jump bags) -> Detection & Analysis -> Containment (isolate host) -> Eradication (remove root cause) -> Recovery (restore & monitor).",
      "V8 Additions: Negotiation (ransomware/extortion comms via legal/specialists), Notification & External Reporting (customers, regulators, law enforcement), Advisories.",
      "PIR (Post-Incident Reporting): Root cause analysis, timeline, and lessons learned to update controls."
    ],
    "examTip": "Never jump straight to Eradication/Reimaging before Containment and Evidence Preservation—or you destroy forensic artifacts.",
    "check": {
      "q": "During a ransomware incident, after isolating infected hosts, which document captures the timeline, root cause, and control improvements once recovery finishes?",
      "opts": [
        "RFP",
        "Post-Incident Report (PIR)",
        "SLA",
        "BIMI record"
      ],
      "ans": 1,
      "exp": "A Post-Incident Report (PIR) documents what happened, what worked, and actionable lessons learned after the incident."
    }
  },
  {
    "id": "4.8",
    "domain": "D4",
    "title": "Use data, artifacts, and sources to support a security investigation",
    "badges": [
      "Scenario-Based",
      "Project 2"
    ],
    "summary": "Investigations rely on preserving digital evidence integrity and knowing which log or artifact answers the investigative question.",
    "keyPoints": [
      "Forensic Integrity: Order of Volatility (CPU registers/cache -> RAM -> swap/network state -> disk -> backups), Chain of Custody, cryptographic hashes (SHA-256) of disk/memory images.",
      "Data Sources: SIEM, firewall/proxy logs, DNS query logs, endpoint/EDR telemetry, cloud audit trails (CloudTrail).",
      "Parsing & Correlation: Normalize timestamps (UTC) across systems to reconstruct the attack timeline."
    ],
    "examTip": "Always capture volatile memory (RAM) BEFORE powering down a compromised server, and hash forensic images immediately.",
    "check": {
      "q": "Which evidence source should a responder acquire FIRST from a live compromised workstation before shutting it down?",
      "opts": [
        "Tape backups",
        "System RAM (volatile memory)",
        "Hard drive slack space",
        "Printed paper logs"
      ],
      "ans": 1,
      "exp": "Per the Order of Volatility, RAM is highly volatile and lost on power-off, so it must be captured before disk imaging."
    }
  },
  {
    "id": "5.1",
    "domain": "D5",
    "title": "Explain the importance of governance, risk, and compliance artifacts",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "Governance defines who makes security decisions and documents rules in a clear hierarchy from high-level intent down to step-by-step instructions.",
    "keyPoints": [
      "Document Hierarchy: Policy (high-level mandatory management intent, e.g., Acceptable Use) -> Standard (mandatory specific requirements, e.g., AES-256) -> Procedure (step-by-step SOP) -> Guideline (recommended best practice, optional).",
      "Governance Structures: Boards, CISO/steering committees, roles & responsibilities, and separation of duties."
    ],
    "examTip": "Remember: Policies and Standards are MANDATORY; Guidelines are RECOMMENDED/optional; Procedures are STEP-BY-STEP.",
    "check": {
      "q": "Which governance document provides recommended but non-mandatory best practices for securing developer workstations?",
      "opts": [
        "Policy",
        "Standard",
        "Guideline",
        "Procedure"
      ],
      "ans": 2,
      "exp": "Guidelines offer recommended advice and best practices rather than mandatory rules."
    }
  },
  {
    "id": "5.2",
    "domain": "D5",
    "title": "Explain the impact of risk management processes",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "Risk management is an ongoing loop: identify assets/threats, analyze likelihood and impact, choose a risk treatment, and monitor via a Risk Register.",
    "keyPoints": [
      "Qualitative vs Quantitative: Qualitative uses ratings (High/Medium/Low); Quantitative uses money: SLE = Asset Value × Exposure Factor; ALE = SLE × ARO.",
      "Risk Treatments: Mitigate (add controls), Transfer (cyber insurance/outsourcing), Accept (within risk appetite), Avoid (stop the risky activity).",
      "Risk Appetite vs Tolerance: Appetite is broad acceptable risk; Tolerance is specific variance allowed."
    ],
    "examTip": "Know the ALE formula cold: if a $100,000 server has a 40% Exposure Factor and fails once every 2 years (ARO = 0.5), SLE = $40,000 and ALE = $20,000.",
    "check": {
      "q": "An organization buys cyber insurance to cover potential breach legal and notification costs. Which risk response strategy is this?",
      "opts": [
        "Risk avoidance",
        "Risk mitigation",
        "Risk transfer",
        "Risk acceptance"
      ],
      "ans": 2,
      "exp": "Purchasing insurance shifts the financial impact of a risk to a third party—this is Risk Transfer."
    }
  },
  {
    "id": "5.3",
    "domain": "D5",
    "title": "Explain third-party risk assessment and management processes",
    "badges": [
      "Updated in V8",
      "Project 5"
    ],
    "summary": "Vendors with access to your systems or data extend your attack surface. Third-party risk management spans pre-contract due diligence, legal agreements, and ongoing monitoring.",
    "keyPoints": [
      "Procurement & Selection (V8): RFI (Request for Information), RFP (Request for Proposal), RFQ (Request for Quote), vendor security questionnaires, SOC 2 Type II reviews.",
      "Agreements: NDA (confidentiality), SLA (uptime/response metrics), MSA (master terms), MOU/MOA (inter-agency intent), BAA (HIPAA healthcare data).",
      "Ongoing Monitoring: Supply chain audits, right-to-audit clauses, offboarding access revocation."
    ],
    "examTip": "SOC 2 Type II proves controls operated effectively OVER TIME; Type I only checks design at a single point in time.",
    "check": {
      "q": "Before sharing protected health information (PHI) with a cloud billing vendor, which HIPAA-specific agreement must be signed?",
      "opts": [
        "RFQ",
        "BAA (Business Associate Agreement)",
        "MOU",
        "SLA"
      ],
      "ans": 1,
      "exp": "A Business Associate Agreement (BAA) legally binds third-party vendors handling HIPAA-protected health information."
    }
  },
  {
    "id": "5.4",
    "domain": "D5",
    "title": "Summarize elements of effective security compliance",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "Compliance means meeting legal, regulatory, and contractual obligations—and proving it with auditable evidence (including NIST SP 800-171 for FCI/CUI).",
    "keyPoints": [
      "Key Frameworks & Laws: GDPR (EU data privacy, right to erasure, 72h breach notice), PCI DSS (payment cards), HIPAA (healthcare), SOX (financial reporting), NIST SP 800-171 (CUI).",
      "Privacy & Roles: Data Controller (decides why/how data is processed) vs Data Processor (processes on behalf of controller).",
      "Consequences: Fines, license revocation, reputational damage, mandatory compliance training (data handling, AML, anti-bribery)."
    ],
    "examTip": "Remember: Compliance is the baseline floor, not the ceiling—passing an audit does not automatically mean you are secure.",
    "check": {
      "q": "Under GDPR, what is the maximum timeframe to notify the supervisory authority after becoming aware of a qualifying personal data breach?",
      "opts": [
        "24 hours",
        "72 hours",
        "14 days",
        "30 days"
      ],
      "ans": 1,
      "exp": "GDPR requires breach notification to the relevant supervisory authority within 72 hours of discovery."
    }
  },
  {
    "id": "5.5",
    "domain": "D5",
    "title": "Explain concepts associated with audit and assessment activities",
    "badges": [
      "Core",
      "Project 5"
    ],
    "summary": "Audits and assessments verify that controls exist and actually work under adversarial pressure.",
    "keyPoints": [
      "Audits: Internal (self-assessment) vs External/Independent (third-party attestation).",
      "Penetration Testing: Known Environment (White Box—full knowledge), Partially Known (Gray Box), Unknown Environment (Black Box). Rules of Engagement (RoE) define scope and boundaries.",
      "Teams: Red Team (offense), Blue Team (defense), Purple Team (collaborative feedback)."
    ],
    "examTip": "Always establish signed Rules of Engagement (RoE) and written authorization BEFORE any penetration test begins.",
    "check": {
      "q": "A penetration tester is given network diagrams and low-privilege user credentials, but not full source code. Which testing model is this?",
      "opts": [
        "Unknown environment (Black box)",
        "Partially known environment (Gray box)",
        "Known environment (White box)",
        "Tabletop exercise"
      ],
      "ans": 1,
      "exp": "Partially known (Gray box) testing provides limited internal context such as user credentials or partial architecture."
    }
  },
  {
    "id": "5.6",
    "domain": "D5",
    "title": "Apply security awareness concepts to improve organizational security",
    "badges": [
      "Scenario-Based"
    ],
    "summary": "People are targeted first in most breaches. An effective security awareness program is measured by sustained behavior change, not annual checkbox completion.",
    "keyPoints": [
      "Delivery: Simulated phishing campaigns, role-based training (developers, executives, finance), lunch-and-learns, gamification.",
      "Metrics: Phishing click rate, phishing report rate (positive indicator!), assessment scores, repeat-offender remediation.",
      "Human Risk Management: Tailoring coaching to high-risk behaviors and reducing friction for reporting suspicious activity."
    ],
    "examTip": "The best metric for awareness success is an INCREASING phishing report rate paired with a DECREASING click rate.",
    "check": {
      "q": "Which metric best demonstrates that employees are actively helping defend the organization during simulated phishing tests?",
      "opts": [
        "Total emails sent by IT",
        "Percentage of employees reporting the suspicious email to the SOC",
        "Number of PDFs downloaded",
        "Annual login count"
      ],
      "ans": 1,
      "exp": "High reporting rates show employees recognize threats and follow the incident reporting workflow."
    }
  }
];
