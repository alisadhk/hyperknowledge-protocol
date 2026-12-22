/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Builds the header bytes of a packet from the lesson's own addresses, for the "Byte by byte" view.
// Lengths, addresses, types, flags and IPv4/ICMP checksums are calculated. Sequence numbers and IDs are sample values.
// Anything the lesson does not define (application payloads, encrypted data) is shown as a length, never as invented bytes.
window.HK.wire = (() => {
const MAC = {pc:'3c:22:fb:10:aa:01', nas:'00:11:32:4e:20:14', rt:'4c:5e:0c:aa:10:01'};
const IP = {isp:'198.51.100.1', tr:'198.51.100.2', host:'198.51.100.3'};
const L2ONLY = new Set(['sw','ap']);
const GROUP = {VRRP:'224.0.0.18', HSRP:'224.0.0.2', GLBP:'224.0.0.102', RIP:'224.0.0.9', EIGRP:'224.0.0.10', OSPF:'224.0.0.5', MDNS:'224.0.0.251', IGMP:'224.0.0.22', LDP:'224.0.0.2'};
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const mac = id => MAC[id] || '02:48:4b:' + [16, 8, 0].map(s => ((hash(id) >>> s) & 255).toString(16).padStart(2, '0')).join(':');
const h = (n, l) => Array.from({length: l}, (_, i) => Math.floor(n / 256 ** (l - 1 - i)) & 255);
const hx = a => a.map(b => b.toString(16).padStart(2, '0')).join('');
const mb = m => m.split(':').map(x => parseInt(x, 16)), ib = i => i.split('.').map(Number);
const isIP = s => /^\d+\.\d+\.\d+\.\d+$/.test(s);
const sum = b => { let s = 0; for (let i = 0; i < b.length; i += 2) s += b[i] << 8 | (b[i + 1] || 0); while (s >> 16) s = (s & 65535) + (s >> 16); return ~s & 65535; };
const asc = s => [...s].map(c => c.charCodeAt(0) < 127 ? c.charCodeAt(0) : 46);

function etype(l) { return !l ? 0x0800 : /^IPv4/.test(l) ? 0x0800 : /^IPv6/.test(l) ? 0x86dd : /^ARP/.test(l) ? 0x0806 : /802\.1ad/.test(l) ? 0x88a8 : /802\.1Q/.test(l) ? 0x8100 :
  /PPPoE disc/.test(l) ? 0x8863 : /PPPoE/.test(l) ? 0x8864 : /MPLS/.test(l) ? 0x8847 : /LLDP/.test(l) ? 0x88cc : /EAPOL/.test(l) ? 0x888e : 0x0800; }
const EN = {0x0800:'IPv4',0x86dd:'IPv6',0x0806:'ARP',0x88a8:'802.1ad tag',0x8100:'802.1Q tag',0x8863:'PPPoE discovery',0x8864:'PPPoE session',0x8847:'MPLS',0x88cc:'LLDP',0x888e:'EAPOL',0x8809:'Slow protocols'};
function proto(l) { l = l || ''; const m = l.match(/\((\d+)\)/); return /^TCP/.test(l) ? 6 : /^UDP/.test(l) ? 17 : /^ICMP/.test(l) ? 1 : /^IGMP/.test(l) ? 2 : m ? +m[1] : 253; }

function decode(e, stack, first, nodes) {
  const info = e.info, layers = []; let used = 0;
  const grp = GROUP[e.k] && /hello|advert|query|report|coup|update|announce|\.local|who has/i.test(info) && !/unicast/i.test(info);
  const dhcp = e.k === 'DHCP', lab = id => IP[id] || (isIP(nodes[id].ip) ? nodes[id].ip : null);
  const bcast = /ff:ff:ff:ff:ff:ff|who has|broadcast/i.test(info) && (e.k === 'ARP') || dhcp;
  let hop = e.path.slice(1).find(n => nodes[n].t !== 'sw' && nodes[n].t !== 'ap') || e.to;
  if (L2ONLY.has(nodes[e.to].t) && e.path.length === 2) hop = e.to;
  const dstMac = bcast ? 'ff:ff:ff:ff:ff:ff' : grp && e.k !== 'MDNS' || grp ? '01:00:5e:' + (g => [g[1] & 127, g[2], g[3]].map(x => x.toString(16).padStart(2, '0')).join(':'))(ib(GROUP[e.k])) : mac(hop);
  const src = dhcp && /discover|request/i.test(info) ? '0.0.0.0' : lab(e.f) || '192.0.2.1', dst = dhcp ? '255.255.255.255' : grp ? GROUP[e.k] : lab(e.to) || '192.0.2.2';
  const add = (name, fields, note) => { const bytes = [], out = []; for (const [n, b, v] of fields) { out.push({n, v: v ?? '0x' + hx(b), at: bytes.length, len: b.length}); bytes.push(...b); } used += bytes.length; layers.push({name, fields: out, bytes, note}); };
  const left = () => Math.max(0, e.size - used), port = n => [n, `${n}`];
  const eth = (d, t, tn) => add('Ethernet II', [['Destination MAC', mb(d), d], ['Source MAC', mb(mac(e.f)), mac(e.f)], ['EtherType', h(t, 2), `0x${hx(h(t, 2))} · ${tn || EN[t]}`]]);
  for (let i = 0; i < stack.length; i++) {
    const l = stack[i], nx = stack[i + 1];
    if (/^Ethernet II/.test(l)) { const t = /88CC/.test(l) ? 0x88cc : etype(nx); eth(t === 0x88cc ? '01:80:c2:00:00:0e' : dstMac, t); }
    else if (/^Slow/.test(l)) eth('01:80:c2:00:00:02', 0x8809);
    else if (/^802\.3/.test(l)) { const snap = /SNAP/.test(l), isis = /IS-IS/.test(nx), d = snap ? (nx === 'CDP' ? '01:00:0c:cc:cc:cc' : '01:00:0c:cc:cc:cd') : isis ? '01:80:c2:00:00:14' : '01:80:c2:00:00:00';
      const len = Math.max(3, e.size - 14); add('802.3 + LLC', [['Destination MAC', mb(d), d], ['Source MAC', mb(mac(e.f)), mac(e.f)], ['Length', h(len, 2), len + ' bytes'], ['LLC', snap ? [0xaa,0xaa,3] : isis ? [0xfe,0xfe,3] : [0x42,0x42,3], snap ? 'SNAP' : isis ? 'IS-IS' : 'Spanning tree']]); }
    else if (/802\.1(Q|ad)/.test(l) && /tag/.test(l)) { const s = /S-tag/.test(l), m = info.match(s ? /S-?(?:VLAN|tag|VID)\D{0,3}(\d+)/i : /(?:C-?(?:VLAN|tag|VID)|VLAN|VID)\D{0,3}(\d+)/i), v = m ? +m[1] : null;
      if (v == null || v > 4094) layers.push({name: l, fields: [], bytes: [], note: 'tag'}); else { const t = etype(nx); add(l, [['Priority + VLAN ID', h(v, 2), 'VLAN ' + v], ['EtherType', h(t, 2), `0x${hx(h(t, 2))} · ${EN[t]}`]]); } }
    else if (/^IPv4/.test(l)) { const inner = /inner/.test(l), a = ib(inner ? '192.168.1.10' : src), b = ib(inner ? '10.8.0.23' : dst), p = proto(nx), len = Math.min(65535, Math.max(20, left())), one = grp || (e.k === 'BGP') ? 1 : 64, id = hash(e.k + info) & 65535;
      const hd = [0x45, 0, ...h(len, 2), ...h(id, 2), 0x40, 0, one, p, 0, 0, ...a, ...b], c = sum(hd);
      add(l, [['Version, header length', [0x45], 'IPv4, 20 bytes'], ['DSCP / ECN', [0], '0'], ['Total length', h(len, 2), len + ' bytes'], ['Identification', h(id, 2)], ['Flags, offset', [0x40, 0], "Don't fragment"], ['TTL', [one], '' + one], ['Protocol', [p], p + ' · ' + (nx ? nx.replace(/ .*/, '') : 'payload')], ['Header checksum', h(c, 2), `0x${hx(h(c, 2))} · correct`], ['Source', a, a.join('.')], ['Destination', b, b.join('.')]]); }
    else if (/^IPv6/.test(l)) { const six = id => { const m = mb(mac(id)); return [0xfe,0x80,0,0,0,0,0,0,m[0]^2,m[1],m[2],0xff,0xfe,m[3],m[4],m[5]]; }, sh = b => { const g = []; for (let k = 0; k < 16; k += 2) g.push((b[k] << 8 | b[k + 1]).toString(16)); return g.join(':').replace(/(^|:)0(:0)+(:|$)/, '::'); };
      const len = Math.max(0, left() - 40), nh = /ICMP/.test(nx || '') ? 58 : proto(nx), a = six(e.f), rs = /solicit|\bRS\b/i.test(info), ra = /advert/i.test(info), b = rs || ra ? [0xff,2,...Array(13).fill(0), rs ? 2 : 1] : six(e.to);
      add(l, [['Version, class, flow', [0x60,0,0,0], 'IPv6'], ['Payload length', h(len, 2), len + ' bytes'], ['Next header', [nh], '' + nh], ['Hop limit', [255], '255'], ['Source', a, sh(a)], ['Destination', b, sh(b)]]); }
    else if (/^(TCP|UDP)/.test(l)) { const tcp = l[0] === 'T', m = info.match(/\b(\d{2,5})\s*(?:→|->|>)\s*(\d{2,5})\b/), known = (l.match(/\d+/) || [])[0]; let sp, dp;
      if (/67\/68/.test(l)) [sp, dp] = /discover|request/i.test(info) ? [68, 67] : [67, 68]; else if (m) [sp, dp] = [+m[1], +m[2]];
      else { const p = +(known || (info.match(/:(\d{2,5})\b/) || [])[1] || (tcp ? 443 : 443)), c = 49152 + hash(first || e.f) % 12000; [sp, dp] = ['HSRP','GLBP','RIP','MDNS'].includes(e.k) ? [p, p] : (first || e.f) === e.f ? [c, p] : [p, c]; }
      if (tcp) { const F = {FIN:1,SYN:2,RST:4,PSH:8,ACK:16}; let f = 0; for (const k in F) if (new RegExp('\\b' + k + '\\b').test(info)) f |= F[k]; if (!f) f = 24; const nm = Object.keys(F).filter(k => f & F[k]).join(', '), q = hash(e.f) , a = f & 16 ? hash(e.to) : 0;
        add(l, [['Source port', ...((p) => [h(p, 2), '' + p])(sp)], ['Destination port', h(dp, 2), '' + dp], ['Sequence number', h(q, 4), q + ' (sample)'], ['Acknowledgment', h(a, 4), f & 16 ? a + ' (sample)' : '0'], ['Header length', [0x50], '20 bytes'], ['Flags', [f], nm], ['Window', h(64240, 2), '64240'], ['Checksum', [0, 0], 'filled in by the network card'], ['Urgent pointer', [0, 0], '0']]); }
      else { const len = Math.max(8, left()); add(l, [['Source port', h(sp, 2), '' + sp], ['Destination port', h(dp, 2), '' + dp], ['Length', h(len, 2), len + ' bytes'], ['Checksum', [0, 0], 'filled in by the network card']]); } }
    else if (l === 'ARP') { const rp = /is at/i.test(info), ips = info.match(/\d+\.\d+\.\d+\.\d+/g) || [], me = src, tgt = rp ? dst : ips[0] || dst;
      const sip = rp ? ips[0] || me : ips[1] || me, m1 = rp ? (info.match(/([0-9a-f]{2}:){5}[0-9a-f]{2}/i) || [mac(e.f)])[0] : mac(e.f), m2 = rp ? mac(e.to) : '00:00:00:00:00:00';
      add('ARP', [['Hardware type', [0, 1], 'Ethernet'], ['Protocol type', [8, 0], 'IPv4'], ['Address sizes', [6, 4], '6 and 4'], ['Operation', [0, rp ? 2 : 1], rp ? '2 · reply' : '1 · request'], ['Sender MAC', mb(m1), m1], ['Sender IP', ib(sip), sip], ['Target MAC', mb(m2), m2], ['Target IP', ib(tgt), tgt]]); }
    else if (l === 'ICMP' || l === 'ICMPv6') { const six = l !== 'ICMP', T = six ? [[/router solicit|\bRS\b/i,133,'Router solicitation'],[/router advert|\bRA\b/i,134,'Router advertisement'],[/neighbo.*solicit|\bNS\b/i,135,'Neighbour solicitation'],[/neighbo.*advert|\bNA\b/i,136,'Neighbour advertisement'],[/reply/i,129,'Echo reply'],[/./,128,'Echo request']] : [[/unreach/i,3,'Destination unreachable'],[/exceed/i,11,'Time exceeded'],[/redirect/i,5,'Redirect'],[/reply/i,0,'Echo reply'],[/./,8,'Echo request']];
      const [, ty, nm] = T.find(x => x[0].test(info)), echo = [0, 8, 128, 129].includes(ty), rest = echo ? [0, 1, 0, 1] : [0, 0, 0, 0];
      add(l, [['Type', [ty], ty + ' · ' + nm], ['Code', [0], '0'], ['Checksum', six ? [0, 0] : h(sum([ty, 0, 0, 0, ...rest]), 2), six ? 'filled in by the network card' : `0x${hx(h(sum([ty, 0, 0, 0, ...rest]), 2))} (zero-filled data)`], [echo ? 'Identifier, sequence' : 'Rest of header', rest, echo ? 'ID 1, seq 1' : '0']]); }
    else if (/^(DNS|mDNS)/.test(l)) { const rp = /response|answer|reply| is |NXDOMAIN/i.test(info) || (first && first !== e.f), nm = (info.match(/\b((?:[\w-]+\.)+[a-z]{2,})\b/i) || [])[1], ty = {A:1,NS:2,CNAME:5,MX:15,TXT:16,AAAA:28,DS:43,DNSKEY:48,PTR:12,SRV:33}, tk = (info.match(/\b(AAAA|CNAME|DNSKEY|MX|NS|TXT|DS|PTR|SRV|A)\b/) || [, 'A'])[1], id = l === 'mDNS' ? 0 : hash(nm || e.k) & 65535, fl = l === 'mDNS' ? (rp ? 0x8400 : 0) : rp ? 0x8180 : 0x0100;
      const f = [['Transaction ID', h(id, 2)], ['Flags', h(fl, 2), `0x${hx(h(fl, 2))} · ${rp ? 'response' : 'query'}`], ['Questions', [0, 1], '1'], ['Answers', [0, rp ? 1 : 0], rp ? '1' : '0'], ['Authority, additional', [0,0,0,0], '0, 0']];
      if (nm) { f.push(['Name', [...nm.split('.').flatMap(p => [p.length, ...asc(p)]), 0], nm], ['Type', h(ty[tk], 2), tk], ['Class', [0, 1], 'IN']); } add(l, f); }
    else if (/^TLS|^DTLS/.test(l)) { const d = l[0] === 'D', hs = /hello|certificate|finished|key exchange/i.test(info) && !nx, ch = /client ?hello/i.test(info), n = Math.max(0, left() - (d ? 13 : 5)), v = d ? [0xfe, 0xfd] : [3, ch ? 1 : 3];
      add(l, [['Content type', [hs ? 22 : 23], hs ? '22 · handshake' : '23 · application data'], ['Record version', v, d ? 'DTLS 1.2' : ch ? 'TLS 1.0 (for compatibility)' : 'TLS 1.2 (for compatibility)'], ...(d ? [['Epoch, sequence', [0,hs?0:1,0,0,0,0,0,1], 'sample']] : []), ['Length', h(Math.min(n, 65535), 2), n + ' bytes']]); if (nx) { layers.push({name: stack.slice(i + 1).join(' · '), fields: [], bytes: [], note: 'enc'}); break; } }
    else if (/^GRE/.test(l)) add(l, [['Flags, version', [0, 0], '0'], ['Protocol type', [8, 0], '0x0800 · IPv4']]);
    else if (/^MPLS/.test(l)) { const m = info.match(/label\s*(\d+)/i); if (m) { const v = +m[1]; add(l, [['Label, class, stack bit', h(v * 16 + 1, 3), 'label ' + v + ', bottom of stack'], ['TTL', [64], '64']]); } else layers.push({name: l, fields: [], bytes: [], note: 'len'}); }
    else if (/^VXLAN/.test(l)) { const m = info.match(/VNI\s*(\d+)/i), v = m ? +m[1] : 100; add(l, [['Flags', [8,0,0,0], 'VNI present'], ['VNI', h(v, 3), v + (m ? '' : ' (sample)')], ['Reserved', [0], '0']]); }
    else if (/^PPPoE/.test(l)) { const C = {PADI:9,PADO:7,PADR:25,PADS:101,PADT:167}, k = Object.keys(C).find(c => info.includes(c)), n = Math.max(0, left() - 6); add(l, [['Version, type', [0x11], '1, 1'], ['Code', [k ? C[k] : 0], k || 'session data'], ['Session ID', k && k !== 'PADS' ? [0,0] : [0,1], k && k !== 'PADS' ? '0' : '1 (sample)'], ['Length', h(n, 2), n + ' bytes']]); }
    else if (/^OSPF/.test(l)) { const T = [[/hello/i,1,'Hello'],[/DBD|database/i,2,'Database description'],[/request|LSR/i,3,'Link-state request'],[/ack/i,5,'Link-state ack'],[/./,4,'Link-state update']].find(x => x[0].test(info)), n = Math.max(24, left()); add(l, [['Version', [2], '2'], ['Type', [T[1]], T[1] + ' · ' + T[2]], ['Packet length', h(n, 2), n + ' bytes'], ['Router ID', ib(src), src], ['Area ID', [0,0,0,0], '0.0.0.0']]); }
    else if (/^RADIUS/.test(l)) { const T = [[/accept/i,2,'Access-Accept'],[/reject/i,3,'Access-Reject'],[/challenge/i,11,'Access-Challenge'],[/accounting/i,4,'Accounting-Request'],[/./,1,'Access-Request']].find(x => x[0].test(info)), n = Math.max(20, left()); add(l, [['Code', [T[1]], T[1] + ' · ' + T[2]], ['Identifier', [1], '1 (sample)'], ['Length', h(n, 2), n + ' bytes']]); }
    else if (/^HTTP(\/1\.1)?$/.test(l) && /^(GET|POST|PUT|HEAD|DELETE|CONNECT|OPTIONS|HTTP\/)/.test(info)) { const s = info.replace(/\s*[(·].*$/, '').slice(0, 60); add(l, [['First line', asc(s), s]]); }
    else { layers.push({name: l, fields: [], bytes: [], note: /encrypt|ESP|WireGuard|SRTP|QUIC/i.test(l) ? 'enc' : 'len'}); }
  }
  return {layers, rest: left(), size: e.size, used};
}
/* e: packet, stack: its layers, first: who opened the conversation, nodes: the map.
   Some lessons give the size of the application data only; then the headers are added on top. */
return (e, stack, first, nodes) => {
  const r = decode(e, stack, first, nodes);
  if (r.used <= e.size) return r;
  const own = /^(DNS|mDNS|HTTP)/.test(stack[stack.length - 1]);
  return decode({...e, size: r.used + (own ? 0 : e.size)}, stack, first, nodes);
};
})();
