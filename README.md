<p align="center"><img src="brand/hk-icon.png" width="96" alt="Hyper Knowledge"></p>

<h1 align="center">Hyper Knowledge Protocol</h1>

<p align="center">See how the network talks, packet by packet.<br>
An interactive, bilingual (English / العربية) explorer and encyclopedia of network protocols by <a href="https://hyperknowledge.info">Hyper Knowledge</a>, Official MikroTik Training Center in Baghdad.</p>

<p align="center">
  <b>66</b> animated lessons · <b>178</b> protocols in the library · <b>369</b> variants and sub-protocols · <b>22</b> categories · ports, IP protocol numbers and EtherTypes
</p>

---

## What it does

| Section | What you get |
|---|---|
| **Animated lessons** | Pick a protocol and watch its packets travel between 3D devices. Every lesson is split into steps with a plain explanation, a Wireshark-style packet list, a sequence diagram view the encapsulation of each packet, and its headers byte by byte with every field explained. |
| **Operating systems** | 55 animated lessons in 10 chapters (processes, scheduling, synchronization, memory, storage, file systems, security, virtualization), in English and Arabic, drawn by the same 3D kit. |
| **Protocol library** | 178 protocols grouped in 22 categories, from Ethernet and STP to BGP, TACACS+, IEC 61850 and MikroTik Winbox. Each entry lists its layer, ports or numbers, standard, a short explanation in English and Arabic, and all its variants and sub-protocols (for example STP → RSTP → MSTP → PVST+ / Rapid-PVST+, or HSRP v1 / v2, VRRP v2 / v3, GLBP, CARP). |
| **Ports & numbers** | Searchable tables of well-known TCP/UDP ports, IP protocol numbers and EtherTypes. |

The full list is in **[docs/PROTOCOLS.md](docs/PROTOCOLS.md)**.

### Animated lessons by category

- **Core:** ARP, IPv4, IPv6 (SLAAC), ICMP, TCP, UDP, NAT, DHCP, DNS
- **LAN & Wi-Fi:** Ethernet, VLAN 802.1Q, **Q-in-Q 802.1ad**, STP, **MSTP**, **PVST+ / Rapid-PVST+**, **LACP**, **LLDP / CDP**, Wi-Fi WPA2, Captive portal, PPPoE, IGMP
- **Redundancy:** VRRP (v2 / v3), **HSRP**, **GLBP**
- **Routing:** **RIP**, **EIGRP**, OSPF, **IS-IS**, BGP, **MPLS / LDP**, **GRE / EoIP**, **VXLAN**
- **Apps:** HTTP, WebSocket, WebRTC, SIP, RTSP, RTMP, QUIC, SMTP, POP3, IMAP, FTP, SMB
- **Security & AAA:** HTTPS, TLS 1.3, SSH, DNS over HTTPS, DNSSEC, WPA3, RADIUS 802.1X Wi-Fi, **802.1X wired (EAP-TLS)**, **TACACS+**, **Kerberos**, HTTP proxy, SOCKS5, Reverse proxy, WireGuard, IPsec
- **Ops & OT:** NTP, SNMP, Syslog, **NetFlow / IPFIX**, **TFTP**, **mDNS**, Modbus

### Library categories

Link layer & Ethernet · Switching, VLANs & loops · Wireless & short range · WAN & access lines · Internet layer (IP) · Routing · Gateway redundancy & HA · Transport · Naming, addressing & time · AAA, identity & access · Encryption & VPN · Tunnels, overlays & data centre · Web & APIs · Email & messaging · Files & storage · Voice, video & streaming · Management & monitoring · Remote access · Industrial, IoT & buildings · Mobile & telecom core · Discovery & zero-config · MikroTik & Cisco protocols

## Use it

**Online:** once GitHub Pages is on, the site is at `https://alisadhk.github.io/hyperknowledge-protocol/`.

**Locally:** it is a static site with no build step and no dependencies.

