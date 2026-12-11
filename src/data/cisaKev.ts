import type { CisaKevEntry } from '../types/academy';

export const CISA_KEV_CATALOG_VERSION = "2026.12.10";

export const CISA_KEV_SAMPLE: CisaKevEntry[] = [
  {
    "cveID": "CVE-2026-142748",
    "vendorProject": "Microsoft",
    "product": ".NET Framework",
    "vulnerabilityName": "Microsoft .NET Framework Code Injection Vulnerability",
    "dateAdded": "2026-12-09",
    "dueDate": "2026-12-12",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "Microsoft .NET Framework contains a code injection vulnerability in the ASP.NET dynamic compilation pipeline that allows an unauthenticated attacker to execute arbitrary code via a specially crafted HTTP request path processed by an affected application.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2024-10441",
    "vendorProject": "Synology",
    "product": "DiskStation Manager (DSM)",
    "vulnerabilityName": "Synology DiskStation Manager (DSM) Improper Encoding or Escaping of Output Vulnerability",
    "dateAdded": "2026-11-18",
    "dueDate": "2026-11-21",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "Synology DSM contains an improper encoding or escaping of output vulnerability in the system plugin daemon in Synology BeeStation OS (BSM) that could allow a remote attacker to execute arbitrary code via unspecified vectors.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-59310",
    "vendorProject": "Broadcom",
    "product": "VMware vCenter",
    "vulnerabilityName": "Broadcom VMware vCenter Path Traversal Vulnerability",
    "dateAdded": "2026-08-18",
    "dueDate": "2026-08-21",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "Broadcom VMware vCenter contains a path traversal vulnerability which could allow a threat actor with network access to vCenter to execute arbitrary code.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-72898",
    "vendorProject": "Metabase",
    "product": "Metabase",
    "vulnerabilityName": "Metabase SQL Injection Vulnerability",
    "dateAdded": "2026-08-11",
    "dueDate": "2026-08-14",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "Metabase contains a SQL Injection vulnerability that allows an unauthenticated remote attacker to inject arbitrary SQL into the Metabase application database, which can give them administrator access to the instance. From there, the attacker could change the application configuration, steal stored credentials for the connected databases, read any data accessible through those connections, and export data.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-63077",
    "vendorProject": "JetBrains",
    "product": "TeamCity",
    "vulnerabilityName": "JetBrains TeamCity Deserialization of Untrusted Data Vulnerability",
    "dateAdded": "2026-08-05",
    "dueDate": "2026-08-08",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "JetBrains TeamCity contains a deserialization of untrusted data vulnerability that could allow unauthenticated remote code execution via the agent polling protocol.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-20316",
    "vendorProject": "Cisco",
    "product": "Secure Firewall Management Center (FMC)",
    "vulnerabilityName": "Cisco Secure Firewall Management Center Use of Hard-coded Password Vulnerability",
    "dateAdded": "2026-07-29",
    "dueDate": "2026-08-01",
    "knownRansomwareCampaignUse": "Known",
    "shortDescription": "Cisco Secure Firewall Management Center (FMC) formerly known as Firepower Management Center contains a use of hard-coded password vulnerability that could allow an unauthenticated, remote attacker to log in to an affected device using a low-privileged account to access sensitive data within the impacted systems.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-136858",
    "vendorProject": "JetBrains",
    "product": "TeamCity",
    "vulnerabilityName": "JetBrains TeamCity Authorization Bypass Through User-Controlled Key Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "2026-12-13",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "JetBrains TeamCity On-Premises contains an authorization bypass through user-controlled key vulnerability in build-agent registration that allows an unauthenticated remote attacker to impersonate and take over an authorized build agent. Successful exploitation may allow an attacker to intercept builds, access build secrets, and tamper with build results and artifacts.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-147577",
    "vendorProject": "Fortinet",
    "product": "FortiAnalyzer and FortiManager",
    "vulnerabilityName": "Fortinet FortiAnalyzer and FortiManager Improper Authentication Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "2026-12-13",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "Fortinet FortiAnalyzer and FortiManager contain an improper authentication vulnerability that allows an unauthenticated attacker to execute administrative commands on the affected device via crafted HTTP or HTTPS requests.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-0342",
    "vendorProject": "Palo Alto Networks",
    "product": "PAN-OS",
    "vulnerabilityName": "Palo Alto PAN-OS Improper Verification of Cryptographic Signature Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "2026-12-24",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "Palo Alto Networks PAN-OS contains an improper verification of cryptographic signature vulnerability in SAML authentication that allows an unauthenticated attacker to cause a denial of service or cause the affected firewall to make unauthorized requests to internal services.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-105519",
    "vendorProject": "Microsoft",
    "product": "Windows",
    "vulnerabilityName": "Microsoft Windows Improper Resolution of Path Equivalence Vulnerability",
    "dateAdded": "2026-12-10",
    "dueDate": "2026-12-13",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "Microsoft Windows Internet Information Services (IIS) contains an improper resolution of path equivalence vulnerability that allows an unauthenticated attacker to execute code over a network. Successful exploitation requires an affected application to use ASP.NET Forms authentication and configuration-based access restrictions on a protected endpoint.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-23871",
    "vendorProject": "Meta Platforms",
    "product": "WhatsApp",
    "vulnerabilityName": "Meta Platforms WhatsApp Improper Input Validation Vulnerability",
    "dateAdded": "2026-12-09",
    "dueDate": "2026-12-23",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "Meta Platforms WhatsApp contains an improper input validation that could have caused a target's device to reveal its IP information to an attacker if an attacker sent media from an attacker-controlled URL when a crafted Click to WhatsApp ad-reply message was rendered and displayed in a message thread.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  },
  {
    "cveID": "CVE-2026-52910",
    "vendorProject": "Linux",
    "product": "Kernel",
    "vulnerabilityName": "Linux Kernel BPF Reuseport Race Condition Vulnerability",
    "dateAdded": "2026-12-09",
    "dueDate": "2026-12-12",
    "knownRansomwareCampaignUse": "Unknown",
    "shortDescription": "Linux Kernel contains a race condition in the BPF reuseport mechanism due to improper synchronization when a cBPF program is detached while existing readers may still access it. This condition can result in use-after-free and memory corruption. An attacker with local access may exploit the vulnerability to escalate privileges and potentially obtain root-level execution.",
    "requiredAction": "Apply mitigations in accordance with vendor instructions, ensuring compliance with CISA’s BOD 26-04 Prioritizing Security Updates Based on Risk (see URL in Notes) guidance and CISA’s “Forensics Triage Requirements” (see URL in Notes). Follow applicable BOD 26-04 guidance for cloud services or discontinue use of the product if mitigations are unavailable. Stakeholders are responsible for evaluating each asset's internet exposure and ensuring adherence to BOD 26-04 patching guidelines."
  }
];
