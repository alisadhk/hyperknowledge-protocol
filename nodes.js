/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Network map: every device the lessons can use. x,y are positions on a 1600 x 1000 isometric board.
window.HK_NODES = {
  ph:   {t:'phone',  x:110,  y:330, en:'Phone',            ar:'هاتف',            ip:'192.168.1.23'},
  ap:   {t:'ap',     x:250,  y:410, en:'Wi-Fi AP',         ar:'نقطة Wi-Fi',      ip:'192.168.1.2'},
  aaa:  {t:'srv',    x:105,  y:560, en:'AAA server',       ar:'خادم AAA',     ip:'192.168.1.5'},
  pc:   {t:'laptop', x:270,  y:640, en:'Laptop',           ar:'لابتوب',          ip:'192.168.1.10'},
  sw:   {t:'sw',     x:440,  y:520, en:'Core switch',      ar:'سويج رئيسي',      ip:'L2'},
  sw2:  {t:'sw',     x:250,  y:800, en:'Switch 2',         ar:'سويج 2',          ip:'L2'},
  sw3:  {t:'sw',     x:480,  y:790, en:'Switch 3',         ar:'سويج 3',          ip:'L2'},
  cam:  {t:'cam',    x:95,   y:900, en:'IP camera',        ar:'كاميرا IP',       ip:'192.168.1.64'},
  plc:  {t:'plc',    x:290,  y:950, en:'PLC',              ar:'PLC صناعي',       ip:'192.168.1.50'},
  stb:  {t:'tv',     x:480,  y:950, en:'TV box',           ar:'جهاز IPTV',       ip:'192.168.1.30'},
  nas:  {t:'srv',    x:660,  y:910, en:'File server',      ar:'خادم ملفات',      ip:'192.168.1.20'},
  nms:  {t:'srv',    x:680,  y:730, en:'Monitoring',       ar:'خادم المراقبة',   ip:'192.168.1.250'},
  rt:   {t:'rtr',    x:640,  y:440, en:'Gateway router',   ar:'راوتر البوابة',   ip:'192.168.1.1'},
  rt2:  {t:'rtr',    x:740,  y:590, en:'Backup router',    ar:'راوتر احتياطي',   ip:'192.168.1.3'},
  bng:  {t:'core',   x:850,  y:360, en:'Access server',    ar:'خادم الوصول BNG', ip:'100.64.0.1'},
  isp:  {t:'core',   x:910,  y:520, en:'ISP router',       ar:'راوتر المزوّد',   ip:'AS 64500'},
  proxy:{t:'srv',    x:900,  y:780, en:'Proxy',            ar:'بروكسي',          ip:'192.0.2.80'},
  dns:  {t:'srv',    x:990,  y:220, en:'DNS resolver',     ar:'خادم DNS',        ip:'1.1.1.1'},
  tr:   {t:'core',   x:1110, y:450, en:'Transit router',   ar:'راوتر العبور',    ip:'AS 64510'},
  ntp:  {t:'srv',    x:1200, y:290, en:'NTP server',       ar:'خادم الوقت',      ip:'203.0.113.123'},
  root: {t:'srv',    x:1180, y:110, en:'Root server',      ar:'خادم الجذر',      ip:'198.41.0.4'},
  tld:  {t:'srv',    x:1340, y:150, en:'.com TLD server',  ar:'خادم .com',       ip:'192.5.6.30'},
  auth: {t:'srv',    x:1490, y:250, en:'Authoritative DNS',ar:'DNS المسؤول',     ip:'198.51.100.53'},
  host: {t:'core',   x:1300, y:520, en:'Hosting router',   ar:'راوتر الاستضافة', ip:'AS 64511'},
  web:  {t:'srv',    x:1470, y:430, en:'Web server',       ar:'خادم الويب',      ip:'203.0.113.10'},
  app:  {t:'srv',    x:1510, y:600, en:'App server',       ar:'خادم التطبيق',    ip:'10.0.0.20'},
  mail: {t:'srv',    x:1310, y:700, en:'Mail server',      ar:'خادم البريد',     ip:'203.0.113.25'},
  mx:   {t:'srv',    x:1490, y:780, en:'Their mail server',ar:'بريد الطرف الآخر', ip:'198.51.100.25'},
  media:{t:'srv',    x:1110, y:650, en:'Media / SIP server',ar:'خادم الوسائط',   ip:'203.0.113.40'},
  vpn:  {t:'rtr',    x:1120, y:870, en:'Branch gateway',   ar:'بوابة الفرع',     ip:'198.51.100.200'},
  pe1:  {t:'sw',     x:520,  y:250, en:'Provider switch A',ar:'سويج المزود A',  ip:'metro'},
  pe2:  {t:'sw',     x:760,  y:150, en:'Provider switch B',ar:'سويج المزود B',  ip:'metro'},
  csw:  {t:'sw',     x:910,  y:50,  en:'Branch switch',    ar:'سويج الفرع',      ip:'L2'},
  peer: {t:'laptop', x:1310, y:930, en:'Branch laptop',    ar:'لابتوب الفرع',    ip:'10.8.0.23'}
};