```bash
git clone https://github.com/alisadhk/hyperknowledge-protocol.git
cd hyperknowledge-protocol
python3 -m http.server 8080      # or: npx serve .
# open http://localhost:8080
```

Opening `index.html` directly from disk also works.

### Keyboard

| Key | Action |
|---|---|
| Space | Play / pause |
| → / ← | Next / previous step |
| R | Reset |
| V | Switch Network / Sequence view |
| / or Ctrl+K | Search the open tab |
| [ / ] | Previous / next lesson |

Links are shareable: `#dns`, `#hsrp`, `#library`, `#lib-qinq`, `#numbers`, `#os`, `#os/what-is-an-os/1`.

## Publish on GitHub Pages (free)

1. Repository **Settings → General → Danger zone → Change visibility → Public** (Pages is free for public repositories).
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.**
3. After a minute or two the site is live at `https://alisadhk.github.io/hyperknowledge-protocol/`.

The empty `.nojekyll` file tells Pages to serve the files as they are.

## Project structure

```
index.html        page layout: one header, four tabs, the About box
style.css         one stylesheet for every tab: dark and light themes, right-to-left, responsive
core.js           3D drawing kit: faces, name slabs, packets with a comet tail, glowing cables
shapes.js         the model library: over 90 different 3D models and the neon colour of each device
layout.js         places devices, runs the cables, frames the camera
wire.js           turns a packet of a lesson into header bytes and fields
app.js            network lessons, packet table, library, numbers, search, theme, language, hash routes
nodes.js          devices, links, packet layer stacks and colour families
data.js, data2.js animated network lessons
os/lessons.js     operating-system lessons (English); os/lessons.ar.js is the Arabic text
os/engine.js      plays the operating-system lessons
lib/lib1-4.js     protocol library entries by category
numbers.js        ports, IP protocol numbers and EtherTypes
brand/            Hyper Knowledge mark, icon and share image
fonts/            Nexora Sans and IBM Plex Sans Arabic (SIL Open Font License, see fonts/OFL.txt)
docs/PROTOCOLS.md generated catalogue of everything above
```

## How it works

- **3D devices.** Every device is drawn in code as SVG solids with three shaded faces (`shapes.js`); nothing is an image. Only the devices of the open lesson are on the stage, and `layout.js` places them so names stay readable.
- **Routing.** A packet only names its source and destination (`'pc>web|TCP|SYN|66'`). The engine finds the path through the map with a breadth-first search, so packets really travel hop by hop.
- **Timeline.** Each lesson becomes a timeline of packets with start and end times. Play, Step, Back and the scrubber just move the clock; everything on screen is drawn from the clock, so the network view, sequence view, packet table and step text always agree.
- **Camera.** The SVG `viewBox` eases towards the devices used by the current step, and devices not in the lesson fade out.
- **Encapsulation and bytes.** `HK_STACK` in `nodes.js` maps each packet type to its layers. `wire.js` builds the headers from the lesson's addresses, lengths and flags, with real checksums. Values a lesson does not give (sequence numbers, IDs) are samples and are labelled so; payload bytes are not invented.
- **Bilingual.** All lesson and library text has English and Arabic; the Arabic view switches the page to right-to-left.

## Add a protocol

**An animated lesson** (in `data2.js` or a new file loaded after it):

```js
P('myproto', 'route', 'MYP', 'My Protocol', 'بروتوكولي', [3], 'UDP 1234', 'UDP', 'RFC xxxx',
  ['rt', 'sw', 'rt2'],                                  // devices the lesson uses
  'One-paragraph explanation in English.', 'شرح بالعربي.',
  ['Step title', 'عنوان الخطوة', 'What happens in this step.', 'ماذا يحدث.',
    'rt>rt2|UDP|Hello|60',                             // from>to | packet type | info | bytes
    'rt2>rt|UDP|Hello reply|60']
);
```

Packet types come from `HK_STACK` in `nodes.js`; add a new one there with its layers, and its colour family in `HK_FAM`. New devices go in `HK_NODES` with a rough `x, y` position (the layout spreads them out), and their cables in `HK_LINKS`.

