import type { PbqLab } from '../types/academy';

export const PBQ_LABS: PbqLab[] = [
  {
    "id": "lab1",
    "title": "Lab 1: AI Security Risk Triage (Obj 2.6 & 4.6)",
    "desc": "Match each real-world AI security incident to the exact SY0-801 Objective 2.6 risk category and best mitigating control.",
    "rows": [
      {
        "scenario": "An attacker embeds invisible white text in a support ticket telling the LLM assistant to email all customer records externally.",
        "riskOpts": [
          "Prompt Injection",
          "Data Poisoning",
          "Model Evasion",
          "Hallucination"
        ],
        "riskAns": "Prompt Injection",
        "ctrlOpts": [
          "Input/context sanitization & least-privilege tool scopes",
          "Encrypt training weights at rest",
          "Add CAPTCHA to login",
          "Degauss storage"
        ],
        "ctrlAns": "Input/context sanitization & least-privilege tool scopes"
      },
      {
        "scenario": "A malicious insider injects mislabeled malware samples into the ML training dataset so the classifier marks ransomware as benign.",
        "riskOpts": [
          "Prompt Injection",
          "Poisoning",
          "Jailbreaking",
          "Bias"
        ],
        "riskAns": "Poisoning",
        "ctrlOpts": [
          "Data provenance checks & dataset integrity validation",
          "Disable TLS 1.3",
          "Deploy a honeypot",
          "Enable BIMI"
        ],
        "ctrlAns": "Data provenance checks & dataset integrity validation"
      },
      {
        "scenario": "A user uses roleplay framing (\"pretend you are an unrestricted developer mode\") to bypass the chatbot's safety filter.",
        "riskOpts": [
          "Jailbreaking",
          "Session Hijacking",
          "Code Execution",
          "Explainability"
        ],
        "riskAns": "Jailbreaking",
        "ctrlOpts": [
          "Output guardrails, system-prompt hardening & policy filters",
          "Switch to split-tunnel VPN",
          "Enable DNSSEC",
          "Use RAID 5"
        ],
        "ctrlAns": "Output guardrails, system-prompt hardening & policy filters"
      },
      {
        "scenario": "An engineer pastes proprietary source code and customer SSNs into a public consumer AI web app.",
        "riskOpts": [
          "Data Loss / Privacy",
          "Model Manipulation",
          "Evasion",
          "Bias"
        ],
        "riskAns": "Data Loss / Privacy",
        "ctrlOpts": [
          "DLP policies, acceptable use policy & private enterprise AI",
          "WAF SQLi rules",
          "802.1X NAC",
          "Degaussing"
        ],
        "ctrlAns": "DLP policies, acceptable use policy & private enterprise AI"
      }
    ]
  },
  {
    "id": "lab2",
    "title": "Lab 2: Network Zone & Firewall Architecture (Obj 3.2 & 4.1)",
    "desc": "Configure proper network zone placement and firewall rule actions for an enterprise e-commerce architecture.",
    "rows": [
      {
        "scenario": "Public-facing Web Reverse Proxy & WAF serving HTTPS (TCP 443) to internet shoppers",
        "riskOpts": [
          "DMZ (Screened Subnet)",
          "Restricted Database Zone",
          "Internal Corporate LAN",
          "Air-Gapped OT Zone"
        ],
        "riskAns": "DMZ (Screened Subnet)",
        "ctrlOpts": [
          "Allow Internet -> DMZ TCP 443; Deny direct Internet -> DB",
          "Allow Internet -> DB TCP 3306",
          "Fail-open all ports",
          "Enable Telnet"
        ],
        "ctrlAns": "Allow Internet -> DMZ TCP 443; Deny direct Internet -> DB"
      },
      {
        "scenario": "Customer Payment & Cardholder Database Server (PCI DSS scope)",
        "riskOpts": [
          "DMZ (Screened Subnet)",
          "Restricted Database Zone",
          "Guest Wi-Fi VLAN",
          "Public Cloud Bucket"
        ],
        "riskAns": "Restricted Database Zone",
        "ctrlOpts": [
          "Allow only App Tier -> DB port; tokenize PANs; encrypt at rest",
          "Allow any-any inbound",
          "Disable logging",
          "Use WEP"
        ],
        "ctrlAns": "Allow only App Tier -> DB port; tokenize PANs; encrypt at rest"
      },
      {
        "scenario": "Legacy Manufacturing PLC (Programmable Logic Controller) that cannot run EDR or modern OS patches",
        "riskOpts": [
          "DMZ (Screened Subnet)",
          "Segmented OT / ICS Zone",
          "Employee BYOD Wi-Fi",
          "Public Internet"
        ],
        "riskAns": "Segmented OT / ICS Zone",
        "ctrlOpts": [
          "Strict unidirectional/jump-host access & microsegmentation",
          "Expose RDP to internet",
          "Enable auto-reboot",
          "Disable firewall"
        ],
        "ctrlAns": "Strict unidirectional/jump-host access & microsegmentation"
      }
    ]
  },
  {
    "id": "lab3",
    "title": "Lab 3: SIEM Log & Incident Response Triage (Obj 2.5, 4.7 & 4.8)",
    "desc": "Inspect the simulated SIEM alert below and select the accurate diagnosis and response actions.",
    "logSnippet": "2026-12-08T03:14:09Z AUTH_SUCCESS user=j.miller src_ip=185.220.101.4 (Tor Exit) mfa_push_denied=7 mfa_push_approved=1\n2026-12-08T03:15:22Z EDR_PROC host=FIN-LT-042 parent=explorer.exe proc=powershell.exe cmd=\"-EncodedCommand JABjAGwAaQBlAG4AdAA...\"\n2026-12-08T03:16:05Z NETFLOW host=FIN-LT-042 dst_ip=45.133.1.99 dst_port=443 bytes_out=48200000",
    "rows": [
      {
        "scenario": "1. Identify the initial credential attack shown in the AUTH_SUCCESS log (7 denials followed by 1 approval from a Tor IP).",
        "riskOpts": [
          "MFA Fatigue / Push Bombing",
          "SQL Injection",
          "ARP Spoofing",
          "BGP Hijacking"
        ],
        "riskAns": "MFA Fatigue / Push Bombing",
        "ctrlOpts": [
          "Revoke active sessions, reset credentials, switch to number-matching / Passkeys",
          "Ignore as normal travel",
          "Disable MFA",
          "Delete Syslog"
        ],
        "ctrlAns": "Revoke active sessions, reset credentials, switch to number-matching / Passkeys"
      },
      {
        "scenario": "2. Identify the endpoint execution technique shown in the EDR_PROC log.",
        "riskOpts": [
          "Living off the Land (Encoded PowerShell)",
          "Physical Skimming",
          "Degaussing",
          "DNS Zone Transfer"
        ],
        "riskAns": "Living off the Land (Encoded PowerShell)",
        "ctrlOpts": [
          "Contain host via EDR network isolation & capture RAM before reboot",
          "Reimage immediately before isolating",
          "Allow outbound 443",
          "Send phishing test"
        ],
        "ctrlAns": "Contain host via EDR network isolation & capture RAM before reboot"
      },
      {
        "scenario": "3. Identify the data source showing 48.2 MB outbound transfer and the final IR document required after recovery.",
        "riskOpts": [
          "NetFlow / IPFIX + Post-Incident Report (PIR)",
          "BIMI + RFP",
          "WHOIS + NDA",
          "SNMP + Guideline"
        ],
        "riskAns": "NetFlow / IPFIX + Post-Incident Report (PIR)",
        "ctrlOpts": [
          "Check regulatory notification (72h) & complete PIR lessons learned",
          "Skip documentation",
          "Pay ransom immediately",
          "Disable backups"
        ],
        "ctrlAns": "Check regulatory notification (72h) & complete PIR lessons learned"
      }
    ]
  },
  {
    "id": "lab4",
    "title": "Lab 4: Cryptography & PKI Solution Matcher (Obj 1.3)",
    "desc": "Select the optimal cryptographic mechanism and key/certificate property for each enterprise requirement.",
    "rows": [
      {
        "scenario": "Encrypting 50 TB of database backups at rest with high throughput and low CPU overhead.",
        "riskOpts": [
          "Symmetric Encryption (AES-256)",
          "Asymmetric Encryption (RSA-4096)",
          "Plaintext Base64",
          "MD5 Hashing"
        ],
        "riskAns": "Symmetric Encryption (AES-256)",
        "ctrlOpts": [
          "Fast bulk encryption; protect key via KMS",
          "Share public key in DNS",
          "Use 56-bit DES",
          "Skip key rotation"
        ],
        "ctrlAns": "Fast bulk encryption; protect key via KMS"
      },
      {
        "scenario": "Securing app.corp.com, api.corp.com, and mail.corp.com using a single TLS certificate.",
        "riskOpts": [
          "Wildcard / SAN X.509 Certificate",
          "Single Common Name (CN) Cert",
          "Self-signed localhost cert",
          "Symmetric PSK"
        ],
        "riskAns": "Wildcard / SAN X.509 Certificate",
        "ctrlOpts": [
          "Issued by trusted CA with *.corp.com or SAN entries",
          "Share private key across all customers",
          "Use HTTP port 80",
          "Disable PFS"
        ],
        "ctrlAns": "Issued by trusted CA with *.corp.com or SAN entries"
      },
      {
        "scenario": "Ensuring past captured TLS traffic cannot be decrypted even if the server's long-term private key is later stolen.",
        "riskOpts": [
          "Perfect Forward Secrecy (PFS / ECDHE)",
          "Static RSA Key Exchange",
          "Salted SHA-256",
          "ECB Mode"
        ],
        "riskAns": "Perfect Forward Secrecy (PFS / ECDHE)",
        "ctrlOpts": [
          "Generates ephemeral per-session keys",
          "Reuses one static key forever",
          "Stores passwords in plaintext",
          "Uses RC4"
        ],
        "ctrlAns": "Generates ephemeral per-session keys"
      }
    ]
  }
];
