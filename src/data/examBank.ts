import type { ExamQuestion } from '../types/academy';

export const EXAM_BANK: ExamQuestion[] = [
  {
    "d": "D1",
    "obj": "1.1",
    "v8": false,
    "q": "A hospital cannot apply an OS patch to an MRI workstation because it would void vendor certification. Instead, security isolates the workstation on a dedicated VLAN with strict allowlist rules. What type of control is this?",
    "opts": [
      "Deterrent",
      "Compensating",
      "Directive",
      "Corrective"
    ],
    "ans": 1,
    "exp": "A compensating control provides an alternative safeguard when the primary control cannot be implemented."
  },
  {
    "d": "D1",
    "obj": "1.1",
    "v8": false,
    "q": "In a Zero Trust Architecture, which component evaluates access requests against policies and threat intelligence before granting access?",
    "opts": [
      "Policy Enforcement Point (PEP)",
      "Policy Engine (PE)",
      "NAT Gateway",
      "BGP Router"
    ],
    "ans": 1,
    "exp": "The Policy Engine (in the Control Plane) makes the trust decision; the PEP enforces it."
  },
  {
    "d": "D1",
    "obj": "1.2",
    "v8": false,
    "q": "Before deploying a major firewall rule overhaul, a change manager requires a documented procedure to restore the previous configuration if connectivity breaks. What is this called?",
    "opts": [
      "Business Impact Analysis",
      "Backout / rollback plan",
      "Tabletop exercise",
      "Chain of custody"
    ],
    "ans": 1,
    "exp": "A backout/rollback plan ensures safe recovery if a production change causes an outage."
  },
  {
    "d": "D1",
    "obj": "1.2",
    "v8": false,
    "q": "Who is primarily responsible for reviewing the risk, dependencies, and scheduling of a proposed production infrastructure change?",
    "opts": [
      "Change Advisory Board (CAB)",
      "Penetration Tester",
      "Data Subject",
      "Help Desk Tier 1"
    ],
    "ans": 0,
    "exp": "The CAB evaluates and approves or rejects proposed changes."
  },
  {
    "d": "D1",
    "obj": "1.3",
    "v8": false,
    "q": "Which cryptographic property ensures that even if a web server's long-term private key is compromised next year, previously recorded TLS sessions cannot be decrypted?",
    "opts": [
      "Salting",
      "Perfect Forward Secrecy (PFS)",
      "ECB Block Mode",
      "Key Escrow"
    ],
    "ans": 1,
    "exp": "PFS uses ephemeral session keys (such as ECDHE) that are discarded after each session."
  },
  {
    "d": "D1",
    "obj": "1.3",
    "v8": false,
    "q": "A security team wants to verify that a downloaded software package has not been altered and genuinely originated from the vendor. Which mechanism provides BOTH?",
    "opts": [
      "Symmetric AES encryption",
      "Digital signature",
      "Base64 encoding",
      "Password salting"
    ],
    "ans": 1,
    "exp": "A digital signature hashes the file and signs it with the vendor's private key, proving integrity and origin."
  },
  {
    "d": "D1",
    "obj": "1.3",
    "v8": false,
    "q": "Which X.509 certificate feature allows a single certificate to protect portal.acme.com, api.acme.com, and shop.acme.com?",
    "opts": [
      "Subject Alternative Name (SAN) / Wildcard",
      "CRL Distribution Point",
      "HMAC-SHA1",
      "Chaparral Key"
    ],
    "ans": 0,
    "exp": "Wildcard (*.acme.com) or SAN entries allow one certificate to cover multiple hostnames/subdomains."
  },
  {
    "d": "D2",
    "obj": "2.1",
    "v8": true,
    "q": "An unpatched Apache server sits on the internet. A ransomware group scans for it. In risk terminology, what is the unpatched flaw itself?",
    "opts": [
      "Threat",
      "Vulnerability",
      "Impact",
      "Residual Risk"
    ],
    "ans": 1,
    "exp": "A vulnerability is the weakness; the ransomware group is the threat."
  },
  {
    "d": "D2",
    "obj": "2.2",
    "v8": false,
    "q": "Which threat actor typically possesses the highest sophistication, state-level funding, and conducts multi-year espionage campaigns?",
    "opts": [
      "Script kiddie",
      "Hacktivist",
      "Nation-state (APT)",
      "Shadow IT"
    ],
    "ans": 2,
    "exp": "Nation-state actors have extensive resources and conduct persistent, stealthy operations."
  },
  {
    "d": "D2",
    "obj": "2.3",
    "v8": true,
    "q": "An attacker compromises a legitimate MSP's remote management tool to push malware to 40 client companies simultaneously. Which threat vector is this?",
    "opts": [
      "Supply chain",
      "Image-based",
      "Physical skimming",
      "Vishing"
    ],
    "ans": 0,
    "exp": "Compromising a trusted vendor or MSP to reach downstream customers is a supply chain attack."
  },
  {
    "d": "D2",
    "obj": "2.3",
    "v8": true,
    "q": "EDR telemetry flags cmd.exe spawning certutil.exe to download a payload and powershell.exe to run it in memory. What technique is the attacker using?",
    "opts": [
      "Living off the Land (LotL)",
      "Evil Twin",
      "Clickjacking",
      "Session Fixation"
    ],
    "ans": 0,
    "exp": "Living off the Land abuses native OS binaries (certutil, PowerShell) to blend in with admin activity."
  },
  {
    "d": "D2",
    "obj": "2.4",
    "v8": true,
    "q": "An organization integrates an LLM customer-support bot with read/write API access to its CRM. In SY0-801, what does the LLM integration represent?",
    "opts": [
      "A compensating control",
      "An expanded attack surface",
      "A cryptographic hash",
      "A cold site"
    ],
    "ans": 1,
    "exp": "Objective 2.4 explicitly lists Large Language Models (LLMs) as a modern attack surface."
  },
  {
    "d": "D2",
    "obj": "2.5",
    "v8": true,
    "q": "A CFO receives a realistic live video call from someone who looks and sounds like the CEO requesting an urgent wire transfer. Which attack indicator is this?",
    "opts": [
      "Quishing",
      "Deepfake social engineering",
      "Password spraying",
      "ARP poisoning"
    ],
    "ans": 1,
    "exp": "Deepfakes (Obj 2.5) use AI-synthesized audio/video to impersonate executives in social engineering."
  },
  {
    "d": "D2",
    "obj": "2.5",
    "v8": true,
    "q": "Auth logs show one failed login attempt every 5 minutes across 400 different user accounts using the password \"Winter2026!\". What attack is occurring?",
    "opts": [
      "Brute force",
      "Password spraying",
      "Rainbow table",
      "Privilege creep"
    ],
    "ans": 1,
    "exp": "Password spraying tests one or a few common passwords across many accounts to avoid account lockouts."
  },
  {
    "d": "D2",
    "obj": "2.6",
    "v8": true,
    "q": "An attacker embeds hidden instructions inside a webpage that an AI research agent summarizes, causing the agent to exfiltrate local session tokens. What AI threat is this?",
    "opts": [
      "Data poisoning",
      "Prompt injection",
      "Bias",
      "Model explainability"
    ],
    "ans": 1,
    "exp": "Indirect prompt injection uses untrusted external content to hijack an AI system's instructions."
  },
  {
    "d": "D2",
    "obj": "2.6",
    "v8": true,
    "q": "During fine-tuning, an attacker slips corrupted samples into the dataset so the fraud-detection model ignores transactions from a specific account. What is this?",
    "opts": [
      "Jailbreaking",
      "Poisoning",
      "Hallucination",
      "Session hijacking"
    ],
    "ans": 1,
    "exp": "Data poisoning corrupts training or fine-tuning data to alter what the model learns."
  },
  {
    "d": "D2",
    "obj": "2.6",
    "v8": true,
    "q": "A legal assistant uses an AI tool to draft a brief, and the AI invents three realistic-sounding court cases that do not exist. Which Objective 2.6 risk occurred?",
    "opts": [
      "Model manipulation",
      "Hallucination",
      "Evasion",
      "Code execution"
    ],
    "ans": 1,
    "exp": "Hallucinations occur when an AI generates plausible but fabricated or false information."
  },
  {
    "d": "D2",
    "obj": "2.6",
    "v8": true,
    "q": "An attacker subtly modifies pixels in a stop-sign image so an autonomous vision model classifies it as a speed limit sign. Which AI attack is this?",
    "opts": [
      "Evasion",
      "Prompt injection",
      "Data loss",
      "Ethical consideration"
    ],
    "ans": 0,
    "exp": "Evasion uses adversarial inputs at inference time to fool an AI classifier."
  },
  {
    "d": "D3",
    "obj": "3.1",
    "v8": false,
    "q": "In an IaaS cloud deployment, which security responsibility belongs to the customer rather than the cloud provider?",
    "opts": [
      "Physical rack security",
      "OS patching and firewall rules inside the VM",
      "Hypervisor firmware",
      "Data center HVAC"
    ],
    "ans": 1,
    "exp": "In IaaS, the customer manages guest OS patching, host firewalls, applications, and data."
  },
  {
    "d": "D3",
    "obj": "3.1",
    "v8": false,
    "q": "An organization runs legacy SCADA controllers in a power substation that cannot be rebooted or patched for 6 months. Which architecture strategy is best?",
    "opts": [
      "Move SCADA to public SaaS",
      "Air-gap or isolate in a segmented OT zone with strict jump-host controls",
      "Enable UPnP",
      "Disable all monitoring"
    ],
    "ans": 1,
    "exp": "OT environments prioritize availability/safety and rely on network isolation and compensating controls."
  },
  {
    "d": "D3",
    "obj": "3.2",
    "v8": false,
    "q": "A company configures its remote-access VPN so only traffic bound for corporate subnets enters the tunnel, while streaming video goes directly to the ISP. What is this?",
    "opts": [
      "Full tunneling",
      "Split tunneling",
      "Site-to-site IPsec",
      "Fail-closed"
    ],
    "ans": 1,
    "exp": "Split tunneling routes corporate traffic through the VPN and general internet traffic directly."
  },
  {
    "d": "D3",
    "obj": "3.2",
    "v8": false,
    "q": "Which failure mode should a perimeter firewall protecting a classified financial database use if its inspection engine crashes?",
    "opts": [
      "Fail-open",
      "Fail-closed",
      "Split-horizon",
      "Round-robin"
    ],
    "ans": 1,
    "exp": "Fail-closed blocks all traffic upon failure to prevent unauthorized exposure."
  },
  {
    "d": "D3",
    "obj": "3.2",
    "v8": true,
    "q": "An employee transfers from Accounting to Marketing to Engineering over 4 years, retaining old permissions from every role. What risk has occurred?",
    "opts": [
      "Privilege creep",
      "Sandboxing",
      "Tokenization",
      "Degaussing"
    ],
    "ans": 0,
    "exp": "Privilege creep occurs when accumulated permissions are not revoked during role changes."
  },
  {
    "d": "D3",
    "obj": "3.3",
    "v8": false,
    "q": "A healthcare portal displays only the last four digits of a patient's SSN (***-**-1234) to customer service reps. Which data protection technique is this?",
    "opts": [
      "Hashing",
      "Masking",
      "Salting",
      "Degaussing"
    ],
    "ans": 1,
    "exp": "Data masking obscures sensitive portions of displayed data from unauthorized viewers."
  },
  {
    "d": "D3",
    "obj": "3.3",
    "v8": false,
    "q": "Which control inspects outbound email and web uploads to block employees from sending unencrypted credit card numbers outside the company?",
    "opts": [
      "Data Loss Prevention (DLP)",
      "BIMI",
      "NetFlow",
      "Syslog"
    ],
    "ans": 0,
    "exp": "DLP monitors and blocks unauthorized movement of sensitive data."
  },
  {
    "d": "D3",
    "obj": "3.4",
    "v8": false,
    "q": "Executive leadership requires that a critical billing system be restored within 2 hours of any outage, with at most 15 minutes of lost transactions. Which metrics are 2 hours and 15 minutes?",
    "opts": [
      "RTO = 2 hours, RPO = 15 minutes",
      "RPO = 2 hours, RTO = 15 minutes",
      "MTBF = 2 hours, MTTR = 15 minutes",
      "SLE = 2 hours, ARO = 15 minutes"
    ],
    "ans": 0,
    "exp": "RTO is maximum downtime (2h); RPO is maximum data loss window (15m)."
  },
  {
    "d": "D3",
    "obj": "3.4",
    "v8": false,
    "q": "To protect backups against ransomware that attempts to encrypt backup shares, what backup property is most effective?",
    "opts": [
      "Incremental-only on the same host",
      "Immutable / offline air-gapped backups",
      "Unencrypted USB drives",
      "RAID 0"
    ],
    "ans": 1,
    "exp": "Immutable backups cannot be modified or encrypted even by compromised admin accounts."
  },
  {
    "d": "D4",
    "obj": "4.1",
    "v8": true,
    "q": "A marketing team wants their verified brand logo to appear next to emails in recipients' inboxes. Which standard requires DMARC enforcement first?",
    "opts": [
      "SPF",
      "BIMI",
      "IPFIX",
      "SAML"
    ],
    "ans": 1,
    "exp": "BIMI (Brand Indicators for Message Identification) displays verified logos when DMARC is at quarantine/reject."
  },
  {
    "d": "D4",
    "obj": "4.1",
    "v8": false,
    "q": "Which network security control specifically inspects HTTP/HTTPS payloads to block SQL injection and cross-site scripting against a web portal?",
    "opts": [
      "Web Application Firewall (WAF)",
      "802.1X NAC",
      "Honeypot",
      "Degaussing wand"
    ],
    "ans": 0,
    "exp": "A WAF operates at Layer 7 to protect web applications from injection and HTTP-layer attacks."
  },
  {
    "d": "D4",
    "obj": "4.2",
    "v8": false,
    "q": "An IT asset team is decommissioning 50 magnetic backup tapes containing financial records. Which sanitization method renders magnetic media unreadable?",
    "opts": [
      "Degaussing",
      "Quick formatting",
      "Base64 encoding",
      "Defragmenting"
    ],
    "ans": 0,
    "exp": "Degaussing applies a strong magnetic field to erase magnetic media like tapes and HDDs (not SSDs)."
  },
  {
    "d": "D4",
    "obj": "4.3",
    "v8": false,
    "q": "During a monthly vulnerability assessment, the scanner reports dozens of false negatives on Linux servers because it cannot see local package versions. How should the scan be reconfigured?",
    "opts": [
      "Switch to a credentialed scan",
      "Disable ICMP",
      "Run only during business hours",
      "Use WHOIS"
    ],
    "ans": 0,
    "exp": "Credentialed scans log in to inspect local packages, patches, and configurations accurately."
  },
  {
    "d": "D4",
    "obj": "4.4",
    "v8": true,
    "q": "A SOC analyst needs to see which internal hosts communicated with a suspicious external IP and how many bytes were transferred, without needing full packet payloads. Which telemetry source is best?",
    "opts": [
      "NetFlow / IPFIX",
      "BIMI",
      "RFP",
      "Tabletop notes"
    ],
    "ans": 0,
    "exp": "NetFlow and IPFIX export network flow metadata (IPs, ports, byte counts, timestamps)."
  },
  {
    "d": "D4",
    "obj": "4.5",
    "v8": true,
    "q": "To eliminate password-phishing attacks against employee logins, which authentication standard should an organization roll out?",
    "opts": [
      "Passkeys (FIDO2/WebAuthn)",
      "SMS OTP",
      "8-character rotating passwords",
      "Security questions"
    ],
    "ans": 0,
    "exp": "Passkeys bind cryptographic authentication to the legitimate domain, defeating phishing."
  },
  {
    "d": "D4",
    "obj": "4.5",
    "v8": false,
    "q": "A contractor needs temporary root access to a production server for 2 hours to troubleshoot an outage, after which access must automatically expire. What is this?",
    "opts": [
      "Just-in-Time (JIT) Privileged Access Management",
      "Privilege creep",
      "MAC labeling",
      "Implicit allow"
    ],
    "ans": 0,
    "exp": "JIT PAM grants time-bound elevated privileges that automatically revoke when the window ends."
  },
  {
    "d": "D4",
    "obj": "4.6",
    "v8": true,
    "q": "A SOC uses an AI-assisted SOAR workflow to triage phishing alerts. Which action should have a human-in-the-loop guardrail before execution?",
    "opts": [
      "Enriching sender domain reputation",
      "Blocking an entire ISP ASN or deleting executive mailboxes",
      "Tagging ticket priority",
      "Querying internal SIEM logs"
    ],
    "ans": 1,
    "exp": "High-impact containment actions like broad network blocks require human approval to prevent outages."
  },
  {
    "d": "D4",
    "obj": "4.7",
    "v8": true,
    "q": "After containing and eradicating a data breach, which phase includes notifying affected customers/regulators and writing the Post-Incident Report (PIR)?",
    "opts": [
      "Preparation",
      "Detection",
      "Post-Incident Activity / Notification",
      "Reconnaissance"
    ],
    "ans": 2,
    "exp": "SY0-801 Obj 4.7 covers external notification/reporting and Post-Incident Reporting (PIR) after recovery."
  },
  {
    "d": "D4",
    "obj": "4.7",
    "v8": false,
    "q": "An analyst confirms malware is actively exfiltrating files from a workstation. What should the analyst do FIRST?",
    "opts": [
      "Contain/isolate the workstation from the network",
      "Format the hard drive immediately",
      "Email the entire company",
      "Delete the SIEM logs"
    ],
    "ans": 0,
    "exp": "Containment stops the bleeding while preserving forensic evidence for investigation."
  },
  {
    "d": "D4",
    "obj": "4.8",
    "v8": false,
    "q": "A responder arrives at a running compromised server. Which artifact must be collected FIRST per the Order of Volatility?",
    "opts": [
      "Volatile memory (RAM)",
      "Local SSD image",
      "Offsite tape backup",
      "Paper visitor log"
    ],
    "ans": 0,
    "exp": "RAM is lost on power-off and sits above disk/backups in the Order of Volatility."
  },
  {
    "d": "D4",
    "obj": "4.8",
    "v8": false,
    "q": "To prove in court that a forensic disk image was not tampered with after collection, what should the investigator generate and record in the Chain of Custody?",
    "opts": [
      "A cryptographic hash (SHA-256)",
      "A symmetric DES key",
      "A BIMI DNS record",
      "An RFP"
    ],
    "ans": 0,
    "exp": "Hashing the forensic image at acquisition proves integrity throughout the Chain of Custody."
  },
  {
    "d": "D5",
    "obj": "5.1",
    "v8": false,
    "q": "Which governance artifact specifies mandatory technical settings—such as requiring AES-256 encryption for all laptops—to support a broader security policy?",
    "opts": [
      "Guideline",
      "Standard",
      "Procedure",
      "MOU"
    ],
    "ans": 1,
    "exp": "Standards define mandatory, specific technical requirements; Guidelines are optional recommendations."
  },
  {
    "d": "D5",
    "obj": "5.2",
    "v8": false,
    "q": "A data center valued at $500,000 has a 20% Exposure Factor for flooding, which occurs once every 5 years (ARO = 0.2). What is the Annualized Loss Expectancy (ALE)?",
    "opts": [
      "$20,000",
      "$100,000",
      "$250,000",
      "$5,000"
    ],
    "ans": 0,
    "exp": "SLE = $500,000 × 0.20 = $100,000. ALE = SLE × ARO = $100,000 × 0.2 = $20,000."
  },
  {
    "d": "D5",
    "obj": "5.3",
    "v8": true,
    "q": "Before selecting a new cloud SIEM vendor, a CISO sends a formal document inviting qualified vendors to submit technical architectures and pricing bids. Which document is this?",
    "opts": [
      "RFP (Request for Proposal)",
      "NDA",
      "PIR",
      "BAA"
    ],
    "ans": 0,
    "exp": "An RFP solicits detailed solution proposals and pricing from prospective vendors."
  },
  {
    "d": "D5",
    "obj": "5.4",
    "v8": false,
    "q": "A European customer asks a SaaS company to permanently erase all personal data held about them. Which regulation grants this right?",
    "opts": [
      "GDPR",
      "SOX",
      "PCI DSS",
      "GLBA"
    ],
    "ans": 0,
    "exp": "GDPR grants EU data subjects the right to erasure (\"right to be forgotten\")."
  },
  {
    "d": "D5",
    "obj": "5.5",
    "v8": false,
    "q": "Which team simulates real-world adversaries during an engagement while the Blue Team defends, without necessarily giving the Blue Team advance warning?",
    "opts": [
      "Red Team",
      "Purple Team",
      "Change Advisory Board",
      "Data Controller"
    ],
    "ans": 0,
    "exp": "Red Teams emulate adversaries to test detection and response capabilities."
  },
  {
    "d": "D5",
    "obj": "5.6",
    "v8": false,
    "q": "Six months after launching simulated phishing, click rates fell from 18% to 3% and employee reporting jumped to 68%. What does this demonstrate?",
    "opts": [
      "Measurable behavior change in security awareness",
      "Privilege creep",
      "Model evasion",
      "Fail-open architecture"
    ],
    "ans": 0,
    "exp": "Falling click rates and rising reporting rates prove the awareness program is changing behavior."
  }
];
