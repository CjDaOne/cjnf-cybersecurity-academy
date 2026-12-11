import type { NistControl } from '../types/academy';

export const NIST_800_171_CONTROLS: NistControl[] = [
  {
    "id": "03.01.01",
    "family": "Access Control",
    "title": "Account Management",
    "statement": "Define the types of system accounts allowed and prohibited. Create, enable, modify, disable, and remove system accounts in accordance with policy, procedures, prerequisites, and criteria. Specify: Authorized users of the system, Group and role membership, and Access authorizations (i.e., privileges) for each account. Authorize access to the system based on: A valid access autho...",
    "mappedProject": "Project 3 (IAM / AD)"
  },
  {
    "id": "03.01.02",
    "family": "Access Control",
    "title": "Access Enforcement",
    "statement": "Enforce approved authorizations for logical access to CUI and system resources in accordance with applicable access control policies.",
    "mappedProject": "Project 3 (RBAC)"
  },
  {
    "id": "03.01.05",
    "family": "Access Control",
    "title": "Least Privilege",
    "statement": "Allow only authorized system access for users (or processes acting on behalf of users) that is necessary to accomplish assigned organizational tasks. Authorize access to [organization-defined parameter] and [organization-defined parameter]. Review the privileges assigned to roles or classes of users [organization-defined parameter] to validate the need for such privileges. Reas...",
    "mappedProject": "Project 3 (Least Privilege)"
  },
  {
    "id": "03.01.12",
    "family": "Access Control",
    "title": "Remote Access",
    "statement": "Establish usage restrictions, configuration requirements, and connection requirements for each type of allowable remote system access. Authorize each type of remote system access prior to establishing such connections. Route remote access to the system through authorized and managed access control points. Authorize the remote execution of privileged commands and remote access t...",
    "mappedProject": "Project 1 (VPN Remote Access)"
  },
  {
    "id": "03.03.01",
    "family": "Audit and Accountability",
    "title": "Event Logging",
    "statement": "Specify the following event types selected for logging within the system: [organization-defined parameter]. Review and update the event types selected for logging [organization-defined parameter].",
    "mappedProject": "Project 2 (Wazuh SIEM)"
  },
  {
    "id": "03.03.02",
    "family": "Audit and Accountability",
    "title": "Audit Record Content",
    "statement": "Include the following content in audit records: What type of event occurred When the event occurred Where the event occurred Source of the event Outcome of the event Identity of the individuals, subjects, objects, or entities associated with the event Provide additional information for audit records as needed.",
    "mappedProject": "Project 2 (Audit Logging)"
  },
  {
    "id": "03.04.01",
    "family": "Configuration Management",
    "title": "Baseline Configuration",
    "statement": "Develop and maintain under configuration control, a current baseline configuration of the system. Review and update the baseline configuration of the system [organization-defined parameter] and when system components are installed or modified.",
    "mappedProject": "Project 4 (Baseline Config)"
  },
  {
    "id": "03.04.02",
    "family": "Configuration Management",
    "title": "Configuration Settings",
    "statement": "Establish, document, and implement the following configuration settings for the system that reflect the most restrictive mode consistent with operational requirements: [organization-defined parameter] . Identify, document, and approve any deviations from established configuration settings.",
    "mappedProject": "Project 4 (Hardening)"
  },
  {
    "id": "03.05.03",
    "family": "Identification and Authentication",
    "title": "Multi-Factor Authentication",
    "statement": "Implement multi-factor authentication for access to privileged and non-privileged accounts.",
    "mappedProject": "Project 3 (MFA)"
  },
  {
    "id": "03.06.01",
    "family": "Incident Response",
    "title": "Incident Handling",
    "statement": "Implement an incident-handling capability that is consistent with the incident response plan and includes preparation, detection and analysis, containment, eradication, and recovery.",
    "mappedProject": "Project 2 (IR Playbook)"
  },
  {
    "id": "03.11.01",
    "family": "Risk Assessment",
    "title": "Risk Assessment",
    "statement": "Assess the risk (including supply chain risk) of unauthorized disclosure resulting from the processing, storage, or transmission of CUI. Update risk assessments [organization-defined parameter].",
    "mappedProject": "Project 4 (Risk Assessment)"
  },
  {
    "id": "03.11.02",
    "family": "Risk Assessment",
    "title": "Vulnerability Monitoring and Scanning",
    "statement": "Monitor and scan the system for vulnerabilities [organization-defined parameter] and when new vulnerabilities affecting the system are identified. Remediate system vulnerabilities within [organization-defined parameter]. Update system vulnerabilities to be scanned [organization-defined parameter] and when new vulnerabilities are identified and reported.",
    "mappedProject": "Project 4 (Vuln Scanning)"
  },
  {
    "id": "03.13.01",
    "family": "System and Communications Protection",
    "title": "Boundary Protection",
    "statement": "Monitor and control communications at external managed interfaces to the system and key internal managed interfaces within the system. Implement subnetworks for publicly accessible system components that are physically or logically separated from internal networks. Connect to external systems only through managed interfaces that consist of boundary protection devices arranged i...",
    "mappedProject": "Project 1 (Firewall / VLANs)"
  },
  {
    "id": "03.13.08",
    "family": "System and Communications Protection",
    "title": "Transmission and Storage Confidentiality",
    "statement": "Implement cryptographic mechanisms to prevent the unauthorized disclosure of CUI during transmission and while in storage.",
    "mappedProject": "Project 1 (VPN / TLS)"
  },
  {
    "id": "03.14.01",
    "family": "System and Information Integrity",
    "title": "Flaw Remediation",
    "statement": "Identify, report, and correct system flaws. Install security-relevant software and firmware updates within [organization-defined parameter] of the release of the updates.",
    "mappedProject": "Project 4 (Patch Flaws)"
  },
  {
    "id": "03.14.06",
    "family": "System and Information Integrity",
    "title": "System Monitoring",
    "statement": "Monitor the system to detect: Attacks and indicators of potential attacks and Unauthorized connections. Identify unauthorized use of the system. Monitor inbound and outbound communications traffic to detect unusual or unauthorized activities or conditions.",
    "mappedProject": "Project 2 (SIEM Monitoring)"
  }
];