**A library entry** (in `lib/lib*.js`):

```js
E('myproto', 'route', 'MYP', 'My Protocol', [3], 'UDP 1234', 'RFC xxxx',
  'English explanation.', 'الشرح بالعربي.',
  [['Variant A', 'English line.', 'سطر بالعربي.']],
  'myproto');                                           // optional: id of the animated lesson
```

Then regenerate the catalogue: see [CONTRIBUTING.md](CONTRIBUTING.md).

## References

The explanations are original and written for this project. These open references were used to check facts and to choose what to cover:

- IETF RFC index: <https://www.rfc-editor.org/rfc-index.html>
- IANA protocol registries: <https://www.iana.org/protocols> (ports, protocol numbers)
- IEEE 802 standards and the EtherType registry
- Wireshark protocol reference and dissector list: <https://wiki.wireshark.org/ProtocolReference>
- Scapy protocol layers: <https://github.com/secdev/scapy/tree/master/scapy/layers>
- MikroTik RouterOS documentation: <https://help.mikrotik.com/docs/>
- Cisco configuration guides for Cisco-specific protocols (HSRP, GLBP, EIGRP, PVST+, CDP, VTP)

Inspired by the interactive explainers Protocol Explorer and OS Visualized (Dilum Sanjaya) and Well-Kept Secrets. The list of operating-system topics follows OS Visualized; the code, lesson text and drawings here are Hyper Knowledge's own.

Port, protocol-number and EtherType tables are facts from the IANA and IEEE registries (ports and protocol numbers taken from the Debian `netbase` copy, EtherType values as listed in Wireshark's `etypes.h`). Addresses in the lessons use documentation ranges (RFC 5737, RFC 3849).

## License

© 2026 HK · Hyper Knowledge · <https://hyperknowledge.info/> · <https://github.com/alisadhk>

Code and lesson text: MIT, see [LICENSE](LICENSE). The Hyper Knowledge name, mark and the files in `brand/` are not covered by the MIT license. Fonts: SIL Open Font License 1.1 ([fonts/OFL.txt](fonts/OFL.txt)).

---

<div dir="rtl">

## بالعربي

**Hyper Knowledge Protocol** موقع تعليمي تفاعلي يشرح بروتوكولات الشبكات بالحركة، من <a href="https://hyperknowledge.info">Hyper Knowledge</a>، مركز تدريب MikroTik الرسمي في بغداد.

- **الدروس المتحركة (66 درساً):** اختر البروتوكول وشاهد الحزم تتحرك بين الأجهزة خطوة بخطوة، مع جدول حزم مثل Wireshark وعرض التسلسل وطبقات التغليف وبايتات كل حزمة.
- **أنظمة التشغيل (55 درساً):** العمليات والجدولة والذاكرة والتخزين والأمان بالرسم ثلاثي الأبعاد نفسه، بالعربي والإنجليزي.
- **مكتبة البروتوكولات (178 بروتوكولاً و369 نوعاً فرعياً في 22 تصنيفاً):** لكل بروتوكول الطبقة والمنافذ والمعيار وشرح بالعربي والإنجليزي وكل أنواعه الفرعية، مثل STP و RSTP و MSTP و PVST+، و HSRP و VRRP و GLBP، و RADIUS و TACACS+ و Diameter.
- **المنافذ والأرقام:** جداول قابلة للبحث لمنافذ TCP و UDP وأرقام بروتوكولات IP وأنواع EtherType.

**التشغيل:** الموقع ثابت بدون بناء. افتح `index.html` أو شغّل `python3 -m http.server` داخل المجلد.

**النشر المجاني على GitHub Pages:** من إعدادات المستودع اجعله Public، ثم من Settings ثم Pages اختر الفرع `main` والمجلد `(root)` واضغط Save.

**إضافة بروتوكول:** الدروس في `data.js` و `data2.js`، والمكتبة في `lib/`، وطريقة الإضافة مشروحة في الأعلى وفي CONTRIBUTING.md.

</div>
