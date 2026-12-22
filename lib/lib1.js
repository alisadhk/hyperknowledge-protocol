/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol library, part 1: link layer, switching, wireless, WAN, internet layer.
// E(id, category, short name, full name, OSI layers, ports / numbers, standard, English, Arabic, variants [[name, EN, AR]], animated lesson id)
window.HK_LIB = window.HK_LIB || [];
window.HK_E = window.HK_E || ((id, c, n, f, L, p, std, en, ar, v, les) => window.HK_LIB.push({id, c, n, f, L, p, std, en, ar, v: v || [], les}));
{
const E = window.HK_E;

/* ── Link layer & Ethernet ── */
E('ethernet','link','Ethernet','IEEE 802.3 Ethernet',[1,2],'EtherType field','IEEE 802.3',
 'The wired LAN standard. Frames carry destination and source MAC addresses, a type or length field, the payload and a CRC; speeds run from 10 Mb/s to 800 Gb/s over copper and fibre.',
 'معيار الشبكات السلكية. الإطار يحمل عنوان MAC للوجهة والمصدر وحقل النوع والبيانات وفحص CRC، والسرعات من 10 ميغابت إلى 800 غيغابت على النحاس والفايبر.',
 [['Ethernet II (DIX)','Type field above 0x0600 names the payload, e.g. 0x0800 IPv4. Used by almost all IP traffic.','حقل النوع يحدد المحتوى مثل 0x0800 لـ IPv4، وتستخدمه أغلب حركة IP.'],
  ['IEEE 802.3 + LLC (802.2)','Length field plus an LLC header with DSAP/SSAP; carries STP BPDUs and older protocols.','حقل طول مع ترويسة LLC، وتحمل رسائل STP والبروتوكولات القديمة.'],
  ['802.3 SNAP','LLC extension with an OUI and type; used by CDP and VTP.','امتداد LLC مع OUI ونوع، وتستخدمه CDP و VTP.'],
  ['Fast / Gigabit / 10G / 25G / 40G / 100G / 400G','Successive speed generations: 802.3u, 802.3ab/z, 802.3ae, 802.3by, 802.3ba, 802.3bs.','أجيال السرعة المتتالية من 100 ميغابت إلى 400 غيغابت.'],
  ['Jumbo frames','Non-standard MTU up to about 9000 bytes for storage and data-centre links.','إطارات بحجم حتى 9000 بايت تقريباً لروابط التخزين ومراكز البيانات.']],'ethernet');
E('arp','link','ARP','Address Resolution Protocol',[2,3],'EtherType 0x0806','RFC 826',
 'Finds the MAC address for an IPv4 address on the local segment with a broadcast request and a unicast reply.',
 'يجد عنوان MAC لعنوان IPv4 في الشبكة المحلية بطلب بث ورد مباشر.',
 [['Gratuitous ARP','A host announces its own IP-to-MAC mapping; used after failover and to detect duplicate IPs.','الجهاز يعلن ربط عنوانه بنفسه، ويستخدم بعد التحول للاحتياطي ولكشف العناوين المكررة.'],
  ['Proxy ARP','A router answers ARP on behalf of hosts in another network.','الراوتر يرد على ARP نيابة عن أجهزة في شبكة أخرى.'],
  ['RARP','Reverse ARP: a diskless host asks for its IP from its MAC. Replaced by BOOTP and DHCP.','ARP العكسي: جهاز يسأل عن عنوانه من MAC. حل محله BOOTP و DHCP.'],
  ['InARP','Inverse ARP finds the IP behind a Frame Relay DLCI.','يجد عنوان IP خلف قناة Frame Relay.'],
  ['ARP spoofing / DAI','Forged replies poison caches; Dynamic ARP Inspection checks replies against DHCP snooping.','الردود المزيفة تسمم الذاكرة، وميزة DAI تفحص الردود مقابل جدول DHCP snooping.']],'arp');
E('pppoe','wan','PPPoE','PPP over Ethernet',[2],'EtherType 0x8863 / 0x8864','RFC 2516',
 'Runs a PPP session over Ethernet so an ISP can authenticate each subscriber and assign an address. Discovery uses PADI, PADO, PADR and PADS.',
 'يشغل جلسة PPP فوق الإيثرنت ليتحقق المزود من كل مشترك ويعطيه عنواناً. الاكتشاف يمر بـ PADI و PADO و PADR و PADS.',
 [['Discovery stage','PADI, PADO, PADR, PADS and PADT to tear down.','رسائل الاكتشاف وإنهاء الجلسة بـ PADT.'],['Session stage','PPP LCP, authentication (PAP/CHAP/MS-CHAPv2) and IPCP/IPv6CP.','LCP والمصادقة و IPCP.']],'pppoe');
E('macsec','link','MACsec','IEEE 802.1AE MAC Security',[2],'EtherType 0x88E5','IEEE 802.1AE / 802.1X-2010 (MKA)',
 'Encrypts and authenticates every Ethernet frame hop by hop between two directly connected devices, with keys agreed by the MKA protocol.',
 'يشفر ويوثق كل إطار إيثرنت بين جهازين متصلين مباشرة، والمفاتيح يتفق عليها بروتوكول MKA.',
 [['MKA','MACsec Key Agreement, carried in EAPOL, elects a key server and distributes SAKs.','بروتوكول الاتفاق على المفاتيح عبر EAPOL.'],['GCM-AES-128 / 256 / XPN','Cipher suites; XPN extends packet numbers for high-speed links.','حزم التشفير، و XPN يوسع أرقام الحزم للروابط السريعة.']]);
E('pause','link','Ethernet flow control','802.3x PAUSE and 802.1Qbb PFC',[2],'EtherType 0x8808','IEEE 802.3x / 802.1Qbb',
 'Lets a congested port ask its neighbour to stop sending for a short time. Priority Flow Control does it per traffic class for lossless storage traffic.',
 'يسمح للمنفذ المزدحم بطلب إيقاف الإرسال لفترة قصيرة. و PFC يفعلها لكل فئة حركة لتخزين بلا فقدان.',
 [['802.3x PAUSE','Stops all traffic on the link.','يوقف كل الحركة على الرابط.'],['802.1Qbb PFC','Pauses one of eight priorities; part of Data Center Bridging with ETS (802.1Qaz) and DCBX.','يوقف أولوية واحدة من ثمانية، وهو جزء من DCB.']]);
E('eee','link','EEE','Energy-Efficient Ethernet',[1],'n/a','IEEE 802.3az',
 'Puts idle Ethernet links into a low-power state between packets and wakes them in microseconds.',
 'يضع روابط الإيثرنت الخاملة في وضع توفير الطاقة بين الحزم ويوقظها خلال ميكروثوانٍ.');
E('poe','link','PoE','Power over Ethernet',[1],'n/a','IEEE 802.3af / at / bt',
 'Sends DC power over the Ethernet cable to cameras, access points and phones; LLDP-MED can negotiate the exact power.',
 'يرسل الطاقة عبر كيبل الإيثرنت للكاميرات ونقاط الوصول والهواتف، ويمكن التفاوض على القدرة عبر LLDP-MED.',
 [['802.3af (PoE)','Up to 15.4 W at the port.','حتى 15.4 واط.'],['802.3at (PoE+)','Up to 30 W.','حتى 30 واط.'],['802.3bt Type 3 / 4','Up to 60 W and 90 W over four pairs.','حتى 60 و 90 واط على أربعة أزواج.'],['Passive PoE','Non-standard fixed 24 V or 48 V, common on MikroTik and Ubiquiti gear.','غير قياسي بجهد ثابت، شائع في أجهزة MikroTik و Ubiquiti.']]);
E('oam','link','Ethernet OAM','Link and service OAM',[2],'EtherType 0x8809 / 0x8902','IEEE 802.3ah, 802.1ag, ITU-T Y.1731',
 'Operations and maintenance tools for carrier Ethernet: link monitoring, loopback, continuity checks and delay or loss measurement.',
 'أدوات التشغيل والصيانة لإيثرنت المشغلين: مراقبة الرابط والحلقة الراجعة وفحص الاستمرارية وقياس التأخير والفقدان.',
 [['802.3ah EFM OAM','Single-link monitoring and remote loopback.','مراقبة رابط واحد والحلقة الراجعة.'],['802.1ag CFM','End-to-end continuity check, loopback and linktrace across a service.','فحص الاستمرارية والتتبع عبر الخدمة.'],['Y.1731','Adds frame delay, delay variation and loss measurement.','يضيف قياس التأخير والتذبذب والفقدان.']]);

/* ── Switching, VLANs & loop prevention ── */
E('vlan','bridge','802.1Q VLAN','Virtual LAN tagging',[2],'TPID 0x8100','IEEE 802.1Q',
 'Splits one switch into separate broadcast domains. A 4-byte tag carries a 12-bit VLAN ID (1-4094) and a 3-bit priority (PCP).',
 'يقسم السويج إلى مجالات بث منفصلة. وسم من 4 بايت يحمل رقم VLAN من 1 إلى 4094 وأولوية من 3 بت.',
 [['Access port','Carries one VLAN untagged to an end device.','يحمل VLAN واحدة بدون وسم للجهاز النهائي.'],['Trunk port','Carries many VLANs tagged between switches and routers.','يحمل عدة شبكات موسومة بين السويجات والراوترات.'],['Native VLAN','The VLAN sent untagged on a trunk; mismatches cause leaks.','الشبكة التي تمر بدون وسم على الـ Trunk، وعدم تطابقها يسبب تسرباً.'],['Voice VLAN','Separate tagged VLAN for IP phones, often signalled by CDP or LLDP-MED.','شبكة خاصة لهواتف IP.'],['802.1p (PCP)','Class of service bits inside the tag for QoS.','بتات الأولوية داخل الوسم لجودة الخدمة.'],['Private VLAN','Isolated and community ports inside one primary VLAN.','منافذ معزولة ومجتمعية داخل شبكة رئيسية.']],'vlan');
E('qinq','bridge','Q-in-Q','802.1ad provider bridging (stacked VLANs)',[2],'S-TPID 0x88A8 (or 0x8100 / 0x9100)','IEEE 802.1ad',
 'A service provider adds its own outer S-tag in front of the customer C-tag, so many customers can reuse the same VLAN numbers across one metro network.',
 'مزود الخدمة يضيف وسماً خارجياً S-tag أمام وسم الزبون C-tag، فيستطيع زبائن كثيرون استخدام نفس أرقام الـ VLAN عبر شبكة واحدة.',
 [['S-tag / C-tag','Service tag (outer, 0x88A8) and customer tag (inner, 0x8100).','وسم الخدمة الخارجي ووسم الزبون الداخلي.'],['Selective Q-in-Q','Different customer VLANs mapped to different S-VLANs.','ربط شبكات زبون مختلفة بشبكات خدمة مختلفة.'],['L2PT','Layer 2 protocol tunnelling carries the customer\'s STP, CDP and LLDP through the provider.','نفق بروتوكولات الطبقة الثانية للزبون عبر شبكة المزود.'],['MTU','Each extra tag adds 4 bytes, so provider links need at least 1504 or 1508 bytes.','كل وسم يضيف 4 بايت فيجب رفع MTU.']],'qinq');
E('pbb','bridge','PBB (MAC-in-MAC)','Provider Backbone Bridges',[2],'EtherType 0x88E7','IEEE 802.1ah',
 'Wraps the whole customer frame in a new Ethernet header with backbone MAC addresses and a 24-bit service ID, so core switches never learn customer MACs.',
 'يغلف إطار الزبون كاملاً بترويسة إيثرنت جديدة بعناوين MAC للشبكة الأساسية ومعرف خدمة 24 بت، فلا تتعلم سويجات القلب عناوين الزبائن.',
 [['B-tag / I-tag','Backbone VLAN tag plus 24-bit I-SID service instance.','وسم الشبكة الأساسية ومعرف الخدمة.'],['PBB-TE','Traffic-engineered paths without STP (802.1Qay).','مسارات هندسية بدون STP.']]);
E('stp','bridge','STP','Spanning Tree Protocol',[2],'LLC DSAP 0x42, MAC 01:80:C2:00:00:00','IEEE 802.1D-1998',
 'Prevents Layer 2 loops by electing a root bridge and blocking redundant ports. Classic STP takes 30 to 50 seconds to converge.',
 'يمنع الحلقات في الطبقة الثانية بانتخاب جسر جذر وإغلاق المنافذ الزائدة. STP الكلاسيكي يحتاج 30 إلى 50 ثانية للتقارب.',
 [['Port states','Blocking, listening, learning, forwarding, disabled.','حالات المنافذ: إغلاق، استماع، تعلم، تمرير، معطل.'],['Port roles','Root port, designated port, non-designated (blocked).','أدوار المنافذ: جذر، معيّن، مغلق.'],['Timers','Hello 2 s, forward delay 15 s, max age 20 s.','المؤقتات: Hello ثانيتان، تأخير 15، العمر الأقصى 20.'],['Configuration and TCN BPDUs','Topology Change Notifications flush MAC tables faster.','رسائل تغيير البنية تفرغ جداول MAC أسرع.']],'stp');
E('rstp','bridge','RSTP','Rapid Spanning Tree',[2],'BPDU version 2','IEEE 802.1w (now 802.1D-2004)',
 'Rewrites STP with a proposal and agreement handshake so links recover in under a second. Adds alternate and backup port roles and edge ports.',
 'يعيد كتابة STP بمصافحة اقتراح وموافقة فتتعافى الروابط خلال أقل من ثانية، ويضيف أدوار Alternate و Backup والمنافذ الطرفية.',
 [['Edge port','Like PortFast: goes forwarding immediately for end hosts.','مثل PortFast: يمرر فوراً للأجهزة النهائية.'],['Alternate / backup ports','Pre-computed replacements for root and designated ports.','بدائل محسوبة مسبقاً لمنفذ الجذر والمنفذ المعين.'],['Proposal / agreement','Point-to-point sync replaces timer waits.','مزامنة نقطة لنقطة بدل انتظار المؤقتات.']]);
E('mstp','bridge','MSTP','Multiple Spanning Tree',[2],'BPDU version 3','IEEE 802.1s (now 802.1Q)',
 'Maps groups of VLANs onto a few spanning-tree instances, so different VLANs can use different links without running one tree per VLAN.',
 'يربط مجموعات من الـ VLAN بعدد قليل من نسخ الشجرة، فتستخدم الشبكات المختلفة روابط مختلفة بدون شجرة لكل VLAN.',
 [['MST region','Switches with the same name, revision and VLAN-to-instance map.','سويجات بنفس الاسم والمراجعة وخريطة الربط.'],['IST / CIST','Instance 0 runs between regions and with RSTP or STP neighbours.','النسخة 0 تعمل بين المناطق ومع جيران RSTP.'],['MSTI','Instances 1-64, each with its own root and port roles.','نسخ من 1 إلى 64 لكل منها جذر وأدوار.']],'mstp');
E('pvst','bridge','PVST+ / Rapid-PVST+','Per-VLAN Spanning Tree (Cisco)',[2],'MAC 01:00:0C:CC:CC:CD, SNAP','Cisco proprietary',
 'Cisco runs a separate spanning tree for every VLAN, so each VLAN can have its own root and load can be split across uplinks. Rapid-PVST+ is the RSTP version.',
 'سيسكو تشغل شجرة منفصلة لكل VLAN، فلكل شبكة جذرها وتتوزع الحمولة على الروابط. و Rapid-PVST+ هي نسخة RSTP منها.',
 [['PVST','Original, ISL trunks only.','الأصلي، فقط مع ISL.'],['PVST+','802.1Q trunks; interoperates with CST on VLAN 1.','على 802.1Q ويتوافق مع الشجرة المشتركة على VLAN 1.'],['Rapid-PVST+','RSTP per VLAN; the default on modern Catalyst switches.','RSTP لكل VLAN، الافتراضي في سويجات Catalyst الحديثة.'],['Guards','PortFast, BPDU Guard, Root Guard, Loop Guard, BPDU Filter.','ميزات الحماية.']],'pvst');
E('lacp','bridge','LACP','Link Aggregation Control Protocol',[2],'Slow Protocols 0x8809, MAC 01:80:C2:00:00:02','IEEE 802.1AX (was 802.3ad)',
 'Bundles several physical links into one logical link (bond, port-channel, EtherChannel) for more bandwidth and redundancy, and checks both ends agree.',
 'يجمع عدة روابط فيزيائية في رابط منطقي واحد لسرعة أكبر واحتياط، ويتأكد أن الطرفين متفقان.',
 [['Active / passive','Active ports send LACPDUs; passive ports only answer.','المنافذ النشطة ترسل والسلبية ترد فقط.'],['Fast / slow rate','LACPDUs every 1 s or 30 s.','كل ثانية أو كل 30 ثانية.'],['Hash policies','Layer 2, layer 2+3 or layer 3+4 decide which link a flow uses.','سياسة توزيع التدفقات على الروابط.'],['MLAG / vPC / MC-LAG','One bundle split across two chassis.','حزمة واحدة موزعة على جهازين.']],'lacp');
E('pagp','bridge','PAgP','Port Aggregation Protocol (Cisco)',[2],'SNAP 0x0104','Cisco proprietary',
 'Cisco\'s own EtherChannel negotiation, with desirable and auto modes. LACP is preferred today.',
 'تفاوض EtherChannel الخاص بسيسكو بوضعي desirable و auto، و LACP هو المفضل اليوم.');
E('gvrp','bridge','GVRP / MVRP','VLAN registration protocols',[2],'MAC 01:80:C2:00:00:21','IEEE 802.1Q (MRP)',
 'Lets switches advertise and learn which VLANs are needed on each trunk, instead of configuring them by hand.',
 'يسمح للسويجات بالإعلان عن الشبكات المطلوبة على كل Trunk بدل إعدادها يدوياً.',
 [['GVRP','Older GARP-based version.','النسخة القديمة.'],['MVRP','Multiple Registration Protocol version, more efficient.','النسخة الأحدث والأكفأ.']]);
E('trill','bridge','TRILL / SPB','Shortest-path bridging',[2],'EtherType 0x22F3 (TRILL)','RFC 6325 / IEEE 802.1aq',
 'Replace spanning tree in large fabrics by running IS-IS between switches so every link can carry traffic on shortest paths.',
 'تستبدل الشجرة الممتدة في الشبكات الكبيرة بتشغيل IS-IS بين السويجات فتعمل كل الروابط على أقصر طريق.',
 [['TRILL','IETF design with RBridges and a hop count.','تصميم IETF.'],['SPB (SPBM / SPBV)','IEEE design; SPBM uses MAC-in-MAC.','تصميم IEEE.'],['FabricPath','Cisco\'s TRILL-like fabric.','نسيج سيسكو المشابه.']]);
E('dot1x','aaa','802.1X','Port-based network access control',[2],'EAPOL EtherType 0x888E','IEEE 802.1X',
 'A switch port or Wi-Fi network stays closed until the device authenticates. The switch relays EAP between the device and a RADIUS server.',
 'منفذ السويج أو شبكة Wi-Fi يبقى مغلقاً حتى يصادق الجهاز. السويج يمرر رسائل EAP بين الجهاز وخادم RADIUS.',
 [['Supplicant / authenticator / server','Client, switch or AP, and RADIUS server.','العميل والسويج والخادم.'],['MAB','MAC Authentication Bypass for printers and cameras that cannot do 802.1X.','المصادقة بعنوان MAC للأجهزة التي لا تدعم 802.1X.'],['Dynamic VLAN / dACL','RADIUS returns a VLAN or access list for the port.','RADIUS يحدد VLAN أو قائمة صلاحيات للمنفذ.'],['Multi-auth / multi-domain','Several devices or a phone plus PC per port.','عدة أجهزة على المنفذ.']],'dot1x');

/* ── Wireless & personal-area ── */
E('wifi','wifi','Wi-Fi (802.11)','IEEE 802.11 wireless LAN',[1,2],'2.4 / 5 / 6 GHz','IEEE 802.11',
 'Wireless LAN family. Stations find access points with beacons and probes, authenticate, associate, then exchange encrypted data frames.',
 'عائلة الشبكات اللاسلكية. الأجهزة تجد نقاط الوصول بالإشارات والبحث ثم تصادق وترتبط وتتبادل إطارات مشفرة.',
 [['802.11b / a / g','11 Mb/s 2.4 GHz, 54 Mb/s 5 GHz, 54 Mb/s 2.4 GHz.','الأجيال الأولى.'],['Wi-Fi 4 (802.11n)','MIMO, 40 MHz channels, up to 600 Mb/s.','تقنية MIMO حتى 600 ميغابت.'],['Wi-Fi 5 (802.11ac)','5 GHz, 80/160 MHz, MU-MIMO downlink.','5 غيغاهيرتز وقنوات عريضة.'],['Wi-Fi 6 / 6E (802.11ax)','OFDMA, uplink MU-MIMO, target wake time, 6 GHz in 6E.','تقنية OFDMA ونطاق 6 غيغاهيرتز.'],['Wi-Fi 7 (802.11be)','320 MHz channels, 4096-QAM, multi-link operation.','قنوات 320 ميغاهيرتز وتشغيل متعدد الروابط.'],['802.11r / k / v','Fast roaming, neighbour reports and BSS transition management.','التنقل السريع وتقارير الجيران.'],['802.11s','Wireless mesh.','الشبكة الشبكية اللاسلكية.'],['802.11w (PMF)','Protected management frames.','حماية إطارات الإدارة.']],'wifi');
E('wpa','wifi','WPA / WPA2 / WPA3','Wi-Fi Protected Access',[2],'EAPOL 0x888E','IEEE 802.11i, Wi-Fi Alliance',
 'Wi-Fi security generations. Personal mode uses a shared passphrase; Enterprise mode uses 802.1X with a RADIUS server.',
 'أجيال أمان Wi-Fi. الوضع الشخصي يستخدم كلمة سر مشتركة، ووضع المؤسسات يستخدم 802.1X مع خادم RADIUS.',
 [['WEP','Broken RC4-based original; never use.','الأصلي المكسور، لا يُستخدم.'],['WPA (TKIP)','Interim fix, deprecated.','حل مؤقت متروك.'],['WPA2 (CCMP/AES)','4-way handshake with PSK or 802.1X.','المصافحة الرباعية مع AES.'],['WPA3-Personal (SAE)','Dragonfly handshake resists offline guessing.','مصافحة SAE تقاوم التخمين.'],['WPA3-Enterprise 192-bit','Suite B ciphers for high-security networks.','تشفير 192 بت للمؤسسات الحساسة.'],['OWE (Enhanced Open)','Encrypts open hotspots without a password.','يشفر الشبكات المفتوحة بدون كلمة سر.'],['WPS','PIN/button setup; PIN mode is weak.','إعداد بالزر أو الرمز، ووضع الرمز ضعيف.']],'wpa3');
E('capwap','wifi','CAPWAP','Control and Provisioning of Wireless APs',[7],'UDP 5246 / 5247','RFC 5415',
 'Lets a wireless controller manage lightweight access points over a DTLS control channel and an optional data tunnel. MikroTik CAPsMAN uses a similar idea.',
 'يسمح لمتحكم لاسلكي بإدارة نقاط الوصول الخفيفة عبر قناة تحكم DTLS ونفق بيانات اختياري. CAPsMAN في MikroTik يعمل بفكرة مشابهة.',
 [['LWAPP','Cisco\'s predecessor.','السابق من سيسكو.'],['Local vs central switching','Data either breaks out at the AP or tunnels to the controller.','البيانات تخرج من النقطة أو تمر عبر المتحكم.']]);
E('bluetooth','wifi','Bluetooth','Bluetooth Classic and Low Energy',[1,2,7],'2.4 GHz ISM','Bluetooth SIG Core Specification',
 'Short-range wireless for headsets, wearables and sensors. Classic BR/EDR streams audio; Bluetooth Low Energy (BLE) sends small bursts on very little power.',
 'لاسلكي قصير المدى للسماعات والأجهزة القابلة للارتداء والحساسات. الكلاسيكي ينقل الصوت، و BLE يرسل دفعات صغيرة بطاقة قليلة جداً.',
 [['L2CAP / RFCOMM','Channel multiplexing and serial-port emulation.','تقسيم القنوات ومحاكاة المنفذ التسلسلي.'],['GATT / ATT','BLE services and characteristics.','خدمات وخصائص BLE.'],['A2DP / HFP','Audio streaming and hands-free profiles.','ملفات الصوت والمكالمات.'],['Mesh','Many-to-many BLE networks for lighting.','شبكة BLE للإضاءة.']]);
E('nfc','wifi','NFC','Near Field Communication',[1,2],'13.56 MHz','ISO/IEC 14443, 18092',
 'Contactless link of a few centimetres used for payments, access cards and pairing.',
 'اتصال بدون لمس لبضعة سنتيمترات للدفع وبطاقات الدخول والإقران.');
E('uwb','wifi','UWB','Ultra-wideband',[1],'3.1-10.6 GHz','IEEE 802.15.4z',
 'Very wide, low-power pulses that measure distance to within centimetres; used for digital car keys and item trackers.',
 'نبضات عريضة جداً بطاقة منخفضة تقيس المسافة بدقة سنتيمترات، وتستخدم لمفاتيح السيارات ومتتبعات الأغراض.');

/* ── WAN & access lines ── */
E('ppp','wan','PPP','Point-to-Point Protocol',[2],'HDLC-like framing','RFC 1661',
 'Carries IP over serial, DSL and dial links with link negotiation (LCP), optional authentication and per-protocol network control.',
 'ينقل IP على الروابط التسلسلية و DSL مع تفاوض الرابط والمصادقة الاختيارية والتحكم لكل بروتوكول شبكة.',
 [['LCP','Link options: MRU, magic number, auth method.','خيارات الرابط.'],['PAP','Plain-text username and password; weak.','اسم وكلمة سر بنص واضح، ضعيف.'],['CHAP / MS-CHAPv2','Challenge-response with a hash.','تحدٍ واستجابة بالتجزئة.'],['IPCP / IPv6CP','Assign addresses and DNS.','توزيع العناوين و DNS.'],['MLPPP','Bonds several PPP links.','يجمع عدة روابط PPP.']]);
E('hdlc','wan','HDLC','High-Level Data Link Control',[2],'Flag 0x7E','ISO 13239',
 'Bit-oriented framing for serial links. Cisco routers use a variant (cHDLC) by default on serial interfaces.',
 'تأطير للروابط التسلسلية، وسيسكو تستخدم نسخة خاصة افتراضياً.');
E('framerelay','wan','Frame Relay','Packet-switched WAN',[2],'DLCI','ITU-T Q.922 / ANSI T1.618',
 'Legacy carrier WAN that connected sites through virtual circuits identified by DLCIs, with LMI for status. Replaced by MPLS and Ethernet.',
 'شبكة واسعة قديمة تربط المواقع بدوائر افتراضية معرفة بـ DLCI. حلت محلها MPLS والإيثرنت.');
E('atm','wan','ATM','Asynchronous Transfer Mode',[2],'VPI / VCI','ITU-T I.361',
 'Fixed 53-byte cell switching used in early broadband and DSL backhaul; AAL5 carries IP.',
 'تبديل خلايا ثابتة الحجم 53 بايت استُخدم في الإنترنت العريض المبكر.');
E('sonet','wan','SONET / SDH','Synchronous optical networking',[1],'OC-n / STM-n','ANSI T1.105 / ITU-T G.707',
 'Time-division optical transport for carrier backbones, now largely replaced by OTN and Ethernet.',
 'نقل ضوئي بتقسيم الزمن لشبكات المشغلين، حل محله OTN والإيثرنت.',
 [['OTN (G.709)','Optical Transport Network wrapper with FEC.','الغلاف الضوئي الأحدث.']]);
E('dsl','wan','DSL','Digital subscriber line',[1],'Phone copper','ITU-T G.992 / G.993',
 'Broadband over telephone copper pairs.','إنترنت عريض على أسلاك الهاتف النحاسية.',
 [['ADSL / ADSL2+','Up to 24 Mb/s down.','حتى 24 ميغابت.'],['VDSL2','Up to about 100 Mb/s on short loops; vectoring cancels crosstalk.','حتى 100 ميغابت تقريباً.'],['G.fast','Hundreds of Mb/s over very short copper.','مئات الميغابت لمسافات قصيرة.']]);
E('pon','wan','PON (GPON / XGS-PON)','Passive optical networks',[1,2],'OMCI management','ITU-T G.984 / G.9807',
 'Fibre to the home: one OLT port feeds up to 64 or 128 homes through passive splitters, with time slots for upstream.',
 'الفايبر للمنازل: منفذ OLT واحد يخدم حتى 64 أو 128 منزلاً عبر مقسمات سلبية.',
 [['GPON','2.5 Gb/s down, 1.25 Gb/s up.','2.5 غيغابت تنزيل.'],['XGS-PON','10 Gb/s symmetric.','10 غيغابت متماثل.'],['EPON / 10G-EPON','IEEE Ethernet-native versions.','نسخ IEEE.'],['OMCI','Management channel from OLT to ONT.','قناة الإدارة بين OLT و ONT.']]);
E('docsis','wan','DOCSIS','Data over cable',[1,2],'Coax','CableLabs DOCSIS 3.0/3.1/4.0',
 'Internet over cable-TV coax between cable modems and the CMTS.','الإنترنت عبر كيبل التلفزيون المحوري بين المودم و CMTS.');
E('lte','wan','LTE / 5G NR (radio)','Cellular radio access',[1,2],'Licensed spectrum','3GPP',
 'Mobile radio links between phones and base stations (eNodeB, gNodeB); the core network behind them is covered under telecom.',
 'روابط الراديو الخلوية بين الهواتف والمحطات، والشبكة الأساسية خلفها موجودة في قسم الاتصالات.',
 [['PDCP / RLC / MAC / PHY','Radio protocol stack layers.','طبقات بروتوكول الراديو.'],['RRC','Radio resource control signalling.','إشارات التحكم بالموارد.']]);

/* ── Internet layer ── */
E('ipv4','net','IPv4','Internet Protocol version 4',[3],'EtherType 0x0800','RFC 791',
 'The 32-bit addressed packet layer of the internet. Each router forwards by longest prefix match and lowers the TTL.',
 'طبقة الحزم بعناوين 32 بت. كل راوتر يوجه حسب أطول بادئة مطابقة وينقص TTL.',
 [['CIDR / subnetting','Prefix lengths replace classes A, B, C.','أطوال البادئة بدل الفئات.'],['Private ranges (RFC 1918)','10/8, 172.16/12, 192.168/16.','النطاقات الخاصة.'],['CGNAT space (RFC 6598)','100.64.0.0/10 for carrier NAT.','نطاق NAT المشغلين.'],['Fragmentation','Routers split packets larger than the MTU unless DF is set.','التجزئة عند تجاوز MTU.'],['DSCP / ECN','Type-of-service byte for QoS and congestion marks.','بايت الخدمة لجودة الخدمة.']],'ip');
E('ipv6','net','IPv6','Internet Protocol version 6',[3],'EtherType 0x86DD','RFC 8200',
 '128-bit addresses, a simpler fixed header with extension headers, no broadcast, and neighbour discovery over ICMPv6.',
 'عناوين 128 بت وترويسة ثابتة أبسط مع ترويسات إضافية، بلا بث، واكتشاف الجيران عبر ICMPv6.',
 [['Address types','Global unicast 2000::/3, link-local fe80::/10, unique local fc00::/7, multicast ff00::/8.','أنواع العناوين.'],['SLAAC','Hosts build addresses from router advertisements.','الأجهزة تبني عناوينها من إعلانات الراوتر.'],['Extension headers','Hop-by-hop, routing (SRH), fragment, AH, ESP.','الترويسات الإضافية.'],['Privacy addresses (RFC 8981)','Random temporary interface IDs.','معرفات مؤقتة عشوائية.']],'ipv6');
E('icmp','net','ICMP','Internet Control Message Protocol',[3],'IP protocol 1','RFC 792',
 'Error and diagnostic messages for IPv4: echo for ping, time exceeded for traceroute, destination unreachable and more.',
 'رسائل الأخطاء والتشخيص في IPv4: Echo للـ Ping و Time Exceeded للتتبع و Unreachable وغيرها.',
 [['Type 0 / 8','Echo reply and request (ping).','رد وطلب الـ Ping.'],['Type 3','Destination unreachable; code 4 "fragmentation needed" drives Path MTU Discovery.','الوجهة غير قابلة للوصول، والرمز 4 يدعم اكتشاف MTU.'],['Type 5','Redirect to a better gateway.','إعادة التوجيه لبوابة أفضل.'],['Type 11','Time exceeded (traceroute).','انتهاء TTL.']],'icmp');
E('icmpv6','net','ICMPv6 / NDP','ICMP for IPv6 and Neighbor Discovery',[3],'IPv6 next header 58','RFC 4443, 4861',
 'Errors, ping and the whole neighbour-discovery system for IPv6, replacing ARP and router discovery.',
 'الأخطاء والـ Ping ونظام اكتشاف الجيران كاملاً في IPv6 بدل ARP.',
 [['RS / RA (133/134)','Router solicitation and advertisement.','طلب وإعلان الراوتر.'],['NS / NA (135/136)','Neighbor solicitation and advertisement, also DAD.','طلب وإعلان الجار.'],['Redirect (137)','Better next hop.','قفزة أفضل.'],['MLD','Multicast Listener Discovery, the IPv6 IGMP.','اكتشاف مستمعي البث المتعدد.'],['SEND / RA Guard','Protections against rogue RAs.','حماية من الإعلانات المزيفة.']],'ipv6');
E('igmp','net','IGMP / MLD','Multicast group membership',[3],'IP protocol 2','RFC 3376 (v3), RFC 3810 (MLDv2)',
 'Hosts tell their local router which multicast groups they want; switches use IGMP snooping to send streams only where needed.',
 'الأجهزة تخبر الراوتر بمجموعات البث المتعدد التي تريدها، والسويجات تستخدم IGMP snooping لإرسال البث فقط حيث يلزم.',
 [['IGMPv1 / v2 / v3','v2 adds leave messages, v3 adds source filtering (SSM).','v2 يضيف المغادرة و v3 يضيف اختيار المصدر.'],['IGMP snooping / proxy','Switch and router helpers.','مساعدات السويج والراوتر.'],['MLDv1 / v2','IPv6 equivalents.','المكافئ في IPv6.']],'igmp');
E('nat','net','NAT','Network Address Translation',[3,4],'n/a','RFC 3022, 4787',
 'Rewrites addresses and ports at a router so private networks can share public addresses or so services can be published.',
 'يعيد كتابة العناوين والمنافذ في الراوتر لتشارك الشبكات الخاصة العناوين العامة أو لنشر الخدمات.',
 [['Source NAT / masquerade / PAT','Many inside hosts share one public IP by port.','عدة أجهزة تشترك بعنوان واحد بالمنافذ.'],['Destination NAT / port forwarding','Publish an inside server on a public port.','نشر خادم داخلي على منفذ عام.'],['Static 1:1 NAT','Fixed mapping of one address to another.','ربط ثابت.'],['CGNAT / NAT444','Carrier-grade NAT for many subscribers.','NAT المشغلين.'],['NAT64 / DNS64','IPv6-only clients reach IPv4 servers.','أجهزة IPv6 تصل لخوادم IPv4.'],['Hairpin NAT','Inside clients reach the public address of an inside server.','الوصول للخادم الداخلي بعنوانه العام من الداخل.'],['NAT types','Full cone, restricted, port-restricted, symmetric; matters for games and VoIP.','أنواع NAT وتأثيرها على الألعاب والاتصال.']],'nat');
E('ipsec-ah','net','IPsec AH / ESP','IPsec packet protocols',[3],'IP protocol 51 (AH), 50 (ESP)','RFC 4302, 4303',
 'ESP encrypts and authenticates IP payloads; AH only authenticates and breaks with NAT. Keys come from IKE.',
 'ESP يشفر ويوثق محتوى IP، و AH يوثق فقط ولا يعمل مع NAT. المفاتيح من IKE.',
 [['Transport mode','Protects the payload between two hosts.','يحمي المحتوى بين جهازين.'],['Tunnel mode','Wraps the whole packet between gateways.','يغلف الحزمة كاملة بين البوابات.'],['NAT-T','ESP inside UDP 4500.','ESP داخل UDP 4500.']],'ipsec');
E('pmtud','net','PMTUD / PLPMTUD','Path MTU discovery',[3,4],'ICMP type 3 code 4 / ICMPv6 type 2','RFC 1191, 8201, 8899',
 'Finds the largest packet that fits the whole path so senders avoid fragmentation. Blocked ICMP causes "black holes"; MSS clamping is the common fix.',
 'يجد أكبر حزمة تمر عبر الطريق كله لتجنب التجزئة. حجب ICMP يسبب الثقوب السوداء، والحل الشائع ضبط MSS.');
}
