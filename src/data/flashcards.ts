import type { Flashcard } from '../types/academy';

export const FLASHCARDS: Flashcard[] = [
  {
    "term": "Prompt Injection (Obj 2.6)",
    "domain": "D2",
    "v8": true,
    "def": "Untrusted input crafted to override an AI model's system instructions—can be direct or hidden inside external documents (indirect).",
    "tip": "New in SY0-801 (Obj 2.6)"
  },
  {
    "term": "Data Poisoning (Obj 2.6)",
    "domain": "D2",
    "v8": true,
    "def": "Corrupting training or fine-tuning datasets so an AI model learns incorrect classifications or hidden backdoors.",
    "tip": "Occurs during training/fine-tuning"
  },
  {
    "term": "Jailbreaking (Obj 2.6)",
    "domain": "D2",
    "v8": true,
    "def": "Prompt techniques designed to bypass an AI model's safety guardrails and content restrictions.",
    "tip": "Distinct from general prompt injection"
  },
  {
    "term": "AI Hallucination (Obj 2.6)",
    "domain": "D2",
    "v8": true,
    "def": "When an AI model generates confident, plausible-sounding outputs that are factually false or fabricated.",
    "tip": "Requires human verification"
  },
  {
    "term": "Model Evasion (Obj 2.6)",
    "domain": "D2",
    "v8": true,
    "def": "Crafting subtle adversarial inputs at inference time to fool an AI classifier (e.g., bypassing malware or spam detection).",
    "tip": "Inference-time attack"
  },
  {
    "term": "Passkeys (Obj 4.5)",
    "domain": "D4",
    "v8": true,
    "def": "Phishing-resistant FIDO2/WebAuthn credentials using device-bound asymmetric key pairs tied to the legitimate domain.",
    "tip": "New in SY0-801 (Obj 4.5)"
  },
  {
    "term": "gMSA (Obj 3.2)",
    "domain": "D3",
    "v8": true,
    "def": "Group Managed Service Account — Active Directory account that automatically rotates complex passwords for services across multiple servers.",
    "tip": "New acronym in SY0-801"
  },
  {
    "term": "SSE (Obj 4.1)",
    "domain": "D4",
    "v8": true,
    "def": "Security Service Edge — cloud-delivered convergence of SWG, CASB, and ZTNA to secure remote users and SaaS access.",
    "tip": "New acronym in SY0-801"
  },
  {
    "term": "CSPM (Obj 4.4)",
    "domain": "D4",
    "v8": true,
    "def": "Cloud Security Posture Management — automated tool that continuously detects cloud misconfigurations and compliance drift.",
    "tip": "New acronym in SY0-801"
  },
  {
    "term": "BIMI (Obj 4.1)",
    "domain": "D4",
    "v8": true,
    "def": "Brand Indicators for Message Identification — displays verified brand logos in supported email clients when DMARC is enforced.",
    "tip": "Requires DMARC quarantine/reject"
  },
  {
    "term": "Quishing (Obj 2.5)",
    "domain": "D2",
    "v8": true,
    "def": "QR Code Phishing — embedding malicious URLs inside QR codes to bypass email text/link scanners and target mobile devices.",
    "tip": "New in SY0-801 (Obj 2.5)"
  },
  {
    "term": "PIR (Obj 4.7)",
    "domain": "D4",
    "v8": true,
    "def": "Post-Incident Report — formal review documenting incident timeline, root cause, response effectiveness, and lessons learned.",
    "tip": "New acronym in SY0-801"
  },
  {
    "term": "IPFIX (Obj 4.4)",
    "domain": "D4",
    "v8": true,
    "def": "IP Flow Information Export — standardized network flow telemetry protocol (successor to NetFlow) for traffic metadata analysis.",
    "tip": "New acronym in SY0-801"
  },
  {
    "term": "Living off the Land (LotL)",
    "domain": "D2",
    "v8": true,
    "def": "Attack technique abusing legitimate built-in OS tools (PowerShell, WMI, certutil) to evade malware detection.",
    "tip": "Obj 2.3 Threat Vector"
  },
  {
    "term": "Zero Trust (Obj 1.1 & 3.2)",
    "domain": "D1",
    "v8": false,
    "def": "Security model (\"never trust, always verify\") requiring continuous authentication, authorization, and microsegmentation regardless of network location.",
    "tip": "Control Plane + Data Plane"
  },
  {
    "term": "Compensating Control (Obj 1.1)",
    "domain": "D1",
    "v8": false,
    "def": "An alternative security control implemented when the primary control (such as patching a legacy system) is infeasible.",
    "tip": "Control Type"
  },
  {
    "term": "Perfect Forward Secrecy (PFS)",
    "domain": "D1",
    "v8": false,
    "def": "Property of key exchange (e.g., ECDHE) generating unique ephemeral session keys so past traffic stays safe if a long-term private key leaks.",
    "tip": "Obj 1.3 Cryptography"
  },
  {
    "term": "Digital Signature (Obj 1.3)",
    "domain": "D1",
    "v8": false,
    "def": "Hash of a message encrypted with the sender's PRIVATE key, providing integrity, authentication, and non-repudiation.",
    "tip": "Verified with sender's PUBLIC key"
  },
  {
    "term": "Change Advisory Board (CAB)",
    "domain": "D1",
    "v8": false,
    "def": "Cross-functional group that reviews, assesses risk, and approves or rejects proposed production changes.",
    "tip": "Obj 1.2 Change Management"
  },
  {
    "term": "RTO vs. RPO (Obj 3.4)",
    "domain": "D3",
    "v8": false,
    "def": "RTO = maximum tolerable downtime; RPO = maximum tolerable data loss measured in time back to last backup.",
    "tip": "Time to Recover vs Data Point"
  },
  {
    "term": "Tokenization (Obj 3.3)",
    "domain": "D3",
    "v8": false,
    "def": "Replacing sensitive data (like a credit card number) with a non-sensitive placeholder token mapped in a secure vault.",
    "tip": "Common in PCI DSS"
  },
  {
    "term": "Fail-Closed vs. Fail-Open",
    "domain": "D3",
    "v8": false,
    "def": "Fail-Closed blocks all access when a security device fails (prioritizes security); Fail-Open permits traffic (prioritizes availability/safety).",
    "tip": "Obj 3.2 Architecture"
  },
  {
    "term": "SIEM vs. SOAR (Obj 4.4 & 4.6)",
    "domain": "D4",
    "v8": false,
    "def": "SIEM aggregates/correlates logs and alerts; SOAR orchestrates automated response playbooks across security tools.",
    "tip": "Visibility vs Automated Action"
  },
  {
    "term": "Order of Volatility (Obj 4.8)",
    "domain": "D4",
    "v8": false,
    "def": "Forensic rule to collect the most transient evidence first: CPU cache/registers -> RAM -> network state -> disk -> backups.",
    "tip": "Capture RAM before power off"
  },
  {
    "term": "SAML vs. OAuth 2.0 (Obj 4.5)",
    "domain": "D4",
    "v8": false,
    "def": "SAML 2.0 is XML-based enterprise SSO authentication; OAuth 2.0 is token-based delegated authorization for APIs.",
    "tip": "AuthN vs AuthZ"
  },
  {
    "term": "Credentialed Scan (Obj 4.3)",
    "domain": "D4",
    "v8": false,
    "def": "Vulnerability scan that authenticates to target hosts to inspect patch levels and local configs accurately.",
    "tip": "Fewer false negatives"
  },
  {
    "term": "ALE = SLE × ARO (Obj 5.2)",
    "domain": "D5",
    "v8": false,
    "def": "Annualized Loss Expectancy equals Single Loss Expectancy (Asset Value × Exposure Factor) times Annualized Rate of Occurrence.",
    "tip": "Quantitative Risk Math"
  },
  {
    "term": "Policy vs. Guideline (Obj 5.1)",
    "domain": "D5",
    "v8": false,
    "def": "Policies are mandatory high-level management rules; Guidelines are recommended, non-mandatory best practices.",
    "tip": "GRC Hierarchy"
  },
  {
    "term": "SOC 2 Type II (Obj 5.3)",
    "domain": "D5",
    "v8": false,
    "def": "Independent audit report evaluating whether a vendor's security controls operated effectively over a sustained period (e.g., 6–12 months).",
    "tip": "Stronger than Type I"
  },
  {
    "term": "BAA (Obj 5.3)",
    "domain": "D5",
    "v8": false,
    "def": "Business Associate Agreement — legally required contract for third-party vendors handling HIPAA Protected Health Information (PHI).",
    "tip": "Healthcare Compliance"
  },
  {
    "term": "Gray Box Testing (Obj 5.5)",
    "domain": "D5",
    "v8": false,
    "def": "Partially known environment penetration test where the tester receives limited info (e.g., user credentials or architecture overview).",
    "tip": "Between Black & White Box"
  },
  {
    "term": "Human Risk Management (Obj 5.6)",
    "domain": "D5",
    "v8": false,
    "def": "Measuring and improving actual employee security behaviors (like reporting phishing) rather than just tracking training completion.",
    "tip": "Behavior > Checkboxes"
  }
];
