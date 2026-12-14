import type {
  ClassroomLesson,
  ClassroomMiniCheck,
  GlossaryTerm,
  InlineClozeItem,
  InteractiveLabType,
  LernfeldId,
  LessonReference,
  ReadingSection,
} from '../../types/classroom';
import type { LocalizedText } from '../../types/core';
import type { TextbookExpansion } from './textbookTypes';
import { TEXTBOOK_STAGE_0 } from './textbookStage0';
import { TEXTBOOK_STAGE_1 } from './textbookStage1';
import { TEXTBOOK_STAGE_2_PART_A } from './textbookStage2PartA';
import { TEXTBOOK_STAGE_2_PART_B } from './textbookStage2PartB';
import { TEXTBOOK_STAGE_3 } from './textbookStage3';
import type { SimpleExplanationPack } from './simpleExplainTypes';
import { SIMPLE_EXPLAIN_STAGE_0 } from './simpleExplainStage0';
import { SIMPLE_EXPLAIN_STAGE_1 } from './simpleExplainStage1';
import { SIMPLE_EXPLAIN_STAGE_2_PART_A } from './simpleExplainStage2PartA';
import { SIMPLE_EXPLAIN_STAGE_2_PART_B } from './simpleExplainStage2PartB';
import { SIMPLE_EXPLAIN_STAGE_3 } from './simpleExplainStage3';

const ALL_TEXTBOOK_EXPANSIONS: Record<string, TextbookExpansion> = {
  ...TEXTBOOK_STAGE_0,
  ...TEXTBOOK_STAGE_1,
  ...TEXTBOOK_STAGE_2_PART_A,
  ...TEXTBOOK_STAGE_2_PART_B,
  ...TEXTBOOK_STAGE_3,
};

const ALL_SIMPLE_EXPLANATIONS: Record<string, SimpleExplanationPack> = {
  ...SIMPLE_EXPLAIN_STAGE_0,
  ...SIMPLE_EXPLAIN_STAGE_1,
  ...SIMPLE_EXPLAIN_STAGE_2_PART_A,
  ...SIMPLE_EXPLAIN_STAGE_2_PART_B,
  ...SIMPLE_EXPLAIN_STAGE_3,
};

/**
 * Official KMK AO-2020 Lernfeld mapping for all 43 pre-existing lessons.
 * Combined with the 12 expansion lessons, every Lernfeld LF1–LF12a is covered.
 */
export const LESSON_LERNFELD_MAP: Record<string, LernfeldId> = {
  // Stage 0
  les_s0_electro_ohm: 'lf2',
  les_s0_electro_power_safety: 'lf2',
  les_s0_binary_hex: 'lf3',
  les_m2_bandwidth_units: 'lf3',
  les_s0_office_word: 'lf2',
  les_s0_office_excel_basics: 'lf2',
  les_s0_office_excel_data: 'lf2',
  les_s0_office_powerpoint: 'lf2',
  les_s0_windows11: 'lf2',
  les_s0_hardware_pc: 'lf2',
  les_s0_ergonomics_greenit: 'lf2',

  // Stage 1 (AP1)
  les_m1_osi_tcp: 'lf3',
  les_s1_cabling_en50173: 'lf3',
  les_s1_ipv4_dhcp_dns: 'lf3',
  les_s1_linux_basics: 'lf5',
  les_m3_linux_permissions: 'lf5',
  les_s1_powershell: 'lf5',
  les_s1_algorithms_struktogramm: 'lf5',
  les_s1_python_json: 'lf5',
  les_s1_bwl_procurement: 'lf1',
  les_s1_contracts_specs: 'lf6',
  les_s1_dsgvo_cia: 'lf4',

  // Stage 2 (AP2)
  les_m1_vlsm_ipv6: 'lf9',
  les_s2_ipv6_mastery: 'lf9',
  les_s2_vlan_routing_wlan: 'lf9',
  les_s2_windows_server_ad: 'lf10a',
  les_s2_gpo_ntfs_dfs: 'lf10a',
  les_s2_linux_server_admin: 'lf10a',
  les_m4_virtualization_containers: 'lf10a',
  les_s2_cloud_iac_rest: 'lf10a',
  les_m5_raid_backup: 'lf7',
  les_m6_firewall_dmz: 'lf11a',
  les_m6_crypto_pki: 'lf11a',
  les_m7_sql_normalization: 'lf8',
  les_s2_sql_practice: 'lf8',
  les_m6_dns_email_security: 'lf9',

  // Stage 3 (Prüfung & WiSo & Psychologie)
  les_m8_cpm_wiso: 'lf12a',
  les_s3_itil_monitoring: 'lf6',
  les_s3_labor_law_bbig: 'lf1',
  les_s3_social_insurance_legal: 'lf1',
  les_s3_capstone_project: 'lf12a',
  les_s3_learning_psychology: 'lf1',
  les_s3_exam_anxiety_blackout: 'lf1',
};

/**
 * Upgrade reused or mismatched interactive labs on existing lessons to the new
 * visual offline simulators for maximum didactic fit.
 */
const LESSON_LAB_UPGRADES: Record<
  string,
  { type: InteractiveLabType; preset?: string; prompt: LocalizedText }
> = {
  les_s1_ipv4_dhcp_dns: {
    type: 'packet_animator',
    preset: 'dhcp_dora',
    prompt: {
      de: 'Steuere den DHCP-DORA-Ablauf Schritt für Schritt durch und beobachte, wie aus 0.0.0.0 eine echte IP-Adresse mit Gateway und DNS-Server entsteht.',
      en: 'Step through the DHCP DORA sequence and observe how 0.0.0.0 becomes a full IP address with gateway and DNS server.',
    },
  },
  les_s1_algorithms_struktogramm: {
    type: 'code_uml_stepper',
    preset: 'array_max',
    prompt: {
      de: 'Schalte die Maximum-Suche Zeile für Zeile weiter und verfolge synchron die Markierung im Nassi-Shneiderman-Struktogramm und in der Variablentabelle.',
      en: 'Step through the maximum search line by line and watch the Nassi-Shneiderman chart and variable table update in sync.',
    },
  },
  les_s1_python_json: {
    type: 'code_uml_stepper',
    preset: 'discount_if',
    prompt: {
      de: 'Prüfe, welchen Zweig die Python-Verzweigung bei verschiedenen Bestellwerten nimmt und wie sich Variablenwerte live verändern.',
      en: 'Inspect which branch the Python conditional takes for different order values and how variables update live.',
    },
  },
  les_s2_vlan_routing_wlan: {
    type: 'vlan_routing_sim',
    preset: 'ping',
    prompt: {
      de: 'Schalte VLAN-Zuweisungen, Trunk-Tagging (802.1Q) und Router-on-a-Stick live um und prüfe, ob Broadcasts isoliert und Pings geroutet werden.',
      en: 'Toggle VLAN assignments, 802.1Q trunk tagging, and Router-on-a-Stick live to verify broadcast isolation and inter-VLAN pings.',
    },
  },
  les_s2_cloud_iac_rest: {
    type: 'packet_animator',
    preset: 'nat_pat',
    prompt: {
      de: 'Verfolge, wie ein NAT/PAT-Gateway private Cloud-Subnetz-IPs (RFC 1918) per Port-Übersetzung ins öffentliche Internet weiterleitet.',
      en: 'Trace how a NAT/PAT gateway translates private RFC 1918 cloud subnet IPs via port mapping to the public internet.',
    },
  },
  les_m6_crypto_pki: {
    type: 'packet_animator',
    preset: 'tls_13',
    prompt: {
      de: 'Durchlaufe den TLS-1.3-Handshake in nur 1-RTT und beobachte das Zusammenspiel aus X.509-Zertifikat, ECDHE-Schlüsselaustausch und AES-GCM.',
      en: 'Walk through the 1-RTT TLS 1.3 handshake and observe how X.509 certificates, ECDHE key exchange, and AES-GCM fit together.',
    },
  },
  les_m6_firewall_dmz: {
    type: 'attack_defense_sim',
    preset: 'arp_spoof',
    prompt: {
      de: 'Simuliere einen ARP-Spoofing-Angriff im LAN und aktiviere Gegenmaßnahmen (Dynamic ARP Inspection & TLS), um den Man-in-the-Middle zu stoppen.',
      en: 'Simulate an ARP spoofing attack on the LAN and enable countermeasures (Dynamic ARP Inspection & TLS) to defeat the MitM.',
    },
  },
  les_s3_itil_monitoring: {
    type: 'wireshark_inspector',
    preset: 'web_ok',
    prompt: {
      de: 'Analysiere den Paketmitschnitt wie im 2nd-Level-Support: Nutze Display-Filter (dns, tcp, http) und finde die Ursache im Protokollbaum.',
      en: 'Analyze the packet capture like 2nd-level support: use display filters (dns, tcp, http) and pinpoint the root cause in the protocol tree.',
    },
  },
};

interface LessonDeepeningPatch {
  extraReadingSections?: ReadingSection[];
  extraMiniChecks?: ClassroomMiniCheck[];
  inlineCloze?: InlineClozeItem[];
  feynmanKeywords?: string[];
  learningObjectives?: LocalizedText[];
}

/**
 * Pedagogical deepening for all 21 Stage 0 & Stage 1 lessons that previously had
 * only 1 reading section or 1 mini-check, lifting every lesson in the academy to
 * >= 2 textbook sections, >= 2 diagnostic checks, progressive deep-dive boxes,
 * and interactive inline cloze exercises.
 */
