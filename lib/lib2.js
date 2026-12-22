/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol library, part 2: routing, gateway redundancy, transport, naming and time, AAA.
{
const E = window.HK_E;

/* ── Routing ── */
E('static','route','Static routing','Manually configured routes',[3],'n/a','RFC 1812',
 'Routes typed by hand, including the default route 0.0.0.0/0. Simple and predictable, but they do not react to failures unless tied to tracking or BFD.',
 'مسارات تُكتب يدوياً ومنها المسار الافتراضي. بسيطة ومتوقعة لكنها لا تتفاعل مع الأعطال إلا إذا رُبطت بالتتبع أو BFD.',
 [['Floating static','Higher administrative distance, used only when the main route fails.','مسار احتياطي بمسافة إدارية أعلى.'],['Recursive / check-gateway','Next hop resolved through another route; MikroTik check-gateway pings it.','قفزة تُحل عبر مسار آخر، و check-gateway في MikroTik يفحصها.'],['PBR','Policy-based routing chooses a path by source, port or mark.','التوجيه حسب السياسة.']]);
E('rip','route','RIP','Routing Information Protocol',[3,7],'UDP 520 (RIPng 521)','RFC 2453, 2080',
 'Distance-vector routing that counts hops (max 15) and sends its table every 30 seconds. Easy, slow to converge, fine for small labs.',
 'توجيه بمتجه المسافة يعد القفزات (الحد 15) ويرسل جدوله كل 30 ثانية. سهل وبطيء التقارب ومناسب للمختبرات الصغيرة.',
 [['RIPv1','Classful, broadcast, no masks.','بدون أقنعة وبالبث.'],['RIPv2','Classless, multicast 224.0.0.9, authentication.','مع الأقنعة والمصادقة.'],['RIPng','IPv6 version.','نسخة IPv6.'],['Loop prevention','Split horizon, poison reverse, hold-down timers.','آليات منع الحلقات.']],'rip');
E('eigrp','route','EIGRP','Enhanced Interior Gateway Routing Protocol',[3],'IP protocol 88, 224.0.0.10','RFC 7868 (informational, Cisco)',
 'Cisco\'s advanced distance-vector protocol. DUAL keeps loop-free backup paths (feasible successors) ready, so it converges very fast.',
 'بروتوكول سيسكو المتقدم بمتجه المسافة. خوارزمية DUAL تحفظ مسارات احتياطية خالية من الحلقات فيتقارب بسرعة كبيرة.',
 [['Packets','Hello, update, query, reply, ACK.','أنواع الرسائل.'],['Metric','Bandwidth and delay by default (K values).','المقياس من السرعة والتأخير.'],['Successor / feasible successor','Best path and a pre-checked backup.','المسار الأفضل والاحتياطي.'],['Stub / named mode / EIGRP for IPv6','Design and configuration variants.','أنواع التصميم والإعداد.']],'eigrp');
E('ospf','route','OSPF','Open Shortest Path First',[3],'IP protocol 89, 224.0.0.5 / .6','RFC 2328 (v2), 5340 (v3)',
 'Link-state routing: routers flood LSAs, build the same map of the network and each runs Dijkstra. Large networks split into areas around area 0.',
 'توجيه بحالة الروابط: الراوترات تنشر LSA وتبني نفس الخريطة وكل راوتر يشغل Dijkstra. الشبكات الكبيرة تقسم لمناطق حول المنطقة 0.',
 [['OSPFv2 / OSPFv3','IPv4 and IPv6 versions.','نسختا IPv4 و IPv6.'],['Neighbour states','Down, Init, 2-Way, ExStart, Exchange, Loading, Full.','حالات الجيران.'],['DR / BDR','Designated routers on broadcast segments.','الموجه المعين والاحتياطي.'],['LSA types 1-7','Router, network, summary, ASBR summary, external, NSSA.','أنواع رسائل حالة الروابط.'],['Area types','Backbone, standard, stub, totally stubby, NSSA.','أنواع المناطق.']],'ospf');
E('isis','route','IS-IS','Intermediate System to Intermediate System',[2,3],'Runs directly on Layer 2 (LLC)','ISO/IEC 10589, RFC 1195',
 'Link-state routing favoured by large ISPs. It runs over Layer 2 instead of IP, uses levels 1 and 2 instead of areas, and extends easily with TLVs.',
 'توجيه بحالة الروابط يفضله المزودون الكبار. يعمل فوق الطبقة الثانية بدل IP ويستخدم المستويين 1 و 2 بدل المناطق ويتوسع بسهولة.',
 [['Level 1 / Level 2','Intra-area and backbone routing.','داخل المنطقة والشبكة الأساسية.'],['PDUs','IIH hello, LSP, CSNP, PSNP.','الرسائل.'],['NET address','e.g. 49.0001.1921.6800.1001.00.','عنوان NET.'],['Multi-topology / SR extensions','IPv6 and segment-routing support.','دعم IPv6 والتوجيه المقطعي.']],'isis');
E('bgp','route','BGP','Border Gateway Protocol',[7],'TCP 179','RFC 4271',
 'The routing protocol of the internet. Autonomous systems exchange reachable prefixes with path attributes, and policy decides which path is best.',
 'بروتوكول توجيه الإنترنت. الأنظمة المستقلة تتبادل البادئات مع خصائص المسار، والسياسة تقرر الأفضل.',
 [['eBGP / iBGP','Between and inside autonomous systems.','بين الأنظمة وداخلها.'],['Messages','OPEN, UPDATE, KEEPALIVE, NOTIFICATION, ROUTE-REFRESH.','الرسائل.'],['Attributes','Weight, local-pref, AS_PATH, origin, MED, communities.','خصائص المسار.'],['MP-BGP','Address families: IPv6, VPNv4, EVPN, multicast.','عائلات العناوين.'],['Route reflectors / confederations','Scale iBGP without a full mesh.','توسيع iBGP.'],['RPKI / ROV','Validates that an AS may originate a prefix.','التحقق من صلاحية الإعلان.'],['FlowSpec','Distributes firewall-style rules for DDoS mitigation.','توزيع قواعد صد الهجمات.'],['BGP-LS','Exports topology to controllers.','تصدير البنية للمتحكمات.']],'bgp');
E('mpls','route','MPLS','Multiprotocol Label Switching',[2,3],'EtherType 0x8847','RFC 3031',
 'Routers forward on a short label instead of the IP header. The ingress router pushes a label, core routers swap it, and the last hop pops it. Basis for L3VPN, L2VPN and traffic engineering.',
 'الراوترات توجه حسب وسم قصير بدل ترويسة IP. راوتر الدخول يضيف الوسم والقلب يبدله والقفزة الأخيرة تزيله. أساس شبكات VPN وهندسة الحركة.',
 [['LDP','Label Distribution Protocol, TCP/UDP 646.','توزيع الوسوم.'],['RSVP-TE','Reserves bandwidth along explicit paths.','حجز السعة على مسارات محددة.'],['L3VPN (VRF + MP-BGP)','Per-customer routing tables over one core.','جدول توجيه لكل زبون.'],['VPLS / VPWS / pseudowire','Layer 2 services over MPLS.','خدمات الطبقة الثانية.'],['PHP','Penultimate hop popping.','إزالة الوسم قبل الأخيرة.']],'mpls');
E('sr','route','Segment Routing','SR-MPLS and SRv6',[3],'MPLS labels / IPv6 SRH','RFC 8402, 8986',
 'The source puts the list of segments (nodes or links) to visit into the packet, so the core keeps no per-flow state. SR-MPLS uses labels; SRv6 uses IPv6 addresses.',
 'المصدر يضع قائمة المقاطع في الحزمة فلا يحتاج القلب لحفظ حالة لكل تدفق. SR-MPLS يستخدم الوسوم و SRv6 يستخدم عناوين IPv6.',
 [['Prefix-SID / Adjacency-SID','Segments for nodes and links.','مقاطع للعقد والروابط.'],['TI-LFA','Fast reroute around failures.','إعادة توجيه سريعة.']]);
E('pim','route','PIM','Protocol Independent Multicast',[3],'IP protocol 103, 224.0.0.13','RFC 7761',
 'Builds multicast distribution trees between routers using the unicast routing table.',
 'يبني أشجار توزيع البث المتعدد بين الراوترات باستخدام جدول التوجيه العادي.',
 [['PIM-SM','Sparse mode with a rendezvous point.','الوضع المتفرق مع نقطة التقاء.'],['PIM-DM','Dense mode flood and prune.','الوضع الكثيف.'],['PIM-SSM','Source-specific, no RP needed.','مصدر محدد بدون نقطة التقاء.'],['Bidir-PIM','Shared bidirectional trees.','أشجار ثنائية الاتجاه.'],['MSDP','Shares sources between RPs in different domains.','مشاركة المصادر بين المجالات.']]);
E('bfd','route','BFD','Bidirectional Forwarding Detection',[3,4],'UDP 3784 / 3785','RFC 5880',
 'Tiny hello packets every few milliseconds detect a dead path far faster than routing hellos, and tell OSPF, BGP or static routes to switch.',
 'رسائل صغيرة كل بضع ملي ثوانٍ تكشف الطريق المعطل أسرع بكثير من رسائل التوجيه، وتخبر OSPF و BGP بالتحول.');
E('vrf','route','VRF','Virtual Routing and Forwarding',[3],'n/a','RFC 4364 (with MPLS)',
 'Several independent routing tables on one router, so overlapping customer networks or management traffic stay separate.',
 'عدة جداول توجيه مستقلة في راوتر واحد، فتبقى شبكات الزبائن المتداخلة وحركة الإدارة منفصلة.',
 [['VRF-lite','VRFs without MPLS, using VLAN sub-interfaces.','بدون MPLS.'],['Route leaking','Controlled sharing between VRFs.','مشاركة مضبوطة بين الجداول.']]);

/* ── Gateway redundancy & HA ── */
E('vrrp','fhrp','VRRP','Virtual Router Redundancy Protocol',[3],'IP protocol 112, 224.0.0.18','RFC 3768 (v2), RFC 9568 (v3)',
 'Open standard first-hop redundancy: routers share a virtual IP and MAC (00:00:5E:00:01:xx); the highest priority is master and the others take over if it stops advertising.',
 'احتياط البوابة بمعيار مفتوح: الراوترات تشترك بعنوان IP و MAC افتراضي، والأعلى أولوية هو الرئيسي والباقون يتولون إذا توقف.',
 [['VRRPv2','IPv4 only, 1-second adverts, optional simple auth.','IPv4 فقط وإعلانات كل ثانية.'],['VRRPv3','IPv4 and IPv6, centisecond timers, no auth field.','IPv4 و IPv6 ومؤقتات أدق.'],['Preemption','A higher-priority router takes back the master role.','الأولوية الأعلى تستعيد الدور.'],['Tracking','Priority drops when an uplink fails.','تنخفض الأولوية عند سقوط الرابط.']],'vrrp');
E('hsrp','fhrp','HSRP','Hot Standby Router Protocol (Cisco)',[3,4],'UDP 1985, 224.0.0.2 (v1) / 224.0.0.102 (v2)','RFC 2281 (informational, Cisco)',
 'Cisco\'s first-hop redundancy. One active router answers for the virtual IP, one standby waits, and the rest listen. Hellos every 3 s, hold 10 s.',
 'احتياط البوابة من سيسكو. راوتر نشط يرد على العنوان الافتراضي وراوتر احتياطي ينتظر والباقي يستمع. Hello كل 3 ثوانٍ والانتظار 10.',
 [['HSRPv1','Groups 0-255, MAC 0000.0C07.ACxx, multicast 224.0.0.2.','الإصدار الأول.'],['HSRPv2','Groups 0-4095, MAC 0000.0C9F.Fxxx, 224.0.0.102, millisecond timers, IPv6.','الإصدار الثاني ويدعم IPv6.'],['States','Initial, learn, listen, speak, standby, active.','الحالات.'],['Preempt / track / MD5 auth','Common tuning options.','خيارات الضبط الشائعة.']],'hsrp');
E('glbp','fhrp','GLBP','Gateway Load Balancing Protocol (Cisco)',[3,4],'UDP 3222, 224.0.0.102','Cisco proprietary',
 'Like HSRP, but every router forwards traffic. The active virtual gateway answers ARP with different virtual MACs so hosts spread across up to four forwarders.',
 'مثل HSRP لكن كل الراوترات تمرر الحركة. البوابة الافتراضية النشطة ترد على ARP بعناوين MAC مختلفة فتتوزع الأجهزة على حتى أربعة موجهات.',
 [['AVG','Active virtual gateway: hands out virtual MACs.','البوابة النشطة توزع العناوين.'],['AVF','Active virtual forwarders: up to four, each owning one virtual MAC.','الموجهات النشطة حتى أربعة.'],['Load balancing','Round-robin, weighted or host-dependent.','طرق توزيع الحمل.']],'glbp');
E('carp','fhrp','CARP','Common Address Redundancy Protocol',[3],'IP protocol 112','OpenBSD / pfSense',
 'A free VRRP-like protocol from OpenBSD, used by pfSense and OPNsense firewall clusters, with HMAC-signed adverts.',
 'بروتوكول مجاني شبيه بـ VRRP من OpenBSD تستخدمه جدران pfSense و OPNsense.');
E('mlag','fhrp','MLAG / vPC / stacking','Multi-chassis link aggregation',[2],'Vendor peer link','Vendor-specific',
 'Two switches act as one LACP partner, so a server or switch can bond links to both and survive the loss of either. Stacking merges switches into one control plane.',
 'سويجان يتصرفان كطرف LACP واحد، فيربط الخادم روابطه بالاثنين ويستمر إذا سقط أحدهما. والتكديس يدمج السويجات بلوحة تحكم واحدة.',
 [['Cisco vPC / StackWise','Cisco designs.','تصاميم سيسكو.'],['Arista / Juniper MC-LAG','Other vendors.','موردون آخرون.'],['MikroTik MLAG','RouterOS 7 MLAG over a peer port.','MLAG في RouterOS 7.']]);

/* ── Transport ── */
E('tcp','transport','TCP','Transmission Control Protocol',[4],'IP protocol 6','RFC 9293',
 'Reliable, ordered byte streams with a three-way handshake, sequence numbers, acknowledgements, flow control and congestion control.',
 'تدفق بايتات موثوق ومرتب بمصافحة ثلاثية وأرقام تسلسل وتأكيدات وتحكم بالتدفق والازدحام.',
 [['Flags','SYN, ACK, FIN, RST, PSH, URG, ECE, CWR.','الأعلام.'],['Congestion control','Reno, NewReno, CUBIC (Linux default), BBR.','خوارزميات الازدحام.'],['Options','MSS, window scale, SACK, timestamps.','الخيارات.'],['TCP Fast Open','Data in the SYN for repeat visits.','بيانات مع SYN.'],['MPTCP','One connection over several paths (RFC 8684).','اتصال واحد على عدة طرق.']],'tcp');
E('udp','transport','UDP','User Datagram Protocol',[4],'IP protocol 17','RFC 768',
 'Connectionless datagrams with ports and a checksum only. Used by DNS, DHCP, VoIP, video, games, QUIC and VPNs.',
 'مخططات بيانات بدون اتصال فيها المنافذ والتحقق فقط. تستخدمه DNS و DHCP والصوت والفيديو والألعاب و QUIC.',
 [['UDP-Lite','Partial checksum for media that tolerates bit errors (RFC 3828).','تحقق جزئي.']],'udp');
E('quic','transport','QUIC','QUIC transport',[4],'UDP 443','RFC 9000',
 'Encrypted, multiplexed transport on top of UDP with a one round-trip handshake, independent streams and connection migration. Carries HTTP/3.',
 'نقل مشفر ومتعدد التدفقات فوق UDP بمصافحة رحلة واحدة وتدفقات مستقلة وانتقال الاتصال. يحمل HTTP/3.',
 [['0-RTT','Resumed connections send data immediately.','إرسال فوري عند الاستئناف.'],['QUIC v2','RFC 9369, guards against ossification.','الإصدار الثاني.']],'quic');
E('sctp','transport','SCTP','Stream Control Transmission Protocol',[4],'IP protocol 132','RFC 9260',
 'Reliable, message-oriented transport with multiple streams and multi-homing. Used for telecom signalling (SIGTRAN, S1AP, Diameter).',
 'نقل موثوق قائم على الرسائل مع تدفقات متعددة وعناوين متعددة. يستخدم في إشارات الاتصالات.');
E('dccp','transport','DCCP','Datagram Congestion Control Protocol',[4],'IP protocol 33','RFC 4340',
 'Unreliable datagrams with congestion control, designed for streaming; rarely deployed.',
 'مخططات غير موثوقة مع تحكم بالازدحام، نادرة الاستخدام.');

/* ── Naming, addressing & time ── */
E('dns','name','DNS','Domain Name System',[7],'UDP/TCP 53','RFC 1034, 1035',
 'The internet\'s distributed directory: names to addresses and much more, resolved from the root down through TLD and authoritative servers.',
 'الدليل الموزع للإنترنت: من الأسماء للعناوين وأكثر، يُحل من الجذر نزولاً إلى خوادم النطاق العلوي والخوادم المسؤولة.',
 [['Record types','A, AAAA, CNAME, MX, NS, PTR, SOA, TXT, SRV, CAA, HTTPS/SVCB.','أنواع السجلات.'],['Recursive vs authoritative','Resolvers chase answers; authoritative servers hold zones.','الخادم الباحث والخادم المسؤول.'],['Zone transfer (AXFR / IXFR)','Copies a zone to secondary servers over TCP.','نسخ المنطقة للخوادم الثانوية.'],['DDNS','Dynamic updates (RFC 2136); MikroTik IP Cloud.','التحديث الديناميكي.'],['EDNS(0)','Larger UDP answers and flags.','إجابات أكبر.']],'dns');
E('dnssec','name','DNSSEC','DNS Security Extensions',[7],'UDP/TCP 53','RFC 4033-4035',
 'Signs DNS data so resolvers can prove answers are authentic, with a chain of trust from the root key.',
 'يوقع بيانات DNS ليثبت الخادم صحة الأجوبة، مع سلسلة ثقة من مفتاح الجذر.',
 [['DNSKEY / RRSIG / DS / NSEC(3)','Keys, signatures, delegation and proof of non-existence.','المفاتيح والتوقيعات والتفويض وإثبات العدم.'],['KSK / ZSK','Key-signing and zone-signing keys.','نوعا المفاتيح.']],'dnssec');
E('doh','name','Encrypted DNS','DoH, DoT and DoQ',[7],'TCP 443 / TCP 853 / UDP 853','RFC 8484, 7858, 9250',
 'Encrypts DNS between the client and the resolver so the path cannot read or change lookups.',
 'يشفر DNS بين العميل والخادم فلا يقرأ الطريق الاستعلامات أو يغيرها.',
 [['DoH','DNS inside HTTPS.','داخل HTTPS.'],['DoT','DNS inside TLS on port 853.','داخل TLS.'],['DoQ','DNS over QUIC.','عبر QUIC.'],['DNSCrypt','Older non-IETF design.','تصميم أقدم.']],'doh');
E('mdns','discovery','mDNS / DNS-SD','Multicast DNS and service discovery',[7],'UDP 5353, 224.0.0.251 / ff02::fb','RFC 6762, 6763',
 'Finds printers, TVs and other devices on the local network by name (*.local) without a DNS server. Bonjour and Avahi implement it.',
 'يجد الطابعات والتلفزيونات والأجهزة الأخرى بالاسم في الشبكة المحلية بدون خادم DNS. تطبقه Bonjour و Avahi.',
 [['mDNS','Name lookups by multicast.','البحث عن الأسماء بالبث المتعدد.'],['DNS-SD','PTR/SRV/TXT records describe services like _ipp._tcp.','وصف الخدمات.'],['mDNS repeater / reflector','Routers forward it between VLANs.','تمريره بين الشبكات.']],'mdns');
E('llmnr','discovery','LLMNR / NetBIOS-NS','Windows local name resolution',[7],'UDP 5355 / UDP 137','RFC 4795 / RFC 1001',
 'Fallback name lookups on Windows LANs. Attackers abuse them to capture hashes, so hardened networks disable both.',
 'بحث احتياطي عن الأسماء في شبكات ويندوز. المهاجمون يستغلونها لالتقاط التجزئات، فتعطل في الشبكات المحصنة.',
 [['WINS','Central NetBIOS name server, legacy.','خادم أسماء قديم.']]);
E('dhcp','name','DHCP','Dynamic Host Configuration Protocol',[7],'UDP 67 / 68','RFC 2131, 2132',
 'Leases IP addresses and settings to hosts with Discover, Offer, Request and ACK.',
 'يؤجر العناوين والإعدادات بالرسائل الأربع Discover و Offer و Request و ACK.',
 [['Options','3 router, 6 DNS, 15 domain, 43 vendor, 66/67 TFTP boot, 121 classless routes, 138 CAPWAP.','الخيارات المهمة.'],['Relay (option 82)','Routers forward requests to a central server and tag the port.','تمرير الطلبات لخادم مركزي.'],['DHCP snooping','Switch blocks rogue servers.','منع الخوادم المزيفة.'],['BOOTP','The older protocol DHCP grew from.','البروتوكول الأقدم.'],['DHCPv6','Stateful and stateless (RFC 8415), plus prefix delegation (IA_PD).','نسخة IPv6 وتفويض البادئات.']],'dhcp');
E('ntp','name','NTP','Network Time Protocol',[7],'UDP 123','RFC 5905',
 'Keeps clocks in sync to milliseconds through a hierarchy of strata.',
 'يزامن الساعات بدقة الملي ثانية عبر تسلسل من المستويات.',
 [['SNTP','Simplified client version.','نسخة العميل المبسطة.'],['NTS','Network Time Security authenticates NTP (RFC 8915).','حماية NTP بالتوثيق.'],['Chrony / ntpd','Common implementations.','تطبيقات شائعة.']],'ntp');
E('ptp','name','PTP','Precision Time Protocol',[2,7],'UDP 319 / 320 or EtherType 0x88F7','IEEE 1588',
 'Sub-microsecond time sync using hardware timestamps, for telecom, power grids, finance and broadcast.',
 'مزامنة وقت أقل من ميكروثانية بأختام عتادية، للاتصالات وشبكات الكهرباء والمال والبث.',
 [['Grandmaster / boundary / transparent clocks','Clock roles.','أدوار الساعات.'],['Profiles','Telecom G.8275, power C37.238, gPTP 802.1AS.','الملفات المختلفة.']]);

/* ── AAA, identity & access control ── */
E('radius','aaa','RADIUS','Remote Authentication Dial-In User Service',[7],'UDP 1812 / 1813 (old 1645 / 1646), CoA 3799','RFC 2865, 2866',
 'The standard AAA protocol for network access: Wi-Fi, VPN, PPPoE and hotspots. Authentication and authorisation share one exchange; passwords are hidden with the shared secret.',
 'بروتوكول AAA المعياري لدخول الشبكات: Wi-Fi و VPN و PPPoE والهوتسبوت. المصادقة والتفويض في تبادل واحد وكلمات السر مخفية بالسر المشترك.',
 [['Access-Request / Accept / Reject / Challenge','Authentication messages.','رسائل المصادقة.'],['Accounting Start / Interim / Stop','Session usage records.','سجلات الاستخدام.'],['CoA / Disconnect (RFC 5176)','Change or end a live session.','تغيير أو إنهاء الجلسة.'],['RadSec','RADIUS over TLS (RFC 6614).','RADIUS عبر TLS.'],['VSAs','Vendor attributes, e.g. Mikrotik-Rate-Limit.','خصائص المورد مثل تحديد السرعة في MikroTik.']],'radius');
E('tacacs','aaa','TACACS+','Terminal Access Controller Access-Control System Plus',[7],'TCP 49','RFC 8907',
 'AAA for administering network devices. It separates authentication, authorisation and accounting, encrypts the whole body, and can authorise every single command an admin types.',
 'AAA لإدارة أجهزة الشبكة. يفصل المصادقة والتفويض والمحاسبة ويشفر المحتوى كاملاً ويستطيع تفويض كل أمر يكتبه المدير.',
 [['Authentication START / REPLY / CONTINUE','Login dialogue.','حوار الدخول.'],['Authorization REQUEST / RESPONSE','Per-command or per-service checks.','فحص كل أمر.'],['Accounting','Logs commands and sessions.','تسجيل الأوامر والجلسات.'],['TACACS / XTACACS','Older UDP versions, obsolete.','نسخ قديمة.'],['TACACS+ over TLS','RFC 9887 adds TLS 1.3 transport.','نقل عبر TLS.']],'tacacs');
E('diameter','aaa','Diameter','Diameter base protocol',[7],'TCP/SCTP 3868','RFC 6733',
 'RADIUS\'s successor for mobile and IMS networks. Peers keep connections up, messages are reliable, and applications define commands for charging, policy and subscriber data.',
 'خليفة RADIUS في شبكات الموبايل و IMS. الأطراف تبقي الاتصالات قائمة والرسائل موثوقة، والتطبيقات تحدد أوامر الفوترة والسياسات وبيانات المشتركين.',
 [['CER / CEA, DWR / DWA','Capabilities exchange and watchdog.','تبادل القدرات والمراقبة.'],['Gx / Gy / Gz','Policy and online/offline charging.','السياسات والفوترة.'],['S6a','LTE subscriber data between MME and HSS.','بيانات المشترك في LTE.'],['Rx / Cx / Sh','IMS interfaces.','واجهات IMS.']]);
E('eap','aaa','EAP','Extensible Authentication Protocol',[2,7],'Inside EAPOL / RADIUS / PPP','RFC 3748',
 'A framework that carries many login methods between a client and an authentication server, used by 802.1X, WPA-Enterprise and VPNs.',
 'إطار ينقل طرق دخول متعددة بين العميل وخادم المصادقة، تستخدمه 802.1X و WPA-Enterprise و VPN.',
 [['EAP-TLS','Mutual certificates; the strongest common method.','شهادات للطرفين، الأقوى.'],['PEAP (MSCHAPv2)','Password inside a TLS tunnel; most common on Windows.','كلمة سر داخل نفق TLS.'],['EAP-TTLS','Tunnel with PAP/CHAP inside.','نفق مع PAP أو CHAP.'],['EAP-FAST / TEAP','Cisco PAC-based tunnel and its IETF successor.','نفق سيسكو وخليفته.'],['EAP-SIM / AKA / AKA\'','SIM-based Wi-Fi offload.','بشريحة الهاتف.'],['EAP-MD5','Weak, no key material.','ضعيف.']],'dot1x');
E('kerberos','aaa','Kerberos','Kerberos v5',[7],'TCP/UDP 88','RFC 4120',
 'Ticket-based single sign-on. A user proves identity once to the KDC and gets tickets for each service, so passwords never cross the network. Active Directory is built on it.',
 'دخول موحد بالتذاكر. المستخدم يثبت هويته مرة للـ KDC ويحصل على تذكرة لكل خدمة، فلا تمر كلمة السر في الشبكة. Active Directory مبني عليه.',
 [['AS-REQ / AS-REP','Get a ticket-granting ticket (TGT).','الحصول على التذكرة الرئيسية.'],['TGS-REQ / TGS-REP','Get a service ticket.','تذكرة الخدمة.'],['AP-REQ','Present the ticket to the service.','تقديم التذكرة.'],['kpasswd (464)','Password changes.','تغيير كلمة السر.']],'kerberos');
E('ldap','aaa','LDAP','Lightweight Directory Access Protocol',[7],'TCP 389, LDAPS 636, GC 3268','RFC 4511',
 'Reads and searches directories of users, groups and devices, such as Active Directory and OpenLDAP. Often used by firewalls and RADIUS servers to check users.',
 'يقرأ ويبحث في أدلة المستخدمين والمجموعات والأجهزة مثل Active Directory. تستخدمه الجدران وخوادم RADIUS للتحقق من المستخدمين.',
 [['Bind / search / modify','Core operations.','العمليات الأساسية.'],['StartTLS / LDAPS','Encryption options.','خيارات التشفير.']]);
E('ntlm','aaa','NTLM','NT LAN Manager authentication',[7],'Inside SMB / HTTP','Microsoft MS-NLMP',
 'Windows challenge-response login used when Kerberos is not available. Vulnerable to relay attacks; Microsoft is phasing it out.',
 'دخول ويندوز بالتحدي والاستجابة عند غياب Kerberos. معرض لهجمات التمرير ومايكروسوفت توقفه تدريجياً.',
 [['NTLMv1 / v2','v1 is broken; v2 is the minimum.','الأول مكسور والثاني الحد الأدنى.']]);
E('saml','aaa','SAML 2.0','Security Assertion Markup Language',[7],'HTTPS','OASIS SAML 2.0',
 'Web single sign-on: an identity provider sends a signed XML assertion through the browser to a service provider.',
 'دخول موحد للويب: مزود الهوية يرسل تأكيداً موقعاً بصيغة XML عبر المتصفح إلى مزود الخدمة.');
E('oauth','aaa','OAuth 2.0 / OpenID Connect','Delegated authorisation and login',[7],'HTTPS','RFC 6749, OIDC Core',
 'OAuth lets an app act for a user with a scoped access token; OpenID Connect adds a signed ID token so apps can log users in ("Sign in with Google").',
 'OAuth يسمح لتطبيق بالعمل نيابة عن المستخدم برمز وصول محدود، و OpenID Connect يضيف رمز هوية موقعاً لتسجيل الدخول.',
 [['Authorization code + PKCE','The recommended browser and mobile flow.','الطريقة الموصى بها.'],['Client credentials','Machine-to-machine.','بين الأنظمة.'],['Device code','Login on TVs and CLIs.','للتلفزيونات وسطر الأوامر.'],['JWT','Signed JSON tokens.','رموز JSON موقعة.']]);
E('fido','aaa','FIDO2 / WebAuthn','Passkeys',[7],'HTTPS + CTAP (USB / NFC / BLE)','W3C WebAuthn, FIDO CTAP2',
 'Phishing-resistant login with a public key kept on a phone or security key; the site stores only the public key.',
 'دخول مقاوم للتصيد بمفتاح عام محفوظ في الهاتف أو مفتاح الأمان، والموقع يحفظ المفتاح العام فقط.');
}
