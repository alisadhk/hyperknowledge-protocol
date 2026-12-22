/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// More animated lessons: redundancy, spanning-tree variants, Q-in-Q, AAA, routing, tunnels, operations.
(() => {
const L = window.HK_PROTOCOLS;
const P = (id, cat, n, fen, far, layer, port, tr, rfc, nodes, den, dar, ...s) =>
  L.push({id, cat, n, f:{en:fen, ar:far}, layer, port, tr, rfc, nodes, d:{en:den, ar:dar}, s});
const vr = L.find(p => p.id === 'vrrp');
if (vr) { vr.cat = 'ha'; vr.n = 'VRRP'; vr.f = {en:'Virtual Router Redundancy (v2 / v3)', ar:'احتياط الراوتر الافتراضي v2 و v3'}; vr.rfc = 'RFC 3768 (v2), RFC 9568 (v3)'; }

/* ───────────── SWITCHING ───────────── */
P('qinq','lan','Q-in-Q','802.1ad stacked VLAN tags','وسوم VLAN المتراكبة 802.1ad',[2],'n/a','Ethernet (S-TPID 0x88A8)','IEEE 802.1ad',['pc','sw','pe1','pe2','csw'],
 'A metro provider carries many customers over one network. It pushes its own outer S-tag in front of the customer\'s VLAN tag, so two customers can both use VLAN 10 without clashing.',
 'مزود شبكة المدينة ينقل زبائن كثيرين على شبكة واحدة. يضيف وسمه الخارجي S-tag أمام وسم الزبون، فيستخدم زبونان نفس الرقم VLAN 10 بدون تعارض.',
 ['Customer frame','إطار الزبون','The office trunk sends VLAN 10 traffic tagged with a normal 802.1Q C-tag towards the provider.','الـ Trunk في المكتب يرسل حركة VLAN 10 بوسم 802.1Q عادي نحو المزود.',
  'pc>sw|ETH|192.168.10.10 → 192.168.10.50 untagged|74','sw>pe1|VLAN|C-tag VID 10 (0x8100)|78'],
 ['Provider pushes the S-tag','المزود يضيف S-tag','The provider edge port belongs to service VLAN 100 for this customer. It adds an outer 0x88A8 tag and leaves the customer tag untouched inside.','منفذ المزود مخصص لشبكة الخدمة 100 لهذا الزبون. يضيف وسماً خارجياً 0x88A8 ويترك وسم الزبون كما هو بالداخل.',
  'pe1>pe2|QINQ|S-tag 100 + C-tag 10, 82 bytes header-to-payload|82'],
 ['Across the metro core','عبر شبكة المزود','Core switches forward only on S-VLAN 100 and never look at the customer\'s VLANs. Their MTU must allow the extra 4 bytes.','سويجات القلب توجه حسب الشبكة 100 فقط ولا تنظر لشبكات الزبون، ويجب أن تسمح MTU بالـ 4 بايت الإضافية.'],
 ['Pop at the far edge','الإزالة في الطرف الآخر','The far provider switch removes the S-tag and hands the branch the original VLAN 10 frame. On MikroTik this is a bridge with vlan-protocol=0x88a8 or ether-type on the VLAN interface.','سويج المزود البعيد يزيل S-tag ويسلم الفرع إطار VLAN 10 الأصلي. في MikroTik يتم بإعداد vlan-protocol=0x88a8.',
  'pe2>csw|VLAN|C-tag VID 10 (unchanged)|78']);

P('mstp','lan','MSTP','Multiple Spanning Tree (802.1s)','الشجرة الممتدة المتعددة',[2],'n/a','802.3 LLC','IEEE 802.1s / 802.1Q',['sw','sw2','sw3'],
 'MSTP maps groups of VLANs to a few spanning-tree instances. Each instance can have its own root, so VLANs 10-19 use one uplink and VLANs 20-29 the other.',
 'MSTP يربط مجموعات من الـ VLAN بعدد قليل من نسخ الشجرة، ولكل نسخة جذرها، فتستخدم VLAN 10-19 رابطاً و 20-29 رابطاً آخر.',
 ['Same region','نفس المنطقة','All three switches share region name HK, revision 1 and the map: instance 1 = VLAN 10-19, instance 2 = VLAN 20-29.','السويجات الثلاث تشترك باسم المنطقة HK والمراجعة 1 وخريطة الربط.'],
 ['One BPDU, many instances','رسالة واحدة لعدة نسخ','Each MST BPDU carries the CIST information plus one MSTI record per instance with its own priority.','كل رسالة MST تحمل معلومات النسخة الرئيسية وسجلاً لكل نسخة بأولويتها.',
  'sw>sw2|MSTP|CIST root 4096, MSTI1 prio 4096, MSTI2 prio 8192|102','sw>sw3|MSTP|CIST root 4096, MSTI1 prio 4096, MSTI2 prio 8192|102','sw2>sw3|MSTP|MSTI2 prio 4096 (root for instance 2)|102'],
 ['Different roots','جذور مختلفة','The core switch is root for instance 1, switch 2 for instance 2. Each instance blocks a different link, so both paths carry traffic.','السويج الرئيسي جذر للنسخة 1 والسويج 2 جذر للنسخة 2، فكل نسخة تغلق رابطاً مختلفاً وتعمل الطرق كلها.',
  'sw3>sw2|MSTP|MSTI1 alternate port, MSTI2 root port|102'],
 ['Check it','التحقق','"show spanning-tree mst" on Cisco or /interface bridge msti print on RouterOS shows the roles per instance.','الأمر show spanning-tree mst في سيسكو أو /interface bridge msti print في RouterOS يعرض الأدوار لكل نسخة.']);

P('pvst','lan','PVST+','Per-VLAN Spanning Tree (Cisco)','شجرة لكل VLAN من سيسكو',[2],'n/a','802.3 SNAP','Cisco proprietary',['sw','sw2','sw3'],
 'Cisco runs one spanning tree per VLAN. Rapid-PVST+ is the RSTP version and the default on Catalyst switches. Simple to tune per VLAN, but heavy with hundreds of VLANs.',
 'سيسكو تشغل شجرة لكل VLAN، و Rapid-PVST+ هي نسخة RSTP والافتراضية في Catalyst. سهلة الضبط لكل VLAN لكنها ثقيلة مع مئات الشبكات.',
 ['BPDU per VLAN','رسالة لكل VLAN','Every VLAN sends its own BPDUs to 01:00:0C:CC:CC:CD with the VLAN in the bridge ID (extended system ID).','كل VLAN ترسل رسائلها الخاصة مع رقم الشبكة داخل هوية الجسر.',
  'sw>sw2|PVST|VLAN 10 BPDU root 24586 (24576 + 10)|68','sw>sw2|PVST|VLAN 20 BPDU root 32788|68','sw2>sw3|PVST|VLAN 20 BPDU root 24596|68'],
 ['Tune roots per VLAN','ضبط الجذر لكل VLAN','"spanning-tree vlan 10 root primary" on the core and "vlan 20 root primary" on switch 2 split the load.','تحديد جذر مختلف لكل VLAN يوزع الحمل.'],
 ['Rapid convergence','تقارب سريع','With rapid-pvst a failed uplink is replaced in under a second by the alternate port.','مع rapid-pvst يُستبدل الرابط المعطل خلال أقل من ثانية.',
  'sw3>sw2|PVST|VLAN 10 proposal/agreement (RSTP)|68'],
 ['Protect the edge','حماية الأطراف','PortFast with BPDU Guard on access ports, Root Guard on links to customers, Loop Guard on uplinks.','PortFast مع BPDU Guard على منافذ الأجهزة و Root Guard و Loop Guard على الروابط.']);

P('lacp','lan','LACP','Link aggregation (802.1AX)','تجميع الروابط',[2],'n/a','Slow Protocols (0x8809)','IEEE 802.1AX',['sw','sw2'],
 'LACP bundles several cables between two switches (or a switch and a server) into one logical link and keeps checking that both ends agree on which ports belong to it.',
 'LACP يجمع عدة كيبلات بين سويجين أو سويج وخادم في رابط منطقي واحد ويتأكد باستمرار أن الطرفين متفقان على المنافذ.',
 ['Exchange LACPDUs','تبادل رسائل LACP','Each side sends its system ID, key and port states. Active mode starts talking; passive only answers.','كل طرف يرسل هويته ومفتاحه وحالة منافذه. الوضع النشط يبدأ والسلبي يرد فقط.',
  'sw>sw2|LACP|Actor sys 00:0c:29:aa:00:01 key 1 port 1 Active|124','sw2>sw|LACP|Actor sys 00:0c:29:bb:00:02 key 1 port 1 Active|124'],
 ['Ports join the bundle','دخول المنافذ للحزمة','When the partner info matches on all four cables, they move to Collecting and Distributing.','عندما تتطابق المعلومات على الكيبلات الأربعة تدخل حالة التجميع والتوزيع.',
  'sw>sw2|LACP|Partner synced, Collecting + Distributing|124'],
 ['Flows are hashed','توزيع التدفقات','Each flow is pinned to one member by a hash of MAC, IP or ports, so one TCP stream never exceeds a single link.','كل تدفق يُثبت على رابط واحد حسب تجزئة العناوين أو المنافذ، فلا يتجاوز تدفق TCP واحد سرعة كيبل واحد.',
  'sw>sw2|ETH|Flow A on member 2 (layer3+4 hash)|1514','sw>sw2|ETH|Flow B on member 4|1514'],
 ['A cable fails','انقطاع كيبل','LACPDUs stop on that port (1 s at fast rate) and its flows move to the remaining members.','تتوقف رسائل LACP على المنفذ وتنتقل تدفقاته للروابط الباقية.',
  'sw2>sw|LACP|Port 3 expired, bundle now 3 × 10G|124']);

P('lldp','lan','LLDP / CDP','Neighbour discovery','اكتشاف الجيران',[2],'n/a','Ethernet (0x88CC) / SNAP','IEEE 802.1AB / Cisco CDP',['sw','rt','ap','pc','sw2'],
 'Every device announces itself to its direct neighbours: name, port, address and capabilities. Monitoring tools read these tables to draw the network map.',
 'كل جهاز يعلن عن نفسه لجيرانه المباشرين: الاسم والمنفذ والعنوان والقدرات. أدوات المراقبة تقرأ هذه الجداول لرسم خريطة الشبكة.',
 ['LLDP announcements','إعلانات LLDP','Every 30 seconds each port sends an LLDPDU to 01:80:C2:00:00:0E. Switches never forward it.','كل 30 ثانية يرسل كل منفذ رسالة LLDP، والسويجات لا تمررها لما بعد الجار.',
  'sw>rt|LLDP|Chassis core-sw, Port ether5, TTL 120, Bridge+Router|180','rt>sw|LLDP|Chassis gw, Port ether2, Mgmt 192.168.1.1|190'],
 ['LLDP-MED for edge devices','LLDP-MED للأجهزة الطرفية','The switch tells phones and APs their voice VLAN and PoE budget.','السويج يخبر الهواتف ونقاط الوصول بشبكة الصوت وميزانية الطاقة.',
  'sw>ap|LLDP|LLDP-MED Network Policy VLAN 30, PoE 25.5 W|210','ap>sw|LLDP|Capabilities WLAN AP, power request 21 W|200'],
 ['CDP from Cisco gear','CDP من أجهزة سيسكو','Cisco devices send CDP every 60 s with platform and software version. MikroTik listens to both (MNDP, CDP and LLDP).','أجهزة سيسكو ترسل CDP كل 60 ثانية مع المنصة والإصدار، و MikroTik يستمع للنوعين.',
  'sw2>sw|CDP|Device-ID sw2, Platform WS-C2960X, Native VLAN 1|360'],
 ['Read the table','قراءة الجدول','"show lldp neighbors" or /ip neighbor print lists who is on each port. Disable discovery on ports facing customers.','الأوامر تعرض من على كل منفذ، ويجب تعطيل الاكتشاف على منافذ الزبائن.']);

/* ───────────── REDUNDANCY ───────────── */
P('hsrp','ha','HSRP','Hot Standby Router Protocol (v1 / v2)','بروتوكول الراوتر الاحتياطي من سيسكو',[3,4],'UDP 1985','UDP','RFC 2281 (Cisco)',['pc','sw','rt','rt2','isp'],
 'Two Cisco routers share virtual gateway 192.168.1.254. The active one answers and forwards; the standby watches its hellos and takes over if they stop.',
 'راوترا سيسكو يشتركان بالبوابة الافتراضية 192.168.1.254. النشط يرد ويوجه والاحتياطي يراقب رسائله ويتولى إذا توقفت.',
 ['Hellos','رسائل Hello','Both routers send hellos every 3 s. HSRPv2 uses 224.0.0.102 and virtual MAC 0000.0C9F.F00A for group 10.','الراوتران يرسلان Hello كل 3 ثوانٍ، والإصدار الثاني يستخدم 224.0.0.102 وعنوان MAC افتراضي.',
  'rt>sw|HSRP|Hello group 10 prio 110 state Active VIP 192.168.1.254|94','rt2>sw|HSRP|Hello group 10 prio 100 state Standby|94'],
 ['Hosts use the virtual gateway','الأجهزة تستخدم البوابة الافتراضية','The laptop ARPs for .254 and the active router answers with the virtual MAC.','اللابتوب يسأل ARP عن .254 والراوتر النشط يرد بالعنوان الافتراضي.',
  'pc>rt|ARP|Who has 192.168.1.254?|42','rt>pc|ARP|192.168.1.254 is at 00:00:0c:9f:f0:0a|60','pc>isp|IP|Traffic via active router|60'],
 ['Tracked uplink fails','سقوط الرابط المتتبع','"standby 10 track" lowers the active router\'s priority by 20 when its WAN goes down, below the standby\'s 100.','التتبع يخفض أولوية الراوتر النشط بمقدار 20 عند سقوط رابطه فيصبح أقل من الاحتياطي.',
  'rt>sw|HSRP|Coup/Resign: prio 90|94'],
 ['Standby becomes active','الاحتياطي يصبح نشطاً','With preempt the backup takes the role and sends a gratuitous ARP; traffic continues on the same virtual MAC.','مع preempt يتولى الاحتياطي ويرسل ARP مجانياً وتستمر الحركة على نفس العنوان.',
  'rt2>sw|HSRP|Coup: prio 100 state Active|94','rt2>sw|ARP|Gratuitous ARP 192.168.1.254|60','pc>rt2|IP|To 192.168.1.254 (now the backup router)|60','rt2>isp|IP|Forwarded upstream|60']);

P('glbp','ha','GLBP','Gateway Load Balancing Protocol (Cisco)','موازنة حمل البوابة من سيسكو',[3,4],'UDP 3222','UDP','Cisco proprietary',['pc','ph','ap','sw','rt','rt2','isp'],
 'GLBP keeps one virtual gateway but lets every router forward. The active virtual gateway answers each ARP with a different virtual MAC, spreading hosts across the routers.',
 'GLBP يبقي بوابة افتراضية واحدة لكن كل الراوترات توجه. البوابة النشطة ترد على كل ARP بعنوان MAC افتراضي مختلف فتتوزع الأجهزة على الراوترات.',
 ['Elect the AVG','انتخاب البوابة النشطة','Hellos every 3 s to 224.0.0.102. The highest priority becomes the AVG and assigns virtual MACs 0007.B400.0A01 and .0A02.','رسائل Hello كل 3 ثوانٍ، والأعلى أولوية يصبح البوابة النشطة ويوزع العناوين الافتراضية.',
  'rt>sw|GLBP|Hello group 10 AVG prio 120, vMAC .0A01 → gw|102','rt2>sw|GLBP|Hello group 10 AVF, vMAC .0A02 assigned|102'],
 ['Different answers to ARP','أجوبة مختلفة لـ ARP','The laptop gets the first router\'s vMAC; the phone gets the second router\'s, round-robin.','اللابتوب يحصل على عنوان الراوتر الأول والهاتف على عنوان الثاني بالتناوب.',
  'pc>rt|ARP|Who has 192.168.1.254?|42','rt>pc|ARP|.254 is at 00:07:b4:00:0a:01|60','ph>rt|ARP|Who has 192.168.1.254?|42','rt>ph|ARP|.254 is at 00:07:b4:00:0a:02|60'],
 ['Both routers forward','الراوتران يوجهان','Same gateway IP, two different exit routers: load is shared without any host configuration.','نفس عنوان البوابة وراوتران مختلفان للخروج، فيتوزع الحمل بدون أي إعداد في الأجهزة.',
  'pc>rt|IP|To vMAC .0A01 (gateway router)|60','ph>rt2|IP|To vMAC .0A02 (backup router)|60','rt2>isp|IP|Forwarded upstream|60'],
 ['Failover','التحول','If a forwarder dies, another router takes over its virtual MAC, so hosts keep their ARP entries.','إذا تعطل موجه يأخذ راوتر آخر عنوانه الافتراضي فتبقى ذاكرة ARP كما هي.']);

/* ───────────── AAA ───────────── */
P('dot1x','sec','802.1X wired','Port-based access control with EAP-TLS','التحكم بدخول المنفذ مع EAP-TLS',[2,7],'EAPOL / UDP 1812','Ethernet + RADIUS','IEEE 802.1X, RFC 5216',['pc','sw','aaa'],
 'The switch port lets nothing through until the laptop proves itself. EAP-TLS uses a certificate on the laptop and one on the RADIUS server, so no password is involved.',
 'منفذ السويج لا يمرر شيئاً حتى يثبت اللابتوب نفسه. EAP-TLS يستخدم شهادة على اللابتوب وأخرى على خادم RADIUS فلا توجد كلمة سر.',
 ['Port is unauthorised','المنفذ غير مصرح','Link comes up; only EAPOL frames are allowed. The switch asks for an identity.','الرابط يعمل لكن المسموح فقط رسائل EAPOL، والسويج يطلب الهوية.',
  'sw>pc|EAPOL|EAP-Request/Identity|60','pc>sw|EAPOL|EAP-Response/Identity host/laptop.hk.lab|72'],
 ['Relayed to RADIUS','التمرير إلى RADIUS','The switch (authenticator) wraps EAP into RADIUS Access-Request with NAS-Port and Called-Station-ID.','السويج يغلف EAP في طلب RADIUS مع رقم المنفذ.',
  'sw>aaa|RADIUS|Access-Request EAP-Message, NAS-Port ether7|260','aaa>sw|RADIUS|Access-Challenge EAP-TLS Start|90'],
 ['Mutual certificates','شهادات متبادلة','A full TLS handshake runs inside EAP: both sides check each other\'s certificate against the company CA.','مصافحة TLS كاملة داخل EAP، وكل طرف يتحقق من شهادة الآخر.',
  'pc>sw|EAPOL|EAP-TLS ClientHello|260','sw>aaa|RADIUS|Access-Request (TLS records)|420','aaa>sw|RADIUS|Access-Challenge (server cert)|1400','pc>sw|EAPOL|EAP-TLS client Certificate, Finished|1300'],
 ['Access-Accept','القبول','RADIUS accepts and returns VLAN 10 and a downloadable ACL. The port is authorised.','RADIUS يقبل ويرجع VLAN 10 وقائمة صلاحيات، والمنفذ صار مصرحاً.',
  'aaa>sw|RADIUS|Access-Accept Tunnel-Private-Group-ID 10|240','sw>pc|EAPOL|EAP-Success|60']);

P('tacacs','sec','TACACS+','Device administration AAA','AAA لإدارة الأجهزة',[7],'TCP 49','TCP','RFC 8907',['pc','sw','rt','aaa'],
 'When an admin logs in to a router, TACACS+ checks the login, approves each command and logs everything they type. The whole body is encrypted with the shared key.',
 'عندما يدخل المدير للراوتر، يتحقق TACACS+ من الدخول ويوافق على كل أمر ويسجل كل ما يكتبه. المحتوى كاملاً مشفر بالمفتاح المشترك.',
 ['Admin connects','المدير يتصل','The engineer opens SSH to the router. The router uses "aaa authentication login default group tacacs+ local".','المهندس يفتح SSH للراوتر، والراوتر مضبوط على استخدام TACACS+ ثم الحساب المحلي.',
  'pc>rt|SSH|SSH connection, user ali|420'],
 ['Authentication','المصادقة','START, REPLY asking for the password, CONTINUE with it, then PASS.','رسالة البداية ثم طلب كلمة السر ثم إرسالها ثم القبول.',
  'rt>aaa|TACACS|Authentication START user=ali|80','aaa>rt|TACACS|REPLY GETPASS|40','rt>aaa|TACACS|CONTINUE (password)|50','aaa>rt|TACACS|REPLY PASS|30'],
 ['Command authorisation','تفويض الأوامر','Each command is sent for approval before it runs. Junior staff may run "show" but not "configure".','كل أمر يُرسل للموافقة قبل تنفيذه، والموظف المبتدئ يستطيع show لكن ليس configure.',
  'rt>aaa|TACACS|Authorization REQUEST cmd=show ip route|90','aaa>rt|TACACS|PASS_ADD|30','rt>aaa|TACACS|Authorization REQUEST cmd=configure terminal|90','aaa>rt|TACACS|FAIL (not permitted)|30'],
 ['Accounting','المحاسبة','Every accepted command is logged with user, time and device for audits.','كل أمر مقبول يُسجل مع المستخدم والوقت والجهاز للتدقيق.',
  'rt>aaa|TACACS|Accounting STOP cmd=show ip route|110']);

P('kerberos','sec','Kerberos','Ticket-based single sign-on','الدخول الموحد بالتذاكر',[7],'88','TCP / UDP','RFC 4120',['pc','sw','aaa','sw3','nas'],
 'In Active Directory the laptop proves the user once to the Key Distribution Center and receives tickets. Services accept the tickets, so the password never travels to them.',
 'في Active Directory يثبت اللابتوب هوية المستخدم مرة لمركز توزيع المفاتيح ويحصل على تذاكر، والخدمات تقبل التذاكر فلا تصلها كلمة السر.',
 ['Get a TGT','الحصول على TGT','AS-REQ with a timestamp encrypted by the user\'s key (pre-authentication). The KDC answers with a ticket-granting ticket.','طلب مع ختم زمني مشفر بمفتاح المستخدم، والمركز يرد بالتذكرة الرئيسية.',
  'pc>aaa|KRB|AS-REQ ali@HK.LAB (PA-ENC-TIMESTAMP)|300','aaa>pc|KRB|AS-REP TGT (krbtgt/HK.LAB)|1400'],
 ['Ask for a service ticket','طلب تذكرة خدمة','The laptop shows its TGT and asks for cifs/nas.hk.lab.','اللابتوب يقدم التذكرة الرئيسية ويطلب تذكرة لخدمة الملفات.',
  'pc>aaa|KRB|TGS-REQ cifs/nas.hk.lab|1500','aaa>pc|KRB|TGS-REP service ticket|1450'],
 ['Use it','استخدامها','The ticket rides inside SMB session setup; the file server decrypts it with its own key and trusts the user.','التذكرة تُرسل داخل إعداد جلسة SMB، والخادم يفك تشفيرها بمفتاحه ويثق بالمستخدم.',
  'pc>nas|SMB|Session Setup (AP-REQ)|1600','nas>pc|SMB|Session Setup Response SUCCESS|120'],
 ['Clock matters','الوقت مهم','Tickets carry timestamps; more than 5 minutes of clock skew makes Kerberos fail, which is why domains need NTP.','التذاكر تحمل أختاماً زمنية، وفرق أكثر من 5 دقائق يفشل الدخول، ولهذا يحتاج النطاق NTP.']);

/* ───────────── ROUTING ───────────── */
P('rip','route','RIP','Routing Information Protocol v2','بروتوكول معلومات التوجيه',[3,7],'UDP 520','UDP','RFC 2453',['rt','sw','rt2'],
 'RIP routers send their whole routing table to neighbours every 30 seconds and choose the path with the fewest hops. 16 hops means unreachable.',
 'راوترات RIP ترسل جدولها كاملاً للجيران كل 30 ثانية وتختار الطريق بأقل عدد قفزات، و16 قفزة تعني غير قابل للوصول.',
 ['Periodic update','التحديث الدوري','RIPv2 multicasts to 224.0.0.9 with masks (classless).','RIPv2 يرسل للعنوان 224.0.0.9 مع الأقنعة.',
  'rt>rt2|RIP|Response: 0.0.0.0/0 metric 1, 192.168.1.0/24 metric 1|72','rt2>rt|RIP|Response: 10.30.0.0/16 metric 1|52'],
 ['Learn and add one','التعلم وإضافة واحد','Each router adds one hop to what it heard and installs the best.','كل راوتر يضيف قفزة لما سمعه ويثبت الأفضل.'],
 ['Route goes away','اختفاء مسار','A failed network is advertised with metric 16 (poison) so neighbours drop it quickly instead of counting to infinity.','الشبكة المعطلة يُعلن عنها بالقيمة 16 فيحذفها الجيران بسرعة.',
  'rt2>rt|RIP|Triggered update 10.30.0.0/16 metric 16|52']);

P('eigrp','route','EIGRP','Enhanced Interior Gateway Routing (Cisco)','التوجيه المحسن من سيسكو',[3],'IP protocol 88','IP','RFC 7868',['rt','sw','rt2'],
 'EIGRP sends updates only when something changes, keeps a topology table, and pre-computes a loop-free backup (feasible successor) so it can switch instantly.',
 'EIGRP يرسل التحديثات فقط عند التغيير ويحفظ جدول البنية ويحسب مسبقاً بديلاً خالياً من الحلقات فيتحول فوراً.',
 ['Hello','Hello','Hellos to 224.0.0.10 every 5 s; AS number and K values must match.','رسائل Hello كل 5 ثوانٍ، ويجب تطابق رقم AS وقيم K.',
  'rt>rt2|EIGRP|Hello AS 100|60','rt2>rt|EIGRP|Hello AS 100|60'],
 ['Full update, then partial','تحديث كامل ثم جزئي','New neighbours exchange their tables reliably (RTP with ACKs). After that only changes are sent.','الجيران الجدد يتبادلون الجداول بشكل موثوق، وبعدها تُرسل التغييرات فقط.',
  'rt>rt2|EIGRP|Update 192.168.1.0/24 FD 2816|120','rt2>rt|EIGRP|ACK|40'],
 ['Successor and feasible successor','المسار الأفضل والبديل','DUAL picks the lowest-metric successor. A backup whose reported distance is below that metric is guaranteed loop-free.','خوارزمية DUAL تختار الأقل كلفة، والبديل الذي مسافته المعلنة أقل منها مضمون بلا حلقات.'],
 ['Query when no backup','الاستعلام عند غياب البديل','If no feasible successor exists, the route goes Active and queries neighbours until all reply.','إذا لم يوجد بديل يصبح المسار نشطاً ويسأل الجيران حتى يردوا جميعاً.',
  'rt>rt2|EIGRP|Query 10.30.0.0/16|80','rt2>rt|EIGRP|Reply 10.30.0.0/16 unreachable|80']);

P('isis','route','IS-IS','Intermediate System to Intermediate System','بروتوكول IS-IS',[2,3],'LLC (no IP)','Layer 2','ISO 10589, RFC 1195',['isp','tr','host'],
 'A link-state protocol that runs directly on Layer 2. Large ISPs use it as their core IGP because it scales well and is easy to extend.',
 'بروتوكول حالة الروابط يعمل مباشرة فوق الطبقة الثانية. المزودون الكبار يستخدمونه لشبكتهم الأساسية لأنه يتوسع بسهولة.',
 ['Hellos (IIH)','رسائل IIH','Neighbours form Level-2 adjacencies; the NET identifies each router, e.g. 49.0001.0100.0000.0001.00.','الجيران يكونون علاقة المستوى الثاني، و NET يعرّف كل راوتر.',
  'isp>tr|ISIS|L2 IIH System-ID 0100.0000.0001|1497','tr>isp|ISIS|L2 IIH, neighbour seen|1497'],
 ['Flood LSPs','نشر LSP','Each router floods its link-state PDU with TLVs for neighbours and prefixes.','كل راوتر ينشر رسالته مع حقول الجيران والبادئات.',
  'tr>host|ISIS|L2 LSP 0100.0000.0002.00-00 seq 0x1a|320','host>tr|ISIS|L2 LSP 0100.0000.0003.00-00|280'],
 ['Synchronise','المزامنة','CSNPs list every LSP; a PSNP asks for any missing one.','رسائل CSNP تسرد كل الرسائل و PSNP يطلب الناقص.',
  'tr>host|ISIS|L2 CSNP|180','host>tr|ISIS|L2 PSNP request|60'],
 ['SPF','حساب أقصر طريق','Every router runs SPF on the same database; with segment-routing TLVs it also distributes labels.','كل راوتر يحسب أقصر طريق على نفس القاعدة، ومع امتدادات SR يوزع الوسوم أيضاً.']);

P('mpls','route','MPLS','Label switching across a provider core','تبديل الوسوم عبر شبكة المزود',[2,3],'EtherType 0x8847','Ethernet','RFC 3031, 5036 (LDP)',['pc','rt','isp','tr','host','web'],
 'Inside the provider core packets are forwarded on a 20-bit label. The ingress router pushes it, each core router swaps it, and the router before the exit pops it.',
 'داخل شبكة المزود توجه الحزم حسب وسم 20 بت. راوتر الدخول يضيفه وكل راوتر في القلب يبدله والراوتر قبل الخروج يزيله.',
 ['LDP builds the labels','LDP يبني الوسوم','Routers discover each other with LDP hellos (UDP 646) and exchange label bindings over TCP 646.','الراوترات تكتشف بعضها برسائل LDP وتتبادل ربط الوسوم عبر TCP.',
  'isp>tr|LDP|Hello transport 10.0.0.1|62','tr>isp|LDP|Label Mapping 203.0.113.0/24 → 24003|90','host>tr|LDP|Label Mapping 203.0.113.0/24 → implicit-null|90'],
 ['Plain IP to the edge','IP عادي حتى الطرف','The customer packet arrives at the provider edge as normal IP.','حزمة الزبون تصل لطرف المزود كحزمة IP عادية.',
  'pc>isp|IP|192.168.1.10 → 203.0.113.10|60'],
 ['Push and swap','الإضافة والتبديل','The edge pushes label 24003; the core looks only at the label and swaps it.','الطرف يضيف الوسم 24003، والقلب ينظر للوسم فقط ويبدله.',
  'isp>tr|MPLS|Label 24003, EXP 0, TTL 63|64','tr>host|MPLS|Penultimate hop pops the label|60'],
 ['Delivered','الوصول','The egress router receives plain IP and routes it. The same mechanism carries VPNs with a second label.','راوتر الخروج يستلم IP عادياً ويوجهه، ونفس الآلية تنقل شبكات VPN بوسم ثانٍ.',
  'host>web|IP|Delivered|60']);

/* ───────────── TUNNELS ───────────── */
P('gre','route','GRE / EoIP','Generic Routing Encapsulation','تغليف التوجيه العام',[3],'IP protocol 47','IP','RFC 2784',['pc','sw','rt','isp','tr','vpn','peer'],
 'GRE wraps one IP packet inside another so two sites can be linked as if by a cable, including routing protocols and multicast. It is not encrypted, so pair it with IPsec.',
 'GRE يغلف حزمة IP داخل أخرى فيُربط موقعان كأنهما بكيبل، ومعها بروتوكولات التوجيه والبث المتعدد. غير مشفر فيقرن مع IPsec.',
 ['Inner packet','الحزمة الداخلية','The laptop sends to the branch subnet 10.8.0.0/24, which is routed into the gre1 interface.','اللابتوب يرسل لشبكة الفرع التي توجه إلى واجهة النفق.',
  'pc>rt|IP|192.168.1.10 → 10.8.0.23|84'],
 ['Encapsulate','التغليف','The router adds a GRE header and a new outer IP header between the two public addresses. MTU drops by 24 bytes.','الراوتر يضيف ترويسة GRE وترويسة IP خارجية بين العنوانين العامين، وتنقص MTU بمقدار 24 بايت.',
  'rt>vpn|GRE|100.64.12.7 → 198.51.100.200 proto 47 (inner 84 B)|108'],
 ['Decapsulate','فك التغليف','The branch gateway strips the outer headers and routes the original packet.','بوابة الفرع تزيل الترويسات الخارجية وتوجه الحزمة الأصلية.',
  'vpn>peer|IP|192.168.1.10 → 10.8.0.23|84'],
 ['Keepalives and EoIP','Keepalive و EoIP','GRE keepalives detect a dead tunnel. MikroTik EoIP uses the same idea to carry whole Ethernet frames for bridging.','رسائل keepalive تكشف النفق المعطل، و EoIP في MikroTik ينقل إطارات إيثرنت كاملة للربط.',
  'rt>vpn|GRE|Keepalive|48']);

P('vxlan','route','VXLAN','Virtual Extensible LAN','الشبكة المحلية الافتراضية الموسعة',[2,3],'UDP 4789','UDP','RFC 7348',['pc','sw','rt','isp','tr','vpn','peer'],
 'VXLAN stretches a Layer 2 network over any IP network by putting Ethernet frames inside UDP with a 24-bit segment ID (VNI). Data centres use it with EVPN; RouterOS 7 supports it too.',
 'VXLAN يمد شبكة الطبقة الثانية فوق أي شبكة IP بوضع إطارات الإيثرنت داخل UDP مع معرف 24 بت. مراكز البيانات تستخدمه مع EVPN و RouterOS 7 يدعمه.',
 ['Frame enters the VTEP','الإطار يدخل نقطة النفق','The office bridge has a vxlan interface with VNI 5010 and a remote VTEP 198.51.100.200.','جسر المكتب فيه واجهة VXLAN بالمعرف 5010 ونقطة بعيدة.',
  'pc>rt|ETH|3c:22:fb:10:aa:01 → 52:54:00:12:34:56|1514'],
 ['Wrapped in UDP','التغليف داخل UDP','Outer IP + UDP 4789 + VXLAN header + the original frame: 50 bytes of overhead, so raise the underlay MTU.','IP خارجي و UDP 4789 وترويسة VXLAN والإطار الأصلي: 50 بايت إضافية فيجب رفع MTU.',
  'rt>vpn|VXLAN|VNI 5010, inner Ethernet frame|1564'],
 ['Same LAN at the branch','نفس الشبكة في الفرع','The remote VTEP unwraps it; the branch laptop sees a frame from the same broadcast domain.','النقطة البعيدة تفك التغليف ولابتوب الفرع يرى إطاراً من نفس الشبكة.',
  'vpn>peer|ETH|Delivered in VLAN 10 / VNI 5010|1514'],
 ['Learning','التعلم','Without EVPN, VTEPs flood unknown traffic and learn MACs from the data. EVPN advertises MACs with BGP instead.','بدون EVPN تغمر النقاط الحركة المجهولة وتتعلم من البيانات، و EVPN يعلن العناوين عبر BGP.']);

/* ───────────── OPERATIONS ───────────── */
P('netflow','ops','NetFlow / IPFIX','Flow export for traffic analysis','تصدير التدفقات لتحليل الحركة',[7],'UDP 2055 / 4739','UDP','RFC 3954, 7011',['pc','sw','rt','isp','nms'],
 'The router groups packets into flows (same addresses, ports and protocol), counts them and exports flow records, so you can see who used the bandwidth and spot attacks.',
 'الراوتر يجمع الحزم في تدفقات حسب العناوين والمنافذ والبروتوكول ويعدها ويصدر السجلات، فتعرف من استهلك السرعة وتكشف الهجمات.',
 ['Traffic passes','مرور الحركة','The laptop downloads through the gateway; the router updates a flow cache entry.','اللابتوب ينزل عبر البوابة والراوتر يحدث سجل التدفق.',
  'pc>isp|TCP|192.168.1.10:52344 → 203.0.113.10:443 data|1514'],
 ['Templates','القوالب','NetFlow v9 and IPFIX first send a template describing the fields in each record.','الإصدار 9 و IPFIX يرسلان أولاً قالباً يصف حقول السجل.',
  'rt>nms|NETFLOW|Template 256: src/dst addr, ports, proto, bytes, packets|120'],
 ['Flow records','سجلات التدفق','When a flow ends or times out, a record is exported. MikroTik: /ip traffic-flow.','عند انتهاء التدفق أو مهلته يُصدر السجل.',
  'rt>nms|NETFLOW|Flow 192.168.1.10:52344 → 203.0.113.10:443 TCP 48.2 MB|90'],
 ['Analyse','التحليل','The collector (ntopng, ElastiFlow, Zabbix with plugins) shows top talkers and alerts on spikes.','خادم التجميع يعرض الأكثر استهلاكاً وينبه عند القفزات.']);

P('tftp','ops','TFTP','Trivial File Transfer Protocol','نقل الملفات البسيط',[7],'UDP 69','UDP','RFC 1350',['rt','sw','nms'],
 'A tiny protocol for pushing and pulling files without login, used to back up router configs, load firmware and boot devices over the network.',
 'بروتوكول صغير لرفع وسحب الملفات بدون دخول، يستخدم لنسخ إعدادات الراوترات وتحميل البرامج الثابتة والإقلاع الشبكي.',
 ['Write request','طلب الكتابة','"copy running-config tftp:" sends WRQ to port 69.','أمر النسخ يرسل طلب كتابة للمنفذ 69.',
  'rt>nms|TFTP|WRQ gw-backup.rsc mode octet|40'],
 ['Lock-step blocks','كتل متتابعة','The server replies from a new port; data goes in 512-byte blocks, each acknowledged before the next.','الخادم يرد من منفذ جديد، والبيانات تذهب بكتل 512 بايت وكل كتلة تُؤكد قبل التالية.',
  'nms>rt|TFTP|ACK block 0|46','rt>nms|TFTP|DATA block 1 (512 B)|558','nms>rt|TFTP|ACK block 1|46','rt>nms|TFTP|DATA block 2 (301 B, last)|347','nms>rt|TFTP|ACK block 2|46'],
 ['No security','بدون أمان','Anyone on the path can read or replace files, so use it only on a management network, or switch to SCP/SFTP.','أي شخص في الطريق يقرأ الملفات أو يستبدلها، فاستخدمه فقط في شبكة الإدارة أو استخدم SCP.']);

P('mdns','ops','mDNS / DNS-SD','Local name and service discovery','اكتشاف الأسماء والخدمات محلياً',[7],'UDP 5353','UDP','RFC 6762, 6763',['pc','sw','sw3','stb','ap','ph'],
 'Devices answer for their own names (*.local) and announce services on 224.0.0.251, so printers, TVs and AirPlay work without a DNS server.',
 'الأجهزة ترد على أسمائها وتعلن خدماتها على 224.0.0.251، فتعمل الطابعات والتلفزيونات بدون خادم DNS.',
 ['Browse for services','البحث عن الخدمات','The laptop asks the whole LAN who offers _airplay._tcp.local.','اللابتوب يسأل الشبكة كلها عن خدمة العرض.',
  'pc>stb|MDNS|Query PTR _airplay._tcp.local (to 224.0.0.251)|80','pc>ph|MDNS|Same multicast query|80'],
 ['Devices answer','الأجهزة ترد','The TV box answers with PTR, SRV (host and port), TXT (options) and its A record.','جهاز التلفزيون يرد بسجلات PTR و SRV و TXT و A.',
  'stb>pc|MDNS|PTR LivingRoom._airplay._tcp.local, SRV :7000, A 192.168.1.30|320'],
 ['Across VLANs','بين الشبكات','mDNS is link-local, so it stops at the router. A reflector or repeater (RouterOS 7.16+) forwards it between VLANs.','mDNS محلي فيتوقف عند الراوتر، ويحتاج مكرراً لتمريره بين الشبكات.']);

window.HK_CATS.splice(4, 0, {id:'ha', en:'Redundancy', ar:'الاحتياط'});
})();