const SHALLOW_LESSON_DEEPENING: Record<string, LessonDeepeningPatch> = {
  les_s0_electro_power_safety: {
    extraMiniChecks: [
      {
        question: {
          de: 'Ein Server zieht im Dauerbetrieb 250 W. Wie hoch sind die Stromkosten nach 100 Stunden bei 0,40 € pro kWh?',
          en: 'A server continuously draws 250 W. What is the electricity cost after 100 hours at €0.40 per kWh?',
        },
        options: [
          { de: '10,00 € (25 kWh × 0,40 €)', en: '€10.00 (25 kWh × €0.40)' },
          { de: '100,00 € (250 kWh × 0,40 €)', en: '€100.00 (250 kWh × €0.40)' },
          { de: '1,00 € (2,5 kWh × 0,40 €)', en: '€1.00 (2.5 kWh × €0.40)' },
          { de: '25,00 € (62,5 kWh × 0,40 €)', en: '€25.00 (62.5 kWh × €0.40)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Korrekt: 250 W = 0,25 kW. Multipliziert mit 100 h ergibt das 25 kWh. Bei 0,40 €/kWh sind es genau 10,00 €.',
          en: 'Correct: 250 W = 0.25 kW. Multiplied by 100 h equals 25 kWh. At €0.40/kWh that is exactly €10.00.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_elec_safety',
        sentenceBefore: { de: 'Ein FI-Schutzschalter (RCD) für Steckdosen löst zum Personenschutz spätestens bei einem Fehlerstrom von', en: 'An RCD breaker for wall sockets trips for human protection at a fault current of at most' },
        sentenceAfter: { de: 'aus.', en: '.' },
        options: [
          { de: '30 mA', en: '30 mA' },
          { de: '16 A', en: '16 A' },
          { de: '230 V', en: '230 V' },
        ],
        correctIndex: 0,
        explanation: {
          de: '30 mA (0,03 A) ist der Grenzwert für Personenschutz — 16 A ist dagegen der Leitungsschutzschalter (LS) gegen Kabelbrand.',
          en: '30 mA (0.03 A) is the human-protection threshold — 16 A is the miniature circuit breaker protecting cables from overheating.',
        },
      },
    ],
  },

  les_s0_binary_hex: {
    extraReadingSections: [
      {
        heading: { de: 'Schnell-Umrechnung: 4 Bit = 1 Hex-Ziffer (Nibble-Trick)', en: 'Fast Conversion: 4 Bits = 1 Hex Digit (Nibble Trick)' },
        paragraphs: [
          {
            de: 'In der Praxis rechnet kaum ein Systemintegrator eine 32-Bit-IPv4-Adresse oder 48-Bit-MAC-Adresse mühsam über Dezimalzahlen um. Der Profi-Trick heißt Gruppierung in 4er-Blöcke (Nibbles): Genau 4 Bits können 2^4 = 16 Zustände darstellen — exakt die 16 Ziffern 0 bis F im Hexadezimalsystem.',
            en: 'In practice, no sysadmin converts a 32-bit IPv4 or 48-bit MAC address via decimal. The pro trick is grouping into 4-bit nibbles: 4 bits represent 2^4 = 16 states — matching the 16 digits 0 through F in hexadecimal.',
          },
        ],
        bulletPoints: [
          { de: 'Schritt 1: Binärzahl von rechts in 4er-Gruppen teilen (z. B. 1100 1010).', en: 'Step 1: Split binary from the right into 4-bit groups (e.g., 1100 1010).' },
          { de: 'Schritt 2: Jede Gruppe einzeln mit 8-4-2-1 addieren: 1100 = 8+4 = 12 = C; 1010 = 8+2 = 10 = A.', en: 'Step 2: Sum each group with 8-4-2-1: 1100 = 8+4 = 12 = C; 1010 = 8+2 = 10 = A.' },
          { de: 'Schritt 3: Aneinanderhängen: 1100 1010₂ = 0xCA = 202₁₀.', en: 'Step 3: Concatenate: 1100 1010₂ = 0xCA = 202₁₀.' },
        ],
        formulaOrCommand: '1011 0101₂  →  (8+2+1)=11=B  |  (4+1)=5  →  0xB5  (= 11×16 + 5 = 181₁₀)',
        deepDive: {
          de: 'IHK-Prüfungstipp: Bei IPv6-Adressen besteht jeder der 8 Blöcke aus 4 Hex-Ziffern = 4 × 4 = 16 Bit (insgesamt 128 Bit). Auch Subnet-Masken-Oktette wie 240 (= 1111 0000 = 0xF0) lassen sich über 4er-Blöcke fehlerfrei prüfen.',
          en: 'IHK exam tip: In IPv6 addresses, each of the 8 blocks has 4 hex digits = 4 × 4 = 16 bits (128 bits total). Subnet mask octets like 240 (= 1111 0000 = 0xF0) are also instantly verifiable via nibbles.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Welcher Hexadezimalzahl entspricht die 8-Bit-Binärzahl 1111 0101₂?', en: 'Which hexadecimal number matches the 8-bit binary value 1111 0101₂?' },
        options: [
          { de: '0xF5', en: '0xF5' },
          { de: '0xE5', en: '0xE5' },
          { de: '0xF6', en: '0xF6' },
          { de: '0xD5', en: '0xD5' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! 1111₂ = 8+4+2+1 = 15 = F, und 0101₂ = 4+1 = 5. Zusammen ergibt das 0xF5 (= 245₁₀).',
          en: 'Spot on! 1111₂ = 8+4+2+1 = 15 = F, and 0101₂ = 4+1 = 5. Combined it is 0xF5 (= 245₁₀).',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_bin_nibble',
        sentenceBefore: { de: 'Genau eine Hexadezimal-Ziffer (0 bis F) entspricht exakt', en: 'Exactly one hexadecimal digit (0 to F) represents' },
        sentenceAfter: { de: 'im Binärsystem.', en: 'in binary.' },
        options: [
          { de: '4 Bit (1 Nibble)', en: '4 bits (1 nibble)' },
          { de: '8 Bit (1 Byte)', en: '8 bits (1 byte)' },
          { de: '16 Bit (1 Word)', en: '16 bits (1 word)' },
        ],
        correctIndex: 0,
        explanation: {
          de: '2^4 = 16 mögliche Kombinationen passen eins-zu-eins auf die 16 Hex-Ziffern 0–9 und A–F.',
          en: '2^4 = 16 combinations map one-to-one onto the 16 hex digits 0–9 and A–F.',
        },
      },
    ],
  },

  les_m2_bandwidth_units: {
    extraReadingSections: [
      {
        heading: { de: 'Übertragungszeit und Protokoll-Overhead realistisch berechnen', en: 'Calculating Transfer Time & Protocol Overhead Realistically' },
        paragraphs: [
          {
            de: 'In IHK-AP1-Aufgaben müssen Sie häufig ausrechnen, wie lange ein Backup über eine gegebene Leitung dauert. Dabei lauern zwei Klassiker: Erstens wird die Dateigröße in GiB/GB (Bytes) angegeben, die Leitung aber in Mbit/s (Bits). Zweitens verbrauchen Header von Ethernet, IP und TCP meist 5 % bis 10 % Netto-Overhead.',
            en: 'IHK AP1 exams frequently ask how long a backup takes over a given link. Two traps await: file sizes are in GiB/GB (bytes) while link speeds are in Mbit/s (bits), and Ethernet/IP/TCP headers typically consume 5%–10% overhead.',
          },
        ],
        bulletPoints: [
          { de: 'Brutto- zu Netto-Datenrate: Bei 80 % Nutzanteil (20 % Overhead) gilt R_netto = R_brutto × 0,80.', en: 'Gross to net throughput: With 80% payload efficiency (20% overhead), R_net = R_gross × 0.80.' },
          { de: 'Einheit immer vor dem Dividieren angleichen: GiB × 1024 × 1024 × 1024 × 8 = Bit.', en: 'Always harmonize units before dividing: GiB × 1024 × 1024 × 1024 × 8 = bits.' },
          { de: 'Ergebnis sinnvoll umrechnen: Sekunden / 60 = Minuten, / 3600 = Stunden.', en: 'Convert results sensibly: seconds / 60 = minutes, / 3600 = hours.' },
        ],
        formulaOrCommand: 't = Datenmenge [Bit] / Übertragungsrate [Bit/s]   |   100 Mbit/s ÷ 8 = 12,5 MB/s',
        deepDive: {
          de: 'Achtung IEC vs. SI: Festplattenhersteller werben mit 1 TB = 10^12 Byte (dezimal), Windows zeigt dagegen TiB (2^40 Byte = 1.099.511.627.776 Byte) an — deshalb fehlen auf einer „1-TB-Platte“ in Windows scheinbar ~69 GB!',
          en: 'Watch IEC vs. SI: Drive vendors advertise 1 TB = 10^12 bytes (decimal), while Windows displays TiB (2^40 bytes) — which is why a "1 TB drive" shows ~931 GiB in Windows!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Wie viele Sekunden dauert die Übertragung von 500 MB (dezimal) über eine 100-Mbit/s-Leitung ohne Overhead?', en: 'How many seconds does transferring 500 MB (decimal) take over a 100 Mbit/s link without overhead?' },
        options: [
          { de: '40 Sekunden', en: '40 seconds' },
          { de: '5 Sekunden', en: '5 seconds' },
          { de: '80 Sekunden', en: '80 seconds' },
          { de: '400 Sekunden', en: '400 seconds' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! 500 MB × 8 = 4.000 Mbit. Geteilt durch 100 Mbit/s ergibt exakt 40 Sekunden (oder 500 MB / 12,5 MB/s = 40 s).',
          en: 'Right! 500 MB × 8 = 4,000 Mbit. Divided by 100 Mbit/s equals exactly 40 seconds (or 500 MB / 12.5 MB/s = 40 s).',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_bw_iec',
        sentenceBefore: { de: 'Bei binären Präfixen nach IEC (KiB, MiB, GiB) beträgt der Umrechnungsfaktor zwischen zwei Stufen immer', en: 'For IEC binary prefixes (KiB, MiB, GiB), the step factor between units is always' },
        sentenceAfter: { de: '.', en: '.' },
        options: [
          { de: '1.024 (2^10)', en: '1,024 (2^10)' },
          { de: '1.000 (10^3)', en: '1,000 (10^3)' },
          { de: '8 (2^3)', en: '8 (2^3)' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Das kleine „i“ in KiB/MiB/GiB steht für „binary“ — also Faktor 1.024 statt 1.000.',
          en: 'The lowercase "i" in KiB/MiB/GiB stands for "binary" — factor 1,024 instead of 1,000.',
        },
      },
    ],
  },

  les_s0_office_word: {
    extraMiniChecks: [
      {
        question: { de: 'Warum sollten Überschriften in der IHK-Projektdokumentation mit Formatvorlagen (Überschrift 1–3) statt manueller Fett-Schrift formatiert werden?', en: 'Why should headings in an IHK project document use Heading Styles (Heading 1–3) instead of manual bold formatting?' },
        options: [
          { de: 'Nur dann generiert Word automatisch Inhaltsverzeichnis, PDF-Lesezeichen und konsistente Nummerierung.', en: 'Only then does Word auto-generate the table of contents, PDF bookmarks, and consistent numbering.' },
          { de: 'Manuelle Fett-Schrift wird im PDF-Export automatisch gelöscht.', en: 'Manual bold formatting is automatically stripped during PDF export.' },
          { de: 'Formatvorlagen halbieren die Dateigröße des PDFs.', en: 'Heading styles cut the PDF file size in half.' },
          { de: 'Word erlaubt ohne Formatvorlagen keine Kopfzeilen.', en: 'Word disables headers without heading styles.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Formatvorlagen trennen Struktur von Optik — Änderungen an Schriftart oder Seitennummern aktualisieren sich mit einem Klick (F9).',
          en: 'Exactly! Styles separate structure from styling — font or page number updates happen in one click (F9).',
        },
      },
    ],
  },

  les_s0_office_excel_basics: {
    extraReadingSections: [
      {
        heading: { de: 'WENN-Verschachtelungen und saubere Fehlerbehandlung (WENNFEHLER)', en: 'IF Logic and Clean Error Handling (IFERROR)' },
        paragraphs: [
          {
            de: 'In IT-Angebotsvergleichen und SLA-Auswertungen reicht bloßes Summieren selten aus: Oft soll Excel automatisch entscheiden, ob ein Budget überschritten wurde oder ob ein Gerät den Zielpreis einhält. Dafür nutzt man die WENN-Funktion mit genau drei Bausteinen: Prüfung, Dann-Wert, Sonst-Wert.',
            en: 'In IT vendor comparisons and SLA reports, simple sums are rarely enough: Excel often needs to decide automatically if a budget was exceeded. The IF function uses three parts: condition, value_if_true, value_if_false.',
          },
        ],
        bulletPoints: [
          { de: 'Syntax: =WENN(B2>500; "Genehmigung nötig"; "Freigegeben") — Text immer in Anführungszeichen!', en: 'Syntax: =IF(B2>500, "Approval needed", "Approved") — always quote text strings!' },
          { de: 'UND / ODER kombinieren Bedingungen: =WENN(UND(B2>=99,5; C2<=4); "SLA erfüllt"; "Verstoß").', en: 'AND / OR combine conditions: =IF(AND(B2>=99.5, C2<=4), "SLA met", "Breach").' },
          { de: 'Division durch Null abfangen: =WENNFEHLER(B2/C2; 0) verhindert hässliche #DIV/0!-Fehler im Bericht.', en: 'Catch divide-by-zero: =IFERROR(B2/C2, 0) prevents ugly #DIV/0! errors in reports.' },
        ],
        formulaOrCommand: '=WENN(B2>=$E$1; "Rabatt"; "Standard")   |   =WENNFEHLER(A2/B2; "k. A.")',
        deepDive: {
          de: 'Häufiger IHK-Formelfehler: Vergisst man das Dollarzeichen ($E$1) beim Herunterziehen einer Rabatt- oder MwSt.-Zelle, rutscht der Bezug auf leere Zellen ($E$2, $E$3) und jede zweite Zeile berechnet 0 €!',
          en: 'Common IHK formula trap: Forgetting the dollar sign ($E$1) when dragging down a VAT or discount cell shifts the reference to empty cells and outputs €0!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Was passiert mit dem Bezug $B2, wenn Sie die Formel eine Spalte nach rechts und zwei Zeilen nach unten kopieren?', en: 'What happens to the reference $B2 when you copy the formula one column right and two rows down?' },
        options: [
          { de: 'Er wird zu $B4 (Spalte fixiert, Zeile relativ).', en: 'It becomes $B4 (column locked, row relative).' },
          { de: 'Er bleibt $B2 (komplett absolut).', en: 'It stays $B2 (fully absolute).' },
          { de: 'Er wird zu $C4 (beides wandert mit).', en: 'It becomes $C4 (both shift).' },
          { de: 'Er wird zu C$2 (Spalte wandert, Zeile fix).', en: 'It becomes C$2 (column shifts, row locked).' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Das Dollarzeichen steht nur vor dem B (Spalte bleibt fix). Die 2 hat kein Dollarzeichen und wandert zwei Zeilen nach unten zu 4.',
          en: 'Exactly! The dollar sign is only before B (column locked). The 2 has no dollar sign so it shifts down two rows to 4.',
        },
      },
    ],
  },

  les_s0_office_excel_data: {
    extraReadingSections: [
      {
        heading: { de: 'Pivot-Tabellen & XVERWEIS: Große Inventarlisten in Sekunden auswerten', en: 'Pivot Tables & XLOOKUP: Summarizing Asset Lists in Seconds' },
        paragraphs: [
          {
            de: 'Als FISI exportieren Sie häufig CSV-Listen mit tausenden Einträgen aus Active Directory, Monitoring-Tools oder der Inventar-Software. Statt manuell zu zählen, gruppieren Pivot-Tabellen Datensätze dynamisch nach Abteilung, Standort oder Betriebssystem — ganz ohne eine einzige Formel zu tippen.',
            en: 'As a sysadmin you regularly export CSV lists with thousands of rows from Active Directory or monitoring tools. Instead of counting manually, Pivot Tables dynamically group records by department, site, or OS without writing a single formula.',
          },
        ],
        bulletPoints: [
          { de: 'XVERWEIS ersetzt den alten SVERWEIS: sucht auch nach links, braucht keine Spaltennummer-Zählerei und hat eingebauten Fehler-Fallback.', en: 'XLOOKUP replaces legacy VLOOKUP: searches leftward too, needs no column index counting, and includes a built-in not-found fallback.' },
          { de: 'Beim SVERWEIS niemals den 4. Parameter vergessen: FALSCH (0) erzwingt exakte Suche statt ungenauer Näherung!', en: 'In VLOOKUP never omit the 4th parameter: FALSE (0) enforces exact match instead of approximate matching!' },
          { de: 'Als „Intelligente Tabelle“ (Strg+T) formatieren, damit sich Diagramme und Pivot-Bereiche bei neuen Zeilen automatisch erweitern.', en: 'Format as an Excel Table (Ctrl+T) so charts and Pivot ranges auto-expand when new rows are added.' },
        ],
        formulaOrCommand: '=XVERWEIS(A2; Inventar!A:A; Inventar!D:D; "Nicht gefunden")',
        deepDive: {
          de: 'CSV-Import-Falle im deutschen Excel: Deutsche CSVs nutzen oft Semikolon (;) und UTF-8. Öffnet man sie per Doppelklick, zerhackt Excel Umlaute und Datumsfelder — sauber geht es über Daten → Aus Text/CSV (Power Query) mit UTF-8-Kodierung.',
          en: 'CSV trap in German Excel: European CSVs use semicolons (;) and UTF-8. Double-clicking corrupts umlauts and dates — always use Data → From Text/CSV with UTF-8 encoding.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Welcher Parameter beim SVERWEIS sorgt dafür, dass nach einer exakten Artikelnummer gesucht wird?', en: 'Which parameter in VLOOKUP ensures an exact match on an item ID?' },
        options: [
          { de: 'Der 4. Parameter auf FALSCH (oder 0).', en: 'The 4th parameter set to FALSE (or 0).' },
          { de: 'Der 4. Parameter auf WAHR (oder 1).', en: 'The 4th parameter set to TRUE (or 1).' },
          { de: 'Das Weglassen des 4. Parameters.', en: 'Omitting the 4th parameter.' },
          { de: 'Ein Dollarzeichen vor dem Suchkriterium.', en: 'A dollar sign before the lookup value.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Lässt man den 4. Parameter weg, nutzt Excel standardmäßig WAHR (ungefähre Suche) und liefert bei unsortierten IDs falsche Treffer.',
          en: 'Correct! Omitting the 4th parameter defaults to TRUE (approximate match), returning wrong matches on unsorted IDs.',
        },
      },
    ],
  },

  les_s0_office_powerpoint: {
    extraReadingSections: [
      {
        heading: { de: 'Dramaturgie der 15-Minuten-IHK-Projektpräsentation', en: 'Dramaturgy of the 15-Minute IHK Capstone Presentation' },
        paragraphs: [
          {
            de: 'Die beste Folie der Welt hilft nichts, wenn Sie im Fachgespräch die Zeit überziehen oder Folien ablesen. Prüfer achten bei der FISI-Präsentation auf klaren roten Faden (Ausgangslage → Ziel → Lösungsvergleich → Umsetzung → Wirtschaftlichkeit → Fazit), ruhige Gestik und sichere Antworten auf Nachfragen.',
            en: 'Even great slides fail if you run over time or read text off the screen. Examiners look for a crisp narrative arc (Baseline → Goal → Evaluation → Implementation → Economics → Conclusion), calm delivery, and confident Q&A answers.',
          },
        ],
        bulletPoints: [
          { de: 'Faustregel Zeitbudget: Ca. 10–12 Inhaltsfolien für 15 Minuten (ca. 60–90 Sekunden pro Folie).', en: 'Timing rule of thumb: ~10–12 content slides for 15 minutes (~60–90 seconds per slide).' },
          { de: 'Backup-Folien nach der Schlussfolie anlegen: z. B. detaillierter Netzplan, Kostenrechnung oder Nutzwertanalyse für Prüfer-Nachfragen.', en: 'Add backup slides after the closing slide: e.g. detailed topology, TCO breakdown, or scoring matrix for examiner questions.' },
          { de: 'Referentenansicht & PDF-Export als Notfallkopie auf USB-Stick sichern, falls Schriften auf dem Prüfungs-PC fehlen.', en: 'Keep Presenter View notes and a PDF fallback on USB in case fonts are missing on the exam PC.' },
        ],
        formulaOrCommand: '15 Min Struktur: 2m Einstieg · 3m Analyse/Entscheidung · 6m Technik/Demo · 2m Kosten/QS · 2m Fazit',
        deepDive: {
          de: 'Psychologie-Fakt (Redundanz-Effekt nach Mayer): Wenn auf einer Folie ganze Sätze stehen, die Sie gleichzeitig vorlesen, überlasten Sie den verbalen Kanal des Prüfers — er liest schneller als Sie sprechen und hört Ihnen nicht mehr zu!',
          en: 'Psychology fact (Mayer redundancy effect): Reading full sentences off a slide overloads the examiner’s verbal channel — they read faster than you speak and tune out!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Wofür eignen sich versteckte Backup-Folien am Ende der IHK-Präsentation besonders gut?', en: 'What are hidden backup slides at the end of an IHK presentation especially useful for?' },
        options: [
          { de: 'Um auf vertiefende Fachgesprächs-Fragen (z. B. Kosten, Netzplan, Firewall-Regeln) souverän visuell zu antworten.', en: 'To visually answer deep-dive Q&A questions (e.g., costs, topology, firewall rules) with confidence.' },
          { de: 'Um Pflichtinhalte aus der Projektdokumentation dort zu verstecken.', en: 'To hide mandatory project documentation sections.' },
          { de: 'Um die Präsentation künstlich auf 25 Minuten zu strecken.', en: 'To stretch the presentation to 25 minutes.' },
          { de: 'Als Platzhalter, falls der Beamer ausfällt.', en: 'As placeholders if the projector breaks.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Mit Backup-Folien (z. B. Zahl + Enter in PowerPoint) springen Sie im Fachgespräch direkt zum Detaildiagramm — das macht enormen Eindruck.',
          en: 'Exactly! Jumping straight to a backup diagram (slide number + Enter in PowerPoint) during Q&A leaves a strong professional impression.',
        },
      },
    ],
  },

  les_s0_windows11: {
    extraReadingSections: [
      {
        heading: { de: 'Windows-Diagnose im Support: Ereignisanzeige, Dienste & Autostart', en: 'Windows Support Diagnostics: Event Viewer, Services & Startup' },
        paragraphs: [
          {
            de: 'Wenn ein Benutzer meldet „Mein PC stürzt ab“ oder „Das Programm startet nicht“, raten Profis nicht blind. Windows protokolliert nahezu jeden Fehler in der Ereignisanzeige (eventvwr.msc) und zeigt in Task-Manager, Ressourcenmonitor und services.msc genau an, welcher Prozess oder Dienst hängt.',
            en: 'When a user reports "my PC crashes" or "the app won’t start", pros never guess blindly. Windows logs nearly every fault in Event Viewer (eventvwr.msc) and exposes hung processes or services via Task Manager, Resource Monitor, and services.msc.',
          },
        ],
        bulletPoints: [
          { de: 'Ereignisanzeige (eventvwr.msc): Protokolle „Anwendung“ (App-Abstürze), „System“ (Treiber, BSOD, Dienste) und „Sicherheit“ (Anmeldungen).', en: 'Event Viewer (eventvwr.msc): Application (crashes), System (drivers, BSOD, services), and Security (logons) logs.' },
          { de: 'BitLocker & TPM 2.0: Schützen Festplatten auf verlorenen Laptops gegen Auslesen; Wiederherstellungsschlüssel gehört ins AD/Intune, nicht auf einen Post-it.', en: 'BitLocker & TPM 2.0: Protect lost laptop disks against offline extraction; recovery key belongs in AD/Intune, never on a sticky note.' },
          { de: 'Windows-Systemreparatur über Admin-Terminal: sfc /scannow und DISM /Online /Cleanup-Image /RestoreHealth.', en: 'System file repair via elevated terminal: sfc /scannow and DISM /Online /Cleanup-Image /RestoreHealth.' },
        ],
        formulaOrCommand: 'eventvwr.msc | services.msc | msinfo32 | taskmgr | sfc /scannow',
        deepDive: {
          de: 'UAC (Benutzerkontensteuerung) schützt selbst Administratoren: Im Alltag läuft das Konto mit einem gefilterten Standard-Token (Split Token). Erst beim Klick auf „Ja“ wird das erhöhte Admin-Token für genau diesen Prozess freigegeben.',
          en: 'UAC protects even admins: daily work runs under a filtered standard token (split token). Only upon clicking "Yes" is the elevated admin token granted for that specific process.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Wo prüfen Sie unter Windows 11 zuerst, warum ein Systemdienst nach dem Neustart fehlgeschlagen ist?', en: 'Where in Windows 11 do you first check why a system service failed after reboot?' },
        options: [
          { de: 'In der Ereignisanzeige (eventvwr.msc) unter Windows-Protokolle → System.', en: 'In Event Viewer (eventvwr.msc) under Windows Logs → System.' },
          { de: 'In den Windows-Anzeigeeinstellungen.', en: 'In Windows Display Settings.' },
          { de: 'Im Papierkorb des Benutzers.', en: 'In the user’s Recycle Bin.' },
          { de: 'In der Datenträgerbereinigung.', en: 'In Disk Cleanup.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Das System-Protokoll in der Ereignisanzeige listet Startfehler von Diensten (z. B. Event-ID 7000/7001) mit exakter Ursache.',
          en: 'Correct! The System log in Event Viewer records service startup failures (e.g., Event ID 7000/7001) with exact root causes.',
        },
      },
    ],
  },

  les_s0_hardware_pc: {
    extraReadingSections: [
      {
        heading: { de: 'UEFI, Boot-Reihenfolge, Schnittstellen & Server-Hardware-Besonderheiten', en: 'UEFI, Boot Order, Interfaces & Server Hardware Differences' },
        paragraphs: [
          {
            de: 'Sobald der Einschaltknopf gedrückt wird, prüft das UEFI per POST (Power-On Self-Test) CPU, RAM und Peripherie und startet anschließend den Bootloader von der EFI-Systempartition (GPT). Bei Business- und Server-Systemen kommen zusätzlich Zuverlässigkeitsfunktionen hinzu, die Consumer-PCs fehlen.',
            en: 'Once powered on, UEFI runs POST (Power-On Self-Test) on CPU, RAM, and devices, then launches the bootloader from the EFI System Partition (GPT). Business and server hardware adds reliability features absent in consumer PCs.',
          },
        ],
        bulletPoints: [
          { de: 'UEFI + GPT vs. Legacy BIOS + MBR: GPT unterstützt Laufwerke > 2 TiB, bis zu 128 primäre Partitionen und Secure Boot.', en: 'UEFI + GPT vs. Legacy BIOS + MBR: GPT supports drives > 2 TiB, up to 128 primary partitions, and Secure Boot.' },
          { de: 'ECC-RAM (Error-Correcting Code): Erkennt und korrigiert 1-Bit-Speicherfehler automatisch — Pflicht in Servern!', en: 'ECC RAM (Error-Correcting Code): Detects and fixes single-bit memory flips automatically — mandatory in servers!' },
          { de: 'NVMe (PCIe) vs. SATA-SSD: NVMe spricht direkt über PCIe-Lanes und erreicht 3.500–7.000+ MB/s statt ~550 MB/s bei SATA III.', en: 'NVMe (PCIe) vs. SATA SSD: NVMe talks directly over PCIe lanes, hitting 3,500–7,000+ MB/s vs ~550 MB/s on SATA III.' },
        ],
        formulaOrCommand: 'POST → UEFI Secure Boot → GPT EFI-Partition → OS-Kernel   |   SATA III ≈ 6 Gbit/s vs. PCIe 4.0 x4 ≈ 64 Gbit/s',
        deepDive: {
          de: 'IHK-Lieblingsfrage: Was ist der Unterschied zwischen M.2 als Bauform und NVMe als Protokoll? M.2 ist nur der mechanische Steckplatz — eine M.2-SSD kann intern sowohl langsam über SATA als auch schnell über PCIe/NVMe angebunden sein!',
          en: 'IHK favorite question: What distinguishes M.2 (form factor) from NVMe (protocol)? M.2 is only the physical slot — an M.2 SSD may internally speak either slower SATA or fast PCIe/NVMe!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Welchen Vorteil bietet ECC-Arbeitsspeicher in einem Produktiv-Server?', en: 'What advantage does ECC RAM provide in a production server?' },
        options: [
          { de: 'Er erkennt und korrigiert 1-Bit-Speicherfehler im laufenden Betrieb und verhindert Datenkorruption/Abstürze.', en: 'It detects and corrects single-bit memory errors on the fly, preventing data corruption and crashes.' },
          { de: 'Er verdoppelt die Taktrate der CPU automatisch.', en: 'It automatically doubles CPU clock speed.' },
          { de: 'Er ersetzt das RAID-System der Festplatten.', en: 'It replaces the storage RAID array.' },
          { de: 'Er speichert Daten dauerhaft ohne Strom.', en: 'It retains data permanently without power.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Durch zusätzliche Prüfbits pro Speicherwort korrigiert ECC-RAM einzelne Bitkipper (z. B. durch kosmische Strahlung) ohne Bluescreen.',
          en: 'Exactly! Extra check bits per memory word allow ECC RAM to correct single-bit flips without crashing the server.',
        },
      },
    ],
  },

  les_s0_ergonomics_greenit: {
    extraReadingSections: [
      {
        heading: { de: 'Green IT, PUE-Kennzahl & nachhaltige Entsorgung (ElektroG / WEEE)', en: 'Green IT, PUE Metric & Sustainable Disposal (WEEE)' },
        paragraphs: [
          {
            de: 'Green IT beginnt nicht erst beim Stromsparen im Rechenzentrum, sondern über den gesamten Lebenszyklus (Lifecycle) eines Geräts: von langlebiger Beschaffung (Blauer Engel, TCO Certified, Energy Star) über effizienten Betrieb bis zur datenschutzkonformen Weiterverwendung (Refurbishing) oder fachgerechten Entsorgung.',
            en: 'Green IT spans the full device lifecycle: from eco-certified procurement (Blue Angel, TCO Certified, Energy Star) through efficient operation to GDPR-compliant wiping, refurbishing, or certified recycling.',
          },
        ],
        bulletPoints: [
          { de: 'PUE (Power Usage Effectiveness) = Gesamtenergie Rechenzentrum / Energie der IT-Systeme. Idealwert wäre 1,0; moderne RZs erreichen 1,2–1,4.', en: 'PUE (Power Usage Effectiveness) = Total Facility Power / IT Equipment Power. Ideal is 1.0; modern data centers reach 1.2–1.4.' },
          { de: 'Warmgang-/Kaltgang-Einhausung verhindert Vermischung von kalter Zuluft und heißer Server-Abluft.', en: 'Hot-aisle / cold-aisle containment prevents mixing of cold intake air and hot server exhaust.' },
          { de: 'Vor jeder Hardware-Entsorgung: Datenträger sicher löschen (z. B. Überschreiben/Cryptographic Erase/DIN 66399) und Löschprotokoll archivieren!', en: 'Before disposing of any hardware: securely wipe drives (overwrite/cryptographic erase/DIN 66399) and archive the destruction certificate!' },
        ],
        formulaOrCommand: 'PUE = P_gesamt / P_IT   (z. B. 150 kW gesamt / 100 kW IT = PUE 1,50)',
        deepDive: {
          de: 'Prüfungsfalle Arbeitsstättenverordnung (ArbStättV): Der Arbeitgeber muss Bildschirmarbeitsplätze ergonomisch ausstatten (blendarme Aufstellung seitlich zum Fenster, 50–70 cm Sehabstand, verstellbarer Stuhl) und regelmäßig eine Gefährdungsbeurteilung durchführen.',
          en: 'Exam point (Workplace Ordinance): Employers must provide ergonomic VDU workplaces (glare-free placement perpendicular to windows, 50–70 cm viewing distance, adjustable chair) and conduct risk assessments.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Ein Rechenzentrum benötigt insgesamt 240 kW elektrische Leistung, davon entfallen 160 kW direkt auf Server und Switches. Wie hoch ist der PUE-Wert?', en: 'A data center consumes 240 kW total power, of which 160 kW goes directly to servers and switches. What is its PUE?' },
        options: [
          { de: '1,50 (240 kW / 160 kW)', en: '1.50 (240 kW / 160 kW)' },
          { de: '0,67 (160 kW / 240 kW)', en: '0.67 (160 kW / 240 kW)' },
          { de: '2,50 (400 kW / 160 kW)', en: '2.50 (400 kW / 160 kW)' },
          { de: '1,20 (240 kW / 200 kW)', en: '1.20 (240 kW / 200 kW)' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Korrekt! PUE = Gesamtenergie / IT-Energie = 240 / 160 = 1,50. Je näher an 1,0, desto effizienter ist die Kühlung und Stromverteilung.',
          en: 'Correct! PUE = Total Power / IT Power = 240 / 160 = 1.50. Closer to 1.0 means more efficient cooling and power distribution.',
        },
      },
    ],
  },

  les_m1_osi_tcp: {
    extraReadingSections: [
      {
        heading: { de: 'Kapselung (Encapsulation), PDUs und Netzwerkgeräte nach Schicht', en: 'Encapsulation, PDUs & Network Devices by Layer' },
        paragraphs: [
          {
            de: 'Wenn Ihr Browser eine Webseite anfordert, wandern die Daten von Schicht 7 nach Schicht 1 hinunter. Jede Schicht verpackt die Daten der darüberliegenden Schicht in einen eigenen Umschlag (Header) — das nennt man Encapsulation. Beim Empfänger wird von Schicht 1 nach Schicht 7 Schicht für Schicht wieder ausgepackt (Decapsulation).',
            en: 'When your browser requests a web page, data travels down from Layer 7 to Layer 1. Each layer wraps the upper payload in its own header — called Encapsulation. At the receiver, layers 1 to 7 unwrap it step by step (Decapsulation).',
          },
        ],
        bulletPoints: [
          { de: 'PDUs (Protokolldateneinheiten): L4 = Segment (TCP) / Datagramm (UDP), L3 = Paket (IP), L2 = Frame (Ethernet + FCS-Trailer), L1 = Bits.', en: 'PDUs: L4 = Segment (TCP) / Datagram (UDP), L3 = Packet (IP), L2 = Frame (Ethernet + FCS trailer), L1 = Bits.' },
          { de: 'Geräte-Zuordnung: Hub/Repeater = L1, Switch/Bridge = L2 (MAC-Tabelle), Router = L3 (IP-Routing-Tabelle), Proxy/WAF = L7.', en: 'Device mapping: Hub/Repeater = L1, Switch/Bridge = L2 (MAC table), Router = L3 (IP routing table), Proxy/WAF = L7.' },
          { de: 'Merksatz L1→L7: „Alle Deutschen Studenten Trinken Verschiedene Sorten Alkohol“ (Application, Darstellung, Sitzung, Transport, Vermittlung, Sicherung, Bitübertragung — von oben nach unten: Alle Priester Saufen Tequila Nach Der Predigt).', en: 'Mnemonic L1→L7: "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).' },
        ],
        formulaOrCommand: 'L7 Daten → L4 [TCP|Daten] → L3 [IP|TCP|Daten] → L2 [MAC|IP|TCP|Daten|FCS] → L1 Bits',
        deepDive: {
          de: 'Prüfungsklassiker: Welche Adresse ändert sich an jedem Router-Hop und welche bleibt Ende-zu-Ende gleich? Quell-/Ziel-MAC wechseln an jedem Hop (L2); Quell-/Ziel-IP bleiben Ende-zu-Ende unverändert (außer bei NAT)!',
          en: 'Classic exam question: Which address changes at every router hop and which stays end-to-end? Source/destination MAC change per hop (L2); source/destination IP stay constant end-to-end (unless NAT applies)!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Auf welcher OSI-Schicht arbeitet ein klassischer Layer-2-Switch und anhand welcher Adresse trifft er Weiterleitungsentscheidungen?', en: 'At which OSI layer does a classic Layer-2 switch operate and which address does it use to forward frames?' },
        options: [
          { de: 'Schicht 2 (Sicherungsschicht) anhand der Ziel-MAC-Adresse.', en: 'Layer 2 (Data Link) using the destination MAC address.' },
          { de: 'Schicht 3 (Vermittlungsschicht) anhand der Ziel-IP-Adresse.', en: 'Layer 3 (Network) using the destination IP address.' },
          { de: 'Schicht 1 (Bitübertragung) ohne jede Adressauswertung.', en: 'Layer 1 (Physical) without any address inspection.' },
          { de: 'Schicht 4 (Transportschicht) anhand der TCP-Portnummer.', en: 'Layer 4 (Transport) using the TCP port number.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Der Switch lernt Quell-MAC-Adressen pro Port in seiner MAC-Adresstabelle (CAM) und sendet Frames gezielt nur an den Ziel-Port.',
          en: 'Exactly! The switch learns source MACs per port in its MAC address table (CAM) and forwards frames directly to the target port.',
        },
      },
    ],
  },

  les_s1_cabling_en50173: {
    extraReadingSections: [
      {
        heading: { de: 'Glasfaser (LWL) vs. Kupfer & PoE-Leistungsklassen in der Praxis', en: 'Fiber Optics vs. Copper & PoE Power Classes in Practice' },
        paragraphs: [
          {
            de: 'Während im Tertiärbereich (Etagenverteiler zur Dose, max. 90 m Verlegekabel + 2×5 m Patchkabel = 100 m) fast immer Twisted-Pair-Kupfer (Cat 6A / Cat 7) genutzt wird, dominiert im Primär- (Gelände) und Sekundärbereich (Gebäudesteigleitung) Glasfaser (LWL). Glasfaser leitet Licht statt Strom — damit ist sie immun gegen elektromagnetische Störungen und Potenzialausgleichsprobleme.',
            en: 'While horizontal cabling (floor distributor to wall outlet, max 90 m solid + 2×5 m patch = 100 m) usually uses twisted-pair copper (Cat 6A / Cat 7), campus and building backbones rely on optical fiber. Fiber carries light instead of electricity, making it immune to EMI and ground loops.',
          },
        ],
        bulletPoints: [
          { de: 'Singlemode (OS2, gelber Mantel, 9/125 µm): Laser-Quelle, extrem weite Distanzen (10–80+ km) für Primärbereich/WAN.', en: 'Singlemode (OS2, yellow jacket, 9/125 µm): laser source, long distances (10–80+ km) for campus/WAN.' },
          { de: 'Multimode (OM3/OM4 türkis/violett, 50/125 µm): Günstigere Transceiver (VCSEL), ideal für 10–100 Gbit/s bis 150–400 m im Gebäude.', en: 'Multimode (OM3/OM4 aqua/violet, 50/125 µm): cheaper VCSEL optics, ideal for 10–100 Gbps up to 150–400 m in buildings.' },
          { de: 'Kupfer-Schirmung: S/FTP = Geflecht-Gesamtschirm (S) + Folien-Paarschirm (FTP) — extrem störsicher bei 10GBASE-T.', en: 'Copper shielding: S/FTP = braided overall screen (S) + foil pair shields (FTP) — highly EMI-resistant for 10GBASE-T.' },
        ],
        formulaOrCommand: 'EN 50173 Max-Längen: Tertiär Kupfer ≤ 100 m (90 m + 10 m) | Sekundär ≤ 500 m | Primär ≤ 1.500 m',
        deepDive: {
          de: 'Prüfungsfalle Stecker & PoE: Glasfaser kann keinen elektrischen Strom (PoE) übertragen! Wenn ein Access Point oder eine Kamera per PoE versorgt werden soll, muss das letzte Stück über Kupfer laufen — oder es braucht ein separates Netzteil.',
          en: 'Exam trap (Fiber & PoE): Optical fiber cannot carry electrical power (PoE)! Devices needing PoE (access points, IP cameras) require copper on the final drop or local power.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Warum wird für die Verbindung zwischen zwei Gebäuden (Primärbereich, 450 m Abstand) Glasfaser (LWL) statt Kupfer gewählt?', en: 'Why is optical fiber chosen instead of copper for connecting two buildings 450 m apart (campus backbone)?' },
        options: [
          { de: 'Kupfer endet bei 100 m; LWL überbrückt hunderte Meter bis Kilometer und bietet galvanische Trennung gegen Blitz-/Ausgleichsströme.', en: 'Copper tops out at 100 m; fiber spans hundreds of meters to kilometers and provides galvanic isolation against surges.' },
          { de: 'Weil Glasfaserkabel gleichzeitig PoE-Strom an das Nachbargebäude liefern.', en: 'Because optical fiber also supplies PoE electricity to the neighboring building.' },
          { de: 'Weil Kupferkabel nur 10 Mbit/s schaffen.', en: 'Because copper cables max out at 10 Mbit/s.' },
          { de: 'Weil Glasfaser ohne Switch direkt an jeden PC passt.', en: 'Because fiber plugs directly into every PC without a switch.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Über 100 m versagt Ethernet-Kupfer, und zwischen Gebäuden verhindert die galvanische Trennung von Glasfaser gefährliche Potenzialausgleichsströme.',
          en: 'Right! Ethernet copper stops at 100 m, and between buildings fiber’s galvanic isolation prevents hazardous ground-potential currents.',
        },
      },
    ],
  },

  les_s1_ipv4_dhcp_dns: {
    extraReadingSections: [
      {
        heading: { de: 'DNS-Auflösungskette & APIPA-Notfalladresse (169.254.x.x)', en: 'DNS Resolution Chain & APIPA Fallback (169.254.x.x)' },
        paragraphs: [
          {
            de: 'Ohne funktionierendes DHCP und DNS wirkt selbst eine perfekte Netzwerkverbindung „tot“. In der Störungssuche unterscheiden Profis sofort zwischen fehlender IP-Zuweisung (APIPA) und kaputter Namensauflösung (Ping auf 1.1.1.1 klappt, Ping auf www.ihk.de schlägt fehl).',
            en: 'Without working DHCP and DNS, even a flawless physical link feels "dead". In troubleshooting, pros immediately distinguish missing IP leases (APIPA) from broken DNS resolution (pinging 1.1.1.1 works, pinging www.ihk.de fails).',
          },
        ],
        bulletPoints: [
          { de: 'APIPA (169.254.0.0/16): Vergibt Windows sich selbst, wenn kein DHCP-Server antwortet — kein Internet/Routing möglich!', en: 'APIPA (169.254.0.0/16): Self-assigned by Windows when no DHCP server answers — no routing/internet possible!' },
          { de: 'Wichtige DNS-Records: A (IPv4), AAAA (IPv6), CNAME (Alias), MX (Mailserver), PTR (Reverse-DNS IP→Name).', en: 'Key DNS records: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), PTR (reverse DNS IP→name).' },
          { de: 'Private RFC-1918-Netze: 10.0.0.0/8, 172.16.0.0/12 und 192.168.0.0/16 werden im Internet nicht geroutet.', en: 'Private RFC 1918 ranges: 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16 are not routed on the public internet.' },
        ],
        formulaOrCommand: 'ipconfig /all  |  ipconfig /release && ipconfig /renew  |  nslookup www.example.de',
        deepDive: {
          de: 'DHCP-Lease-Erneuerung (T1/T2): Nach 50 % der Lease-Zeit (T1) sendet der Client per Unicast ein DHCP-Request an denselben Server. Erst nach 87,5 % (T2) fragt er per Broadcast nach irgendeinem erreichbaren DHCP-Server.',
          en: 'DHCP lease renewal (T1/T2): At 50% lease time (T1), the client unicasts a DHCP Request to its server. Only at 87.5% (T2) does it broadcast to reach any DHCP server.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Ein Client zeigt per ipconfig die IP-Adresse 169.254.42.19 an. Was ist die wahrscheinlichste Ursache?', en: 'A client displays IP address 169.254.42.19 in ipconfig. What is the most likely cause?' },
        options: [
          { de: 'Der Client hat keinen DHCP-Server erreicht und sich eine APIPA-Notfalladresse selbst zugewiesen.', en: 'The client could not reach a DHCP server and self-assigned an APIPA address.' },
          { de: 'Der DNS-Server hat eine falsche IPv6-Adresse geliefert.', en: 'The DNS server returned a wrong IPv6 address.' },
          { de: 'Der Client nutzt eine öffentliche IP-Adresse seines Providers.', en: 'The client has a public ISP IP address.' },
          { de: 'Die Subnetzmaske ist auf /32 eingestellt.', en: 'The subnet mask is set to /32.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Volltreffer! 169.254.0.0/16 ist immer das Alarmsignal für ein fehlgeschlagenes DHCP-DORA (z. B. Kabel/VLAN/DHCP-Dienst/DHCP-Relay prüfen).',
          en: 'Bullseye! 169.254.0.0/16 always signals a failed DHCP DORA (check cable, VLAN, DHCP service, or DHCP relay).',
        },
      },
    ],
  },

  les_s1_linux_basics: {
    extraReadingSections: [
      {
        heading: { de: 'Pipes, Umleitungen & schnelle Log-Analyse auf der Bash', en: 'Pipes, Redirections & Fast Log Analysis in Bash' },
        paragraphs: [
          {
            de: 'Die wahre Stärke der Linux-Shell liegt in der Unix-Philosophie: „Mach genau eine Sache, aber mach sie perfekt.“ Durch Verkettung kleiner Werkzeuge mit der Pipe (|) verwandeln Sie unleserliche 500-MB-Logdateien in Sekunden in präzise Fehlerlisten.',
            en: 'The real power of the Linux shell is the Unix philosophy: "Do one thing and do it well." Chaining small tools with pipes (|) turns unreadable 500 MB log files into crisp error lists in seconds.',
          },
        ],
        bulletPoints: [
          { de: 'Umleitung > überschreibt eine Datei, >> hängt am Ende an, 2> leitet Fehlermeldungen (stderr) um.', en: 'Redirection > overwrites a file, >> appends, and 2> redirects error messages (stderr).' },
          { de: 'Pipe (|): Übergibt die Standardausgabe (stdout) links direkt als Eingabe (stdin) an den Befehl rechts.', en: 'Pipe (|): Passes stdout of the left command directly into stdin of the right command.' },
          { de: 'Wichtige Verzeichnisse im FHS: /etc (Konfiguration), /var/log (Protokolle), /home (Benutzer), /proc (Kernel-Status im RAM).', en: 'Key FHS directories: /etc (configuration), /var/log (logs), /home (users), /proc (live kernel state in RAM).' },
        ],
        formulaOrCommand: 'grep -i "error" /var/log/syslog | tail -n 20 > fehler_heute.txt',
        deepDive: {
          de: 'Standardkanäle (File Descriptors): 0 = stdin (Tastatur), 1 = stdout (normale Ausgabe), 2 = stderr (Fehler). Mit „2>&1“ leitet man Fehler in denselben Kanal wie normale Ausgaben — unverzichtbar für Cronjobs!',
          en: 'Standard streams (File Descriptors): 0 = stdin, 1 = stdout, 2 = stderr. Writing "2>&1" merges errors into stdout — indispensable for cron jobs!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'In welchem Verzeichnis des Linux-FHS liegen die systemweiten Konfigurationsdateien (z. B. sshd_config, fstab)?', en: 'In which Linux FHS directory are system-wide configuration files (e.g., sshd_config, fstab) stored?' },
        options: [
          { de: '/etc', en: '/etc' },
          { de: '/var/log', en: '/var/log' },
          { de: '/bin', en: '/bin' },
          { de: '/tmp', en: '/tmp' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Korrekt! /etc enthält alle systemweiten Konfigurationsdateien (Eselsbrücke: „Editable Text Configs“).',
          en: 'Correct! /etc stores all system-wide configuration files.',
        },
      },
    ],
  },

  les_m3_linux_permissions: {
    extraReadingSections: [
      {
        heading: { de: 'Sonderrechte (SUID, SGID, Sticky Bit) & umask sicher verstehen', en: 'Special Bits (SUID, SGID, Sticky Bit) & umask Explained' },
        paragraphs: [
          {
            de: 'Über die klassischen 9 Rechte-Bits (rwx für User, Group, Others) hinaus kennt Linux drei mächtige Sonderbits, die in AP2-Security-Fragen regelmäßig abgeprüft werden — allen voran das Sticky Bit auf /tmp und die umask für Standardrechte neu erstellter Dateien.',
            en: 'Beyond the classic 9 permission bits (rwx for User, Group, Others), Linux provides three powerful special bits frequently tested in AP2 security — especially the Sticky Bit on /tmp and umask for default permissions.',
          },
        ],
        bulletPoints: [
          { de: 'Sticky Bit (1xxx, „t“ bei Others, z. B. drwxrwxrwt auf /tmp): Jeder darf Dateien anlegen, aber nur der Eigentümer (oder root) darf seine eigene Datei löschen.', en: 'Sticky Bit (1xxx, "t" on others, e.g. drwxrwxrwt on /tmp): Everyone can create files, but only the owner (or root) can delete their own file.' },
          { de: 'SUID (4xxx, „s“ bei User): Programm läuft mit den Rechten seines Dateibesitzers (z. B. /usr/bin/passwd läuft kurz als root).', en: 'SUID (4xxx, "s" on user): Program executes with its file owner’s privileges (e.g., /usr/bin/passwd runs briefly as root).' },
          { de: 'umask 022: Zieht Gruppen- und Andere-Schreibrechte ab → neue Ordner erhalten 755 (777−022), neue Dateien 644 (666−022).', en: 'umask 022: Masks out group/other write → new directories get 755 (777−022), new files get 644 (666−022).' },
        ],
        formulaOrCommand: 'chmod 750 backup.sh  |  chown admin:ops /srv/app  |  chmod 1777 /tmp',
        deepDive: {
          de: 'Prüfungsfalle Ordnerrechte: Um in ein Verzeichnis per cd hineinzuwechseln, braucht ein Benutzer das x-Recht (Execute/Traverse) auf dem Verzeichnis — das r-Recht allein reicht nur zum Auflisten der Dateinamen!',
          en: 'Directory permission trap: Entering a directory with cd requires the x (execute/traverse) bit — r alone only lists filenames!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Welcher Oktalwert entspricht den Rechten -rwxr-x--- (Eigentümer voll, Gruppe lesen+ausführen, Andere nichts)?', en: 'Which octal mode matches -rwxr-x--- (owner full, group read+execute, others none)?' },
        options: [
          { de: '750', en: '750' },
          { de: '755', en: '755' },
          { de: '640', en: '640' },
          { de: '740', en: '740' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! rwx = 4+2+1 = 7, r-x = 4+0+1 = 5, --- = 0. Ergibt exakt chmod 750.',
          en: 'Exactly! rwx = 4+2+1 = 7, r-x = 4+0+1 = 5, --- = 0. That is chmod 750.',
        },
      },
    ],
  },

  les_s1_powershell: {
    extraReadingSections: [
      {
        heading: { de: 'Objekt-Pipeline, Filterung & sichere Automatisierung (-WhatIf)', en: 'Object Pipeline, Filtering & Safe Automation (-WhatIf)' },
        paragraphs: [
          {
            de: 'Anders als die Linux-Bash, die reinen Text durch die Pipe reicht, übergibt PowerShell vollständige .NET-Objekte mit benannten Eigenschaften (z. B. .Status, .Name, .CPU). Deshalb müssen Sie keine Textspalten mühsam ausschneiden, sondern filtern direkt auf Eigenschaften.',
            en: 'Unlike Linux Bash, which pipes plain text, PowerShell passes full .NET objects with named properties (like .Status, .Name, .CPU). You filter directly on properties instead of brittle text slicing.',
          },
        ],
        bulletPoints: [
          { de: 'Where-Object filtert Zeilen: Get-Service | Where-Object { $_.Status -eq "Stopped" }.', en: 'Where-Object filters items: Get-Service | Where-Object { $_.Status -eq "Stopped" }.' },
          { de: 'Select-Object wählt Spalten und Export-Csv schreibt direkt eine saubere CSV-Datei für Reports.', en: 'Select-Object picks columns and Export-Csv writes clean CSV files for reports.' },
          { de: 'Sicherheitsnetz -WhatIf: Zeigt bei kritischen Befehlen (Remove-Item, Stop-Service) vorab an, was passieren würde — ohne etwas zu ändern!', en: 'Safety net -WhatIf: Previews what destructive commands (Remove-Item, Stop-Service) would do without modifying anything!' },
        ],
        formulaOrCommand: 'Get-Process | Where-Object CPU -gt 50 | Sort-Object CPU -Descending | Select-Object -First 5',
        deepDive: {
          de: 'ExecutionPolicy-Falle: Standardmäßig blockiert Windows das Ausführen fremder .ps1-Skripte (Restricted). „RemoteSigned“ erlaubt eigene lokale Skripte, verlangt aber für heruntergeladene Skripte eine gültige digitale Signatur.',
          en: 'ExecutionPolicy note: By default Windows blocks .ps1 scripts (Restricted). "RemoteSigned" permits local scripts while requiring digital signatures on downloaded scripts.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Was unterscheidet die PowerShell-Pipeline grundlegend von einer klassischen Text-Pipeline?', en: 'What fundamentally distinguishes the PowerShell pipeline from a classic text pipeline?' },
        options: [
          { de: 'PowerShell übergibt strukturierte .NET-Objekte mit Eigenschaften und Methoden statt bloßem Text.', en: 'PowerShell passes structured .NET objects with properties and methods rather than plain text.' },
          { de: 'PowerShell erlaubt maximal zwei Befehle hintereinander.', en: 'PowerShell allows at most two chained commands.' },
          { de: 'PowerShell funktioniert nur ohne Administratorrechte.', en: 'PowerShell only runs without administrator rights.' },
          { de: 'PowerShell nutzt ausschließlich JSON-Strings zwischen Cmdlets.', en: 'PowerShell only passes JSON strings between cmdlets.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Richtig! Durch echte Objekte können Sie mit $_.Name oder $_.Status absolut zuverlässig filtern, sortieren und exportieren.',
          en: 'Correct! Passing true objects lets you reliably filter, sort, and export by properties like $_.Name or $_.Status.',
        },
      },
    ],
  },

  les_s1_algorithms_struktogramm: {
    extraReadingSections: [
      {
        heading: { de: 'Kopf- vs. fußgesteuerte Schleifen & Schreibtischtest (Trace Table)', en: 'Pre-Test vs. Post-Test Loops & Desk-Check Trace Tables' },
        paragraphs: [
          {
            de: 'In fast jeder IHK-AP1- und AP2-Prüfung liegt ein Pseudocode oder ein Nassi-Shneiderman-Struktogramm vor, den Sie „von Hand“ mit Testdaten durchspielen sollen. Das Geheimnis für 100 % fehlerfreie Punkte heißt Schreibtischtest (Trace-Tabelle): Jede Variable bekommt eine Spalte, jeder Schleifendurchlauf eine Zeile.',
            en: 'Almost every IHK exam includes pseudocode or a Nassi-Shneiderman chart that you must trace manually with sample input. The secret to 100% accuracy is a desk-check trace table: one column per variable, one row per iteration.',
          },
        ],
        bulletPoints: [
          { de: 'Kopfgesteuerte Schleife (while / for): Bedingung wird VOR dem ersten Durchlauf geprüft → 0 bis n Durchläufe.', en: 'Pre-test loop (while / for): condition checked BEFORE the first run → 0 to n iterations.' },
          { de: 'Fußgesteuerte Schleife (do…while / repeat…until): Bedingung wird NACH dem Rumpf geprüft → mindestens 1 Durchlauf garantiert!', en: 'Post-test loop (do…while / repeat…until): condition checked AFTER the body → at least 1 execution guaranteed!' },
          { de: 'Typische Off-by-One-Falle: Prüfen Sie genau, ob ein Array bei Index 0 oder Index 1 startet und ob < oder <= steht.', en: 'Classic off-by-one trap: Check carefully whether arrays start at index 0 or 1 and whether < or <= is used.' },
        ],
        formulaOrCommand: 'Kopfgesteuert: SOLANGE (i < n) → 0..n Mal   |   Fußgesteuert: WIEDERHOLE ... BIS (x == 0) → ≥ 1 Mal',
        deepDive: {
          de: 'IHK-Punkte-Tipp: Schreiben Sie bei Pseudocode-Aufgaben am Rand immer kurz die Wertetabelle (i, sum, max) mit — selbst wenn am Ende ein Rechenfehler passiert, geben Prüfer auf sichtbare Logikschritte Teilpunkte!',
          en: 'Exam scoring tip: Always jot down a small trace table (i, sum, max) on the margin — examiners award partial credit for clear logic steps even if an arithmetic slip occurs!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Wie oft wird der Rumpf einer fußgesteuerten Schleife (do…while) mindestens ausgeführt, selbst wenn die Bedingung sofort falsch ist?', en: 'At minimum, how many times does the body of a post-test loop (do…while) execute even if the condition is immediately false?' },
        options: [
          { de: 'Mindestens 1 Mal.', en: 'At least 1 time.' },
          { de: '0 Mal.', en: '0 times.' },
          { de: 'Endlos oft.', en: 'Infinitely many times.' },
          { de: 'Genau 2 Mal.', en: 'Exactly 2 times.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Exakt! Weil die Abbruchbedingung erst am Fuß (Ende) geprüft wird, läuft der Schleifenkörper garantiert einmal durch.',
          en: 'Exactly! Because the condition is evaluated at the bottom, the loop body is guaranteed to run at least once.',
        },
      },
    ],
  },

  les_s1_python_json: {
    extraReadingSections: [
      {
        heading: { de: 'JSON-Datenstrukturen & REST-API-Antworten in Python verarbeiten', en: 'Handling JSON Data Structures & REST API Responses in Python' },
        paragraphs: [
          {
            de: 'Als Systemintegrator bauen Sie keine gigantischen Webshops — aber Sie verbinden Systeme per Automatisierungsskript! Fast jede moderne Firewall, Cloud-API oder Ticketing-Plattform liefert JSON zurück. In Python übersetzt json.loads() dieses JSON 1-zu-1 in Dictionaries ({}) und Listen ([]).',
            en: 'As a sysadmin you rarely build huge web apps — instead you glue systems together with automation scripts! Nearly every firewall, cloud API, or ticketing platform returns JSON, which Python’s json.loads() maps 1-to-1 to dicts ({}) and lists ([]).',
          },
        ],
        bulletPoints: [
          { de: 'JSON-Objekt { "host": "srv01", "cpu": 42 } → Python-Dict Zugriff via data["host"] oder sicherer data.get("host", "unbekannt").', en: 'JSON object { "host": "srv01", "cpu": 42 } → Python dict accessed via data["host"] or safely via data.get("host", "unknown").' },
          { de: 'JSON-Array [10, 20, 30] → Python-Liste mit 0-basiertem Index (liste[0] == 10) und for-Schleife durchlaufbar.', en: 'JSON array [10, 20, 30] → Python list with 0-based index (list[0] == 10) iterable via for loops.' },
          { de: 'Syntax-Falle JSON vs. Python: JSON verlangt zwingend doppelte Anführungszeichen ("key") und klein geschriebenes true/false/null!', en: 'JSON vs. Python syntax trap: JSON strictly requires double quotes ("key") and lowercase true/false/null!' },
        ],
        formulaOrCommand: 'import json\ndata = json.loads(\'{"host":"web01","up":true}\')\nprint(data["host"])  # web01',
        deepDive: {
          de: 'Robustes Skripting mit try/except: Fangen Sie beim Parsen externer Daten immer json.JSONDecodeError und KeyError ab, damit ein kaputter API-Response keinen nächtlichen Monitoring-Cronjob abstürzen lässt.',
          en: 'Defensive scripting with try/except: Always catch json.JSONDecodeError and KeyError when parsing external APIs so a malformed response never crashes a nightly cron job.',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Welcher JSON-Ausschnitt ist formal 100 % gültig nach RFC 8259?', en: 'Which JSON snippet is 100% syntactically valid per RFC 8259?' },
        options: [
          { de: '{"server": "dc01", "online": true, "ports": [53, 389]}', en: '{"server": "dc01", "online": true, "ports": [53, 389]}' },
          { de: "{'server': 'dc01', 'online': True}", en: "{'server': 'dc01', 'online': True}" },
          { de: '{"server": "dc01", "ports": [53, 389,],}', en: '{"server": "dc01", "ports": [53, 389,],}' },
          { de: '{server: "dc01", online: true}', en: '{server: "dc01", online: true}' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Korrekt! Gültiges JSON nutzt ausschließlich doppelte Anführungszeichen, kleingeschriebene Booleans (true/false) und keine hängenden Kommas.',
          en: 'Correct! Valid JSON strictly uses double quotes, lowercase booleans (true/false), and no trailing commas.',
        },
      },
    ],
  },

  les_s1_bwl_procurement: {
    extraReadingSections: [
      {
        heading: { de: 'Bezugskalkulation & Nutzwertanalyse (NWA) für AP1-Beschaffung', en: 'Landed Cost Calculation & Weighted Scoring Matrix for AP1' },
        paragraphs: [
          {
            de: 'In der IHK-AP1 erhalten Sie fast garantiert zwei bis drei Lieferantenangebote und müssen begründet eine Kaufentscheidung treffen. Dafür kombinieren Sie zwei Werkzeuge: den quantitativen Preisvergleich (Bezugskalkulation mit Rabatt, Skonto und Fracht) und den qualitativen Vergleich (Nutzwertanalyse).',
            en: 'In IHK AP1 you are almost guaranteed two or three vendor quotes requiring a justified purchase decision. You combine two tools: quantitative price calculation (discounts, cash discount, shipping) and qualitative evaluation (weighted scoring matrix).',
          },
        ],
        bulletPoints: [
          { de: 'Reihenfolge der Bezugskalkulation: Listeneinkaufspreis − Rabatt = Zieleinkaufspreis − Skonto = Bareinkaufspreis + Bezugskosten = Bezugspreis.', en: 'Calculation order: List price − Trade discount = Target price − Cash discount = Cash price + Shipping = Landed cost.' },
          { de: 'Wichtig: Rabatt und Skonto werden NICHT einfach addiert! Skonto wird immer vom bereits rabattierten Zieleinkaufspreis abgezogen.', en: 'Important: Never simply add trade and cash discounts! Cash discount applies to the already discounted target price.' },
          { de: 'Nutzwertanalyse: Gewichte müssen zusammen 100 % ergeben; gewichtete Punkte = Gewicht × Bewertung; höchster Gesamtnutzwert gewinnt.', en: 'Weighted scoring: Weights must sum to 100%; weighted score = weight × rating; highest total score wins.' },
        ],
        formulaOrCommand: 'LEP (1.000 €) − 10% Rabatt = ZEP (900 €) − 2% Skonto = BEP (882 €) + 18 € Fracht = 900 € Bezugspreis',
        deepDive: {
          de: 'Prüfungsfalle TCO (Total Cost of Ownership): Ein billigerer Drucker mit teuren Toner-Kartuschen oder ein stromhungriger Server kann über 36 Monate deutlich teurer sein als das hochwertigere Gerät — immer Kaufpreis + Betriebskosten über die Nutzungsdauer rechnen!',
          en: 'TCO exam trap: A cheaper printer with expensive toner or a power-hungry server can cost far more over 36 months than a pricier efficient model — always compare purchase + operating costs!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Ein Switch kostet 1.000 € Liste. Der Lieferant gewährt 10 % Rabatt und 2 % Skonto (keine Versandkosten). Wie hoch ist der Bareinkaufspreis?', en: 'A switch lists at €1,000. The vendor offers 10% trade discount and 2% cash discount (free shipping). What is the cash purchase price?' },
        options: [
          { de: '882,00 € (erst 10 % abziehen → 900 €, davon 2 % abziehen → 882 €)', en: '€882.00 (subtract 10% → €900, then subtract 2% → €882)' },
          { de: '880,00 € (einfach 12 % von 1.000 € abziehen)', en: '€880.00 (simply subtract 12% from €1,000)' },
          { de: '900,00 € (Skonto gilt nicht bei Hardware)', en: '€900.00 (cash discount does not apply to hardware)' },
          { de: '890,00 €', en: '€890.00' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Perfekt gerechnet! Rabatt und Skonto wirken stufenweise (multiplikativ): 1.000 × 0,90 × 0,98 = 882,00 €.',
          en: 'Perfectly calculated! Discounts apply sequentially: 1,000 × 0.90 × 0.98 = €882.00.',
        },
      },
    ],
  },

  les_s1_contracts_specs: {
    extraReadingSections: [
      {
        heading: { de: 'Lastenheft (WAS) vs. Pflichtenheft (WIE) & Abnahme im Werkvertrag', en: 'Requirements Spec (WHAT) vs. Functional Spec (HOW) & Acceptance' },
        paragraphs: [
          {
            de: 'Viele IT-Projekte scheitern nicht an der Technik, sondern an unklaren Erwartungen. Deshalb trennt die DIN 69901 sauber zwischen dem Lastenheft (Wunschliste des Auftraggebers) und dem Pflichtenheft (konkreter technischer Umsetzungsplan des Auftragnehmers).',
            en: 'Many IT projects fail not because of technology, but unclear expectations. DIN 69901 therefore separates the Lastenheft (customer’s WHAT requirements) from the Pflichtenheft (contractor’s HOW implementation spec).',
          },
        ],
        bulletPoints: [
          { de: 'Lastenheft (Auftraggeber): Beschreibt das WAS und WOFÜR — fachliche Ziele, Rahmenbedingungen, Budget.', en: 'Lastenheft (Client): Describes WHAT and WHY — business goals, constraints, budget.' },
          { de: 'Pflichtenheft (Auftragnehmer): Beschreibt das WIE und WOMIT — konkrete Architektur, Produkte, Schnittstellen, Abnahmekriterien.', en: 'Pflichtenheft (Contractor): Describes HOW and WITH WHAT — architecture, products, interfaces, acceptance criteria.' },
          { de: 'Werkvertrag vs. Dienstvertrag: Beim Werkvertrag (z. B. Netzwerk aufbauen) wird der konkrete ERFOLG geschuldet (mit Abnahmeprotokoll); beim Dienstvertrag (z. B. Schulung/Support) die sorgfältige TÄTIGKEIT.', en: 'Work contract vs. Service contract: Work contracts owe a concrete deliverable/result (with formal sign-off); service contracts owe diligent effort.' },
        ],
        formulaOrCommand: 'Lastenheft (Kunde: WAS?)  →  Pflichtenheft (IT-Haus: WIE?)  →  Umsetzung  →  Abnahmeprotokoll',
        deepDive: {
          de: 'Rechtsfolge der Abnahme (§ 640 BGB): Erst mit der Abnahme wird die Vergütung fällig, die Gewährleistungsfrist beginnt zu laufen und die Beweislast für Mängel kehrt sich auf den Auftraggeber um!',
          en: 'Legal effect of formal acceptance: Upon sign-off, payment becomes due, the warranty clock starts, and the burden of proof for defects shifts to the client!',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Wer erstellt im klassischen IT-Projekt das Pflichtenheft und welche Kernfrage beantwortet es?', en: 'Who authors the Pflichtenheft (functional specification) in a classic IT project and what core question does it answer?' },
        options: [
          { de: 'Der Auftragnehmer (IT-Dienstleister) — es beantwortet das WIE und WOMIT der technischen Umsetzung.', en: 'The contractor (IT provider) — it answers HOW and WITH WHAT the solution is built.' },
          { de: 'Der Auftraggeber (Kunde) — es beschreibt grob seine Wünsche.', en: 'The client — it loosely describes their wishes.' },
          { de: 'Die IHK — es legt die Bewertungsmatrix fest.', en: 'The chamber of commerce — it sets the grading matrix.' },
          { de: 'Der Datenschutzbeauftragte — es ersetzt die AVV.', en: 'The DPO — it replaces the data processing agreement.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! Eselsbrücke: Der Kunde schleppt seine „Last“ an (Lastenheft = WAS); der Dienstleister nimmt sich in die „Pflicht“ (Pflichtenheft = WIE).',
          en: 'Exactly! Mnemonic: The client brings their requirements (Lastenheft = WHAT); the vendor commits to the technical plan (Pflichtenheft = HOW).',
        },
      },
    ],
  },

  les_s1_dsgvo_cia: {
    extraReadingSections: [
      {
        heading: { de: 'TOM nach Art. 32 DSGVO & 72-Stunden-Meldepflicht bei Datenpannen', en: 'Technical & Organizational Measures (GDPR Art. 32) & 72-Hour Breach Notice' },
        paragraphs: [
          {
            de: 'Datenschutz ist kein Papierkram, sondern handfeste Systemintegration: Artikel 32 DSGVO verpflichtet Unternehmen zu „Technischen und Organisatorischen Maßnahmen“ (TOM), die dem Stand der Technik entsprechen. Passiert dennoch eine Datenpanne (z. B. gestohlener, unverschlüsselter Laptop oder Ransomware-Abfluss), läuft sofort die 72-Stunden-Uhr.',
            en: 'Data protection is hands-on systems engineering: GDPR Art. 32 mandates state-of-the-art Technical and Organizational Measures (TOMs). If a data breach still occurs (e.g., stolen unencrypted laptop or ransomware leak), the 72-hour clock starts immediately.',
          },
        ],
        bulletPoints: [
          { de: 'Technische Maßnahmen: Zutrittskontrolle (Chipkarte), Zugangskontrolle (MFA/Passwort), Zugriffskontrolle (RBAC/NTFS), Verschlüsselung (BitLocker/TLS), Backups.', en: 'Technical measures: Physical entry control (badge), system login (MFA), access control (RBAC/NTFS), encryption (BitLocker/TLS), backups.' },
          { de: 'Organisatorische Maßnahmen: Vier-Augen-Prinzip, Clean-Desk-Policy, regelmäßige Mitarbeiterschulungen, Auftragsverarbeitungsvertrag (AVV) mit Cloud-Anbietern.', en: 'Organizational measures: Four-eyes principle, clean-desk policy, recurring staff training, Data Processing Agreement (DPA/AVV) with cloud vendors.' },
          { de: 'Art. 33 DSGVO: Meldepflicht an die Aufsichtsbehörde unverzüglich, möglichst binnen 72 Stunden ab Bekanntwerden (Art. 34: bei hohem Risiko auch Betroffene informieren).', en: 'GDPR Art. 33: Report breaches to the supervisory authority without undue delay, ideally within 72 hours (Art. 34: notify affected individuals if high risk).' },
        ],
        formulaOrCommand: 'CIA-Triade: Vertraulichkeit (Encryption/ACL) · Integrität (Hash/Signatur) · Verfügbarkeit (RAID/USV/Backup)',
        deepDive: {
          de: 'Privacy by Design & Privacy by Default (Art. 25 DSGVO): Datenschutz muss schon in der Architektur eingebaut sein (z. B. Datenminimierung, Pseudonymisierung) und standardmäßig auf datenschutzfreundlichsten Einstellungen stehen (Opt-in statt Opt-out).',
          en: 'Privacy by Design & Default (GDPR Art. 25): Privacy must be built into architecture from day one (data minimization, pseudonymization) with the most privacy-friendly defaults enabled (opt-in, not opt-out).',
        },
      },
    ],
    extraMiniChecks: [
      {
        question: { de: 'Innerhalb welcher Frist muss eine meldepflichtige Datenschutzverletzung nach Art. 33 DSGVO grundsätzlich an die Aufsichtsbehörde gemeldet werden?', en: 'Within what timeframe must a reportable personal data breach generally be reported to the supervisory authority under GDPR Art. 33?' },
        options: [
          { de: 'Möglichst binnen 72 Stunden nach Bekanntwerden.', en: 'Within 72 hours of becoming aware of it.' },
          { de: 'Binnen 30 Tagen nach Jahresabschluss.', en: 'Within 30 days after year-end.' },
          { de: 'Erst nach Abschluss der polizeilichen Ermittlungen.', en: 'Only after police investigations conclude.' },
          { de: 'Binnen 14 Werktagen per Post.', en: 'Within 14 business days by mail.' },
        ],
        correctIndex: 0,
        feedback: {
          de: 'Genau! 72 Stunden ab Kenntnisnahme — darum ist ein vorab geübter Incident-Response-Plan inklusive Meldeweg zum DSB Gold wert.',
          en: 'Exactly! 72 hours from awareness — which is why a rehearsed incident response plan with clear DPO escalation is essential.',
        },
      },
    ],
    inlineCloze: [
      {
        id: 'cloze_dsgvo_avv',
        sentenceBefore: { de: 'Verarbeitet ein externer Cloud-Anbieter personenbezogene Daten im Auftrag eines Unternehmens, ist zwingend ein', en: 'When an external cloud vendor processes personal data on a company’s behalf, a mandatory' },
        sentenceAfter: { de: 'nach Art. 28 DSGVO abzuschließen.', en: 'under GDPR Art. 28 is required.' },
        options: [
          { de: 'Auftragsverarbeitungsvertrag (AVV)', en: 'Data Processing Agreement (DPA/AVV)' },
          { de: 'Werkvertrag nach § 631 BGB', en: 'Work contract' },
          { de: 'Geheimhaltungsverzicht', en: 'Confidentiality waiver' },
        ],
        correctIndex: 0,
        explanation: {
          de: 'Ohne AVV nach Art. 28 DSGVO fehlt die Rechtsgrundlage für die Auslagerung personenbezogener Daten an externe Dienstleister.',
          en: 'Without a DPA (AVV) under GDPR Art. 28, outsourcing personal data processing lacks legal compliance.',
        },
      },
    ],
  },
};

/**
 * Generates deterministic, pedagogically clean fallback learning objectives,
 * inline cloze items, progressive deepDive boxes, and Feynman keywords so EVERY
 * single lesson among all 55 units delivers the full Academy 2.0 experience.
 */
function buildFallbackObjectives(lesson: ClassroomLesson): LocalizedText[] {
  const firstTerm = lesson.glossary[0]?.term ?? 'Kernkonzepte';
  const secondTerm = lesson.glossary[1]?.term ?? 'Fachbegriffe';
  return [
    {
      de: `Die Grundlagen und Fachbegriffe (${firstTerm}, ${secondTerm}) alltagsnah erklären können`,
      en: `Explain core concepts and key terms (${firstTerm}, ${secondTerm}) in plain language`,
    },
    {
      de: `Die technischen Zusammenhänge im interaktiven Labor selbst ausprobieren und nachvollziehen`,
      en: `Experiment with and verify technical mechanics directly in the interactive lab`,
    },
    {
      de: `Typische IHK-Prüfungsfallen sicher erkennen und das Praxisbeispiel eigenständig lösen`,
      en: `Spot common IHK exam traps reliably and solve the worked example independently`,
    },
  ];
}

function buildFallbackCloze(lesson: ClassroomLesson): InlineClozeItem[] {
  if (lesson.glossary.length < 2) return [];
  const target = lesson.glossary[0];
  const d1 = lesson.glossary[1];
  const d2Term =
    lesson.glossary[2]?.term ??
    lesson.everydayAnalogy.mapping[1]?.itConcept.de.split(/[(:–-]/)[0].trim() ??
    'Standard-Konfiguration';
  return [
    {
      id: `cloze_${lesson.id}_0`,
      sentenceBefore: {
        de: 'Welcher Fachbegriff passt exakt zu folgender Definition: „',
        en: 'Which technical term matches this exact definition: "',
      },
      sentenceAfter: {
        de: `“? (${target.simpleExplanation.de.slice(0, 120)}${target.simpleExplanation.de.length > 120 ? '…' : ''})`,
        en: `"? (${target.simpleExplanation.en.slice(0, 120)}${target.simpleExplanation.en.length > 120 ? '…' : ''})`,
      },
      options: [
        { de: target.term, en: target.term },
        { de: d1.term, en: d1.term },
        { de: d2Term, en: d2Term },
      ],
      correctIndex: 0,
      explanation: target.simpleExplanation,
    },
  ];
}

function buildFallbackKeywords(lesson: ClassroomLesson): string[] {
  const tokens: string[] = [];
  for (const g of lesson.glossary) {
    const clean = g.term
      .split(/[/(,–-]/)[0]
      .trim();
    if (clean.length >= 2 && !tokens.includes(clean)) {
      tokens.push(clean);
    }
    if (tokens.length >= 5) break;
  }
  return tokens;
}

export function enrichClassroomLesson(lesson: ClassroomLesson): ClassroomLesson {
  const patch = SHALLOW_LESSON_DEEPENING[lesson.id];
  const textbook = ALL_TEXTBOOK_EXPANSIONS[lesson.id];
  const simpleExplain = ALL_SIMPLE_EXPLANATIONS[lesson.id];
  const labUpgrade = LESSON_LAB_UPGRADES[lesson.id];
  const lernfeld = lesson.lernfeld ?? LESSON_LERNFELD_MAP[lesson.id] ?? 'lf3';

  const enrichedEverydayAnalogy = simpleExplain
    ? {
        ...lesson.everydayAnalogy,
        story: simpleExplain.simpleStory[0] ?? lesson.everydayAnalogy.story,
        simpleStory: simpleExplain.simpleStory,
        howItWorksSteps: simpleExplain.howItWorksSteps,
        ahaMoment: simpleExplain.ahaMoment,
      }
    : lesson.everydayAnalogy;

  const baseSections: ReadingSection[] = [
    ...lesson.readingSections.map((sec, idx) => {
      if (idx === 0 && !sec.deepDive && lesson.ihkDeepDive.points[0]) {
        return {
          ...sec,
          deepDive: lesson.ihkDeepDive.points[0],
        };
      }
      return sec;
    }),
    ...(patch?.extraReadingSections ?? []),
  ];

  const seenHeadings = new Set(baseSections.map((s) => s.heading.de.trim().toLowerCase()));
  const textbookSections = (textbook?.extraReadingSections ?? []).filter(
    (s) => !seenHeadings.has(s.heading.de.trim().toLowerCase())
  );

  const mergedReadingSections: ReadingSection[] = [...baseSections, ...textbookSections];

  const seenGlossary = new Set(lesson.glossary.map((g) => g.term.trim().toLowerCase()));
  const mergedGlossary: GlossaryTerm[] = [
    ...lesson.glossary,
    ...(textbook?.extraGlossary ?? []).filter(
      (g) => !seenGlossary.has(g.term.trim().toLowerCase())
    ),
  ];

  const mergedReferences: LessonReference[] = [];
  const seenUrls = new Set<string>();
  for (const ref of [...(lesson.references ?? []), ...(textbook?.references ?? [])]) {
    if (!seenUrls.has(ref.url)) {
      seenUrls.add(ref.url);
      mergedReferences.push(ref);
    }
  }

  const mergedMiniChecks: ClassroomMiniCheck[] = [
    ...lesson.miniChecks,
    ...(patch?.extraMiniChecks ?? []),
  ];

  const learningObjectives =
    lesson.learningObjectives && lesson.learningObjectives.length > 0
      ? lesson.learningObjectives
      : patch?.learningObjectives ?? buildFallbackObjectives(lesson);

  const inlineCloze =
    lesson.inlineCloze && lesson.inlineCloze.length > 0
      ? lesson.inlineCloze
      : patch?.inlineCloze ?? buildFallbackCloze(lesson);

  const feynmanKeywords =
    lesson.feynmanKeywords && lesson.feynmanKeywords.length > 0
      ? lesson.feynmanKeywords
      : patch?.feynmanKeywords ?? buildFallbackKeywords(lesson);

  const estimatedMinutes =
    textbookSections.length > 0
      ? Math.max(lesson.estimatedMinutes + 6, 18)
      : lesson.estimatedMinutes;

  return {
    ...lesson,
    estimatedMinutes,
    lernfeld,
    everydayAnalogy: enrichedEverydayAnalogy,
    learningObjectives,
    glossary: mergedGlossary,
    readingSections: mergedReadingSections,
    inlineCloze,
    references: mergedReferences.length > 0 ? mergedReferences : undefined,
    interactiveLab: labUpgrade ?? lesson.interactiveLab,
    miniChecks: mergedMiniChecks,
    feynmanKeywords,
  };
}
