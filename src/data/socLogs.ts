import type { SocLogEntry } from '../types/academy';

/**
 * Curated synthetic SOC telemetry dataset for Project 2 (SOC Mini-Lab).
 * Aligned with NIST SP 800-92, RFC 5424 Syslog, Windows Event / Sysmon schemas,
 * MITRE ATT&CK techniques, and RFC 5737 / RFC 1918 documentation/lab IP ranges.
 */
export const SOC_LOG_DATASET: SocLogEntry[] = [
  {
    id: 'SOC-001',
    timestamp: '2026-12-10T14:22:18Z',
    source: 'Wazuh / Sysmon',
    eventId: 'Sysmon-1 / Wazuh-92052',
    severity: 'Critical',
    host: 'ws-fin-04.lab.local',
    user: 'j.miller',
    srcIp: '10.10.10.24',
    mitreId: 'T1059.001',
    mitreTactic: 'Execution',
    summary: 'Non-admin user launched powershell.exe with -EncodedCommand',
    rawLog:
      '{"timestamp":"2026-12-10T14:22:18Z","agent":{"name":"ws-fin-04"},"win":{"eventdata":{"image":"C:\\\\Windows\\\\System32\\\\WindowsPowerShell\\\\v1.0\\\\powershell.exe","commandLine":"powershell.exe -NoP -NonI -W Hidden -EncodedCommand SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAIABOAGUAdAAuAFcAZQBiAEMAbABpAGUAbgB0ACkA","user":"LAB\\\\j.miller"}}}',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: Standard finance user j.miller executed hidden, non-interactive PowerShell with -EncodedCommand (decodes to IEX download cradle). Isolate host and inspect network connections.',
  },
  {
    id: 'SOC-002',
    timestamp: '2026-12-10T14:35:04Z',
    source: 'Linux Auth / SSH',
    eventId: 'sshd / Wazuh-5712',
    severity: 'High',
    host: 'srv-app-01.lab.local',
    user: 'svc-deploy',
    srcIp: '198.51.100.44',
    destIp: '10.10.20.14',
    mitreId: 'T1110.001',
    mitreTactic: 'Credential Access',
    summary: '42 failed SSH password attempts followed by successful login',
    rawLog:
      '<38>1 2026-12-10T14:35:04Z srv-app-01 sshd 4192 - - Accepted password for svc-deploy from 198.51.100.44 port 51822 ssh2 (preceded by 42 Failed password events in 90s)',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: Brute-force password guessing from external IP 198.51.100.44 succeeded on svc-deploy. Revoke session, rotate credentials, enforce key-only SSH + MFA, and block source IP.',
  },
  {
    id: 'SOC-003',
    timestamp: '2026-12-10T15:00:12Z',
    source: 'Firewall / NetFlow',
    eventId: 'OPNsense-Drop / Suricata-2010935',
    severity: 'Medium',
    host: 'fw-edge-01.lab.local',
    user: 'N/A',
    srcIp: '10.10.30.15',
    destIp: '10.10.20.0/24',
    mitreId: 'T1046',
    mitreTactic: 'Discovery',
    summary: 'Rapid TCP SYN sweep across VLAN 20 server subnet ports 22–8443',
    rawLog:
      '2026-12-10T15:00:12Z fw-edge-01 filterlog: rule=44,action=pass,dir=in,proto=tcp,src=10.10.30.15,dst=10.10.20.10-10.10.20.25,flags=S,note=Scheduled_Greenbone_Vuln_Scan',
    expectedVerdict: 'fp',
    triageRationale:
      'False Positive (Benign): 10.10.30.15 is the authorized Greenbone/OpenVAS scanner in Management VLAN 30 running its scheduled weekly scan. Add a Wazuh/Suricata suppression rule scoped to this scanner IP and schedule.',
  },
  {
    id: 'SOC-004',
    timestamp: '2026-12-10T15:18:49Z',
    source: 'Wazuh / Sysmon',
    eventId: 'WinEvent-7045',
    severity: 'Critical',
    host: 'ws-fin-04.lab.local',
    user: 'SYSTEM',
    srcIp: '10.10.10.24',
    mitreId: 'T1543.003',
    mitreTactic: 'Persistence',
    summary: 'Suspicious Windows service installed from C:\\Users\\Public\\',
    rawLog:
      '{"EventID":7045,"Computer":"ws-fin-04.lab.local","ServiceName":"WinUpdateSvc","ImagePath":"C:\\\\Users\\\\Public\\\\svchost_upd.exe","ServiceType":"user mode service","StartType":"auto start"}',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: Legitimate Windows services never run from C:\\Users\\Public\\. This indicates persistence following the PowerShell execution on ws-fin-04.',
  },
  {
    id: 'SOC-005',
    timestamp: '2026-12-11T02:00:05Z',
    source: 'Wazuh / Sysmon',
    eventId: 'WinEvent-4624',
    severity: 'Low',
    host: 'cjnf-dc01.lab.local',
    user: 'svc-backup',
    srcIp: '10.10.20.12',
    destIp: '10.10.20.20',
    mitreId: 'T1078',
    mitreTactic: 'Valid Accounts',
    summary: 'Off-hours network logon (Logon Type 3) by backup service account',
    rawLog:
      '{"EventID":4624,"LogonType":3,"TargetUserName":"svc-backup","IpAddress":"10.10.20.12","WorkstationName":"srv-backup-01","TimeCreated":"2026-12-11T02:00:05Z"}',
    expectedVerdict: 'fp',
    triageRationale:
      'False Positive (Benign): Expected 02:00 UTC nightly backup job from srv-backup-01 (10.10.20.12). Tune off-hours alert rule to allowlist svc-backup only from 10.10.20.12 between 01:55–03:00 UTC.',
  },
  {
    id: 'SOC-006',
    timestamp: '2026-12-11T03:41:30Z',
    source: 'Firewall / NetFlow',
    eventId: 'Zeek-Conn / Suricata-2031901',
    severity: 'High',
    host: 'ws-fin-04.lab.local',
    user: 'N/A',
    srcIp: '10.10.10.24',
    destIp: '203.0.113.88',
    mitreId: 'T1071.001',
    mitreTactic: 'Command and Control',
    summary: 'Periodic 60-second outbound TLS beacons to uncategorized IP:8443',
    rawLog:
      '{"ts":"2026-12-11T03:41:30Z","id.orig_h":"10.10.10.24","id.resp_h":"203.0.113.88","id.resp_p":8443,"proto":"tcp","duration":0.14,"orig_bytes":256,"resp_bytes":128,"interval_pattern":"60s_jitter_2pct"}',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: Consistent 60s fixed-interval outbound traffic with uniform byte sizes from compromised ws-fin-04 to external IP 203.0.113.88:8443 is a classic C2 beacon. Block egress IP at OPNsense.',
  },
  {
    id: 'SOC-007',
    timestamp: '2026-12-11T04:10:22Z',
    source: 'Wazuh / Sysmon',
    eventId: 'WinEvent-4720 / 4732',
    severity: 'Critical',
    host: 'ws-fin-04.lab.local',
    user: 'support_tmp',
    srcIp: '10.10.10.24',
    mitreId: 'T1136.001',
    mitreTactic: 'Persistence',
    summary: 'New local account created and added to local Administrators group',
    rawLog:
      '{"EventIDs":[4720,4732],"Computer":"ws-fin-04.lab.local","SubjectUserName":"SYSTEM","TargetUserName":"support_tmp","GroupName":"Administrators","ChangeTicket":"NONE"}',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: Unauthorized local administrator account creation with no change ticket. Disable support_tmp, collect forensic triage image, and re-image endpoint.',
  },
  {
    id: 'SOC-008',
    timestamp: '2026-12-11T06:15:09Z',
    source: 'Linux Auth / SSH',
    eventId: 'sudo / Wazuh-5402',
    severity: 'Low',
    host: 'srv-app-01.lab.local',
    user: 'c.miller',
    srcIp: '10.10.30.5',
    mitreId: 'T1548.003',
    mitreTactic: 'Privilege Escalation',
    summary: 'Admin executed sudo apt update from designated Management Jump Host',
    rawLog:
      '<86>1 2026-12-11T06:15:09Z srv-app-01 sudo - - - c.miller : TTY=pts/0 ; PWD=/home/c.miller ; USER=root ; COMMAND=/usr/bin/apt update (SSH_CLIENT=10.10.30.5)',
    expectedVerdict: 'fp',
    triageRationale:
      'False Positive (Benign): Routine package metadata refresh by authorized admin c.miller originating from Management Jump Host 10.10.30.5 (matches Project 1 VLAN 30 policy).',
  },
  {
    id: 'SOC-009',
    timestamp: '2026-12-11T07:02:44Z',
    source: 'Wazuh / Sysmon',
    eventId: 'Sysmon-10',
    severity: 'Critical',
    host: 'ws-fin-04.lab.local',
    user: 'SYSTEM',
    srcIp: '10.10.10.24',
    mitreId: 'T1003.001',
    mitreTactic: 'Credential Access',
    summary: 'rundll32.exe requested PROCESS_VM_READ access to lsass.exe',
    rawLog:
      '{"EventID":10,"SourceImage":"C:\\\\Windows\\\\System32\\\\rundll32.exe","TargetImage":"C:\\\\Windows\\\\System32\\\\lsass.exe","GrantedAccess":"0x1010","CallTrace":"comsvcs.dll+0x389c0"}',
    expectedVerdict: 'tp',
    triageRationale:
      'True Positive: rundll32.exe invoking comsvcs.dll (MiniDump) against lsass.exe is an unmistakable credential dumping technique. Immediately isolate host and reset domain/cached credentials.',
  },
  {
    id: 'SOC-010',
    timestamp: '2026-12-11T08:00:31Z',
    source: 'Linux Auth / SSH',
    eventId: 'Wazuh-FIM-550',
    severity: 'Medium',
    host: 'srv-web-01.lab.local',
    user: 'root',
    srcIp: '10.10.20.11',
    mitreId: 'T1565.001',
    mitreTactic: 'Impact',
    summary: 'File integrity checksum changed on /etc/apt/apt.conf.d/50unattended-upgrades',
    rawLog:
      '{"rule":{"id":"550","description":"Integrity checksum changed"},"syscheck":{"path":"/etc/apt/apt.conf.d/50unattended-upgrades","uname_after":"root"},"note":"Approved_Patch_Window_Fri_0800_UTC"}',
    expectedVerdict: 'fp',
    triageRationale:
      'False Positive (Benign): Expected configuration update during the approved Friday 08:00 UTC maintenance window. Verify change ticket match and update FIM baseline.',
  },
];
