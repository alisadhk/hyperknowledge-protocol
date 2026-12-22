<p align="center"><img src="hk-mark.png" width="72" alt="Hyper Knowledge"></p>

<h1 align="center">hyperknowledge.info Protocol</h1>

<p align="center">See how the network talks, packet by packet.<br>
An interactive, bilingual (English / العربية) explorer and encyclopedia of network protocols by <a href="https://hyperknowledge.info">Hyper Knowledge</a>, Official MikroTik Training Center in Baghdad.</p>

<p align="center">
  <b>66</b> animated lessons · <b>178</b> protocols in the library · <b>369</b> variants and sub-protocols · <b>22</b> categories · ports, IP protocol numbers and EtherTypes
</p>

---

## What it does

| Section | What you get |
|---|---|
| **Protocol lessons** | Pick a protocol and watch its packets travel across an isometric network map. Every lesson is split into steps with a plain explanation, a Wireshark-style packet list, a sequence diagram view and the encapsulation of each packet (Ethernet → IP → TCP/UDP → application). |
| **Operating systems** | 55 animated lessons in 10 chapters (Foundations, Processes & Threads, CPU Scheduling, Concurrency, Memory, I/O & Storage, File Systems, Security, Virtualization, End to End), drawn in a warm light isometric style with a light and dark stage. Each lesson plays beat by beat with a short explanation and side notes. |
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
| / or Ctrl+K | Search protocols |
| [ / ] | Previous / next protocol |

Links are shareable: `#dns`, `#hsrp`, `#library`, `#lib-qinq`, `#numbers`.

## Publish on GitHub Pages (free)

1. Repository **Settings → General → Danger zone → Change visibility → Public** (Pages is free for public repositories).
2. **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.**
3. After a minute or two the site is live at `https://alisadhk.github.io/hyperknowledge-protocol/`.

The empty `.nojekyll` file tells Pages to serve the files as they are.

## Project structure

```
index.html        page layout (header, lessons, library, numbers, footer)
style.css         Hyper Knowledge dark theme, responsive layout, RTL support
app.js            engine: map drawing, routing, packet animation, camera, sequence view,
                  packet table, library and numbers pages, language switch, hash routes
nodes.js          the network map (devices and links), packet layer stacks and colours
data.js           animated lessons, part 1 (47 lessons)
data2.js          animated lessons, part 2 (redundancy, STP variants, Q-in-Q, AAA, routing, tunnels, ops)
lib/lib1-4.js     protocol library entries by category
numbers.js        ports, IP protocol numbers and EtherTypes
os/engine.js      Operating systems tab: Ali Thamer's isometric drawing engine and lesson player
os/lessons.js     Operating systems tab: 55 lessons, C(id, chapter, title, viewBox, E, K, B, D)
os/os.css         Operating systems tab styles (scoped to .osv)
hk-mark.png       Hyper Knowledge mark
docs/PROTOCOLS.md generated catalogue of everything above
```

## Operating systems lessons

Each lesson in `os/lessons.js` is `C(id, chapter, title, viewBox, E, K, B, D)`:

- `E[id] = [type, x, y, label, size?, tone?]`: a device. Types: os, cpu, proc, sched, ram, disk, monitor, kern, user, lock, file, net, vm, cont, ring, stack, alert, pad, plabel, box.
- `K = [id, from, to, kind]`: a link. Kinds: wire, cable, trace, irq, flow, map, gate, reach, tie, hot, hold, want.
- `B = [atMs, say, {on, off, lk, ul, pk, hit, sp, fl}]`: a beat. `on`/`off` show or hide devices, `lk`/`ul` show or hide links, `pk` sends one packet `[link, kind, label]`, `fl` repeats one, `hit` shakes a device, `sp` makes it glow.
- `D`: side notes (`callout`, `table`, `check`, `code`, `cmp`, `num`).

Open a lesson directly with `#os/<lesson-id>/<beat>`, for example `#os/paging/3`.

## How it works

- **Isometric map.** Every device is drawn in code as SVG boxes with three shaded faces (`device()` in `app.js`); nothing is an image.
- **Routing.** A packet only names its source and destination (`'pc>web|TCP|SYN|66'`). The engine finds the path through the map with a breadth-first search, so packets really travel hop by hop.
- **Timeline.** Each lesson becomes a timeline of packets with start and end times. Play, Step, Back and the scrubber just move the clock; everything on screen is drawn from the clock, so the network view, sequence view, packet table and step text always agree.
- **Camera.** The SVG `viewBox` eases towards the devices used by the current step, and devices not in the lesson fade out.
- **Encapsulation.** `HK_STACK` in `nodes.js` maps each packet type to its layers, shown when you click a packet.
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

Packet types come from `HK_STACK` in `nodes.js`; add a new one there with its layers, and its colour family in `HK_FAM`. New devices go in `HK_NODES` with an `x, y` position on the 1600 × 1000 board, and their cables in `HK_LINKS`.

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

Inspired by the interactive explainers Protocol Explorer, OS Visualized and Well-Kept Secrets. No code, text or artwork was copied from them.

Port, protocol-number and EtherType tables are facts from the IANA and IEEE registries (ports and protocol numbers taken from the Debian `netbase` copy, EtherType values as listed in Wireshark's `etypes.h`). Addresses in the lessons use documentation ranges (RFC 5737, RFC 3849).

## License

MIT, see [LICENSE](LICENSE). The Hyper Knowledge name and mark belong to Hyper Knowledge and are not covered by the MIT license.

---

<div dir="rtl">

## بالعربي

**hyperknowledge.info Protocol** موقع تعليمي تفاعلي يشرح بروتوكولات الشبكات بالحركة، من <a href="https://hyperknowledge.info">Hyper Knowledge</a>، مركز تدريب MikroTik الرسمي في بغداد.

- **الدروس المتحركة (66 درساً):** اختر البروتوكول وشاهد الحزم تتحرك بين الأجهزة خطوة بخطوة، مع جدول حزم مثل Wireshark وعرض التسلسل وطبقات التغليف لكل حزمة.
- **مكتبة البروتوكولات (178 بروتوكولاً و369 نوعاً فرعياً في 22 تصنيفاً):** لكل بروتوكول الطبقة والمنافذ والمعيار وشرح بالعربي والإنجليزي وكل أنواعه الفرعية، مثل STP و RSTP و MSTP و PVST+، و HSRP و VRRP و GLBP، و RADIUS و TACACS+ و Diameter.
- **أنظمة التشغيل (55 درساً في 10 فصول):** دروس متحركة بالرسم الأيزومتري عن المعالج والعمليات والجدولة والذاكرة والتخزين وأنظمة الملفات والأمان والأنظمة الافتراضية، بنص إنجليزي.
- **المنافذ والأرقام:** جداول قابلة للبحث لمنافذ TCP و UDP وأرقام بروتوكولات IP وأنواع EtherType.

**التشغيل:** الموقع ثابت بدون بناء. افتح `index.html` أو شغّل `python3 -m http.server` داخل المجلد.

**النشر المجاني على GitHub Pages:** من إعدادات المستودع اجعله Public، ثم من Settings ثم Pages اختر الفرع `main` والمجلد `(root)` واضغط Save.

**إضافة بروتوكول:** الدروس في `data.js` و `data2.js`، والمكتبة في `lib/`، وطريقة الإضافة مشروحة في الأعلى وفي CONTRIBUTING.md.

</div>
