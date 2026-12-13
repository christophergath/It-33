import type {
  CliDrill,
  OperatorRubricTask,
  PapTraceTask,
  TroubleshootingScenario,
} from '../engine/practiceLabsEngine';

// ============================================================================
// 1. Troubleshooting Scenarios (Realistic Configs & Logs)
// ============================================================================

export const TROUBLESHOOTING_SCENARIOS: TroubleshootingScenario[] = [
  {
    id: 'ts_dns_spf',
    moduleId: 'M6',
    examPart: 'AP2',
    title: {
      de: 'Mail-Ausfall: Rechnungen werden von Kunden abgewiesen',
      en: 'Mail Delivery Failure: Customer Invoices Rejected',
    },
    ticket: {
      de: 'Ticket #4812: Seit heute Morgen lehnen externe Kunden-Mailserver unsere Rechnungen mit 550 DMARC Reject ab, nachdem das Marketing einen zweiten Newsletter-Dienst im DNS ergänzt hat. Klicke die fehlerhafte Zeile im DNS-/Log-Auszug an und wähle den korrekten Fix.',
      en: 'Ticket #4812: Since this morning, external mail servers reject our invoices with 550 DMARC Reject after marketing added a newsletter provider to DNS. Click the faulty line in the DNS/log output and choose the right fix.',
    },
    artifactTitle: 'dig TXT firma.de && tail -n 3 /var/log/mail.log',
    lines: [
      ';; ANSWER SECTION:',
      'firma.de.   300 IN MX  10 mail.firma.de.',
      'firma.de.   300 IN TXT "v=spf1 ip4:198.51.100.10 -all"',
      'firma.de.   300 IN TXT "v=spf1 include:spf.newsletter.example ~all"',
      '_dmarc.firma.de. 300 IN TXT "v=DMARC1; p=reject; rua=mailto:dmarc@firma.de"',
      'postfix/smtp[9412]: 550 5.7.1 DMARC validation failed (spf=permerror)',
    ],
    faultLineIndex: 3,
    fixOptions: [
      {
        de: 'Beide SPF-Einträge zu einem einzigen TXT-Record zusammenführen (`v=spf1 ip4:198.51.100.10 include:spf.newsletter.example -all`) und den zweiten Eintrag löschen.',
        en: 'Merge both SPF entries into one single TXT record (`v=spf1 ip4:198.51.100.10 include:spf.newsletter.example -all`) and delete the duplicate.',
      },
      {
        de: 'Den MX-Record von Priorität 10 auf Priorität 50 erhöhen.',
        en: 'Change the MX record priority from 10 to 50.',
      },
      {
        de: 'DNSSEC in der Zone komplett deaktivieren.',
        en: 'Disable DNSSEC across the entire zone.',
      },
      {
        de: 'Im ersten SPF-Record `-all` durch `+all` ersetzen.',
        en: 'Replace `-all` with `+all` in the first SPF record.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: 'Laut RFC 7208 darf eine Domain niemals zwei `v=spf1`-TXT-Records besitzen — der zweite Eintrag löst bei allen Empfängern `spf=permerror` aus. In Kombination mit `p=reject` im DMARC-Record werden Rechnungen abgelehnt.',
      en: 'RFC 7208 strictly forbids multiple `v=spf1` TXT records per domain — the duplicate triggers `spf=permerror`, causing DMARC `p=reject` to drop invoices.',
    },
    relatedLessonId: 'les_m6_dns_email_security',
  },
  {
    id: 'ts_linux_routing',
    moduleId: 'M1',
    examPart: 'AP1/AP2',
    title: {
      de: 'Linux-App-Server erreicht weder Gateway noch Internet',
      en: 'Linux App Server Cannot Reach Gateway or Internet',
    },
    ticket: {
      de: 'Ticket #4829: Nach einer VLSM-Umstellung des Server-VLANs (10.20.30.64/26) kann `srv-app02` andere Hosts im eigenen Subnetz anpingen, aber keinen anderen Standort und kein Internet erreichen. Finde die fehlerhafte Zeile in der Netzwerkkonfiguration.',
      en: 'Ticket #4829: After a VLSM migration to `10.20.30.64/26`, `srv-app02` can ping local neighbors in its subnet but cannot reach any other subnet or the Internet. Identify the faulty configuration line.',
    },
    artifactTitle: '/etc/netplan/01-server.yaml (srv-app02)',
    lines: [
      'network:',
      '  version: 2',
      '  ethernets:',
      '    ens192:',
      '      addresses: [10.20.30.75/26]',
      '      routes: [{ to: default, via: 10.20.30.1 }]',
      '      nameservers: { addresses: [10.20.30.66] }',
    ],
    faultLineIndex: 5,
    fixOptions: [
      {
        de: 'Das Default-Gateway auf die Router-IP innerhalb des `/26`-Subnetzes (`10.20.30.65`, gültiger Bereich `.65–.126`) umstellen und `netplan apply` ausführen.',
        en: 'Update the default gateway to the router IP inside the `/26` subnet (`10.20.30.65`, valid range `.65–.126`) and run `netplan apply`.',
      },
      {
        de: 'Den Nameserver auf `127.0.0.1` ändern.',
        en: 'Change the nameserver to `127.0.0.1`.',
      },
      {
        de: 'Die Subnetzmaske auf `/30` verkleinern.',
        en: 'Shrink the subnet mask to `/30`.',
      },
      {
        de: 'Netplan Version auf `1` zurücksetzen.',
        en: 'Downgrade netplan version to `1`.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: 'Das Subnetz `10.20.30.64/26` reicht von `10.20.30.64` (Netz-ID) bis `10.20.30.127` (Broadcast). Das alte Gateway `10.20.30.1` liegt außerhalb des eigenen Subnetzes (in `.0/26`) und ist auf Layer 2 per ARP nicht erreichbar!',
      en: '`10.20.30.64/26` spans `.64` through `.127`. The gateway `10.20.30.1` sits in a different subnet (`.0/26`) and cannot be resolved via Layer-2 ARP!',
    },
    relatedLessonId: 'les_m1_vlsm_ipv6',
  },
  {
    id: 'ts_ssh_hardening',
    moduleId: 'M3',
    examPart: 'AP2',
    title: {
      de: 'Security-Audit: DMZ-Bastion-Host droht Brute-Force-Übernahme',
      en: 'Security Audit: DMZ Bastion Host Vulnerable to Brute-Force',
    },
    ticket: {
      de: 'Ticket #4905: Unser SIEM meldet tausende fehlgeschlagene SSH-Logins auf dem DMZ-Sprungserver. Der Security-Audit fordert strikte Key-basierte Anmeldung ohne direkten Root-Login. Klicke die kritischste Fehlkonfiguration in `/etc/ssh/sshd_config` an.',
      en: 'Ticket #4905: Our SIEM flags thousands of failed SSH logins on the DMZ jump host. Policy mandates key-only auth with no direct root login. Click the most critical misconfiguration in `/etc/ssh/sshd_config`.',
    },
    artifactTitle: '/etc/ssh/sshd_config',
    lines: [
      'Port 22',
      'Protocol 2',
      'PubkeyAuthentication yes',
      'PermitRootLogin yes',
      'MaxAuthTries 3',
      'X11Forwarding no',
    ],
    faultLineIndex: 3,
    fixOptions: [
      {
        de: '`PermitRootLogin no` sowie `PasswordAuthentication no` setzen, Syntax mit `sshd -t` prüfen und `systemctl reload sshd` ausführen.',
        en: 'Set `PermitRootLogin no` and `PasswordAuthentication no`, validate with `sshd -t`, and run `systemctl reload sshd`.',
      },
      {
        de: '`PubkeyAuthentication no` setzen, damit nur noch Passwörter genutzt werden.',
        en: 'Set `PubkeyAuthentication no` to force password-only logins.',
      },
      {
        de: '`X11Forwarding yes` aktivieren, um Brute-Force zu blocken.',
        en: 'Enable `X11Forwarding yes` to block brute-force attempts.',
      },
      {
        de: '`Protocol 1` aktivieren für ältere Clients.',
        en: 'Enable `Protocol 1` for legacy clients.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: '`PermitRootLogin yes` erlaubt direkte Anmeldeversuche auf den bekannten Superuser-Account `root` aus dem Internet. Best Practice (BSI SYS.1.3): `PermitRootLogin no`, `PasswordAuthentication no`, Ed25519-Keys + Fail2ban.',
      en: '`PermitRootLogin yes` exposes the well-known `root` account directly to remote brute-force attacks. Hardening requires `PermitRootLogin no`, `PasswordAuthentication no`, and Ed25519 keys.',
    },
    relatedLessonId: 'les_s2_linux_server_admin',
  },
  {
    id: 'ts_vlan_trunk',
    moduleId: 'M1',
    examPart: 'AP2',
    title: {
      de: 'Switch-Uplink: Gäste-WLAN sieht interne Management-Broadcasts',
      en: 'Switch Uplink: Guest Wi-Fi Sees Internal Management Broadcasts',
    },
    ticket: {
      de: 'Ticket #4941: Zwischen Core-Switch (Native VLAN 99) und dem neuen Etagen-Switch SW-OG2 zeigt das Log `%CDP-4-NATIVE_VLAN_MISMATCH`. Finde die fehlkonfigurierte Zeile auf SW-OG2.',
      en: 'Ticket #4941: Between the Core Switch (Native VLAN 99) and new floor switch SW-OG2, logs alert `%CDP-4-NATIVE_VLAN_MISMATCH`. Click the misconfigured line on SW-OG2.',
    },
    artifactTitle: 'SW-OG2# show running-config interface GigabitEthernet0/24',
    lines: [
      'interface GigabitEthernet0/24',
      ' description Uplink-to-Core-SW1',
      ' switchport mode trunk',
      ' switchport trunk allowed vlan 10,20,99',
      ' switchport trunk native vlan 1',
      ' no shutdown',
    ],
    faultLineIndex: 4,
    fixOptions: [
      {
        de: 'Auf SW-OG2 `switchport trunk native vlan 99` angleichen, sodass beide Trunk-Enden dasselbe ungetaggte Native VLAN verwenden.',
        en: 'Align SW-OG2 to `switchport trunk native vlan 99` so both trunk ends share the same untagged native VLAN.',
      },
      {
        de: 'Den Uplink auf `switchport mode access` umstellen.',
        en: 'Change the uplink to `switchport mode access`.',
      },
      {
        de: 'Den Port mit `shutdown` dauerhaft deaktivieren.',
        en: 'Permanently disable the uplink using `shutdown`.',
      },
      {
        de: 'Alle VLANs außer VLAN 1 aus `allowed vlan` entfernen.',
        en: 'Remove all VLANs except VLAN 1 from `allowed vlan`.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: 'Bei 802.1Q-Trunks wird genau das Native VLAN ungetaggt übertragen. Unterschiedliche Native VLANs an beiden Enden (99 vs. 1) überbrücken zwei Sicherheitszonen ohne Router und lösen STP/CDP-Alarme aus.',
      en: '802.1Q transmits the native VLAN untagged. Mismatched native VLAN IDs across a trunk link bridge two separate broadcast domains and trigger CDP/STP alerts.',
    },
    relatedLessonId: 'les_s2_vlan_routing_wlan',
  },
  {
    id: 'ts_php_sqli_pdo',
    moduleId: 'M6',
    examPart: 'AP2',
    title: {
      de: 'Pentest-Fund: Login-Skript in PHP anfällig für SQL-Injection',
      en: 'Pentest Finding: PHP Login Script Vulnerable to SQL Injection',
    },
    ticket: {
      de: 'Ticket #4978: Der externe Sicherheitsprüfer konnte sich im Intranet mit `admin\' --` ohne Passwort anmelden! Klicke die verwundbare Zeile im PHP-Code an und wähle die korrekte Absicherung.',
      en: 'Ticket #4978: An external pentester bypassed intranet login using `admin\' --` without a password! Click the vulnerable PHP line and choose the proper fix.',
    },
    artifactTitle: '/var/www/intranet/login.php',
    lines: [
      '<?php',
      '$email = $_POST["email"] ?? "";',
      '$password = $_POST["password"] ?? "";',
      '$sql = "SELECT id, pw_hash FROM users WHERE email = \'" . $email . "\'";',
      '$user = $pdo->query($sql)->fetch();',
      'if ($user && password_verify($password, $user["pw_hash"])) {',
      '    $_SESSION["uid"] = $user["id"];',
      '}',
    ],
    faultLineIndex: 3,
    fixOptions: [
      {
        de: 'Direkte String-Verkettung entfernen und ein PDO Prepared Statement (`$pdo->prepare("... WHERE email = ?")` + `execute([$email])`) nutzen.',
        en: 'Remove string concatenation and switch to a PDO Prepared Statement (`$pdo->prepare("... WHERE email = ?")` + `execute([$email])`).',
      },
      {
        de: '`password_verify()` durch `md5()` ersetzen.',
        en: 'Replace `password_verify()` with `md5()`.',
      },
      {
        de: 'Das HTML-Formular von `POST` auf `GET` umstellen.',
        en: 'Switch the HTML form method from `POST` to `GET`.',
      },
      {
        de: 'Die `$_SESSION["uid"]`-Zeile entfernen.',
        en: 'Remove the `$_SESSION["uid"]` assignment.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: 'Das direkte Aneinanderhängen von `$_POST["email"]` an den SQL-String ermöglicht SQL-Injection. Prepared Statements trennen SQL-Code und Parameterwerte strikt auf Protokollebene.',
      en: 'Concatenating `$_POST["email"]` directly into SQL allows injection. PDO Prepared Statements separate SQL syntax from bound parameter values.',
    },
    relatedLessonId: 'les_web_php_backend',
  },
  {
    id: 'ts_win11_gpo_firewall',
    moduleId: 'M3',
    examPart: 'AP1/AP2',
    title: {
      de: 'Windows-11-Hardening-Skript: Kritischer Sicherheitsfehler im Audit',
      en: 'Windows 11 Hardening Script: Critical Security Audit Finding',
    },
    ticket: {
      de: 'Ticket #4992: Ein neuer Kollege hat ein PowerShell-Einrichtungsskript für 30 neue Windows-11-Notebooks geschrieben. Eine Zeile verstößt massiv gegen Least Privilege & BSI-Vorgaben — finde sie!',
      en: 'Ticket #4992: A junior admin wrote a PowerShell provisioning script for 30 new Windows 11 laptops. One line severely violates Least Privilege—spot it!',
    },
    artifactTitle: 'setup-win11-workstation.ps1',
    lines: [
      '# Basis-Konfiguration Windows 11 Pro Notebook',
      'Enable-BitLocker -MountPoint "C:" -EncryptionMethod XtsAes256 -TpmProtector',
      'Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True',
      'New-LocalUser -Name "m.schmidt" -FullName "Max Schmidt"',
      'Add-LocalGroupMember -Group "Administrators" -Member "m.schmidt"',
      'winget upgrade --all --silent --accept-source-agreements',
    ],
    faultLineIndex: 4,
    fixOptions: [
      {
        de: '`m.schmidt` der Standardgruppe `Users` statt `Administrators` zuweisen (Least Privilege) und für Admin-Aufgaben ein getrenntes Admin-Konto nutzen.',
        en: 'Assign `m.schmidt` to standard `Users` instead of `Administrators` (Least Privilege) and keep a separate admin account for elevation.',
      },
      {
        de: '`Enable-BitLocker` aus dem Skript löschen.',
        en: 'Delete `Enable-BitLocker` from the script.',
      },
      {
        de: 'Die Windows-Firewall im Public-Profil deaktivieren.',
        en: 'Disable Windows Firewall on the Public profile.',
      },
      {
        de: '`winget upgrade` entfernen, damit alte Software-Versionen bleiben.',
        en: 'Remove `winget upgrade` so outdated software stays installed.',
      },
    ],
    correctFixIndex: 0,
    explanation: {
      de: 'Standard-Mitarbeiter dürfen im Alltag niemals lokale Administratorrechte besitzen — ein einziger Phishing-Klick könnte sonst BitLocker, Firewall und EDR manipulieren.',
      en: 'Standard users must never run daily work as local Administrators—otherwise malware inherits full system privileges.',
    },
    relatedLessonId: 'les_win11_admin_shortcuts',
  },
];

// ============================================================================
// 2. CLI Command Drills (Linux Bash, PowerShell, Cisco IOS)
// ============================================================================

export const CLI_DRILLS: CliDrill[] = [
  {
    id: 'cli_ss_ports',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'admin@srv-web01:~$',
    title: { de: 'Offene TCP/UDP-Sockets & Prozesse anzeigen', en: 'Inspect Listening TCP/UDP Sockets & Processes' },
    task: {
      de: 'Liste alle lauschenden (listening) TCP- und UDP-Sockets numerisch (ohne DNS/Service-Namensauflösung) inklusive zugehörigem Prozessnamen mit dem modernen Linux-Tool `ss` auf.',
      en: 'List all listening TCP and UDP sockets numerically (no DNS/service name resolution) including owning process names using modern Linux `ss`.',
    },
    hint: {
      de: 'Nutze `ss` mit den kombinierten Flags für TCP (`-t`), UDP (`-u`), Listening (`-l`), Numerisch (`-n`) und Prozesse (`-p`).',
      en: 'Use `ss` with flags for TCP (`-t`), UDP (`-u`), Listening (`-l`), Numeric (`-n`), and Processes (`-p`).',
    },
    patterns: [
      { commands: ['ss'], requiredGroups: [], requiredShortFlags: ['t', 'u', 'l', 'n', 'p'] },
      { commands: ['netstat'], requiredGroups: [], requiredShortFlags: ['t', 'u', 'l', 'n', 'p'] },
    ],
    canonicalCommand: 'ss -tulnp',
    simulatedOutput: `Netid State  Local Address:Port   Peer Address:Port Process
tcp   LISTEN 0.0.0.0:22           0.0.0.0:*         users:(("sshd",pid=814,fd=3))
tcp   LISTEN 0.0.0.0:443          0.0.0.0:*         users:(("nginx",pid=1120,fd=6))
udp   UNCONN 127.0.0.53%lo:53     0.0.0.0:*         users:(("systemd-resolve",pid=602,fd=13))`,
    explanation: {
      de: '`ss -tulnp` (oder `-tulpen`) ist der moderne Nachfolger von `netstat` aus `iproute2` und gehört zu den wichtigsten Linux-Diagnosebefehlen in der AP2.',
      en: '`ss -tulnp` replaces legacy `netstat` in `iproute2` and quickly reveals exposed ports and owning daemons.',
    },
    relatedLessonId: 'les_s2_linux_server_admin',
  },
  {
    id: 'cli_chmod_ssh',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'admin@srv-web01:~$',
    title: { de: 'SSH-Private-Key korrekt absichern (chmod)', en: 'Lock Down SSH Private Key Permissions (chmod)' },
    task: {
      de: 'SSH verweigert den Start wegen „UNPROTECTED PRIVATE KEY FILE“. Setze die Oktalrechte für `~/.ssh/id_ed25519` so, dass NUR der Eigentümer lesen und schreiben darf (`rw-------`).',
      en: 'SSH refuses to connect due to "UNPROTECTED PRIVATE KEY FILE". Set octal permissions on `~/.ssh/id_ed25519` so ONLY the owner has read & write (`rw-------`).',
    },
    hint: {
      de: 'r=4, w=2, x=1 → Eigentümer `4+2=6`, Gruppe `0`, Andere `0` → `chmod 600 ...`',
      en: 'r=4, w=2, x=1 → Owner `6`, Group `0`, Others `0` → `chmod 600 ...`',
    },
    patterns: [
      { commands: ['chmod'], requiredGroups: [['600', '0600', 'u=rw,go='], ['~/.ssh/id_ed25519', '.ssh/id_ed25519', '/home/admin/.ssh/id_ed25519']] },
    ],
    canonicalCommand: 'chmod 600 ~/.ssh/id_ed25519',
    simulatedOutput: `Permissions updated: -rw------- 1 admin admin 411 ~/.ssh/id_ed25519
SSH key validation: OK`,
    explanation: {
      de: 'OpenSSH lehnt private Schlüssel mit zu offenen Rechten (z. B. `644`) aus Sicherheitsgründen strikt ab. `600` (`rw-------`) gewährt ausschließlich dem Owner Zugriff.',
      en: 'OpenSSH strictly refuses private keys readable by group or others. `600` (`rw-------`) restricts access strictly to the owner.',
    },
    relatedLessonId: 'les_m3_linux_permissions',
  },
  {
    id: 'cli_dig_dmarc',
    env: 'linux',
    moduleId: 'M6',
    promptPrefix: 'admin@srv-mail01:~$',
    title: { de: 'DMARC-Record einer Domain per dig prüfen', en: 'Inspect a Domain DMARC Record via dig' },
    task: {
      de: 'Frage mit `dig` gezielt den `TXT`-Record für die DMARC-Policy der Domain `it33.de` ab (denke an das `_dmarc.`-Präfix!).',
      en: 'Use `dig` to query the `TXT` record for the DMARC policy of `it33.de` (remember the `_dmarc.` prefix!).',
    },
    hint: {
      de: 'DMARC liegt immer unter `_dmarc.<domain>` als Record-Typ `TXT`. Beispiel: `dig TXT _dmarc.it33.de`.',
      en: 'DMARC always lives at `_dmarc.<domain>` as a `TXT` record. Example: `dig TXT _dmarc.it33.de`.',
    },
    patterns: [
      { commands: ['dig'], requiredGroups: [['txt'], ['_dmarc.it33.de', '_dmarc.it33.de.']] },
      { commands: ['nslookup'], requiredGroups: [['-type=txt', '-q=txt', '-query=txt'], ['_dmarc.it33.de']] },
    ],
    canonicalCommand: 'dig TXT _dmarc.it33.de',
    simulatedOutput: `;; ANSWER SECTION:
_dmarc.it33.de.  300 IN TXT "v=DMARC1; p=reject; adkim=s; aspf=r; rua=mailto:dmarc@it33.de"`,
    explanation: {
      de: 'DMARC-Richtlinien werden stets unter dem Label `_dmarc.<domain>` als DNS-TXT-Record veröffentlicht.',
      en: 'DMARC policies are always published as DNS TXT records at `_dmarc.<domain>`.',
    },
    relatedLessonId: 'les_m6_dns_email_security',
  },
  {
    id: 'cli_journalctl',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'admin@srv-web01:~$',
    title: { de: 'Systemd-Fehlerprotokoll eines Dienstes analysieren', en: 'Inspect Systemd Service Logs' },
    task: {
      de: 'Der Webserver `nginx` startet nicht mehr. Lies mit `journalctl` gezielt das Log der Unit `nginx` aus (optional mit `-xe` oder `-n 50`).',
      en: 'The `nginx` web server failed to start. Use `journalctl` to inspect logs specifically for the `nginx` unit.',
    },
    hint: {
      de: 'Nutze `journalctl -u nginx` (oder `journalctl -xeu nginx`).',
      en: 'Use `journalctl -u nginx` (or `journalctl -xeu nginx`).',
    },
    patterns: [
      { commands: ['journalctl'], requiredGroups: [['nginx', 'nginx.service']], requiredShortFlags: ['u'] },
      { commands: ['journalctl'], requiredGroups: [['--unit=nginx', '--unit=nginx.service']] },
    ],
    canonicalCommand: 'journalctl -u nginx -xe',
    simulatedOutput: `Dec 12 10:14:02 srv-web01 nginx[2041]: nginx: [emerg] bind() to 0.0.0.0:443 failed (98: Address already in use)
Dec 12 10:14:02 srv-web01 systemd[1]: nginx.service: Control process exited, code=exited, status=1/FAILURE`,
    explanation: {
      de: 'Mit `journalctl -u <service>` filterst du das zentrale systemd-Journal exakt auf einen Dienst — unverzichtbar bei Linux-Störungen.',
      en: '`journalctl -u <service>` filters the systemd journal to a single daemon, making root-cause analysis immediate.',
    },
    relatedLessonId: 'les_s2_linux_server_admin',
  },
  {
    id: 'cli_ps_testnet',
    env: 'powershell',
    moduleId: 'M1',
    promptPrefix: 'PS C:\\Users\\Admin>',
    title: { de: 'PowerShell TCP-Port-Erreichbarkeit prüfen', en: 'PowerShell TCP Port Connectivity Test' },
    task: {
      de: 'Teste in PowerShell per `Test-NetConnection` (Alias `tnc`), ob der Zielserver `10.10.20.5` auf TCP-Port `443` erreichbar ist.',
      en: 'Use PowerShell `Test-NetConnection` (or `tnc`) to verify TCP connectivity to `10.10.20.5` on port `443`.',
    },
    hint: {
      de: '`Test-NetConnection 10.10.20.5 -Port 443` (oder mit `-ComputerName`).',
      en: '`Test-NetConnection 10.10.20.5 -Port 443` (optionally with `-ComputerName`).',
    },
    patterns: [
      {
        commands: ['test-netconnection', 'tnc'],
        requiredGroups: [['10.10.20.5'], ['-port'], ['443']],
      },
    ],
    canonicalCommand: 'Test-NetConnection 10.10.20.5 -Port 443',
    simulatedOutput: `ComputerName     : 10.10.20.5
RemoteAddress    : 10.10.20.5
RemotePort       : 443
TcpTestSucceeded : True`,
    explanation: {
      de: 'Im Gegensatz zu `ping` (ICMP) prüft `Test-NetConnection -Port 443` den echten TCP-3-Way-Handshake gegen den gewünschten Anwendungsport.',
      en: 'Unlike ICMP `ping`, `Test-NetConnection -Port 443` verifies the actual TCP 3-way handshake on the target service port.',
    },
    relatedLessonId: 'les_s1_powershell',
  },
  {
    id: 'cli_ps_aduser',
    env: 'powershell',
    moduleId: 'M3',
    promptPrefix: 'PS C:\\Users\\Admin>',
    title: { de: 'Gesperrte Active-Directory-Konten abfragen', en: 'Find Locked-Out Active Directory Accounts' },
    task: {
      de: 'Lies im Active Directory per PowerShell-Cmdlet `Search-ADAccount` alle aktuell gesperrten (`-LockedOut`) Benutzerkonten aus.',
      en: 'Use the PowerShell Active Directory cmdlet `Search-ADAccount` to list all currently locked-out (`-LockedOut`) accounts.',
    },
    hint: {
      de: 'Das Cmdlet heißt `Search-ADAccount` mit dem Switch `-LockedOut`.',
      en: 'Use `Search-ADAccount` with the `-LockedOut` switch.',
    },
    patterns: [
      {
        commands: ['search-adaccount'],
        requiredGroups: [['-lockedout']],
      },
    ],
    canonicalCommand: 'Search-ADAccount -LockedOut',
    simulatedOutput: `Name            SamAccountName  LockedOut  LastLogonDate
----            --------------  ---------  -------------
Julia Weber     j.weber         True       12.12.2026 08:42:11`,
    explanation: {
      de: '`Search-ADAccount -LockedOut` identifiziert im Helpdesk blitzschnell gesperrte Konten, die anschließend mit `Unlock-ADAccount` entsperrt werden können.',
      en: '`Search-ADAccount -LockedOut` quickly identifies locked AD accounts that can then be unlocked with `Unlock-ADAccount`.',
    },
    relatedLessonId: 'les_s2_windows_server_ad',
  },
  {
    id: 'cli_cisco_vlan',
    env: 'cisco',
    moduleId: 'M1',
    promptPrefix: 'SW-OG2(config-if)#',
    title: { de: 'Cisco IOS: Switch-Port dem Access-VLAN 20 zuweisen', en: 'Cisco IOS: Assign Port to Access VLAN 20' },
    task: {
      de: 'Du befindest dich im Interface-Konfigurationsmodus (`GigabitEthernet0/5`, bereits im Access-Mode). Weise diesem Port das Access-VLAN `20` zu.',
      en: 'You are inside interface configuration mode (`GigabitEthernet0/5`, already in access mode). Assign this port to access VLAN `20`.',
    },
    hint: {
      de: 'Cisco IOS Befehl: `switchport access vlan 20` (Kurzform `sw ac vl 20` geht auch).',
      en: 'Cisco IOS command: `switchport access vlan 20`.',
    },
    patterns: [
      {
        commands: ['switchport', 'sw'],
        requiredGroups: [['access', 'ac'], ['vlan', 'vl'], ['20']],
      },
    ],
    canonicalCommand: 'switchport access vlan 20',
    simulatedOutput: `% Interface GigabitEthernet0/5 assigned to Access VLAN 20 (Sales).`,
    explanation: {
      de: 'Access-Ports binden Endgeräte ungetaggt an genau ein VLAN (`switchport mode access` + `switchport access vlan <id>`).',
      en: 'Access ports connect end devices untagged to a single VLAN (`switchport mode access` + `switchport access vlan <id>`).',
    },
    relatedLessonId: 'les_s2_vlan_routing_wlan',
  },
  {
    id: 'cli_cisco_save',
    env: 'cisco',
    moduleId: 'M1',
    promptPrefix: 'SW-OG2#',
    title: { de: 'Cisco IOS: Laufende Konfiguration dauerhaft speichern', en: 'Cisco IOS: Persist Running Configuration' },
    task: {
      de: 'Sichere die aktive Konfiguration aus dem RAM (`running-config`) dauerhaft in den NVRAM (`startup-config`), damit sie einen Stromausfall übersteht.',
      en: 'Save the active RAM configuration (`running-config`) into persistent NVRAM (`startup-config`) so it survives a reboot.',
    },
    hint: {
      de: '`copy running-config startup-config` (oder kurz `copy run start` / `write memory`).',
      en: '`copy running-config startup-config` (or `copy run start` / `write memory`).',
    },
    patterns: [
      {
        commands: ['copy'],
        requiredGroups: [['running-config', 'run'], ['startup-config', 'start']],
      },
      { commands: ['wr', 'write'], requiredGroups: [] },
    ],
    canonicalCommand: 'copy running-config startup-config',
    simulatedOutput: `Destination filename [startup-config]? 
Building configuration...
[OK]`,
    explanation: {
      de: 'Änderungen im Cisco IOS landen zunächst nur im flüchtigen RAM (`running-config`). Ohne Speichern in `startup-config` (NVRAM) gehen sie beim Reboot verloren!',
      en: 'Cisco IOS changes live only in volatile RAM (`running-config`) until copied into NVRAM (`startup-config`).',
    },
    relatedLessonId: 'les_s2_vlan_routing_wlan',
  },
  {
    id: 'cli_win_flushdns',
    env: 'powershell',
    moduleId: 'M1',
    promptPrefix: 'PS C:\\Users\\Admin>',
    title: { de: 'Windows Terminal: Lokalen DNS-Cache sofort leeren', en: 'Windows Terminal: Flush Local DNS Cache' },
    task: {
      de: 'Leere auf einem Windows-11-PC den lokalen DNS-Cache per `ipconfig` (oder PowerShell `Clear-DnsClientCache`), damit eine neue Server-IP sofort aufgelöst wird.',
      en: 'Flush the local Windows 11 DNS resolver cache using `ipconfig` (or `Clear-DnsClientCache`) so a migrated server IP resolves immediately.',
    },
    hint: {
      de: 'Klassischer Befehl: `ipconfig /flushdns` (oder `Clear-DnsClientCache`).',
      en: 'Classic command: `ipconfig /flushdns` (or `Clear-DnsClientCache`).',
    },
    patterns: [
      { commands: ['ipconfig'], requiredGroups: [['/flushdns', '-flushdns']] },
      { commands: ['clear-dnsclientcache'], requiredGroups: [] },
    ],
    canonicalCommand: 'ipconfig /flushdns',
    simulatedOutput: `Windows-IP-Konfiguration\nDer DNS-Auflösungscache wurde geleert.`,
    explanation: {
      de: '`ipconfig /flushdns` löscht sofort veraltete lokale DNS-Einträge und erzwingt eine frische Anfrage beim DNS-Server.',
      en: '`ipconfig /flushdns` clears stale cached records and forces a fresh lookup against the DNS server.',
    },
    relatedLessonId: 'les_win11_terminal_cli',
  },
  {
    id: 'cli_win_gpupdate',
    env: 'powershell',
    moduleId: 'M3',
    promptPrefix: 'PS C:\\Users\\Admin>',
    title: { de: 'Windows Terminal: Gruppenrichtlinien sofort erzwingen', en: 'Windows Terminal: Force Immediate GPO Refresh' },
    task: {
      de: 'Erzwinge auf einem Windows-11-Arbeitsplatz sofort das vollständige Neuladen aller Gruppenrichtlinien (GPOs) inklusive unveränderter Richtlinien.',
      en: 'Force an immediate full refresh of all Group Policies (GPOs) on a Windows 11 workstation.',
    },
    hint: {
      de: 'Nutze `gpupdate` mit dem Schalter `/force`.',
      en: 'Use `gpupdate` with the `/force` switch.',
    },
    patterns: [
      { commands: ['gpupdate'], requiredGroups: [['/force', '-force']] },
    ],
    canonicalCommand: 'gpupdate /force',
    simulatedOutput: `Richtlinie wird aktualisiert...\nDie Aktualisierung der Computerrichtlinie wurde erfolgreich abgeschlossen.\nDie Aktualisierung der Benutzerrichtlinie wurde erfolgreich abgeschlossen.`,
    explanation: {
      de: '`gpupdate /force` wendet alle Computer- und Benutzer-GPOs sofort neu an, ohne auf das 90-Minuten-Intervall zu warten.',
      en: '`gpupdate /force` reapplies all computer and user Group Policies immediately instead of waiting for the 90-minute cycle.',
    },
    relatedLessonId: 'les_win11_terminal_cli',
  },
  {
    id: 'cli_win_localgroup',
    env: 'powershell',
    moduleId: 'M3',
    promptPrefix: 'PS C:\\Users\\Admin>',
    title: { de: 'Windows 11: Benutzer per Terminal zu einer lokalen Gruppe hinzufügen', en: 'Windows 11: Add User to Local Group via Terminal' },
    task: {
      de: 'Füge den Benutzer `azubi` per PowerShell (`Add-LocalGroupMember`) oder CMD (`net localgroup`) der lokalen Gruppe `Users` hinzu.',
      en: 'Add user `azubi` to the local `Users` group via PowerShell (`Add-LocalGroupMember`) or CMD (`net localgroup`).',
    },
    hint: {
      de: '`net localgroup Users azubi /add` oder `Add-LocalGroupMember -Group Users -Member azubi`.',
      en: '`net localgroup Users azubi /add` or `Add-LocalGroupMember -Group Users -Member azubi`.',
    },
    patterns: [
      { commands: ['net'], requiredGroups: [['localgroup'], ['users', '"users"'], ['azubi'], ['/add']] },
      { commands: ['add-localgroupmember'], requiredGroups: [['-group'], ['users', '"users"'], ['-member'], ['azubi']] },
    ],
    canonicalCommand: 'net localgroup Users azubi /add',
    simulatedOutput: `Der Befehl wurde erfolgreich ausgeführt.`,
    explanation: {
      de: 'Sowohl `net localgroup` als auch das PowerShell-Cmdlet `Add-LocalGroupMember` automatisieren die lokale Gruppenverwaltung auf Windows 11.',
      en: 'Both `net localgroup` and `Add-LocalGroupMember` let admins script local group memberships cleanly on Windows 11.',
    },
    relatedLessonId: 'les_win11_admin_shortcuts',
  },
  {
    id: 'cli_linux_usermod_ag',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'root@srv-app01:~#',
    title: { de: 'Linux: Benutzer sicher zu Zusatzgruppe hinzufügen (usermod)', en: 'Linux: Safely Append User to Supplementary Group' },
    task: {
      de: 'Füge den Benutzer `max` der Gruppe `docker` hinzu, OHNE seine bestehenden Zusatzgruppen (z. B. `sudo`) zu überschreiben!',
      en: 'Add user `max` to the `docker` group WITHOUT overwriting his existing supplementary groups (such as `sudo`)!',
    },
    hint: {
      de: 'Denke an `-a` (append) + `-G`: `usermod -aG docker max`.',
      en: 'Remember `-a` (append) + `-G`: `usermod -aG docker max`.',
    },
    patterns: [
      { commands: ['usermod'], requiredGroups: [['docker'], ['max']], requiredShortFlags: ['a', 'g'] },
    ],
    canonicalCommand: 'usermod -aG docker max',
    simulatedOutput: `uid=1002(max) gid=1002(max) groups=1002(max),27(sudo),998(docker)`,
    explanation: {
      de: 'Das `-a`-Flag bei `usermod -aG` ist Pflicht, damit bestehende Gruppenmitgliedschaften erhalten bleiben.',
      en: 'The `-a` flag in `usermod -aG` preserves existing supplementary groups instead of replacing them.',
    },
    relatedLessonId: 'les_linux_terminal_mastery',
  },
  {
    id: 'cli_linux_grep_rn',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'admin@srv-app01:~$',
    title: { de: 'Linux: Rekursiv mit Zeilennummern nach Fehlern in Logs suchen', en: 'Linux: Recursively Search Logs with Line Numbers' },
    task: {
      de: 'Durchsuche mit `grep` das Verzeichnis `/var/log` rekursiv (`-r`) inklusive Zeilennummern (`-n`) nach dem Begriff `ERROR`.',
      en: 'Use `grep` to search `/var/log` recursively (`-r`) with line numbers (`-n`) for the string `ERROR`.',
    },
    hint: {
      de: '`grep -rn ERROR /var/log`',
      en: '`grep -rn ERROR /var/log`',
    },
    patterns: [
      { commands: ['grep'], requiredGroups: [['error', '"error"', "'error'"], ['/var/log', '/var/log/']], requiredShortFlags: ['r', 'n'] },
    ],
    canonicalCommand: 'grep -rn "ERROR" /var/log',
    simulatedOutput: `/var/log/nginx/error.log:142:2026/12/12 10:15:01 [ERROR] upstream timed out (110: Connection timed out)\n/var/log/syslog:884:Dec 12 10:15:04 srv-app01 app[412]: ERROR database pool exhausted`,
    explanation: {
      de: '`grep -rn` (oder `-rni` für Groß-/Kleinschreibung ignorieren) ist das schnellste Schweizer Taschenmesser im Linux-Troubleshooting.',
      en: '`grep -rn` (or `-rni` for case-insensitive search) pinpoints errors across log directories in seconds.',
    },
    relatedLessonId: 'les_linux_terminal_mastery',
  },
  {
    id: 'cli_linux_tar_czvf',
    env: 'linux',
    moduleId: 'M3',
    promptPrefix: 'root@srv-app01:~#',
    title: { de: 'Linux: Konfigurationsverzeichnis als .tar.gz sichern', en: 'Linux: Archive & Compress Config Directory (.tar.gz)' },
    task: {
      de: 'Erstelle mit `tar` ein gzip-komprimiertes Archiv (`-c`, `-z`, `-f`) namens `etc-backup.tar.gz` vom Verzeichnis `/etc/nginx`.',
      en: 'Use `tar` to create a gzip-compressed archive (`-c`, `-z`, `-f`) named `etc-backup.tar.gz` of `/etc/nginx`.',
    },
    hint: {
      de: '`tar -czvf etc-backup.tar.gz /etc/nginx` (ohne `-v` geht es auch).',
      en: '`tar -czvf etc-backup.tar.gz /etc/nginx` (`-v` is optional).',
    },
    patterns: [
      { commands: ['tar'], requiredGroups: [['etc-backup.tar.gz'], ['/etc/nginx', '/etc/nginx/']], requiredShortFlags: ['c', 'z', 'f'] },
    ],
    canonicalCommand: 'tar -czvf etc-backup.tar.gz /etc/nginx',
    simulatedOutput: `/etc/nginx/\n/etc/nginx/nginx.conf\n/etc/nginx/sites-enabled/default\nArchive created: etc-backup.tar.gz (18 KB)`,
    explanation: {
      de: 'Eselsbrücke für `tar`: `-c` = create, `-x` = extract, `-z` = gzip, `-v` = verbose, `-f` = filename (steht immer direkt vor dem Dateinamen).',
      en: 'Mnemonic for `tar`: `-c` create, `-x` extract, `-z` gzip, `-v` verbose, `-f` filename (always immediately before the archive name).',
    },
    relatedLessonId: 'les_linux_terminal_mastery',
  },
];

// ============================================================================
// 3. Semi-Open IHK Operator Rubric Tasks (Zero AI, Deterministic Keyword + Rubric)
// ============================================================================

export const OPERATOR_RUBRIC_TASKS: OperatorRubricTask[] = [
  {
    id: 'rub_raid_backup',
    moduleId: 'M5',
    examPart: 'AP1/AP2',
    operator: 'Begründen',
    title: {
      de: 'Warum RAID 5 kein Backup ersetzt + 3-2-1-1-0-Regel',
      en: 'Why RAID 5 Is Not a Backup + 3-2-1-1-0 Rule',
    },
    prompt: {
      de: 'Die Geschäftsführung schlägt vor, das externe Backup einzusparen, da der neue Fileserver bereits mit RAID 5 läuft. Begründen Sie fachlich, warum ein RAID kein Backup ersetzt, und nennen Sie die Bestandteile der 3-2-1-1-0-Backup-Regel.',
      en: 'Management proposes cancelling off-site backups because the new file server uses RAID 5. Justify technically why RAID does not replace backups, and name the elements of the 3-2-1-1-0 backup rule.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'RAID erhöht nur die Hardware-Verfügbarkeit (Schutz vor Festplattenausfall)', en: 'RAID only improves hardware availability (protects against disk failure)' },
        maxPoints: 2,
        keywords: ['verfuegbarkeit', 'festplatte', 'hardware', 'plattenausfall', 'availability', 'disk'],
      },
      {
        id: 'c2',
        label: { de: 'Kein Schutz vor Ransomware, versehentlichem Löschen, Feuer/Diebstahl (Sofort-Replikation der Fehler)', en: 'No protection against ransomware, accidental deletion, or fire/theft' },
        maxPoints: 2,
        keywords: ['ransomware', 'loeschen', 'verschluesselung', 'feuer', 'brand', 'diebstahl', 'deletion', 'fire'],
      },
      {
        id: 'c3',
        label: { de: '3-2-1-1-0 korrekt erklärt (3 Kopien, 2 Medien, 1 Offsite, 1 Offline/Immutable, 0 Restore-Fehler)', en: '3-2-1-1-0 accurately explained (3 copies, 2 media, 1 offsite, 1 offline/immutable, 0 restore errors)' },
        maxPoints: 2,
        keywords: ['3 kopien', '2 medien', 'offsite', 'offline', 'immutable', 'restore', 'wiederherstellung', 'copies'],
      },
    ],
    modelAnswer: {
      de: 'Ein RAID 5 schützt ausschließlich die Verfügbarkeit bei Ausfall einer einzelnen Festplatte. Es bietet keinen Schutz vor logischen Fehlern (versehentliches Löschen, Dateikorruption), Ransomware-Verschlüsselung oder physischen Katastrophen (Brand, Diebstahl, Überspannung), da Änderungen sofort auf alle Platten geschrieben werden. Für echte Datensicherheit gilt die 3-2-1-1-0-Regel: 3 Datenkopien auf 2 unterschiedlichen Medien, davon 1 Kopie extern (Offsite), 1 Kopie unveränderlich/luftspaltgetrennt (Offline/Immutable) und 0 Fehler bei regelmäßigen Restore-Tests.',
      en: 'RAID 5 only ensures hardware availability when a single drive fails. It offers zero protection against accidental deletion, ransomware encryption, or site disasters (fire/theft) because changes replicate immediately. True resilience requires 3-2-1-1-0: 3 copies on 2 media types, 1 offsite, 1 offline/immutable, and 0 errors verified in restore tests.',
    },
    relatedLessonId: 'les_m5_raid_backup',
  },
  {
    id: 'rub_dmarc_rollout',
    moduleId: 'M6',
    examPart: 'AP2',
    operator: 'Erläutern',
    title: {
      de: 'E-Mail-Schutz: SPF, DKIM, DMARC & sicherer Rollout',
      en: 'Email Defense: SPF, DKIM, DMARC & Safe Rollout',
    },
    prompt: {
      de: 'Erläutern Sie das Zusammenspiel von SPF, DKIM und DMARC zur Abwehr von E-Mail-Spoofing und beschreiben Sie die empfohlene schrittweise Einführung der DMARC-Policy im Produktivbetrieb.',
      en: 'Explain how SPF, DKIM, and DMARC work together against email spoofing and describe the recommended phased DMARC rollout in production.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'SPF autorisiert sendende Server-IPs im DNS TXT-Record', en: 'SPF authorizes sending server IPs via DNS TXT record' },
        maxPoints: 2,
        keywords: ['spf', 'ip', 'txt', 'autorisiert', 'envelope', 'absender'],
      },
      {
        id: 'c2',
        label: { de: 'DKIM signiert Header/Body kryptografisch (übersteht Weiterleitungen)', en: 'DKIM cryptographically signs headers/body (survives forwarding)' },
        maxPoints: 2,
        keywords: ['dkim', 'signatur', 'public key', 'private key', 'weiterleitung', 'signature'],
      },
      {
        id: 'c3',
        label: { de: 'DMARC prüft Alignment und wird gestuft eingeführt: p=none (+ rua) → p=quarantine → p=reject', en: 'DMARC enforces alignment and rolls out gradually: p=none (+ rua) → p=quarantine → p=reject' },
        maxPoints: 2,
        keywords: ['alignment', 'none', 'quarantine', 'reject', 'rua'],
      },
    ],
    modelAnswer: {
      de: 'SPF legt per DNS-TXT-Record fest, welche Mailserver-IPs für eine Domain senden dürfen. DKIM ergänzt eine kryptografische Signatur (Private Key beim Sender, Public Key im DNS), die Integrität beweist und auch Weiterleitungen übersteht. DMARC verbindet beide über Alignment mit dem sichtbaren Header-From und definiert eine Policy. Um keine legitimen Absender (ERP/Newsletter) zu blockieren, startet man mit `p=none` + `rua`-Reporting, wertet die Berichte aus, wechselt dann auf `p=quarantine` und schaltet erst nach sauberer Verifizierung auf `p=reject`.',
      en: 'SPF authorizes sending IPs via DNS TXT. DKIM cryptographically signs headers/body and survives forwarding. DMARC enforces alignment with visible Header-From and applies policy. Safe rollout progresses from `p=none` with `rua` aggregate reports, to `p=quarantine`, and finally `p=reject`.',
    },
    relatedLessonId: 'les_m6_dns_email_security',
  },
  {
    id: 'rub_dmz_arch',
    moduleId: 'M6',
    examPart: 'AP2',
    operator: 'Vergleichen',
    title: {
      de: 'Zweistufige DMZ vs. einstufige DMZ & Datenbank-Platzierung',
      en: 'Dual-Firewall DMZ vs. Single-Firewall DMZ & DB Placement',
    },
    prompt: {
      de: 'Vergleichen Sie eine einstufige DMZ (1 Firewall mit 3 Interfaces) mit einer zweistufigen DMZ (2 getrennte Firewalls) und begründen Sie, warum ein SQL-Datenbankserver niemals direkt in der DMZ stehen darf.',
      en: 'Compare a single-firewall (3-legged) DMZ against a dual-firewall DMZ and justify why an SQL database server must never be placed directly inside the DMZ.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Einstufige DMZ: günstiger/einfacher, aber Single Point of Failure bei Firewall-Schwachstelle', en: 'Single-firewall DMZ: lower cost, but single point of failure if compromised' },
        maxPoints: 2,
        keywords: ['single point', 'spof', 'guenstiger', 'eine firewall', '3 interfaces', 'cost'],
      },
      {
        id: 'c2',
        label: { de: 'Zweistufige DMZ: Defense-in-Depth (ideal zwei verschiedene Hersteller), höhere Kosten', en: 'Dual-firewall DMZ: Defense-in-Depth (ideally different vendors), higher cost' },
        maxPoints: 2,
        keywords: ['zwei', 'hersteller', 'defense', 'tiefengestaffelt', 'dual', 'vendor', 'innere'],
      },
      {
        id: 'c3',
        label: { de: 'Datenbank gehört ins interne LAN (nur gezielter Port vom App-Server), da DMZ exponiert ist', en: 'Database belongs in internal LAN (restricted port from app tier) because DMZ is exposed' },
        maxPoints: 2,
        keywords: ['intern', 'lan', 'kompromittiert', 'exponiert', 'datenbank', 'internal', 'database'],
      },
    ],
    modelAnswer: {
      de: 'Eine einstufige DMZ nutzt eine Firewall mit drei Netzwerkkarten (WAN, DMZ, LAN) — sie ist kostengünstiger, bildet aber bei einer Sicherheitslücke oder Fehlkonfiguration einen Single Point of Failure. Eine zweistufige DMZ trennt außen und innen mit zwei physischen Firewalls (bestenfalls verschiedener Hersteller → Defense-in-Depth) zu höheren Kosten. Der SQL-Server speichert schützenswerte Geschäfts- und Personendaten und gehört zwingend ins interne LAN, erreichbar ausschließlich über eng gefilterte Regeln vom Reverse Proxy/App-Server in der DMZ.',
      en: 'A 3-legged single-firewall DMZ lowers cost but creates a single point of failure. A dual-firewall DMZ provides Defense-in-Depth (ideally multi-vendor) at higher cost. Databases store sensitive crown-jewel data and must stay in the internal zone with tight firewall rules from the DMZ app tier.',
    },
    relatedLessonId: 'les_m6_firewall_dmz',
  },
  {
    id: 'rub_dsgvo_breach',
    moduleId: 'M6',
    examPart: 'AP1/AP2',
    operator: 'Erläutern',
    title: {
      de: 'DSGVO Art. 33 Meldepflicht bei Ransomware-Datenabfluss',
      en: 'GDPR Art. 33 Breach Notification on Ransomware Exfiltration',
    },
    prompt: {
      de: 'Nach einem Ransomware-Angriff stellt das IT-Team fest, dass unverschlüsselte Kundendaten (Name, IBAN, E-Mail) abgeflossen sind. Erläutern Sie die gesetzlichen Pflichten nach Art. 33/34 DSGVO sowie zwei technische Maßnahmen nach Art. 32 DSGVO zur künftigen Prävention.',
      en: 'Following a ransomware attack, unencrypted customer data (name, IBAN, email) was exfiltrated. Explain legal obligations under GDPR Art. 33/34 and name two technical measures (TOMs, Art. 32) to prevent recurrence.',
    },
    criteria: [
      {
        id: 'c1',
        label: { de: 'Meldefrist binnen 72 Stunden nach Bekanntwerden an die Datenschutz-Aufsichtsbehörde', en: '72-hour notification deadline to the supervisory authority' },
        maxPoints: 2,
        keywords: ['72', 'stunden', 'aufsichtsbehoerde', 'hours', 'authority'],
      },
      {
        id: 'c2',
        label: { de: 'Benachrichtigung der betroffenen Personen (Art. 34 bei hohem Risiko) + interne Dokumentation & DSB einbinden', en: 'Notify affected data subjects (Art. 34 high risk) + document & inform DPO' },
        maxPoints: 2,
        keywords: ['betroffene', 'datenschutzbeauftragte', 'art. 34', 'art 34', 'dokumentation', 'subjects', 'dpo'],
      },
      {
        id: 'c3',
        label: { de: 'Konkrete TOMs nach Art. 32 (z. B. Verschlüsselung, MFA, Segmentierung, Immutable Backups, Least Privilege)', en: 'Concrete Art. 32 TOMs (encryption, MFA, segmentation, immutable backups, least privilege)' },
        maxPoints: 2,
        keywords: ['verschluesselung', 'mfa', 'segmentierung', 'immutable', 'least privilege', 'encryption', 'backup'],
      },
    ],
    modelAnswer: {
      de: 'Nach Art. 33 DSGVO muss der Vorfall unverzüglich und möglichst binnen 72 Stunden nach Bekanntwerden an die zuständige Datenschutz-Aufsichtsbehörde gemeldet werden (Art des Vorfalls, betroffene Datenkategorien, ergriffene Gegenmaßnahmen, Kontakt des Datenschutzbeauftragten). Da IBAN-Daten ein hohes Risiko darstellen, müssen nach Art. 34 DSGVO auch die betroffenen Kunden informiert werden. Präventive TOMs nach Art. 32: Verschlüsselung ruhender Daten (AES-256), verpflichtende MFA, Netzwerksegmentierung sowie unveränderliche Offline-Backups.',
      en: 'Under GDPR Art. 33, the breach must be reported to the supervisory authority within 72 hours including scope, DPO contact, and mitigation steps. Because exposed IBANs create high risk, affected individuals must also be notified (Art. 34). Art. 32 TOMs include encryption at rest, mandatory MFA, segmentation, and immutable backups.',
    },
    relatedLessonId: 'les_s1_dsgvo_cia',
  },
];

// ============================================================================
// 4. Interactive PAP / Algorithm Dry-Run Trace Tables
// ============================================================================

export const PAP_TRACE_TASKS: PapTraceTask[] = [
  {
    id: 'pap_packet_filter',
    moduleId: 'M7',
    title: {
      de: 'Schreibtischtest: Paket-Inspektor-Schleife (IHK Pseudocode)',
      en: 'Dry-Run Trace: Packet Inspector Loop (IHK Pseudocode)',
    },
    description: {
      de: 'Führe einen vollständigen Schreibtischtest für das gegebene Array `sizes = [64, 1520, 512, 1600]` (MTU = 1500) durch. Trage nach jeder Schleifen-Iteration die exakten Variablenwerte ein.',
      en: 'Perform a dry-run variable trace for `sizes = [64, 1520, 512, 1600]` (MTU = 1500). Enter the exact variable values at the end of each loop iteration.',
    },
    pseudocode: [
      'sizes = [64, 1520, 512, 1600]',
      'totalBytes = 0; dropped = 0',
      'FÜR i = 0 BIS 3:',
      '    WENN sizes[i] > 1500 DANN',
      '        dropped = dropped + 1',
      '    SONST',
      '        totalBytes = totalBytes + sizes[i]',
      '    ENDE WENN',
      'ENDE FÜR',
    ],
    columns: ['i', 'sizes[i]', 'totalBytes', 'dropped'],
    expectedRows: [
      { i: '0', 'sizes[i]': '64', totalBytes: '64', dropped: '0' },
      { i: '1', 'sizes[i]': '1520', totalBytes: '64', dropped: '1' },
      { i: '2', 'sizes[i]': '512', totalBytes: '576', dropped: '1' },
      { i: '3', 'sizes[i]': '1600', totalBytes: '576', dropped: '2' },
    ],
    explanation: {
      de: 'Alle Frames > 1500 Byte (`1520` und `1600`) erhöhen `dropped`; alle gültigen Frames (`64` und `512`) werden auf `totalBytes` addiert (`64 + 512 = 576`).',
      en: 'Frames exceeding MTU 1500 (`1520`, `1600`) increment `dropped`; valid frames (`64`, `512`) accumulate in `totalBytes` (`576`).',
    },
  },
  {
    id: 'pap_subnet_fit',
    moduleId: 'M7',
    title: {
      de: 'Schreibtischtest: Kleinsten IPv4-Hostblock finden (WHILE-Schleife)',
      en: 'Dry-Run Trace: Smallest IPv4 Host Block Finder (WHILE Loop)',
    },
    description: {
      de: 'Ein Skript sucht die kleinste Anzahl Host-Bits `h`, damit mindestens `needed = 50` nutzbare Host-Adressen (`2^h - 2 >= 50`) in das Subnetz passen. Startwert `h = 3`. Trage die Werte am ENDE jeder Iteration ein.',
      en: 'A script finds the smallest host-bit count `h` providing at least `needed = 50` usable hosts (`2^h - 2 >= 50`). Initial `h = 3`. Record values at the END of each iteration.',
    },
    pseudocode: [
      'needed = 50; h = 3',
      'SOLANGE (2^h - 2) < needed:',
      '    h = h + 1',
      '    usable = (2^h) - 2',
      '    cidr = 32 - h',
      'ENDE SOLANGE',
    ],
    columns: ['h', 'usable', 'cidr'],
    expectedRows: [
      { h: '4', usable: '14', cidr: '28' },
      { h: '5', usable: '30', cidr: '27' },
      { h: '6', usable: '62', cidr: '26' },
    ],
    explanation: {
      de: 'Bei `h=3` (6 Hosts < 50) startet die Schleife → `h=4` (14, `/28`) → `h=5` (30, `/27`) → `h=6` (62 >= 50, `/26`), danach bricht die WHILE-Bedingung ab.',
      en: 'Starting at `h=3` (6 < 50), iterations advance to `h=4` (14, `/28`), `h=5` (30, `/27`), and terminate after `h=6` (62 >= 50, `/26`).',
    },
  },
];
