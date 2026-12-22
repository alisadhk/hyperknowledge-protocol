/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol lessons. Each step: [title EN, title AR, text EN, text AR, ...packets]
// Packet: 'from>to|TYPE|info|bytes'
(() => {
const L = [];
const P = (id, cat, n, fen, far, layer, port, tr, rfc, nodes, den, dar, ...s) =>
  L.push({id, cat, n, f:{en:fen, ar:far}, layer, port, tr, rfc, nodes, d:{en:den, ar:dar}, s});

/* ───────────── CORE ───────────── */
P('ethernet','lan','Ethernet','Frames and switches','الإطارات والسويجات',[2],'n/a','Physical link','IEEE 802.3',['pc','sw','sw3','nas','rt','sw2'],
 'Ethernet moves frames between devices on the same LAN. Each frame carries a source and destination MAC address, and a switch learns which port leads to which MAC so it can forward instead of flooding.',
 'الإيثرنت ينقل الإطارات بين أجهزة نفس الشبكة المحلية. كل إطار يحمل عنوان MAC للمرسل والمستقبل، والسويج يتعلم أي منفذ يؤدي لأي عنوان حتى يوجّه الإطار بدل أن يغمر به كل المنافذ.',
 ['Frame leaves the laptop','الإطار يخرج من اللابتوب','The laptop wraps its data in a frame addressed to the file server MAC and sends it to the switch.','اللابتوب يغلف البيانات بإطار موجّه لعنوان MAC لخادم الملفات ويرسله للسويج.',
  'pc>sw|ETH|3c:22:fb:10:aa:01 → 00:11:32:4e:20:14 Type IPv4|1514'],
 ['Switch learns and floods','السويج يتعلم ويغمر','The switch records "3c:22:fb:10:aa:01 lives on port 4". It does not know the destination yet, so it floods the frame out every other port.','السويج يسجل أن عنوان اللابتوب على المنفذ 4. لا يعرف مكان الوجهة بعد، فيرسل الإطار من كل المنافذ الأخرى.',
  'sw>sw3|ETH|Flood: unknown unicast 00:11:32:4e:20:14|1514','sw>rt|ETH|Flood copy (ignored, MAC mismatch)|1514','sw>sw2|ETH|Flood copy|1514'],
 ['Right host answers','الجهاز الصحيح يرد','Only the file server accepts the frame. Its reply teaches every switch on the way where the server lives.','خادم الملفات فقط يقبل الإطار. رده يعلّم السويجات في الطريق مكان الخادم.',
  'sw3>nas|ETH|Delivered to 00:11:32:4e:20:14|1514','nas>pc|ETH|00:11:32:4e:20:14 → 3c:22:fb:10:aa:01|1514'],
 ['Forwarding, not flooding','توجيه بدون غمر','Both MACs are now in the switch tables, so later frames go straight out one port. Check it with "show mac address-table" or /interface bridge host print.','العنوانان صارا في جداول السويج، فالإطارات اللاحقة تخرج من منفذ واحد مباشرة. تأكد بالأمر show mac address-table أو /interface bridge host print.',
  'pc>nas|ETH|Known unicast, one port only|1514']);

P('arp','core','ARP','Address Resolution Protocol','بروتوكول تحليل العناوين',[2,3],'n/a','Ethernet (0x0806)','RFC 826',['pc','sw','rt','nas','ap'],
 'ARP finds the MAC address that belongs to an IPv4 address on the local network. A host broadcasts "who has this IP?" and the owner replies with its MAC, which both sides cache.',
 'ARP يجد عنوان MAC المرتبط بعنوان IPv4 في الشبكة المحلية. الجهاز يبث سؤال "من يملك هذا العنوان؟" وصاحبه يرد بعنوان MAC الخاص به، والطرفان يخزنان الجواب.',
 ['Needs the gateway MAC','يحتاج MAC البوابة','The laptop wants to reach the internet through 192.168.1.1 but its ARP cache is empty.','اللابتوب يريد الوصول للإنترنت عبر 192.168.1.1 لكن ذاكرة ARP عنده فارغة.'],
 ['Broadcast request','طلب بث','"Who has 192.168.1.1? Tell 192.168.1.10" goes to ff:ff:ff:ff:ff:ff, so every device on the LAN hears it.','السؤال يُرسل للعنوان ff:ff:ff:ff:ff:ff فيسمعه كل جهاز في الشبكة.',
  'pc>sw|ARP|Who has 192.168.1.1? Tell 192.168.1.10|42','sw>rt|ARP|Broadcast copy|42','sw>nas|ARP|Broadcast copy (ignored)|42','sw>ap|ARP|Broadcast copy (ignored)|42'],
 ['Unicast reply','رد مباشر','Only the router owns that IP, so it answers straight to the laptop.','الراوتر وحده يملك العنوان فيرد مباشرة على اللابتوب.',
  'rt>pc|ARP|192.168.1.1 is at 4c:5e:0c:aa:10:01|60'],
 ['Cached','تم التخزين','The laptop stores the entry for a few minutes. Spoofed replies here are the basis of ARP poisoning, which is why switches offer Dynamic ARP Inspection.','اللابتوب يخزن الجواب لدقائق. الردود المزيفة هنا أساس هجوم ARP poisoning، ولهذا توجد ميزة Dynamic ARP Inspection في السويجات.']);

P('ip','core','IP','Internet Protocol (IPv4)','بروتوكول الإنترنت',[3],'n/a','Ethernet','RFC 791',['pc','sw','rt','isp','tr','host','web'],
 'IP gives every host an address and carries packets hop by hop between networks. Each router looks up the destination in its routing table, lowers the TTL by one and passes the packet on.',
 'بروتوكول IP يعطي لكل جهاز عنواناً وينقل الحزم قفزة بعد قفزة بين الشبكات. كل راوتر يبحث عن الوجهة في جدول التوجيه وينقص TTL بواحد ويمرر الحزمة.',
 ['Packet is built','بناء الحزمة','The laptop sets source 192.168.1.10, destination 203.0.113.10 and TTL 64. The destination is off-subnet, so it goes to the default gateway.','اللابتوب يضع المصدر 192.168.1.10 والوجهة 203.0.113.10 وقيمة TTL تساوي 64. الوجهة خارج الشبكة فتذهب للبوابة الافتراضية.',
  'pc>rt|IP|192.168.1.10 → 203.0.113.10 TTL=64|60'],
 ['Gateway routes it','البوابة توجّه','The router matches 0.0.0.0/0, decrements TTL to 63 and sends it to the ISP.','الراوتر يطابق المسار 0.0.0.0/0 وينقص TTL إلى 63 ويرسلها للمزود.',
  'rt>isp|IP|TTL=63 via default route|60'],
 ['Across the internet','عبر الإنترنت','Each provider router picks the next hop from its BGP-learned table.','كل راوتر لدى المزودين يختار القفزة التالية من الجدول الذي تعلمه عبر BGP.',
  'isp>tr|IP|TTL=62 next hop AS 64510|60','tr>host|IP|TTL=61 next hop AS 64511|60'],
 ['Delivered','الوصول','The hosting router has 203.0.113.0/24 directly connected, so the packet arrives with TTL 60.','راوتر الاستضافة متصل مباشرة بالشبكة 203.0.113.0/24 فتصل الحزمة وقيمة TTL تساوي 60.',
  'host>web|IP|TTL=60 delivered|60']);

P('ipv6','core','IPv6','Address setup, neighbour discovery','إعداد العناوين واكتشاف الجيران',[3],'n/a','Ethernet (0x86DD)','RFC 8200, 4861, 4862',['pc','sw','rt'],
 'IPv6 uses 128-bit addresses and replaces ARP and much of DHCP with ICMPv6 Neighbor Discovery. With SLAAC a host builds its own address from the router\'s prefix.',
 'IPv6 يستخدم عناوين بطول 128 بت ويستبدل ARP وجزءاً كبيراً من DHCP باكتشاف الجيران عبر ICMPv6. بطريقة SLAAC يبني الجهاز عنوانه بنفسه من البادئة التي يعلنها الراوتر.',
 ['Link-local address','عنوان محلي للرابط','On boot the laptop creates fe80::… and checks no one else uses it (Duplicate Address Detection).','عند التشغيل ينشئ اللابتوب عنواناً يبدأ بـ fe80 ويتأكد أن لا أحد يستخدمه.',
  'pc>sw|ICMP6|NS for fe80::3e22:fbff:fe10:aa01 (DAD)|78'],
 ['Router solicitation','طلب الراوتر','It asks all routers (ff02::2) to announce themselves.','يطلب من كل الراوترات على العنوان ff02::2 أن تعلن عن نفسها.',
  'pc>rt|ICMP6|Router Solicitation to ff02::2|70'],
 ['Router advertisement','إعلان الراوتر','The router replies with prefix 2001:db8:1::/64, the default gateway and DNS (RDNSS).','الراوتر يرد بالبادئة 2001:db8:1::/64 والبوابة وخادم DNS.',
  'rt>pc|ICMP6|Router Advertisement prefix 2001:db8:1::/64|118'],
 ['Global address ready','العنوان العام جاهز','The laptop forms 2001:db8:1::3e22:fbff:fe10:aa01 (or a random privacy address) and finds the router MAC with Neighbor Solicitation.','اللابتوب يكوّن عنوانه العام ويجد MAC الراوتر بطلب Neighbor Solicitation.',
  'pc>rt|ICMP6|Neighbor Solicitation for fe80::1|86','rt>pc|ICMP6|Neighbor Advertisement 4c:5e:0c:aa:10:01|86']);

P('icmp','core','ICMP','Ping and traceroute','الـ Ping والـ Traceroute',[3],'n/a','IP (protocol 1)','RFC 792',['pc','sw','rt','isp','tr','host','web'],
 'ICMP carries control and error messages for IP. Ping uses Echo Request and Reply; traceroute raises the TTL one hop at a time and collects the Time Exceeded errors.',
 'ICMP ينقل رسائل التحكم والأخطاء الخاصة بـ IP. الـ Ping يستخدم Echo Request و Echo Reply، والـ Traceroute يرفع TTL قفزة قفزة ويجمع رسائل Time Exceeded.',
 ['Ping the server','Ping للخادم','Echo Request type 8 with an identifier and sequence number.','طلب Echo من النوع 8 مع معرف ورقم تسلسل.',
  'pc>web|ICMP|Echo (ping) request id=0x1 seq=1|98'],
 ['Echo reply','الرد','Type 0 comes back. The time between them is the round-trip time.','يعود رد من النوع 0، والفرق الزمني بينهما هو زمن الذهاب والإياب.',
  'web>pc|ICMP|Echo (ping) reply id=0x1 seq=1 ttl=57|98'],
 ['Traceroute hop 1','Traceroute القفزة 1','A probe with TTL=1 dies at the first router, which reports Time Exceeded (type 11).','حزمة بقيمة TTL=1 تنتهي عند أول راوتر فيرد برسالة Time Exceeded.',
  'pc>rt|ICMP|Echo request TTL=1|98','rt>pc|ICMP|Time-to-live exceeded from 192.168.1.1|70'],
 ['Hop 2 and beyond','القفزة 2 وما بعدها','TTL=2 reveals the ISP router, and so on until the server itself answers.','TTL=2 يكشف راوتر المزود، وهكذا حتى يرد الخادم نفسه.',
  'pc>isp|ICMP|Echo request TTL=2|98','isp>pc|ICMP|Time-to-live exceeded from AS 64500|70']);

P('tcp','core','TCP','Transmission Control Protocol','بروتوكول التحكم بالنقل',[4],'any','IP (protocol 6)','RFC 9293',['pc','rt','isp','tr','host','web'],
 'TCP gives applications a reliable, ordered byte stream. It opens with a three-way handshake, numbers every byte, acknowledges what arrived, resends what was lost and closes with FIN.',
 'TCP يعطي التطبيقات تدفقاً موثوقاً ومرتباً من البايتات. يبدأ بمصافحة ثلاثية ويرقّم كل بايت ويؤكد ما وصل ويعيد إرسال المفقود ويغلق الاتصال بـ FIN.',
 ['SYN','SYN','The client picks a random initial sequence number and asks to open a connection.','العميل يختار رقم تسلسل عشوائي ويطلب فتح اتصال.',
  'pc>web|TCP|52344 → 443 [SYN] Seq=0 Win=64240 MSS=1460|66'],
 ['SYN-ACK','SYN-ACK','The server agrees and sends its own sequence number.','الخادم يوافق ويرسل رقم التسلسل الخاص به.',
  'web>pc|TCP|443 → 52344 [SYN, ACK] Seq=0 Ack=1|66'],
 ['ACK: established','ACK: الاتصال قائم','The handshake is complete; both sides know each other\'s numbers.','اكتملت المصافحة وكل طرف يعرف أرقام الطرف الآخر.',
  'pc>web|TCP|52344 → 443 [ACK] Seq=1 Ack=1|60'],
 ['Data and acknowledgements','البيانات والتأكيد','Segments flow; ACK numbers say "I have everything up to here". A lost segment triggers duplicate ACKs and a fast retransmit.','المقاطع تتدفق وأرقام ACK تقول "استلمت كل شيء لغاية هنا". المقطع المفقود يسبب تكرار ACK وإعادة إرسال سريعة.',
  'pc>web|TCP|[PSH, ACK] Seq=1 Len=517|571','web>pc|TCP|[ACK] Seq=1 Ack=518 Len=1448|1502','pc>web|TCP|[ACK] Ack=1449 Win=63792|60'],
 ['Graceful close','إغلاق منظم','Each side sends FIN and acknowledges the other\'s FIN.','كل طرف يرسل FIN ويؤكد FIN الطرف الآخر.',
  'pc>web|TCP|[FIN, ACK] Seq=518|60','web>pc|TCP|[FIN, ACK] Seq=1449 Ack=519|60','pc>web|TCP|[ACK] Ack=1450|60']);

P('udp','core','UDP','User Datagram Protocol','بروتوكول مخطط بيانات المستخدم',[4],'any','IP (protocol 17)','RFC 768',['pc','rt','isp','dns','tr','media'],
 'UDP sends standalone datagrams with only ports, a length and a checksum. No handshake, no retransmission, no ordering, which makes it ideal for DNS, voice, video and games.',
 'UDP يرسل مخططات بيانات مستقلة فيها المنافذ والطول والتحقق فقط. بلا مصافحة ولا إعادة إرسال ولا ترتيب، ولهذا يناسب DNS والصوت والفيديو والألعاب.',
 ['One question, one answer','سؤال واحد وجواب واحد','A DNS query fits in a single datagram. If it is lost the application simply asks again.','استعلام DNS يتسع في مخطط واحد. إذا ضاع يعيد التطبيق السؤال.',
  'pc>dns|UDP|51011 → 53 Len=29|71','dns>pc|UDP|53 → 51011 Len=45|87'],
 ['Real-time stream','بث فوري','Voice packets go every 20 ms. A late packet is useless, so nothing is resent.','حزم الصوت تُرسل كل 20 ملي ثانية. الحزمة المتأخرة بلا فائدة فلا يعاد إرسالها.',
  'pc>media|UDP|40000 → 30000 Len=172 (voice)|214','pc>media|UDP|40000 → 30000 Len=172 (voice)|214'],
 ['Loss is tolerated','تقبّل الفقدان','The app hides a lost frame instead of waiting for it. QUIC builds reliability on top of UDP when it is needed.','التطبيق يخفي الإطار المفقود بدل انتظاره. وعند الحاجة للموثوقية يبنيها QUIC فوق UDP.',
  'media>pc|UDP|30000 → 40000 Len=172 (voice)|214']);

P('nat','core','NAT','Network Address Translation','ترجمة عناوين الشبكة',[3,4],'n/a','IP','RFC 3022',['pc','sw','rt','isp','tr','host','web'],
 'NAT lets many private addresses share one public address. The router rewrites the source address and port on the way out and remembers the mapping so replies find their way back.',
 'NAT يسمح لعناوين خاصة كثيرة أن تشترك بعنوان عام واحد. الراوتر يغيّر عنوان ومنفذ المصدر عند الخروج ويحفظ الربط حتى تعود الردود لصاحبها.',
 ['Private source','مصدر خاص','The laptop sends from 192.168.1.10:52344, an address the internet cannot route back to.','اللابتوب يرسل من 192.168.1.10:52344، وهو عنوان لا يمكن الرد عليه من الإنترنت.',
  'pc>rt|NAT|192.168.1.10:52344 → 203.0.113.10:443 [SYN]|66'],
 ['Rewritten on the way out','التغيير عند الخروج','Masquerade (srcnat) swaps in the public address and a free port, then stores the pair in the connection table.','قاعدة masquerade تضع العنوان العام ومنفذاً متاحاً وتحفظ الربط في جدول الاتصالات.',
  'rt>web|NAT|100.64.12.7:40001 → 203.0.113.10:443 [SYN]|66'],
 ['Reply comes back','عودة الرد','The server answers the public address, the only one it ever saw.','الخادم يرد على العنوان العام، فهو العنوان الوحيد الذي رآه.',
  'web>rt|NAT|203.0.113.10:443 → 100.64.12.7:40001 [SYN, ACK]|66'],
 ['Translated back','الترجمة العكسية','The router looks up 40001 in its table and restores 192.168.1.10:52344.','الراوتر يبحث عن المنفذ 40001 في جدوله ويعيد العنوان 192.168.1.10:52344.',
  'rt>pc|NAT|203.0.113.10:443 → 192.168.1.10:52344 [SYN, ACK]|66']);

P('dhcp','core','DHCP','Dynamic Host Configuration','الإعداد التلقائي للأجهزة',[7],'67 / 68','UDP','RFC 2131',['pc','sw','rt'],
 'DHCP hands out an IP address, mask, gateway and DNS servers automatically. The four messages are Discover, Offer, Request and Acknowledge, often remembered as DORA.',
 'DHCP يوزع عنوان IP والقناع والبوابة وخوادم DNS تلقائياً. رسائله الأربع هي Discover و Offer و Request و Acknowledge وتُختصر بـ DORA.',
 ['Discover','Discover','The laptop has no address yet, so it broadcasts from 0.0.0.0 to 255.255.255.255.','اللابتوب ليس له عنوان بعد فيبث من 0.0.0.0 إلى 255.255.255.255.',
  'pc>rt|DHCP|DHCP Discover xid=0x3903f326|342'],
 ['Offer','Offer','The DHCP server on the router proposes 192.168.1.10 for 24 hours.','خادم DHCP في الراوتر يعرض العنوان 192.168.1.10 لمدة 24 ساعة.',
  'rt>pc|DHCP|DHCP Offer 192.168.1.10 lease 86400 s|342'],
 ['Request','Request','The laptop broadcasts that it accepts this offer, so any other server withdraws its own.','اللابتوب يبث موافقته على العرض فتسحب الخوادم الأخرى عروضها.',
  'pc>rt|DHCP|DHCP Request 192.168.1.10|342'],
 ['Acknowledge','Acknowledge','The lease is confirmed with gateway 192.168.1.1 and DNS 1.1.1.1. At half the lease time the laptop renews it directly.','يُثبت التأجير مع البوابة 192.168.1.1 وخادم DNS 1.1.1.1. عند منتصف المدة يجدد اللابتوب مباشرة.',
  'rt>pc|DHCP|DHCP ACK router 192.168.1.1 dns 1.1.1.1|342']);

P('dns','core','DNS','Domain Name System','نظام أسماء النطاقات',[7],'53','UDP (TCP for large)','RFC 1034, 1035',['pc','rt','isp','dns','tr','root','tld','auth'],
 'DNS turns names into addresses. A recursive resolver walks the tree for you: root servers point to the TLD servers, which point to the domain\'s authoritative servers, which hold the answer.',
 'DNS يحول الأسماء إلى عناوين. خادم الحل التكراري يمشي في الشجرة بدلاً عنك: خوادم الجذر تشير لخوادم النطاق العلوي، وهذه تشير للخوادم المسؤولة عن النطاق التي تملك الجواب.',
 ['Stub query','الاستعلام الأولي','The laptop asks its resolver for the A record of www.example.com.','اللابتوب يسأل خادم DNS عن سجل A للاسم www.example.com.',
  'pc>dns|DNS|Standard query A www.example.com|75'],
 ['Ask the root','سؤال الجذر','The resolver has nothing cached, so it starts at a root server.','الخادم لا يملك جواباً مخزناً فيبدأ من خادم الجذر.',
  'dns>root|DNS|Query A www.example.com|75','root>dns|DNS|Referral: com. NS a.gtld-servers.net|510'],
 ['Ask the .com servers','سؤال خوادم .com','The TLD server knows who is responsible for example.com.','خادم النطاق العلوي يعرف المسؤول عن example.com.',
  'dns>tld|DNS|Query A www.example.com|75','tld>dns|DNS|Referral: example.com. NS ns1.example.com|240'],
 ['Authoritative answer','الجواب الرسمي','The domain\'s own server returns the address with a TTL.','خادم النطاق نفسه يرجع العنوان مع مدة TTL.',
  'dns>auth|DNS|Query A www.example.com|75','auth>dns|DNS|A 203.0.113.10 TTL 3600 (aa)|91'],
 ['Cached and returned','التخزين والإرجاع','The resolver caches the answer for an hour and replies to the laptop. Next time it answers in under a millisecond.','الخادم يخزن الجواب ساعة ويرد على اللابتوب. في المرة القادمة يجيب خلال أقل من ملي ثانية.',
  'dns>pc|DNS|Standard query response A 203.0.113.10|91']);

/* ───────────── LAN & WI-FI ───────────── */
P('vlan','lan','VLAN','802.1Q tagging','تقسيم الشبكة بـ 802.1Q',[2],'n/a','Ethernet (0x8100)','IEEE 802.1Q',['pc','sw','rt','sw2','cam'],
 'VLANs split one physical switch into separate broadcast domains. Access ports carry one VLAN untagged; trunk ports carry many, with a 4-byte 802.1Q tag holding the VLAN ID.',
 'الـ VLAN تقسم السويج الفيزيائي إلى مجالات بث منفصلة. منافذ Access تحمل VLAN واحدة بدون وسم، ومنافذ Trunk تحمل عدة شبكات مع وسم 802.1Q بطول 4 بايت يحمل رقم الـ VLAN.',
 ['Untagged on the access port','بدون وسم على منفذ Access','The laptop sits in VLAN 10 (staff) and knows nothing about tags.','اللابتوب في VLAN 10 للموظفين ولا يعرف شيئاً عن الوسوم.',
  'pc>sw|ETH|192.168.10.10 → 192.168.20.64 untagged|74'],
 ['Tagged on the trunk','وسم على الـ Trunk','The switch adds VID 10 and sends it up the trunk to the router.','السويج يضيف VID 10 ويرسلها عبر الـ Trunk للراوتر.',
  'sw>rt|VLAN|802.1Q VID 10, PCP 0|78'],
 ['Router on a stick','Router on a stick','The router\'s vlan10 and vlan20 sub-interfaces route between the two subnets, where firewall rules decide what is allowed.','واجهات vlan10 و vlan20 في الراوتر توجّه بين الشبكتين، وقواعد الجدار الناري تقرر المسموح.',
  'rt>sw|VLAN|802.1Q VID 20 → camera subnet|78'],
 ['Tag removed','إزالة الوسم','The last switch strips the tag on the camera\'s access port in VLAN 20.','آخر سويج يزيل الوسم على منفذ الكاميرا في VLAN 20.',
  'sw>sw2|VLAN|802.1Q VID 20 (trunk)|78','sw2>cam|ETH|untagged, VLAN 20 access|74']);

P('stp','lan','STP','Spanning Tree Protocol','بروتوكول الشجرة الممتدة',[2],'n/a','802.3 LLC','IEEE 802.1D / 802.1w',['sw','sw2','sw3'],
 'Redundant switch links create loops where broadcasts circle forever. STP elects a root bridge, finds the best path to it from every switch and blocks the ports that would close a loop.',
 'الروابط الاحتياطية بين السويجات تصنع حلقات تدور فيها رسائل البث للأبد. STP ينتخب جسراً جذراً ويجد أفضل طريق إليه من كل سويج ويغلق المنافذ التي تكمل الحلقة.',
 ['Triangle of switches','مثلث من السويجات','Three switches are cabled in a ring for redundancy. Without STP one broadcast would loop and melt the network.','ثلاث سويجات موصولة على شكل حلقة للاحتياط. بدون STP رسالة بث واحدة تدور وتشل الشبكة.'],
 ['BPDUs announce bridge IDs','الإعلان عن هوية الجسور','Every switch sends Hellos every 2 seconds claiming to be root. Lowest priority plus MAC wins.','كل سويج يرسل رسائل Hello كل ثانيتين مدعياً أنه الجذر. الأقل أولوية مع MAC يفوز.',
  'sw>sw2|STP|RSTP BPDU Root 4096.00:0c:29:aa:00:01|60','sw>sw3|STP|RSTP BPDU Root 4096.00:0c:29:aa:00:01|60','sw2>sw3|STP|RSTP BPDU Root 32768.00:0c:29:bb:00:02|60'],
 ['Root elected','انتخاب الجذر','The core switch has priority 4096, so the others accept it as root and forward its BPDUs with their path cost added.','السويج الرئيسي أولويته 4096 فيقبله الآخرون جذراً ويمررون رسائله مع إضافة كلفة الطريق.',
  'sw2>sw3|STP|BPDU Root 4096 cost 20000|60','sw3>sw2|STP|BPDU Root 4096 cost 20000|60'],
 ['Loop blocked','إغلاق الحلقة','The link between switch 2 and switch 3 has the worse cost, so one end goes to Discarding. If an uplink fails, RSTP unblocks it in under a second.','الرابط بين السويج 2 و3 كلفته أعلى فيتحول طرفه إلى حالة Discarding. إذا انقطع رابط رئيسي يفتحه RSTP خلال أقل من ثانية.']);

P('wifi','lan','Wi-Fi','Joining a network (WPA2)','الانضمام لشبكة WPA2',[1,2],'n/a','802.11','IEEE 802.11i',['ph','ap','sw','rt'],
 'Joining a WPA2-Personal network takes discovery, open authentication, association and the EAPOL 4-way handshake, which proves both sides know the password and derives fresh encryption keys.',
 'الانضمام لشبكة WPA2-Personal يمر بالاكتشاف والمصادقة المفتوحة والارتباط ثم مصافحة EAPOL الرباعية التي تثبت أن الطرفين يعرفان كلمة السر وتولّد مفاتيح تشفير جديدة.',
 ['Probe','البحث','The phone asks which networks are nearby; the access point answers with its SSID and security settings.','الهاتف يسأل عن الشبكات القريبة ونقطة الوصول ترد باسم الشبكة وإعدادات الأمان.',
  'ph>ap|WIFI|Probe Request SSID=HK-Lab|120','ap>ph|WIFI|Probe Response RSN: WPA2-PSK CCMP|310'],
 ['Authenticate and associate','المصادقة والارتباط','Two open exchanges join the radio link. No password has been checked yet.','تبادلان مفتوحان يربطان الاتصال اللاسلكي. لم يتم فحص كلمة السر بعد.',
  'ph>ap|WIFI|Authentication (Open System)|30','ap>ph|WIFI|Association Response AID=3|150'],
 ['4-way handshake','المصافحة الرباعية','Both sides mix the password-derived PMK with two random nonces to make the session key PTK, then confirm it with message integrity codes.','الطرفان يدمجان المفتاح المشتق من كلمة السر مع رقمين عشوائيين لتوليد مفتاح الجلسة ثم يتأكدان منه.',
  'ap>ph|EAPOL|Message 1 of 4 (ANonce)|133','ph>ap|EAPOL|Message 2 of 4 (SNonce, MIC)|155','ap>ph|EAPOL|Message 3 of 4 (GTK, MIC)|189','ph>ap|EAPOL|Message 4 of 4|133'],
 ['Encrypted traffic','حركة مشفرة','Data frames are now encrypted with AES-CCMP and the phone asks DHCP for an address.','إطارات البيانات صارت مشفرة بـ AES-CCMP والهاتف يطلب عنواناً من DHCP.',
  'ph>rt|DHCP|DHCP Discover (encrypted over the air)|342']);

P('wpa3','sec','WPA3','Wi-Fi Protected Access 3','حماية Wi-Fi الإصدار 3',[2],'n/a','802.11','IEEE 802.11-2020 (SAE)',['ph','ap'],
 'WPA3-Personal replaces the pre-shared key exchange with SAE (Dragonfly). A captured handshake can no longer be cracked offline, and management frames are protected.',
 'WPA3-Personal يستبدل تبادل المفتاح المشترك بطريقة SAE. المصافحة الملتقطة لا يمكن كسرها خارج الشبكة، وإطارات الإدارة صارت محمية.',
 ['SAE commit','SAE commit','Each side sends a commit derived from the password and a random secret; an eavesdropper learns nothing it can test passwords against.','كل طرف يرسل قيمة مشتقة من كلمة السر وسر عشوائي، والمتنصت لا يحصل على شيء يجرب عليه كلمات السر.',
  'ph>ap|WIFI|Auth SAE Commit (group 19)|130','ap>ph|WIFI|Auth SAE Commit (group 19)|130'],
 ['SAE confirm','SAE confirm','Confirms prove both computed the same PMK. Each connection gets its own key (forward secrecy).','رسائل التأكيد تثبت أن الطرفين حسبا نفس المفتاح. لكل اتصال مفتاح خاص.',
  'ph>ap|WIFI|Auth SAE Confirm|60','ap>ph|WIFI|Auth SAE Confirm|60'],
 ['Associate with PMF','الارتباط مع PMF','Protected Management Frames are mandatory, which stops simple deauthentication attacks.','حماية إطارات الإدارة إلزامية، وهذا يمنع هجمات فصل الاتصال البسيطة.',
  'ph>ap|WIFI|Association Request RSN: SAE, MFPR|160','ap>ph|WIFI|Association Response|150'],
 ['4-way handshake','المصافحة الرباعية','The usual EAPOL exchange installs the session keys.','تبادل EAPOL المعتاد يثبت مفاتيح الجلسة.',
  'ap>ph|EAPOL|Message 1 of 4|133','ph>ap|EAPOL|Message 2 of 4|155','ap>ph|EAPOL|Message 3 of 4|189','ph>ap|EAPOL|Message 4 of 4|133']);

P('radius','sec','RADIUS','802.1X enterprise Wi-Fi','Wi-Fi المؤسسات بـ 802.1X',[7],'1812 / 1813','UDP','RFC 2865, IEEE 802.1X',['ph','ap','sw','aaa'],
 'With 802.1X each user logs in with their own credentials instead of a shared password. The access point relays EAP between the phone and a RADIUS server, which decides and can assign a VLAN.',
 'مع 802.1X كل مستخدم يدخل باسمه وكلمة سره بدل كلمة سر مشتركة. نقطة الوصول تمرر رسائل EAP بين الهاتف وخادم RADIUS الذي يقرر ويمكنه تحديد الـ VLAN.',
 ['Identity','الهوية','After association the AP asks who the phone is.','بعد الارتباط تسأل نقطة الوصول عن هوية الهاتف.',
  'ap>ph|EAPOL|EAP-Request/Identity|60','ph>ap|EAPOL|EAP-Response/Identity ali@hk.lab|70'],
 ['Relay to RADIUS','التمرير إلى RADIUS','The AP wraps EAP in RADIUS Access-Request, signed with the shared secret.','نقطة الوصول تغلف EAP داخل Access-Request موقعة بالسر المشترك.',
  'ap>aaa|RADIUS|Access-Request User-Name=ali@hk.lab|230','aaa>ap|RADIUS|Access-Challenge EAP-PEAP Start|110'],
 ['Protected tunnel','نفق محمي','PEAP builds a TLS tunnel to the server certificate, and the password check (MSCHAPv2) happens inside it.','PEAP يبني نفق TLS مع شهادة الخادم وفحص كلمة السر يتم داخله.',
  'ph>ap|EAPOL|EAP-PEAP ClientHello|250','ap>aaa|RADIUS|Access-Request (EAP-TLS data)|480','aaa>ap|RADIUS|Access-Challenge (inner MSCHAPv2)|300'],
 ['Accept with VLAN','القبول مع VLAN','RADIUS sends Access-Accept, the session key and Tunnel-Private-Group-ID=30, so the user lands in the staff VLAN.','RADIUS يرسل القبول ومفتاح الجلسة ورقم VLAN 30 فيدخل المستخدم شبكة الموظفين.',
  'aaa>ap|RADIUS|Access-Accept VLAN 30, MS-MPPE keys|210','ap>ph|EAPOL|EAP-Success then 4-way handshake|60']);

P('captive','lan','Captive portal','Hotel and café Wi-Fi logins','صفحة دخول Wi-Fi الفنادق والمقاهي',[7],'80 / 443','HTTP','RFC 8910, 8908',['ph','ap','sw','rt','web'],
 'A captive portal lets you join an open network but holds your traffic until you log in. The gateway (a MikroTik Hotspot, for example) redirects your first web request to its login page.',
 'صفحة الدخول تسمح لك بالانضمام للشبكة المفتوحة لكنها تحجز حركتك حتى تسجل الدخول. البوابة، مثل Hotspot في MikroTik، تحوّل أول طلب ويب إلى صفحة الدخول.',
 ['Connectivity check','فحص الاتصال','The phone requests a known test URL to see whether it really has internet.','الهاتف يطلب رابط فحص معروف ليعرف هل عنده إنترنت فعلاً.',
  'ph>rt|HTTP|GET /generate_204 Host: connectivitycheck|320'],
 ['Intercepted','اعتراض الطلب','The gateway answers itself with a redirect instead of the expected empty 204.','البوابة ترد بنفسها بتحويل بدل الرد الفارغ المتوقع 204.',
  'rt>ph|HTTP|302 Found Location: http://login.hk.lab/|240'],
 ['Login page','صفحة الدخول','The phone pops up the portal; the user enters a voucher code or room number.','الهاتف يفتح صفحة الدخول ويكتب المستخدم كود القسيمة أو رقم الغرفة.',
  'ph>rt|HTTP|POST /login voucher=****|410','rt>ph|HTTP|200 OK "You are connected"|1200'],
 ['Released','فتح الطريق','The gateway adds the phone\'s MAC and IP to its allowed list and applies a rate limit. Traffic now flows to the internet.','البوابة تضيف MAC وعنوان الهاتف لقائمة المسموحين وتطبق حداً للسرعة. الحركة صارت تمر للإنترنت.',
  'ph>web|HTTP|GET / Host: www.example.com|480']);

P('pppoe','lan','PPPoE','Broadband logins','دخول خطوط الإنترنت',[2],'n/a','Ethernet (0x8863/0x8864)','RFC 2516, 1661',['rt','bng','isp'],
 'PPPoE runs a PPP session over Ethernet so an ISP can authenticate each customer with a username and password and hand out a public address. It is the classic way FTTH and DSL lines log in.',
 'PPPoE يشغل جلسة PPP فوق الإيثرنت حتى يتحقق المزود من كل مشترك باسم وكلمة سر ويعطيه عنواناً عاماً. هذه الطريقة التقليدية لدخول خطوط الفايبر و DSL.',
 ['Discovery','الاكتشاف','The router broadcasts PADI and an access concentrator answers with PADO.','الراوتر يبث PADI وخادم الوصول يرد بـ PADO.',
  'rt>bng|PPPOE|PADI Service-Name: any|60','bng>rt|PPPOE|PADO AC-Name: BNG-BGW-01|78'],
 ['Session','الجلسة','PADR asks for a session and PADS assigns Session-ID 0x1a2b.','PADR يطلب جلسة و PADS يحدد رقمها 0x1a2b.',
  'rt>bng|PPPOE|PADR|60','bng>rt|PPPOE|PADS Session-ID 0x1a2b|60'],
 ['LCP and login','LCP وتسجيل الدخول','LCP agrees on MRU 1492 and the auth method, then CHAP proves the password without sending it.','LCP يتفق على MRU 1492 وطريقة المصادقة ثم يثبت CHAP كلمة السر بدون إرسالها.',
  'rt>bng|PPP|LCP Configure-Request MRU=1492|40','bng>rt|PPP|CHAP Challenge|48','rt>bng|PPP|CHAP Response user=hk-lab|60','bng>rt|PPP|CHAP Success|30'],
 ['IPCP: public address','IPCP: العنوان العام','IPCP gives the router 100.64.12.7 and DNS servers. The pppoe-out interface is up.','IPCP يعطي الراوتر العنوان 100.64.12.7 وخوادم DNS. واجهة pppoe-out صارت شغالة.',
  'bng>rt|PPP|IPCP Configure-Ack 100.64.12.7|36','rt>isp|IP|First packet over pppoe-out|60']);

P('vrrp','lan','VRRP','Gateway redundancy','احتياط البوابة',[3],'n/a','IP (protocol 112)','RFC 5798',['pc','sw','rt','rt2','isp'],
 'VRRP lets two routers share one virtual gateway address. The master answers for it and sends adverts; if they stop, the backup takes over within about three seconds and hosts never notice.',
 'VRRP يسمح لراوترين أن يشتركا بعنوان بوابة افتراضي واحد. الراوتر الرئيسي يرد عليه ويرسل إعلانات، وإذا توقفت يتولى الاحتياطي خلال ثلاث ثوانٍ تقريباً بدون أن تشعر الأجهزة.',
 ['Master adverts','إعلانات الرئيسي','The gateway (priority 200) sends an advert to 224.0.0.18 every second for virtual IP 192.168.1.254.','البوابة بأولوية 200 ترسل إعلاناً كل ثانية للعنوان 224.0.0.18 للعنوان الافتراضي 192.168.1.254.',
  'rt>sw|VRRP|Advertisement VRID 1 prio 200 VIP 192.168.1.254|60','sw>rt2|VRRP|Advertisement heard by backup|60'],
 ['Master fails','تعطل الرئيسي','The uplink cable is pulled. Adverts stop arriving at the backup.','انقطع كيبل الراوتر الرئيسي وتوقفت الإعلانات عن الوصول للاحتياطي.'],
 ['Backup takes over','الاحتياطي يتولى','After the master-down interval the backup becomes master and sends a gratuitous ARP so switches learn the new port.','بعد مهلة غياب الرئيسي يصبح الاحتياطي هو الرئيسي ويرسل ARP مجانياً حتى تتعلم السويجات المنفذ الجديد.',
  'rt2>sw|VRRP|Advertisement VRID 1 prio 100 (now master)|60','rt2>sw|ARP|Gratuitous ARP 192.168.1.254 is at 00:00:5e:00:01:01|60'],
 ['Traffic continues','الحركة مستمرة','The laptop keeps using 192.168.1.254 and its traffic now leaves through the backup.','اللابتوب يستمر باستخدام 192.168.1.254 وحركته تخرج الآن عبر الاحتياطي.',
  'pc>rt2|IP|To gateway 192.168.1.254|60','rt2>isp|IP|Forwarded upstream|60']);

P('igmp','lan','IGMP','Multicast and TV channels','البث المتعدد وقنوات التلفزيون',[3],'n/a','IP (protocol 2)','RFC 3376, 4541',['stb','sw3','sw','rt','isp','tr','media'],
 'Multicast sends one stream to many receivers. Hosts use IGMP to join a group, routers forward the group only where someone listens, and IGMP snooping keeps switches from flooding it everywhere.',
 'البث المتعدد يرسل تدفقاً واحداً لعدة مستقبلين. الأجهزة تستخدم IGMP للانضمام لمجموعة، والراوترات تمرر المجموعة فقط حيث يوجد مستمع، وميزة IGMP snooping تمنع السويجات من نشرها لكل المنافذ.',
 ['Join a channel','الانضمام لقناة','Changing channel on the TV box sends a Membership Report for group 239.1.1.10.','تغيير القناة في جهاز IPTV يرسل طلب انضمام للمجموعة 239.1.1.10.',
  'stb>rt|IGMP|Membership Report join 239.1.1.10|54'],
 ['Router pulls the stream','الراوتر يجلب البث','The router (PIM or IGMP proxy) asks upstream for the group.','الراوتر يطلب المجموعة من الجهة الأعلى.',
  'rt>media|IGMP|Upstream join (*, 239.1.1.10)|54'],
 ['Stream flows','تدفق البث','One copy travels each link; the snooping switch sends it only to the TV box port.','نسخة واحدة تمر على كل رابط، والسويج يرسلها فقط لمنفذ جهاز IPTV.',
  'media>stb|MCAST|UDP 239.1.1.10:5000 MPEG-TS|1358','media>stb|MCAST|UDP 239.1.1.10:5000 MPEG-TS|1358'],
 ['Leave','المغادرة','On the next channel change the box sends Leave, and the router stops the stream after a quick query.','عند تغيير القناة التالية يرسل الجهاز طلب مغادرة ويوقف الراوتر البث بعد استعلام سريع.',
  'stb>rt|IGMP|Leave group 239.1.1.10|54','rt>stb|IGMP|Group-specific Query 239.1.1.10|54']);

/* ───────────── ROUTING ───────────── */
P('ospf','route','OSPF','Link-state routing inside a network','التوجيه بحالة الروابط داخل الشبكة',[3],'n/a','IP (protocol 89)','RFC 2328',['rt','sw','rt2'],
 'OSPF routers discover neighbours with Hellos, swap their link-state databases and each run Dijkstra\'s shortest-path algorithm over the same map of the network.',
 'راوترات OSPF تكتشف جيرانها برسائل Hello وتتبادل قواعد بيانات حالة الروابط ثم يشغل كل راوتر خوارزمية Dijkstra لأقصر طريق على نفس خريطة الشبكة.',
 ['Hello','Hello','Hellos go to 224.0.0.5 every 10 seconds. Area, timers and subnet must match to become neighbours.','رسائل Hello تُرسل للعنوان 224.0.0.5 كل 10 ثوانٍ. يجب تطابق المنطقة والمؤقتات والشبكة لتصبح جيران.',
  'rt>rt2|OSPF|Hello Router-ID 1.1.1.1 Area 0|78','rt2>rt|OSPF|Hello Router-ID 2.2.2.2 neighbour 1.1.1.1|82'],
 ['Database description','وصف قاعدة البيانات','They elect a DR on the segment and exchange summaries of the LSAs they hold.','ينتخبان موجهاً معيناً DR ويتبادلان ملخصات ما يملكان من LSA.',
  'rt>rt2|OSPF|DB Description (Master)|132','rt2>rt|OSPF|DB Description|152'],
 ['Request and update','الطلب والتحديث','Each asks for LSAs it is missing and receives them in Link State Updates.','كل راوتر يطلب ما ينقصه ويستلمه في رسائل Link State Update.',
  'rt2>rt|OSPF|LS Request Router-LSA 1.1.1.1|56','rt>rt2|OSPF|LS Update 2 LSAs|172','rt2>rt|OSPF|LS Acknowledge|64'],
 ['Full adjacency','تجاور كامل','Databases match, state is FULL and SPF installs routes. Check with "show ip ospf neighbor" or /routing ospf neighbor print.','تطابقت القواعد والحالة FULL وتم تثبيت المسارات. تحقق بـ show ip ospf neighbor أو /routing ospf neighbor print.']);

P('bgp','route','BGP','Routing between networks','التوجيه بين الشبكات',[7],'179','TCP','RFC 4271',['isp','tr','host'],
 'BGP is how independent networks (autonomous systems) tell each other which address blocks they can reach. Routers form TCP sessions and exchange UPDATEs carrying prefixes and the AS path.',
 'BGP هو الطريقة التي تخبر بها الشبكات المستقلة بعضها بالعناوين التي تصل إليها. الراوترات تفتح جلسات TCP وتتبادل رسائل UPDATE تحمل البادئات ومسار الأنظمة المستقلة.',
 ['Session opens','فتح الجلسة','After a TCP handshake on port 179 both sides send OPEN with their AS number and hold time.','بعد مصافحة TCP على المنفذ 179 يرسل الطرفان OPEN مع رقم AS ووقت الانتظار.',
  'isp>tr|BGP|OPEN AS 64500 hold 90 ID 10.0.0.1|103','tr>isp|BGP|OPEN AS 64510 hold 90 ID 10.0.0.2|103','isp>tr|BGP|KEEPALIVE|19'],
 ['Hosting announces its prefix','الاستضافة تعلن عن بادئتها','AS 64511 announces 203.0.113.0/24 to its transit provider.','النظام 64511 يعلن عن 203.0.113.0/24 لمزود العبور.',
  'host>tr|BGP|UPDATE 203.0.113.0/24 AS_PATH 64511|59'],
 ['Passed along','التمرير','The transit adds its own AS to the path and tells the ISP. The path also prevents loops.','مزود العبور يضيف رقمه للمسار ويخبر المزود. المسار يمنع الحلقات أيضاً.',
  'tr>isp|BGP|UPDATE 203.0.113.0/24 AS_PATH 64510 64511|63'],
 ['Best path chosen','اختيار أفضل مسار','The ISP picks the best route (local preference, then shortest AS path, and more) and installs it. Keepalives every 30 s keep the session up.','المزود يختار أفضل مسار حسب Local Preference ثم أقصر مسار وغيرها ويثبته. رسائل Keepalive كل 30 ثانية تبقي الجلسة.',
  'tr>isp|BGP|KEEPALIVE|19']);

/* ───────────── APPLICATIONS ───────────── */
P('http','app','HTTP','Hypertext Transfer Protocol','بروتوكول نقل النص التشعبي',[7],'80','TCP','RFC 9110, 9112',['pc','rt','dns','isp','tr','host','web'],
 'HTTP is the request and response language of the web. A client sends a method, path and headers; the server answers with a status code, headers and usually a body.',
 'HTTP هو لغة الطلب والرد في الويب. العميل يرسل طريقة ومسار وترويسات، والخادم يرد برمز حالة وترويسات وغالباً محتوى.',
 ['Find the server','إيجاد الخادم','The browser needs an IP for www.example.com, so it asks DNS first.','المتصفح يحتاج عنوان www.example.com فيسأل DNS أولاً.',
  'pc>dns|DNS|Standard query A www.example.com|75','dns>pc|DNS|A 203.0.113.10|91'],
 ['Open TCP','فتح TCP','A three-way handshake to port 80.','مصافحة ثلاثية على المنفذ 80.',
  'pc>web|TCP|52344 → 80 [SYN]|66','web>pc|TCP|80 → 52344 [SYN, ACK]|66','pc>web|TCP|52344 → 80 [ACK]|60'],
 ['Request','الطلب','A readable text request: method, path, host and headers such as User-Agent and Accept.','طلب نصي مقروء: الطريقة والمسار والمضيف وترويسات مثل User-Agent و Accept.',
  'pc>web|HTTP|GET / HTTP/1.1 Host: www.example.com|484'],
 ['Response','الرد','200 OK with Content-Type text/html and the page itself, split over several TCP segments.','الرد 200 OK مع نوع المحتوى والصفحة نفسها مقسمة على عدة مقاطع TCP.',
  'web>pc|HTTP|HTTP/1.1 200 OK (text/html) 12.8 KB|1514'],
 ['Render','العرض','The browser parses the HTML and requests the CSS, scripts and images it references, reusing the same connection.','المتصفح يحلل HTML ويطلب ملفات CSS والسكربتات والصور على نفس الاتصال.',
  'pc>web|HTTP|GET /style.css HTTP/1.1|410','web>pc|HTTP|HTTP/1.1 200 OK (text/css)|1514']);

P('https','sec','HTTPS','HTTP Secure','HTTP الآمن',[7],'443','TCP + TLS','RFC 9110, 8446',['pc','rt','dns','isp','tr','host','web'],
 'HTTPS is HTTP inside TLS. The browser verifies the server\'s certificate, both sides agree on keys, and every request and response is encrypted and tamper-proof.',
 'HTTPS هو HTTP داخل TLS. المتصفح يتحقق من شهادة الخادم ويتفق الطرفان على المفاتيح، وكل طلب ورد يكون مشفراً ومحمياً من التلاعب.',
 ['DNS and TCP','DNS و TCP','Same start as HTTP, but to port 443.','نفس بداية HTTP لكن على المنفذ 443.',
  'pc>dns|DNS|Query A www.example.com (+ HTTPS record)|75','dns>pc|DNS|A 203.0.113.10|91','pc>web|TCP|52344 → 443 [SYN]|66','web>pc|TCP|[SYN, ACK]|66'],
 ['TLS handshake','مصافحة TLS','ClientHello carries a key share and the server name (SNI). The server answers with its key share, certificate and a signature, all in one round trip.','رسالة ClientHello تحمل مشاركة المفتاح واسم الخادم. الخادم يرد بمشاركته وشهادته وتوقيع في رحلة واحدة.',
  'pc>web|TLS|Client Hello SNI=www.example.com x25519|583','web>pc|TLS|Server Hello, {Certificate, CertVerify, Finished}|3120','pc>web|TLS|{Finished}|80'],
 ['Encrypted request','طلب مشفر','The GET is now inside TLS application data. On the wire it is just ciphertext.','طلب GET صار داخل بيانات TLS المشفرة ولا يظهر على السلك إلا كنص مشفر.',
  'pc>web|H2|Application Data [HTTP/2 GET /]|210'],
 ['Encrypted response','رد مشفر','The page comes back encrypted. The padlock means the certificate matched the name and chains to a trusted authority.','الصفحة تعود مشفرة. القفل يعني أن الشهادة طابقت الاسم وترجع لجهة موثوقة.',
  'web>pc|H2|Application Data [HTTP/2 200 OK]|1460']);

P('websocket','app','WebSocket','Two-way web messaging','رسائل ويب باتجاهين',[7],'80 / 443','TCP','RFC 6455',['pc','rt','isp','tr','host','web','app'],
 'WebSocket upgrades an HTTP connection into a long-lived, full-duplex channel. Either side can push small framed messages at any time, which suits chat, live dashboards and trading screens.',
 'WebSocket يرقّي اتصال HTTP إلى قناة دائمة باتجاهين. أي طرف يرسل رسائل صغيرة في أي وقت، وهذا يناسب الدردشة ولوحات المراقبة الحية.',
 ['Upgrade request','طلب الترقية','A normal GET with Upgrade: websocket and a random Sec-WebSocket-Key.','طلب GET عادي مع Upgrade: websocket ومفتاح عشوائي.',
  'pc>web|WS|GET /live Upgrade: websocket Sec-WebSocket-Key|520'],
 ['101 Switching Protocols','101 تبديل البروتوكول','The server proves it understood by hashing the key into Sec-WebSocket-Accept. From now on there is no HTTP on this socket.','الخادم يثبت فهمه بحساب قيمة Sec-WebSocket-Accept من المفتاح. بعدها لا يوجد HTTP على هذا الاتصال.',
  'web>pc|WS|HTTP/1.1 101 Switching Protocols|210'],
 ['Messages both ways','رسائل بالاتجاهين','Frames carry text or binary. The server pushes an alarm the moment it happens.','الإطارات تحمل نصاً أو بيانات ثنائية. الخادم يدفع التنبيه لحظة حدوثه.',
  'app>pc|WS|Text frame {"alarm":"link down ether2"}|90','pc>app|WS|Text frame {"ack":4211}|40'],
 ['Ping, pong, close','Ping و Pong والإغلاق','Control frames keep middleboxes from timing out; a close frame with a code ends it cleanly.','إطارات التحكم تمنع الأجهزة الوسيطة من قطع الاتصال، وإطار الإغلاق ينهيه بشكل نظيف.',
  'web>pc|WS|Ping|30','pc>web|WS|Pong|30','pc>web|WS|Close 1000 (normal)|32']);

P('webrtc','app','WebRTC','Browser video calls','مكالمات الفيديو في المتصفح',[7],'dynamic','UDP (ICE, DTLS, SRTP)','RFC 8825, 8445',['pc','rt','isp','tr','app','vpn','peer'],
 'WebRTC connects two browsers directly. A signalling server only swaps their session descriptions; ICE finds a working path through NAT, DTLS sets keys and SRTP carries the encrypted media.',
 'WebRTC يربط متصفحين مباشرة. خادم الإشارة يتبادل وصف الجلسة فقط، وICE يجد طريقاً يعبر NAT، وDTLS يحدد المفاتيح وSRTP ينقل الصوت والصورة مشفرة.',
 ['Offer and answer','العرض والجواب','The caller sends an SDP offer (codecs, fingerprints) through the app\'s signalling server; the callee answers.','المتصل يرسل عرض SDP عبر خادم الإشارة والطرف الآخر يجيب.',
  'pc>app|WS|SDP offer (VP8, Opus, fingerprint)|2400','app>peer|WS|Relay offer|2400','peer>app|WS|SDP answer|2100','app>pc|WS|Relay answer|2100'],
 ['Discover public address','معرفة العنوان العام','STUN tells each browser its public IP and port as seen from outside.','STUN يخبر كل متصفح بعنوانه العام ومنفذه كما يُرى من الخارج.',
  'pc>app|STUN|Binding Request|62','app>pc|STUN|Binding Success XOR-MAPPED 100.64.12.7:51000|74'],
 ['ICE connectivity checks','فحوص اتصال ICE','Both sides test candidate pairs directly. If none work, a TURN relay is the fallback.','الطرفان يجربان أزواج العناوين مباشرة، وإذا فشلت كلها يُستخدم وسيط TURN.',
  'pc>peer|STUN|Binding Request USE-CANDIDATE|102','peer>pc|STUN|Binding Success|90'],
 ['DTLS then SRTP','DTLS ثم SRTP','A DTLS handshake over the chosen path derives SRTP keys; audio and video then flow peer to peer.','مصافحة DTLS على الطريق المختار تولّد مفاتيح SRTP ثم يتدفق الصوت والصورة مباشرة.',
  'pc>peer|DTLS|Client Hello|190','peer>pc|DTLS|Server Hello, Certificate|1200','pc>peer|SRTP|Video frame (VP8)|1150','peer>pc|SRTP|Audio (Opus)|160']);

P('sip','app','SIP','Internet phone calls','المكالمات عبر الإنترنت',[7],'5060 / 5061','UDP or TCP','RFC 3261',['pc','rt','isp','tr','media','vpn','peer'],
 'SIP sets up, changes and ends calls. It looks like HTTP (INVITE, 180 Ringing, 200 OK) and carries an SDP description; the voice itself travels separately in RTP.',
 'SIP ينشئ المكالمات ويعدلها وينهيها. يشبه HTTP في رسائله مثل INVITE و 180 Ringing و 200 OK ويحمل وصف SDP، أما الصوت فينتقل منفصلاً عبر RTP.',
 ['INVITE','INVITE','The softphone sends INVITE to the SIP server with an SDP offer listing its codecs and RTP port.','الهاتف البرمجي يرسل INVITE لخادم SIP مع عرض SDP بالترميزات والمنفذ.',
  'pc>media|SIP|INVITE sip:204@hk.lab (SDP: PCMA, G.722)|980','media>pc|SIP|100 Trying|360'],
 ['Ringing','الرنين','The server forwards the INVITE; the branch phone rings.','الخادم يمرر INVITE وهاتف الفرع يرن.',
  'media>peer|SIP|INVITE (forwarded)|1020','peer>media|SIP|180 Ringing|420','media>pc|SIP|180 Ringing|420'],
 ['Answer','الرد','200 OK carries the callee\'s SDP answer; the caller confirms with ACK.','الرد 200 OK يحمل جواب SDP والمتصل يؤكد بـ ACK.',
  'peer>media|SIP|200 OK (SDP: PCMA)|890','media>pc|SIP|200 OK|890','pc>media|SIP|ACK|380'],
 ['Voice and hang-up','الصوت والإنهاء','RTP flows every 20 ms. BYE ends the call.','حزم RTP تتدفق كل 20 ملي ثانية و BYE ينهي المكالمة.',
  'pc>peer|RTP|PT=8 PCMA seq=1012|214','peer>pc|RTP|PT=8 PCMA seq=880|214','pc>media|SIP|BYE|420','media>pc|SIP|200 OK|380']);

P('rtsp','app','RTSP','IP camera streams','بث كاميرات IP',[7],'554','TCP (media over RTP)','RFC 2326, 7826',['pc','sw','sw2','cam'],
 'RTSP is the remote control for a media stream: describe, set up, play, pause, tear down. Your NVR or VLC uses it to pull H.264 video from an IP camera, with the frames sent over RTP.',
 'RTSP هو جهاز التحكم بالبث: وصف وتجهيز وتشغيل وإيقاف وإنهاء. جهاز التسجيل أو VLC يستخدمه لسحب فيديو H.264 من الكاميرا، والإطارات تُرسل عبر RTP.',
 ['Describe','الوصف','Ask the camera what streams it has; the reply is SDP describing H.264 video.','نسأل الكاميرا عن البثوث المتاحة والرد وصف SDP لفيديو H.264.',
  'pc>cam|RTSP|DESCRIBE rtsp://192.168.1.64/stream1|210','cam>pc|RTSP|200 OK (SDP: H264/90000)|620'],
 ['Setup','التجهيز','Agree on transport, here RTP interleaved in the same TCP connection.','الاتفاق على طريقة النقل، هنا RTP داخل نفس اتصال TCP.',
  'pc>cam|RTSP|SETUP trackID=1 Transport: RTP/AVP/TCP|240','cam>pc|RTSP|200 OK Session: 8F2A41|210'],
 ['Play','التشغيل','Video frames start to flow.','الإطارات تبدأ بالتدفق.',
  'pc>cam|RTSP|PLAY Range: npt=0-|190','cam>pc|RTP|H264 IDR frame (keyframe)|1440','cam>pc|RTP|H264 P-frame|980'],
 ['Teardown','الإنهاء','The session ends when the viewer closes.','الجلسة تنتهي عند إغلاق العرض.',
  'pc>cam|RTSP|TEARDOWN Session: 8F2A41|180','cam>pc|RTSP|200 OK|120']);

P('rtmp','app','RTMP','Live streaming upload','رفع البث المباشر',[7],'1935','TCP','Adobe RTMP spec',['pc','rt','isp','tr','media'],
 'RTMP is still the common way encoders like OBS push a live stream to a platform. After a handshake the encoder connects to an app, publishes a stream key and sends interleaved audio and video messages.',
 'RTMP لا يزال الطريقة الشائعة لدفع البث المباشر من برامج مثل OBS إلى المنصات. بعد المصافحة يتصل المشفر بالتطبيق وينشر مفتاح البث ويرسل رسائل الصوت والصورة.',
 ['Handshake','المصافحة','C0/C1 and S0/S1/S2 exchange versions and random data, then C2 completes it.','تبادل الإصدارات وبيانات عشوائية ثم يكمل C2 المصافحة.',
  'pc>media|RTMP|C0+C1 (version 3)|1537','media>pc|RTMP|S0+S1+S2|3073','pc>media|RTMP|C2|1536'],
 ['Connect','الاتصال','AMF command connect("live") with the encoder\'s capabilities.','أمر connect("live") مع قدرات المشفر.',
  'pc>media|RTMP|connect app=live|280','media>pc|RTMP|_result NetConnection.Connect.Success|260'],
 ['Publish','النشر','createStream then publish with the stream key.','إنشاء التدفق ثم النشر بمفتاح البث.',
  'pc>media|RTMP|createStream / publish "****"|120','media>pc|RTMP|onStatus NetStream.Publish.Start|180'],
 ['Audio and video','الصوت والصورة','H.264 and AAC messages flow continuously; the platform transcodes and serves viewers over HLS.','رسائل H.264 و AAC تتدفق باستمرار، والمنصة تعيد الترميز وتخدم المشاهدين عبر HLS.',
  'pc>media|RTMP|Video message (H.264 keyframe)|4096','pc>media|RTMP|Audio message (AAC)|380']);

P('quic','app','QUIC','HTTP/3 over UDP','HTTP/3 فوق UDP',[4,7],'443','UDP','RFC 9000, 9114',['pc','rt','isp','tr','host','web'],
 'QUIC moves transport into user space on top of UDP. TLS 1.3 is built in, the handshake takes one round trip, streams do not block each other, and a connection survives a change of network.',
 'QUIC ينقل طبقة النقل فوق UDP. TLS 1.3 مدمج فيه والمصافحة رحلة واحدة والتدفقات لا تعطل بعضها، والاتصال يستمر حتى لو تغيرت الشبكة.',
 ['Initial','Initial','The first packet carries a TLS ClientHello, padded to at least 1200 bytes to limit amplification.','أول حزمة تحمل ClientHello ومعبأة حتى 1200 بايت على الأقل لمنع التضخيم.',
  'pc>web|QUIC|Initial, CRYPTO[ClientHello] DCID=8a3f…|1250'],
 ['Server handshake','مصافحة الخادم','Server Initial and Handshake packets bring the certificate and Finished in one flight.','حزم الخادم تحمل الشهادة ورسالة Finished دفعة واحدة.',
  'web>pc|QUIC|Initial ServerHello + Handshake {Cert, Finished}|2400','pc>web|QUIC|Handshake {Finished}|90'],
 ['HTTP/3 requests','طلبات HTTP/3','Each request rides its own stream, so one lost packet only delays that stream.','كل طلب على تدفق خاص، فالحزمة المفقودة تؤخر تدفقها فقط.',
  'pc>web|H3|1-RTT stream 0: HEADERS GET /|180','pc>web|H3|1-RTT stream 4: HEADERS GET /app.js|160','web>pc|H3|1-RTT stream 0: DATA 200 OK|1350'],
 ['Connection migration','انتقال الاتصال','When the phone moves from Wi-Fi to 4G its IP changes, but the connection ID does not, so the session continues.','عند انتقال الهاتف من Wi-Fi إلى 4G يتغير عنوانه لكن معرّف الاتصال ثابت فتستمر الجلسة.',
  'pc>web|QUIC|1-RTT PATH_CHALLENGE from new address|60','web>pc|QUIC|PATH_RESPONSE|60']);

P('smtp','app','SMTP','Simple Mail Transfer Protocol','بروتوكول نقل البريد',[7],'587 / 25','TCP','RFC 5321',['pc','rt','isp','tr','host','mail','dns','mx'],
 'SMTP moves email. Your app submits a message to your provider on port 587 after logging in; your provider then looks up the recipient domain\'s MX record and relays it to their server on port 25.',
 'SMTP ينقل البريد. تطبيقك يرسل الرسالة لمزود بريدك على المنفذ 587 بعد تسجيل الدخول، ثم يبحث المزود عن سجل MX لنطاق المستلم وينقلها لخادمه على المنفذ 25.',
 ['Greeting and STARTTLS','الترحيب و STARTTLS','The client says EHLO, sees the server\'s features and upgrades to TLS.','العميل يقول EHLO ويرى ميزات الخادم ثم يرقّي الاتصال إلى TLS.',
  'mail>pc|SMTP|220 mail.hk.lab ESMTP|60','pc>mail|SMTP|EHLO laptop.hk.lab|40','pc>mail|SMTP|STARTTLS|20'],
 ['Login and envelope','الدخول والمغلف','Inside TLS: AUTH, then MAIL FROM and RCPT TO set the envelope.','داخل TLS: المصادقة ثم MAIL FROM و RCPT TO لتحديد المغلف.',
  'pc>mail|SMTP|AUTH PLAIN ****|60','pc>mail|SMTP|MAIL FROM:<ali@hk.lab>|40','pc>mail|SMTP|RCPT TO:<info@example.org>|40'],
 ['DATA','DATA','Headers and body follow, ending with a single dot. The server queues it.','الترويسات والمحتوى ثم نقطة وحدها لإنهاء الرسالة. الخادم يضعها في الطابور.',
  'pc>mail|SMTP|DATA … .|8200','mail>pc|SMTP|250 2.0.0 queued as 4F2A1C|60'],
 ['Relay via MX','النقل عبر MX','The server asks DNS for example.org MX, connects on port 25 and hands the message over, signed with DKIM.','الخادم يسأل DNS عن سجل MX ويتصل على المنفذ 25 ويسلّم الرسالة موقعة بـ DKIM.',
  'mail>dns|DNS|Query MX example.org|60','dns>mail|DNS|MX 10 mx.example.org|90','mail>mx|SMTP25|MAIL FROM / RCPT TO / DATA|8400','mx>mail|SMTP25|250 OK|60']);

P('pop3','app','POP3','Post Office Protocol v3','بروتوكول مكتب البريد 3',[7],'995 (110)','TCP + TLS','RFC 1939',['pc','rt','isp','tr','host','mail'],
 'POP3 downloads mail to one device and, by default, deletes it from the server. It is simple and works offline, but does not sync folders or read state across devices.',
 'POP3 ينزل البريد لجهاز واحد ويحذفه من الخادم افتراضياً. بسيط ويعمل بدون اتصال، لكنه لا يزامن المجلدات أو حالة القراءة بين الأجهزة.',
 ['Log in','الدخول','Over TLS on 995: USER and PASS.','عبر TLS على المنفذ 995: USER و PASS.',
  'mail>pc|POP3|+OK POP3 ready|40','pc>mail|POP3|USER ali|20','pc>mail|POP3|PASS ****|20','mail>pc|POP3|+OK 3 messages|30'],
 ['List','العرض','STAT and LIST show how many messages and their sizes.','STAT و LIST يعرضان عدد الرسائل وأحجامها.',
  'pc>mail|POP3|LIST|10','mail>pc|POP3|1 4210 / 2 18733 / 3 902|60'],
 ['Retrieve','الاسترجاع','RETR downloads each message whole.','RETR ينزل كل رسالة كاملة.',
  'pc>mail|POP3|RETR 1|10','mail>pc|POP3|+OK 4210 octets …|4250'],
 ['Delete and quit','الحذف والخروج','DELE marks messages; QUIT commits the deletion.','DELE يعلّم الرسائل و QUIT ينفذ الحذف.',
  'pc>mail|POP3|DELE 1|10','pc>mail|POP3|QUIT|10','mail>pc|POP3|+OK bye|20']);

P('imap','app','IMAP','Internet Message Access','الوصول للرسائل عبر الإنترنت',[7],'993 (143)','TCP + TLS','RFC 9051',['pc','rt','isp','tr','host','mail'],
 'IMAP keeps mail on the server and lets every device see the same folders, flags and read state. Clients fetch only what they need and can wait for new mail with IDLE.',
 'IMAP يبقي البريد على الخادم ويسمح لكل جهاز برؤية نفس المجلدات والعلامات وحالة القراءة. العميل يجلب ما يحتاجه فقط ويستطيع انتظار الرسائل الجديدة بأمر IDLE.',
 ['Log in','الدخول','Tagged commands: each reply carries the same tag.','أوامر موسومة وكل رد يحمل نفس الوسم.',
  'pc>mail|IMAP|a1 LOGIN ali ****|30','mail>pc|IMAP|a1 OK LOGIN completed|30'],
 ['Select a folder','اختيار مجلد','SELECT INBOX returns counts and the UID validity.','SELECT INBOX يرجع الأعداد وصلاحية المعرفات.',
  'pc>mail|IMAP|a2 SELECT INBOX|20','mail>pc|IMAP|* 214 EXISTS * 3 RECENT a2 OK|120'],
 ['Fetch headers','جلب الترويسات','The client downloads only envelopes for the message list, bodies on demand.','العميل ينزل ترويسات القائمة فقط والمحتوى عند الطلب.',
  'pc>mail|IMAP|a3 UID FETCH 1:* (FLAGS ENVELOPE)|60','mail>pc|IMAP|* 1 FETCH (FLAGS (\\Seen) ENVELOPE …)|8400'],
 ['IDLE push','الإشعار الفوري','IDLE keeps the connection open; the server announces new mail instantly.','IDLE يبقي الاتصال مفتوحاً والخادم يعلن الرسائل الجديدة فوراً.',
  'pc>mail|IMAP|a4 IDLE|20','mail>pc|IMAP|* 215 EXISTS|20']);

P('ftp','app','FTP','File Transfer Protocol','بروتوكول نقل الملفات',[7],'21 (+ data)','TCP','RFC 959',['pc','sw','sw3','nas'],
 'FTP uses two connections: a control channel on port 21 for commands and a separate data channel for each listing or file. Plain FTP sends the password in clear text, so prefer SFTP or FTPS.',
 'FTP يستخدم اتصالين: قناة تحكم على المنفذ 21 للأوامر وقناة بيانات منفصلة لكل قائمة أو ملف. FTP العادي يرسل كلمة السر بنص واضح، لذا الأفضل SFTP أو FTPS.',
 ['Log in','الدخول','Commands and replies are plain text with numeric codes.','الأوامر والردود نصوص مع رموز رقمية.',
  'nas>pc|FTP|220 FileServer ready|30','pc>nas|FTP|USER student|20','pc>nas|FTP|PASS lab123 (visible on the wire)|20','nas>pc|FTP|230 Login successful|30'],
 ['Passive mode','الوضع السلبي','PASV makes the server open a data port, which works better through NAT.','PASV يجعل الخادم يفتح منفذ بيانات، وهذا أنسب مع NAT.',
  'pc>nas|FTP|PASV|10','nas>pc|FTP|227 Entering Passive Mode (192,168,1,20,195,80)|50'],
 ['Transfer','النقل','The file arrives on the second connection to port 50000.','الملف يصل على الاتصال الثاني بالمنفذ 50000.',
  'pc>nas|FTP|RETR mtcna-lab.rsc|20','nas>pc|FTPD|data: 48 KB|1514','nas>pc|FTP|226 Transfer complete|30']);

P('smb','app','SMB','Windows file sharing','مشاركة ملفات ويندوز',[7],'445','TCP','MS-SMB2',['pc','sw','sw3','nas'],
 'SMB is how Windows, macOS and Samba share files and printers. Version 3 negotiates a dialect, authenticates with Kerberos or NTLM, signs and can encrypt everything.',
 'SMB هو طريقة مشاركة الملفات والطابعات في ويندوز وماك و Samba. الإصدار 3 يتفاوض على اللهجة ويصادق بـ Kerberos أو NTLM ويوقع ويشفر كل شيء.',
 ['Negotiate','التفاوض','Client and server agree on the highest dialect both support, here SMB 3.1.1.','الطرفان يتفقان على أعلى إصدار مشترك، هنا SMB 3.1.1.',
  'pc>nas|SMB|Negotiate Protocol Request|250','nas>pc|SMB|Negotiate Response dialect 3.1.1|330'],
 ['Session setup','إعداد الجلسة','The user authenticates; a session key is derived for signing and encryption.','المستخدم يصادق ويُشتق مفتاح جلسة للتوقيع والتشفير.',
  'pc>nas|SMB|Session Setup (Kerberos ticket)|1800','nas>pc|SMB|Session Setup Response STATUS_SUCCESS|120'],
 ['Connect to the share','الاتصال بالمجلد','Tree Connect to \\\\nas\\training.','الاتصال بالمجلد المشترك \\\\nas\\training.',
  'pc>nas|SMB|Tree Connect \\\\nas\\training|140','nas>pc|SMB|Tree Connect Response|100'],
 ['Open and read','الفتح والقراءة','Create opens the file and Read requests pull it in large chunks.','Create يفتح الملف وطلبات Read تسحبه بأجزاء كبيرة.',
  'pc>nas|SMB|Create "CCNA-notes.pdf"|180','nas>pc|SMB|Read Response 1 MB (encrypted)|1514']);

/* ───────────── OPERATIONS ───────────── */
P('ntp','ops','NTP','Network Time Protocol','بروتوكول وقت الشبكة',[7],'123','UDP','RFC 5905',['pc','rt','isp','tr','ntp'],
 'NTP keeps clocks within milliseconds. Four timestamps from one request and reply let the client work out both the network delay and how far its clock is off.',
 'NTP يضبط الساعات بدقة ملي ثانية. أربعة أختام زمنية من طلب ورد واحد تسمح للعميل بحساب تأخير الشبكة ومقدار خطأ ساعته.',
 ['Request (t1)','الطلب (t1)','The router sends a client request stamped with its own time t1.','الراوتر يرسل طلباً مختوماً بوقته t1.',
  'rt>ntp|NTP|Client mode 3, transmit t1=12:00:00.000|90'],
 ['Reply (t2, t3)','الرد (t2 و t3)','The server notes when the request arrived (t2) and when the reply leaves (t3).','الخادم يسجل وقت وصول الطلب t2 ووقت خروج الرد t3.',
  'ntp>rt|NTP|Server mode 4, stratum 1, t2, t3|90'],
 ['Offset and delay','الفرق والتأخير','With t4 on arrival: delay = (t4 − t1) − (t3 − t2) and offset = ((t2 − t1) + (t3 − t4)) / 2. The clock is slewed gently.','مع t4 عند الوصول نحسب التأخير والفرق، ثم تُعدل الساعة تدريجياً.'],
 ['Serve the LAN','تخديم الشبكة المحلية','The router then acts as NTP server for the LAN, which keeps log timestamps and certificates consistent.','بعدها يصبح الراوتر خادم وقت للشبكة المحلية، وهذا يحافظ على توافق أوقات السجلات والشهادات.',
  'pc>rt|NTP|Client request|90','rt>pc|NTP|Server reply stratum 2|90']);

P('snmp','ops','SNMP','Simple Network Management','إدارة الشبكة البسيطة',[7],'161 / 162','UDP','RFC 3416',['nms','sw','rt'],
 'SNMP lets a monitoring system like Zabbix read counters from devices (polling with GET) and lets devices report events on their own (traps). Values are addressed by OIDs from the MIB.',
 'SNMP يسمح لنظام مراقبة مثل Zabbix بقراءة العدادات من الأجهزة بالاستعلام GET، ويسمح للأجهزة بالإبلاغ عن الأحداث بنفسها عبر Trap. القيم تُحدد بمعرفات OID من الـ MIB.',
 ['Poll a counter','قراءة عداد','The monitoring server asks the switch for ifHCInOctets on port 1.','خادم المراقبة يسأل السويج عن عدد البايتات الداخلة على المنفذ 1.',
  'nms>sw|SNMP|get-request 1.3.6.1.2.1.31.1.1.1.6.1|84','sw>nms|SNMP|get-response Counter64 = 918273645|88'],
 ['Walk a table','قراءة جدول','GetBulk pulls a whole interface table in a few packets.','GetBulk يسحب جدول الواجهات كاملاً بعدة حزم.',
  'nms>rt|SNMP|getBulkRequest ifDescr max-rep 20|80','rt>nms|SNMP|get-response ether1…ether10, sfp1|920'],
 ['Trap','تنبيه Trap','When a port goes down the router sends a trap to port 162 without being asked.','عند سقوط منفذ يرسل الراوتر تنبيهاً على المنفذ 162 دون أن يُسأل.',
  'rt>nms|TRAP|linkDown ifIndex=2 ether2|140'],
 ['Graph and alert','الرسم والتنبيه','The difference between two polls divided by the interval is the bit rate shown on graphs and used for alerts.','الفرق بين قراءتين مقسوماً على الفترة يعطي السرعة التي تظهر في الرسوم وتُستخدم في التنبيهات.']);

P('syslog','ops','Syslog','Central logging','السجلات المركزية',[7],'514','UDP (or TCP/TLS)','RFC 5424',['rt','sw','nms','aaa'],
 'Syslog ships log lines from routers, switches and servers to a central collector. Each message has a facility, a severity from 0 (emergency) to 7 (debug), a timestamp and text.',
 'Syslog يرسل أسطر السجلات من الراوترات والسويجات والخوادم إلى خادم مركزي. كل رسالة لها مصدر ودرجة خطورة من 0 للطوارئ إلى 7 للتصحيح ووقت ونص.',
 ['Router logs an event','الراوتر يسجل حدثاً','A failed login on the router becomes a syslog message with severity warning.','محاولة دخول فاشلة على الراوتر تصبح رسالة بدرجة تحذير.',
  'rt>nms|SYSLOG|<36>Dec 21 22:41:07 gw login failure for user admin from 10.9.9.9|120'],
 ['Switch logs a port change','السويج يسجل تغيير منفذ','Interface events arrive from the switch at the same collector.','أحداث الواجهات تصل من السويج لنفس الخادم.',
  'sw>nms|SYSLOG|<189>Dec 21 22:41:09 core-sw %LINK-5-UPDOWN Gi1/0/2 down|110'],
 ['Correlate','الربط بين الأحداث','With synchronised clocks (NTP) the collector can line events up and alert on patterns such as repeated failures.','مع ساعات متزامنة عبر NTP يرتب الخادم الأحداث وينبه على الأنماط مثل الفشل المتكرر.',
  'aaa>nms|SYSLOG|<38> RADIUS reject ali@hk.lab ×5|100']);

P('modbus','ops','Modbus','Industrial control (OT)','التحكم الصناعي',[7],'502','TCP','Modbus Application Protocol v1.1b3',['pc','sw','sw2','plc'],
 'Modbus/TCP is a simple request and response protocol used by SCADA and HMIs to read and write a PLC\'s coils and registers. It has no authentication, which is why OT networks must be segmented.',
 'Modbus/TCP بروتوكول طلب ورد بسيط تستخدمه أنظمة SCADA والواجهات لقراءة وكتابة سجلات PLC. ليس فيه مصادقة، ولهذا يجب عزل شبكات التشغيل.',
 ['Read registers','قراءة السجلات','Function 03 reads holding registers, for example tank level and pump speed.','الوظيفة 03 تقرأ السجلات مثل مستوى الخزان وسرعة المضخة.',
  'pc>plc|MODBUS|Trans 0x0001 Unit 1 FC03 Read 40001 qty 2|66','plc>pc|MODBUS|FC03 Response 812, 1450|63'],
 ['Write a setpoint','كتابة قيمة','Function 06 writes one register: set pump speed to 1200 rpm.','الوظيفة 06 تكتب سجلاً واحداً: ضبط سرعة المضخة على 1200.',
  'pc>plc|MODBUS|FC06 Write 40002 = 1200|66','plc>pc|MODBUS|FC06 echo 40002 = 1200|66'],
 ['Exception','استثناء','Asking for an address that does not exist returns function code + 0x80 and exception 02.','طلب عنوان غير موجود يرجع رمز الوظيفة مضافاً له 0x80 والاستثناء 02.',
  'pc>plc|MODBUS|FC03 Read 49999|66','plc>pc|MODBUS|FC 0x83 Exception 02 Illegal Data Address|63']);

/* ───────────── SECURITY ───────────── */
P('tls','sec','TLS','Transport Layer Security','أمن طبقة النقل',[6],'443 (any)','TCP','RFC 8446',['pc','rt','isp','tr','host','web'],
 'TLS 1.3 authenticates the server with a certificate, agrees on fresh keys with an ephemeral Diffie-Hellman exchange and then encrypts and integrity-protects everything that follows.',
 'TLS 1.3 يثبت هوية الخادم بالشهادة ويتفق على مفاتيح جديدة بتبادل Diffie-Hellman مؤقت ثم يشفر ويحمي كل ما بعده.',
 ['ClientHello','ClientHello','Supported ciphers, an x25519 key share, the server name and ALPN (h2).','الشيفرات المدعومة ومشاركة مفتاح x25519 واسم الخادم و ALPN.',
  'pc>web|TLS|Client Hello TLS1.3 x25519 SNI ALPN=h2|583'],
 ['ServerHello and keys','ServerHello والمفاتيح','The server picks a cipher and sends its key share. Both now compute the same handshake secret, so the rest is encrypted.','الخادم يختار الشيفرة ويرسل مشاركته. الطرفان يحسبان نفس السر فيصبح الباقي مشفراً.',
  'web>pc|TLS|Server Hello TLS_AES_128_GCM_SHA256|122'],
 ['Certificate and proof','الشهادة والإثبات','The certificate chain proves the name; CertificateVerify signs the handshake with the private key.','سلسلة الشهادات تثبت الاسم والتوقيع يثبت امتلاك المفتاح الخاص.',
  'web>pc|TLS|{EncryptedExtensions, Certificate, CertificateVerify, Finished}|2998'],
 ['Finished and data','الإنهاء والبيانات','The client checks the chain, sends Finished and application data flows. A session ticket enables 0-RTT next time.','العميل يتحقق ويرسل Finished فتتدفق البيانات. تذكرة الجلسة تسمح بالدخول السريع لاحقاً.',
  'pc>web|TLS|{Finished}|80','web>pc|TLS|{NewSessionTicket}|250','pc>web|TLS|Application Data|210']);

P('ssh','sec','SSH','Secure Shell','الصدفة الآمنة',[7],'22','TCP','RFC 4251–4254',['pc','rt','isp','tr','host','web'],
 'SSH gives an encrypted remote terminal, file transfer (SFTP) and tunnels. The client checks the host key, both sides agree on session keys, then the user logs in, ideally with a key pair.',
 'SSH يعطي طرفية بعيدة مشفرة ونقل ملفات SFTP وأنفاقاً. العميل يتحقق من مفتاح الخادم ويتفق الطرفان على مفاتيح الجلسة ثم يسجل المستخدم دخوله والأفضل بزوج مفاتيح.',
 ['Version exchange','تبادل الإصدار','Each side sends a plain-text banner.','كل طرف يرسل سطر الإصدار بنص واضح.',
  'web>pc|SSH|SSH-2.0-OpenSSH_9.9|41','pc>web|SSH|SSH-2.0-OpenSSH_9.8|41'],
 ['Key exchange','تبادل المفاتيح','KEXINIT lists algorithms; curve25519 ECDH makes the shared secret and the server signs it with its host key.','KEXINIT يعرض الخوارزميات وتبادل curve25519 يولّد السر والخادم يوقعه بمفتاحه.',
  'pc>web|SSH|Key Exchange Init|1500','web>pc|SSH|Key Exchange Init|1100','pc>web|SSH|ECDH Init|80','web>pc|SSH|ECDH Reply, host key, signature|560'],
 ['First connection warning','تحذير أول اتصال','On first contact you must confirm the host key fingerprint; a later mismatch means something changed or someone is in the middle.','في أول اتصال تؤكد بصمة مفتاح الخادم، وأي اختلاف لاحق يعني تغييراً أو وسيطاً.',
  'pc>web|SSH|New Keys (encryption on)|16'],
 ['Log in and shell','الدخول والطرفية','Public-key authentication, then a session channel with a pseudo-terminal.','مصادقة بالمفتاح العام ثم قناة جلسة مع طرفية.',
  'pc>web|SSH|userauth publickey ssh-ed25519|420','web>pc|SSH|userauth success|30','pc>web|SSH|channel open session, pty-req, shell|120']);

P('doh','sec','DNS over HTTPS','Private DNS lookups','استعلامات DNS خاصة',[7],'443','TCP + TLS (HTTP/2)','RFC 8484',['pc','rt','isp','dns'],
 'DoH sends DNS queries inside ordinary HTTPS. The network in between sees only an encrypted connection to the resolver, not which names you look up.',
 'DoH يرسل استعلامات DNS داخل HTTPS عادي. الشبكة الوسيطة ترى اتصالاً مشفراً بخادم DNS فقط ولا ترى الأسماء التي تبحث عنها.',
 ['TLS to the resolver','TLS مع الخادم','The browser opens HTTPS to cloudflare-dns.com and verifies its certificate.','المتصفح يفتح HTTPS مع خادم DNS ويتحقق من شهادته.',
  'pc>dns|TLS|Client Hello SNI=cloudflare-dns.com|583','dns>pc|TLS|Server Hello, Certificate, Finished|3000'],
 ['Query as HTTP','الاستعلام كطلب HTTP','The DNS message is POSTed with Content-Type application/dns-message.','رسالة DNS تُرسل بطلب POST بنوع application/dns-message.',
  'pc>dns|DOH|POST /dns-query (A www.example.com)|190'],
 ['Answer','الجواب','The answer comes back in the HTTP response, encrypted.','الجواب يعود داخل رد HTTP مشفراً.',
  'dns>pc|DOH|200 OK application/dns-message A 203.0.113.10|210'],
 ['What the ISP sees','ما يراه المزود','Only TLS to 1.1.1.1:443. Networks that must filter can block known DoH servers or set a canary domain.','فقط TLS إلى 1.1.1.1:443. الشبكات التي تحتاج الفلترة تحجب خوادم DoH المعروفة أو تستخدم نطاق إنذار.']);

P('dnssec','sec','DNSSEC','Signed DNS answers','أجوبة DNS موقعة',[7],'53','UDP / TCP','RFC 4033–4035',['pc','dns','root','tld','auth','tr','isp','rt'],
 'DNSSEC adds signatures to DNS records so a resolver can prove an answer really came from the zone owner. Trust chains from the root key through DS records at each parent.',
 'DNSSEC يضيف توقيعات لسجلات DNS حتى يثبت الخادم أن الجواب جاء فعلاً من مالك النطاق. الثقة تتسلسل من مفتاح الجذر عبر سجلات DS عند كل نطاق أب.',
 ['Ask with DO bit','السؤال مع DO','The resolver sets "DNSSEC OK" so signatures come back too.','الخادم يفعّل DNSSEC OK حتى تعود التوقيعات أيضاً.',
  'pc>dns|DNS|Query A www.example.com|75','dns>auth|DNSSEC|Query A www.example.com +DO|86'],
 ['Answer with RRSIG','الجواب مع RRSIG','The A record arrives with its RRSIG signature.','سجل A يصل مع توقيعه RRSIG.',
  'auth>dns|DNSSEC|A 203.0.113.10 + RRSIG (ECDSAP256)|320'],
 ['Fetch keys and DS','جلب المفاتيح و DS','DNSKEY from example.com, the DS for it from .com, and so on up to the root trust anchor.','مفتاح DNSKEY من النطاق وسجل DS من .com وهكذا حتى مرساة الجذر.',
  'dns>auth|DNSSEC|Query DNSKEY example.com|86','dns>tld|DNSSEC|Query DS example.com|86','dns>root|DNSSEC|Query DS com|86'],
 ['Validated','تم التحقق','Every signature checks out, so the resolver answers with the AD flag. A forged answer would fail and return SERVFAIL.','كل التوقيعات صحيحة فيرد الخادم مع علامة AD. الجواب المزور يفشل ويرجع SERVFAIL.',
  'dns>pc|DNS|A 203.0.113.10 flags: qr rd ra ad|91']);

P('proxy','sec','HTTP proxy','Forward proxy and CONNECT','البروكسي الأمامي و CONNECT',[7],'3128 / 8080','TCP','RFC 9110 §9.3.6',['pc','rt','isp','proxy','tr','host','web'],
 'A forward proxy makes requests on behalf of clients, for caching, filtering or logging. For HTTPS the client asks the proxy to open a tunnel with CONNECT and then speaks TLS straight through it.',
 'البروكسي الأمامي يرسل الطلبات نيابة عن العملاء للتخزين أو الفلترة أو التسجيل. مع HTTPS يطلب العميل فتح نفق بأمر CONNECT ثم يتكلم TLS عبره مباشرة.',
 ['CONNECT','CONNECT','The browser asks the proxy for a tunnel to the server on 443.','المتصفح يطلب نفقاً للخادم على المنفذ 443.',
  'pc>proxy|PROXY|CONNECT www.example.com:443 HTTP/1.1|120'],
 ['Proxy connects','البروكسي يتصل','The proxy checks its policy, opens TCP to the server and reports success.','البروكسي يفحص سياسته ويفتح TCP مع الخادم ويبلغ بالنجاح.',
  'proxy>web|TCP|[SYN] to 203.0.113.10:443|66','web>proxy|TCP|[SYN, ACK]|66','proxy>pc|PROXY|HTTP/1.1 200 Connection established|60'],
 ['TLS through the tunnel','TLS عبر النفق','The proxy now just copies bytes; it sees the host name but not the content.','البروكسي ينسخ البايتات فقط ويرى اسم الموقع دون المحتوى.',
  'pc>web|TLS|Client Hello (tunnelled)|583','web>pc|TLS|Server Hello … (tunnelled)|3000']);

P('socks5','sec','SOCKS5','Socket Secure proxy','بروكسي SOCKS5',[5],'1080','TCP','RFC 1928, 1929',['pc','rt','isp','proxy','tr','host','web'],
 'SOCKS5 relays any TCP (and UDP) connection, not just web traffic. The client negotiates an auth method, logs in, then asks the proxy to connect to a host and port.',
 'SOCKS5 يمرر أي اتصال TCP أو UDP وليس الويب فقط. العميل يتفاوض على طريقة المصادقة ويسجل دخوله ثم يطلب من البروكسي الاتصال بعنوان ومنفذ.',
 ['Greeting','الترحيب','Version 5, offering methods 0x00 (none) and 0x02 (username/password).','الإصدار 5 مع عرض الطريقتين بدون مصادقة أو باسم وكلمة سر.',
  'pc>proxy|SOCKS|05 02 00 02|4','proxy>pc|SOCKS|05 02 (use username/password)|2'],
 ['Authenticate','المصادقة','RFC 1929 sub-negotiation.','تفاوض فرعي حسب RFC 1929.',
  'pc>proxy|SOCKS|01 user **** |20','proxy>pc|SOCKS|01 00 success|2'],
 ['Connect request','طلب الاتصال','CONNECT to a domain name (ATYP 0x03), so DNS is done by the proxy.','طلب الاتصال باسم نطاق، فالبروكسي هو من يحل الاسم.',
  'pc>proxy|SOCKS|05 01 00 03 www.example.com :443|22','proxy>web|TCP|[SYN] 203.0.113.10:443|66','proxy>pc|SOCKS|05 00 succeeded, bound 192.0.2.80:51122|10'],
 ['Relay','التمرير','Bytes are copied both ways until either side closes.','البايتات تُنسخ بالاتجاهين حتى يغلق أحد الطرفين.',
  'pc>web|TLS|Client Hello (relayed)|583']);

P('reverseproxy','sec','Reverse proxy','TLS offloading','إنهاء TLS عند الواجهة',[7],'443 → 8080','TCP','RFC 9110',['pc','rt','isp','tr','host','web','app'],
 'A reverse proxy (nginx, HAProxy, Cloudflare) sits in front of application servers. It terminates TLS, adds headers, balances load and checks backend health, so the apps stay private.',
 'البروكسي العكسي مثل nginx أو HAProxy يقف أمام خوادم التطبيقات. ينهي TLS ويضيف الترويسات ويوزع الحمل ويفحص صحة الخوادم الخلفية، فتبقى التطبيقات مخفية.',
 ['TLS ends at the edge','TLS ينتهي عند الواجهة','The browser\'s TLS session is with the proxy, which holds the certificate.','جلسة TLS للمتصفح مع البروكسي الذي يحمل الشهادة.',
  'pc>web|TLS|Client Hello SNI=portal.hk.lab|583','web>pc|TLS|Server Hello, Certificate|3000'],
 ['Forward to the backend','التمرير للخادم الخلفي','The proxy decrypts the request and forwards it in plain HTTP on the private network, adding X-Forwarded-For.','البروكسي يفك التشفير ويمرر الطلب بـ HTTP على الشبكة الخاصة ويضيف X-Forwarded-For.',
  'pc>web|H2|GET /dashboard|210','web>app|HTTP|GET /dashboard X-Forwarded-For: 100.64.12.7|420'],
 ['Response back','عودة الرد','The app answers the proxy; the proxy compresses, caches and encrypts it for the client.','التطبيق يرد على البروكسي والبروكسي يضغطه ويخزنه ويشفره للعميل.',
  'app>web|HTTP|200 OK (application/json)|2400','web>pc|H2|200 OK (encrypted)|1460'],
 ['Health checks','فحص الصحة','Every few seconds the proxy probes each backend and drops failed ones from the pool.','كل بضع ثوانٍ يفحص البروكسي كل خادم خلفي ويستبعد المعطل.',
  'web>app|HTTP|GET /healthz|90','app>web|HTTP|200 OK|60']);

P('wireguard','sec','WireGuard','A modern VPN','شبكة VPN حديثة',[3],'51820','UDP','Noise_IKpsk2 (whitepaper)',['pc','rt','isp','tr','vpn','peer'],
 'WireGuard is a small, fast VPN built into Linux and RouterOS 7. Peers are identified by public keys; a one-round-trip handshake creates session keys that rotate every two minutes.',
 'WireGuard شبكة VPN صغيرة وسريعة مدمجة في لينكس و RouterOS 7. كل طرف يُعرف بمفتاحه العام، ومصافحة برحلة واحدة تولد مفاتيح الجلسة التي تتجدد كل دقيقتين.',
 ['Handshake initiation','بدء المصافحة','The laptop sends its ephemeral key, encrypted static key and timestamp to the branch gateway.','اللابتوب يرسل مفتاحه المؤقت ومفتاحه الثابت المشفر والوقت إلى بوابة الفرع.',
  'pc>vpn|WG|Handshake Initiation sender=0x5e1a|148'],
 ['Handshake response','رد المصافحة','The gateway recognises the public key in its peer list and answers. Unknown keys get no reply at all.','البوابة تعرف المفتاح العام من قائمة الأطراف وترد. المفاتيح المجهولة لا تحصل على أي رد.',
  'vpn>pc|WG|Handshake Response receiver=0x5e1a|92'],
 ['Tunnelled traffic','حركة داخل النفق','Inner IP packets to 10.8.0.0/24 are encrypted with ChaCha20-Poly1305 and sent as UDP.','حزم IP الداخلية للشبكة 10.8.0.0/24 تُشفر بـ ChaCha20-Poly1305 وتُرسل كـ UDP.',
  'pc>vpn|WG|Transport Data (inner 10.8.0.2 → 10.8.0.23)|148','vpn>peer|IP|Decrypted 10.8.0.2 → 10.8.0.23|84','peer>pc|WG|Transport Data (reply, via gateway)|148'],
 ['Keepalive','إبقاء الاتصال','A 25-second persistent keepalive holds the NAT mapping open.','إشارة كل 25 ثانية تبقي ربط NAT مفتوحاً.',
  'pc>vpn|WG|Keepalive (empty data)|32']);

P('ipsec','sec','IPsec','IKEv2 and ESP','IKEv2 و ESP',[3],'500 / 4500 + ESP','UDP + IP proto 50','RFC 7296, 4303',['rt','isp','tr','vpn','pc','peer'],
 'IPsec protects traffic between sites at the IP layer. IKEv2 authenticates the gateways and negotiates keys; ESP then encrypts each packet. NAT-T wraps ESP in UDP 4500 when NAT is in the way.',
 'IPsec يحمي الحركة بين المواقع على طبقة IP. IKEv2 يصادق البوابات ويتفاوض على المفاتيح، ثم يشفر ESP كل حزمة. عند وجود NAT يغلف NAT-T حزم ESP داخل UDP 4500.',
 ['IKE_SA_INIT','IKE_SA_INIT','Proposals (AES-256, SHA-256, group 19), Diffie-Hellman values and nonces.','المقترحات وقيم Diffie-Hellman والأرقام العشوائية.',
  'rt>vpn|IKE|IKE_SA_INIT request SA KE Ni N(NAT_DETECTION)|510','vpn>rt|IKE|IKE_SA_INIT response SA KE Nr|470'],
 ['IKE_AUTH','IKE_AUTH','Encrypted now: identities, certificates or PSK proof, and the first Child SA with traffic selectors 192.168.1.0/24 ↔ 10.8.0.0/24.','مشفر الآن: الهويات والشهادات أو إثبات المفتاح وأول Child SA مع الشبكات المحمية.',
  'rt>vpn|IKE|IKE_AUTH IDi AUTH SAi2 TSi TSr|380','vpn>rt|IKE|IKE_AUTH IDr AUTH SAr2|350'],
 ['ESP traffic','حركة ESP','LAN packets to the branch are encrypted into ESP with an SPI and sequence number.','حزم الشبكة المحلية للفرع تُشفر داخل ESP مع SPI ورقم تسلسل.',
  'pc>rt|IP|192.168.1.10 → 10.8.0.23|84','rt>vpn|ESP|ESP SPI=0xc3f1a9e2 seq=1|140','vpn>peer|IP|Decrypted, delivered|84'],
 ['Rekey','تجديد المفاتيح','Before the lifetime ends, CREATE_CHILD_SA makes fresh keys with no interruption.','قبل انتهاء العمر يولد CREATE_CHILD_SA مفاتيح جديدة بدون انقطاع.',
  'rt>vpn|IKE|CREATE_CHILD_SA rekey|260','vpn>rt|IKE|CREATE_CHILD_SA response|240']);

window.HK_PROTOCOLS = L;
window.HK_CATS = [
  {id:'all', en:'All', ar:'الكل'},
  {id:'core', en:'Core', ar:'الأساسيات'},
  {id:'lan', en:'LAN & Wi-Fi', ar:'الشبكة المحلية'},
  {id:'route', en:'Routing', ar:'التوجيه'},
  {id:'app', en:'Apps', ar:'التطبيقات'},
  {id:'sec', en:'Security', ar:'الأمان'},
  {id:'ops', en:'Ops & OT', ar:'التشغيل'}
];
})();