window.HK_LINKS = [
  ['ph','ap'],['ap','sw'],['aaa','sw'],['pc','sw'],['sw','sw2'],['sw','sw3'],['sw2','sw3'],
  ['sw2','cam'],['sw2','plc'],['sw3','stb'],['sw3','nas'],['sw','nms'],['sw','rt'],['sw','rt2'],
  ['rt','bng'],['bng','isp'],['rt','isp'],['rt2','isp'],['isp','dns'],['isp','proxy'],['isp','tr'],
  ['tr','ntp'],['tr','root'],['tr','tld'],['tr','auth'],['tr','host'],['host','web'],['web','app'],
  ['host','mail'],['host','mx'],['tr','media'],['tr','vpn'],['vpn','peer'],['sw','pe1'],['pe1','pe2'],['pe2','csw']
];

// Layers each packet type carries, outermost first
window.HK_STACK = {
  ETH:['Ethernet II'], ARP:['Ethernet II','ARP'], VLAN:['Ethernet II','802.1Q tag','IPv4'], STP:['802.3 / LLC','STP BPDU'],
  IP:['Ethernet II','IPv4'], IP6:['Ethernet II','IPv6'], ICMP:['Ethernet II','IPv4','ICMP'], ICMP6:['Ethernet II','IPv6','ICMPv6'],
  TCP:['Ethernet II','IPv4','TCP'], UDP:['Ethernet II','IPv4','UDP'], NAT:['Ethernet II','IPv4','TCP'],
  DNS:['Ethernet II','IPv4','UDP 53','DNS'], DNSSEC:['Ethernet II','IPv4','UDP 53','DNS + RRSIG'], DHCP:['Ethernet II','IPv4','UDP 67/68','DHCP'],
  HTTP:['Ethernet II','IPv4','TCP 80','HTTP/1.1'], TLS:['Ethernet II','IPv4','TCP 443','TLS 1.3'], H2:['Ethernet II','IPv4','TCP 443','TLS 1.3','HTTP/2'],
  QUIC:['Ethernet II','IPv4','UDP 443','QUIC'], H3:['Ethernet II','IPv4','UDP 443','QUIC','HTTP/3'],
  WS:['Ethernet II','IPv4','TCP 443','TLS 1.3','WebSocket'], STUN:['Ethernet II','IPv4','UDP 3478','STUN'], DTLS:['Ethernet II','IPv4','UDP','DTLS 1.2'],
  SRTP:['Ethernet II','IPv4','UDP','SRTP'], RTP:['Ethernet II','IPv4','UDP','RTP'], SIP:['Ethernet II','IPv4','UDP 5060','SIP'],
  RTSP:['Ethernet II','IPv4','TCP 554','RTSP'], RTMP:['Ethernet II','IPv4','TCP 1935','RTMP'],
  SMTP:['Ethernet II','IPv4','TCP 587','SMTP'], SMTP25:['Ethernet II','IPv4','TCP 25','SMTP'], POP3:['Ethernet II','IPv4','TCP 995','TLS','POP3'], IMAP:['Ethernet II','IPv4','TCP 993','TLS','IMAP'],
  FTP:['Ethernet II','IPv4','TCP 21','FTP'], FTPD:['Ethernet II','IPv4','TCP (data)','FTP-DATA'], SMB:['Ethernet II','IPv4','TCP 445','SMB 3'],
  NTP:['Ethernet II','IPv4','UDP 123','NTP v4'], SNMP:['Ethernet II','IPv4','UDP 161','SNMP v2c'], TRAP:['Ethernet II','IPv4','UDP 162','SNMP trap'],
  SYSLOG:['Ethernet II','IPv4','UDP 514','Syslog'], MODBUS:['Ethernet II','IPv4','TCP 502','Modbus/TCP'],
  SSH:['Ethernet II','IPv4','TCP 22','SSH-2'], DOH:['Ethernet II','IPv4','TCP 443','TLS 1.3','HTTP/2 DoH'],
  PROXY:['Ethernet II','IPv4','TCP 3128','HTTP'], SOCKS:['Ethernet II','IPv4','TCP 1080','SOCKS5'],
  WG:['Ethernet II','IPv4','UDP 51820','WireGuard'], IKE:['Ethernet II','IPv4','UDP 500','IKEv2'], ESP:['Ethernet II','IPv4','ESP (50)','encrypted IP'],
  BGP:['Ethernet II','IPv4','TCP 179','BGP-4'], OSPF:['Ethernet II','IPv4','OSPF (89)'], VRRP:['Ethernet II','IPv4','VRRP (112)'],
  IGMP:['Ethernet II','IPv4','IGMPv3'], MCAST:['Ethernet II','IPv4','UDP 5000','MPEG-TS'],
  WIFI:['802.11 management'], EAPOL:['802.11 / Ethernet','EAPOL'], RADIUS:['Ethernet II','IPv4','UDP 1812','RADIUS'],
  PPPOE:['Ethernet II','PPPoE discovery'], PPP:['Ethernet II','PPPoE session','PPP'],
  QINQ:['Ethernet II','802.1ad S-tag','802.1Q C-tag','IPv4'], MSTP:['802.3 / LLC','MST BPDU (v3)'], PVST:['802.3 / SNAP','802.1Q tag','PVST+ BPDU'],
  HSRP:['Ethernet II','IPv4','UDP 1985','HSRP'], GLBP:['Ethernet II','IPv4','UDP 3222','GLBP'], LACP:['Slow Protocols','LACPDU'],
  LLDP:['Ethernet II (0x88CC)','LLDPDU'], CDP:['802.3 / SNAP','CDP'], TACACS:['Ethernet II','IPv4','TCP 49','TACACS+ (encrypted body)'],
  KRB:['Ethernet II','IPv4','TCP/UDP 88','Kerberos v5'], RIP:['Ethernet II','IPv4','UDP 520','RIPv2'], EIGRP:['Ethernet II','IPv4','EIGRP (88)'],
  ISIS:['802.3 / LLC','IS-IS PDU'], MPLS:['Ethernet II','MPLS label','IPv4'], LDP:['Ethernet II','IPv4','TCP 646','LDP'],
  GRE:['Ethernet II','IPv4 (outer)','GRE (47)','IPv4 (inner)'], VXLAN:['Ethernet II','IPv4','UDP 4789','VXLAN VNI','Ethernet (inner)'],
  NETFLOW:['Ethernet II','IPv4','UDP 2055','NetFlow v9 / IPFIX'], TFTP:['Ethernet II','IPv4','UDP 69','TFTP'], MDNS:['Ethernet II','IPv4','UDP 5353','mDNS']
};

// Colour family for each packet type
window.HK_FAM = (k) => ({DNS:'name',DNSSEC:'name',DHCP:'name',DOH:'name',NTP:'name',
  TCP:'link',UDP:'link',ICMP:'link',ICMP6:'link',IP:'link',IP6:'link',ARP:'link',ETH:'link',VLAN:'link',STP:'ctl',NAT:'link',
  TLS:'sec',SSH:'sec',WG:'sec',IKE:'sec',ESP:'sec',DTLS:'sec',SRTP:'sec',EAPOL:'sec',RADIUS:'sec',
  BGP:'ctl',OSPF:'ctl',MSTP:'ctl',PVST:'ctl',HSRP:'ctl',GLBP:'ctl',LACP:'ctl',LLDP:'ctl',CDP:'ctl',RIP:'ctl',EIGRP:'ctl',ISIS:'ctl',LDP:'ctl',QINQ:'link',MPLS:'link',GRE:'link',VXLAN:'link',TACACS:'sec',KRB:'sec',MDNS:'name',VRRP:'ctl',IGMP:'ctl',PPPOE:'ctl',PPP:'ctl',WIFI:'ctl',STUN:'ctl'})[k] || 'app';
