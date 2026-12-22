# Contributing

Thank you for helping make Hyper Knowledge Protocol better. Corrections, new protocols and translations are all welcome.

## Ground rules

- **Write your own explanations.** Do not paste text from RFCs, vendor manuals or other sites. Short facts (port numbers, field names, RFC numbers) are fine.
- **Keep both languages.** Every lesson step and library entry has English and Arabic text. If you can only write one, open a pull request anyway and say so; someone can add the other.
- **Be accurate and cite.** Put the defining standard (RFC, IEEE, ITU-T or vendor document) in the entry's standard field.
- **Use documentation addresses** in lessons: 192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24 (RFC 5737), 2001:db8::/32 (RFC 3849), private ranges and AS 64496-64511 / 64512-65534.

## Workflow

1. Fork the repository and create a branch.
2. Edit `data2.js` (network lessons), `os/lessons.js` with `os/lessons.ar.js` (operating systems) or `lib/lib*.js` (library). The data formats are described in the README.
3. Run the check and regenerate the catalogue:
   ```bash
   node tools/catalogue.js
   ```
   It fails if a packet names an unknown device or packet type, a library entry links to a missing lesson, a packet cannot be turned into bytes, or an operating-system lesson and its Arabic text do not match.
4. Open `index.html` (or run `python3 -m http.server`) and play your lesson in both languages.
5. Commit, including the updated `docs/PROTOCOLS.md`, and open a pull request describing what you added and your sources.

## Ideas

- More animated lessons: Diameter, LDAP, OpenVPN, L2TP/IPsec, BGP EVPN, Segment Routing, PIM, BFD, DHCPv6 prefix delegation, MikroTik Winbox and RoMON.
- More languages.
- A quiz mode with questions after each lesson.
