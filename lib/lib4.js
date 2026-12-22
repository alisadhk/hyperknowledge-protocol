/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol library, part 4: management, remote access, industrial and IoT, telecom, discovery, vendor protocols.
{
const E = window.HK_E;

/* ── Network management & monitoring ── */
E('snmp','mgmt','SNMP','Simple Network Management Protocol',[7],'UDP 161 / 162','RFC 3411-3418',
 'Monitoring systems read counters and status from devices by OID, and devices send traps when something happens. Zabbix, PRTG and LibreNMS all use it.',
 'أنظمة المراقبة تقرأ العدادات والحالة من الأجهزة حسب OID، والأجهزة ترسل تنبيهات عند حدوث شيء. يستخدمه Zabbix و PRTG و LibreNMS.',
 [['SNMPv1','Community strings, 32-bit counters.','نص مجتمع وعدادات 32 بت.'],['SNMPv2c','GetBulk, 64-bit counters, informs; still community-based.','عدادات 64 بت.'],['SNMPv3','User-based security: authentication (SHA) and privacy (AES).','أمان بالمستخدمين وتشفير.'],['MIB / OID','Tree of managed objects, e.g. IF-MIB, HOST-RESOURCES-MIB, MIKROTIK-MIB.','شجرة الكائنات.'],['Traps / informs','Unsolicited notifications to port 162.','التنبيهات.']],'snmp');
E('syslog','mgmt','Syslog','Syslog',[7],'UDP 514, TCP 6514 (TLS)','RFC 5424, 5425',
 'Sends log messages with facility and severity (0 emergency to 7 debug) to a central collector.',
 'يرسل رسائل السجل مع المصدر ودرجة الخطورة إلى خادم مركزي.',
 [['RFC 3164 (BSD)','Older free-form format.','الصيغة القديمة.'],['RFC 5424','Structured data and precise timestamps.','بيانات منظمة.'],['Syslog over TLS','Reliable and encrypted.','موثوق ومشفر.']],'syslog');
E('netflow','mgmt','NetFlow / IPFIX / sFlow','Flow telemetry',[7],'UDP 2055 / 4739 / 6343','RFC 3954, 7011, sFlow.org',
 'Routers summarise traffic into flow records (who talked to whom, how much) and export them to a collector for usage reports and security analysis. MikroTik calls it Traffic Flow.',
 'الراوترات تلخص الحركة في سجلات تدفق (من كلم من وكم) وتصدرها لخادم للتقارير والتحليل الأمني. MikroTik تسميها Traffic Flow.',
 [['NetFlow v5','Fixed IPv4 record.','سجل ثابت لـ IPv4.'],['NetFlow v9','Template-based, IPv6 and MPLS.','بالقوالب.'],['IPFIX','IETF standard based on v9.','المعيار المفتوح.'],['sFlow','Packet sampling plus counters.','أخذ عينات من الحزم.'],['J-Flow / NetStream','Vendor names.','أسماء الموردين.']],'netflow');
E('netconf','mgmt','NETCONF / RESTCONF / YANG','Model-driven configuration',[7],'TCP 830 (SSH) / HTTPS','RFC 6241, 8040, 7950',
 'Structured configuration APIs: YANG models describe the data, NETCONF edits it over SSH with transactions, RESTCONF exposes it over HTTPS.',
 'واجهات إعداد منظمة: نماذج YANG تصف البيانات و NETCONF يعدلها عبر SSH بمعاملات و RESTCONF يعرضها عبر HTTPS.',
 [['Datastores','Running, candidate, startup; commit and rollback.','مخازن الإعداد.']]);
E('gnmi','mgmt','gNMI / streaming telemetry','gRPC Network Management Interface',[7],'gRPC (TCP 9339)','OpenConfig',
 'Devices push counters every few seconds to a collector instead of being polled; uses OpenConfig YANG paths.',
 'الأجهزة تدفع العدادات كل بضع ثوانٍ لخادم التجميع بدل الاستعلام.');
E('lldp','discovery','LLDP','Link Layer Discovery Protocol',[2],'EtherType 0x88CC, MAC 01:80:C2:00:00:0E','IEEE 802.1AB',
 'Each device tells its direct neighbour its name, port, management address and capabilities, which builds topology maps automatically.',
 'كل جهاز يخبر جاره المباشر باسمه ومنفذه وعنوان إدارته وقدراته، فتُبنى خرائط الشبكة تلقائياً.',
 [['TLVs','Chassis ID, port ID, TTL, system name, management address.','الحقول.'],['LLDP-MED','Voice VLAN, PoE power, location for IP phones.','امتداد للهواتف والطاقة.']],'lldp');
E('cdp','vendor','CDP','Cisco Discovery Protocol',[2],'SNAP 0x2000, MAC 01:00:0C:CC:CC:CC','Cisco proprietary',
 'Cisco\'s neighbour discovery: device ID, platform, IOS version, port, native VLAN and voice VLAN. "show cdp neighbors detail" is a classic troubleshooting command.',
 'اكتشاف الجيران في سيسكو: اسم الجهاز والمنصة والإصدار والمنفذ و VLAN. الأمر show cdp neighbors detail أداة تشخيص كلاسيكية.',[],'lldp');
E('icmpdiag','mgmt','Diagnostics','ping, traceroute, MTR, TWAMP',[3,4],'ICMP / UDP / TCP','RFC 792, 5357',
 'Tools built on ICMP and UDP to test reachability, path and quality. TWAMP and Y.1731 measure delay and loss precisely between devices.',
 'أدوات مبنية على ICMP و UDP لفحص الوصول والطريق والجودة. TWAMP يقيس التأخير والفقدان بدقة.',
 [['traceroute','UDP probes (Unix) or ICMP (Windows tracert).','بحزم UDP أو ICMP.'],['MTR','Continuous traceroute with per-hop loss.','تتبع مستمر.'],['Bandwidth tests','iperf3 and MikroTik Bandwidth Test.','اختبار السرعة.']],'icmp');
E('ipmi','mgmt','IPMI / Redfish','Out-of-band server management',[7],'UDP 623 / HTTPS','DMTF Redfish, Intel IPMI 2.0',
 'Talk to a server\'s baseboard management controller (iDRAC, iLO) to power-cycle it, watch sensors or open a remote console, even when the OS is down.',
 'التحكم بمتحكم إدارة الخادم مثل iDRAC و iLO لإعادة التشغيل ومراقبة الحساسات والطرفية حتى لو كان النظام متوقفاً.',
 [['Redfish','Modern REST/JSON replacement for IPMI.','البديل الحديث.']]);
E('zabbix','mgmt','Zabbix agent protocol','Zabbix',[7],'TCP 10050 / 10051','Zabbix SIA',
 'Zabbix server polls agents on 10050 (passive) or agents push to 10051 (active) with a simple header plus JSON.',
 'خادم Zabbix يستعلم من الوكلاء على 10050 أو الوكلاء يرسلون إلى 10051.');

/* ── Remote access ── */
E('telnet','remote','Telnet','Telnet',[7],'TCP 23','RFC 854',
 'Unencrypted remote terminal; passwords cross the wire in clear text. Replaced by SSH.',
 'طرفية بعيدة بدون تشفير، كلمات السر تمر بنص واضح. حل محلها SSH.');
E('rdp','remote','RDP','Remote Desktop Protocol',[7],'TCP/UDP 3389','Microsoft MS-RDPBCGR',
 'Windows remote desktop with graphics, audio and device redirection; must be protected with NLA, a VPN or a gateway.',
 'سطح المكتب البعيد في ويندوز، ويجب حمايته بـ NLA أو VPN أو بوابة.');
E('vnc','remote','VNC / RFB','Remote Framebuffer',[7],'TCP 5900+','RFC 6143',
 'Cross-platform screen sharing that sends framebuffer updates.','مشاركة شاشة بين الأنظمة المختلفة.');
E('x11','remote','X11','X Window System protocol',[7],'TCP 6000+','X.Org',
 'Linux graphical protocol; usually forwarded through SSH (ssh -X).','بروتوكول الرسوم في لينكس، ويمرر عادة عبر SSH.');

/* ── Industrial, IoT & building ── */
E('modbus','iot','Modbus','Modbus',[7],'TCP 502 / serial','Modbus.org',
 'Simple master-slave protocol for reading and writing PLC coils and registers. No security by design.',
 'بروتوكول بسيط لقراءة وكتابة سجلات PLC، بدون أمان في تصميمه.',
 [['Modbus RTU / ASCII','Serial RS-485 versions.','نسخ المنفذ التسلسلي.'],['Modbus TCP','Ethernet version with MBAP header.','نسخة الإيثرنت.'],['Function codes','01/02 coils and inputs, 03/04 registers, 05/06 write single, 15/16 write multiple.','رموز الوظائف.'],['Modbus/TCP Security','TLS-wrapped version on port 802.','نسخة مشفرة.']],'modbus');
E('dnp3','iot','DNP3','Distributed Network Protocol 3',[7],'TCP/UDP 20000','IEEE 1815',
 'SCADA protocol for electricity and water utilities, with time-stamped events and unsolicited reporting.',
 'بروتوكول SCADA لشركات الكهرباء والماء مع أحداث مؤرخة وتقارير تلقائية.',
 [['Secure Authentication v5','Challenge-response authentication of commands.','مصادقة الأوامر.']]);
E('iec61850','iot','IEC 61850','Substation automation',[2,7],'MMS TCP 102, GOOSE 0x88B8, SV 0x88BA','IEC 61850',
 'The standard for digital substations: MMS for client-server data, GOOSE for fast protection messages and Sampled Values for measurements.',
 'معيار المحطات الكهربائية الرقمية: MMS للبيانات و GOOSE لرسائل الحماية السريعة و SV للقياسات.',
 [['IEC 60870-5-104','Telecontrol over TCP 2404.','التحكم عن بعد عبر TCP.']]);
E('profinet','iot','PROFINET / PROFIBUS','Siemens-led industrial Ethernet and fieldbus',[2,7],'EtherType 0x8892','IEC 61158 / 61784',
 'Factory automation: PROFINET RT and IRT deliver cyclic I/O with deterministic timing; PROFIBUS is the serial predecessor.',
 'أتمتة المصانع: PROFINET يقدم بيانات دورية بتوقيت دقيق، و PROFIBUS هو السابق التسلسلي.');
E('enip','iot','EtherNet/IP (CIP)','Common Industrial Protocol over Ethernet',[7],'TCP 44818, UDP 2222','ODVA',
 'Rockwell/Allen-Bradley ecosystem protocol: explicit messaging over TCP and implicit cyclic I/O over UDP.',
 'بروتوكول منظومة Rockwell: رسائل صريحة عبر TCP وبيانات دورية عبر UDP.');
E('opcua','iot','OPC UA','OPC Unified Architecture',[7],'TCP 4840','IEC 62541',
 'Secure, platform-independent information model and messaging for industrial data, with built-in certificates and pub/sub.',
 'نموذج معلومات ورسائل آمنة ومستقلة عن المنصة للبيانات الصناعية.');
E('bacnet','iot','BACnet','Building automation',[7],'UDP 47808','ASHRAE 135 / ISO 16484-5',
 'Controls HVAC, lighting and access in buildings; BACnet/IP and BACnet/SC (secure connect).',
 'يتحكم بالتكييف والإضاءة والدخول في المباني.');
E('can','iot','CAN / CANopen','Controller Area Network',[1,2],'Bus','ISO 11898',
 'Robust bus inside cars and machines; CANopen and J1939 add application layers.',
 'ناقل متين داخل السيارات والآلات، وتضيف CANopen و J1939 طبقة التطبيقات.');
E('mqtt','iot','MQTT','Message Queuing Telemetry Transport',[7],'TCP 1883 / 8883 (TLS)','OASIS MQTT 3.1.1 / 5.0',
 'Lightweight publish/subscribe through a broker; devices publish to topics and apps subscribe. Standard for IoT and home automation.',
 'نشر واشتراك خفيف عبر وسيط؛ الأجهزة تنشر على مواضيع والتطبيقات تشترك. المعيار في إنترنت الأشياء.',
 [['QoS 0 / 1 / 2','At most once, at least once, exactly once.','مستويات ضمان التسليم.'],['Retained / last will','Last value and offline notice.','آخر قيمة وإشعار الانقطاع.'],['MQTT-SN','For sensor networks without TCP.','لشبكات الحساسات.']]);
E('coap','iot','CoAP','Constrained Application Protocol',[7],'UDP 5683 / 5684 (DTLS)','RFC 7252',
 'A tiny HTTP-like protocol for battery-powered devices over UDP, with observe for push updates.',
 'بروتوكول صغير شبيه بـ HTTP للأجهزة التي تعمل بالبطارية عبر UDP.');
E('amqp','iot','AMQP / STOMP','Message queues',[7],'TCP 5672 / 61613','OASIS AMQP 1.0',
 'Reliable enterprise messaging used by RabbitMQ and ActiveMQ.','رسائل مؤسسية موثوقة تستخدمها RabbitMQ.');
E('zigbee','iot','Zigbee / Thread / Matter','Low-power mesh for smart homes',[1,2,3,7],'IEEE 802.15.4','CSA / Thread Group',
 'Battery-friendly mesh radios on 802.15.4. Zigbee has its own stack; Thread carries IPv6 (6LoWPAN); Matter is the shared application layer on top of Thread and Wi-Fi.',
 'شبكات لاسلكية شبكية موفرة للطاقة على 802.15.4. Thread يحمل IPv6 و Matter طبقة تطبيق مشتركة.',
 [['Z-Wave','Sub-GHz alternative.','بديل تحت 1 غيغاهيرتز.'],['6LoWPAN','Compresses IPv6 for tiny radios.','ضغط IPv6.']]);
E('lorawan','iot','LoRaWAN','Long Range Wide Area Network',[1,2,7],'Sub-GHz ISM','LoRa Alliance',
 'Kilometres of range at very low bit rates for meters and sensors, through gateways to a network server.',
 'مدى كيلومترات بسرعة منخفضة جداً للعدادات والحساسات.');

/* ── Mobile & telecom core ── */
E('gtp','telco','GTP','GPRS Tunnelling Protocol',[7],'UDP 2123 (GTP-C), 2152 (GTP-U)','3GPP TS 29.274 / 29.281',
 'Carries mobile users\' IP traffic in tunnels between base stations and the packet core, and the signalling that sets those tunnels up.',
 'ينقل حركة مستخدمي الموبايل في أنفاق بين المحطات والشبكة الأساسية، والإشارات التي تنشئ هذه الأنفاق.',
 [['GTPv1-U','User-plane tunnels (TEID).','أنفاق البيانات.'],['GTPv2-C','Session control in LTE (S11, S5/S8).','التحكم بالجلسات.'],['PFCP','5G/CUPS control of user-plane functions (UDP 8805).','التحكم بوظائف البيانات في 5G.']]);
E('ss7','telco','SS7 / SIGTRAN','Signalling System No. 7',[7],'SCTP (M3UA 2905)','ITU-T Q.700, RFC 4666',
 'Classic telephone-network signalling for call setup, SMS and roaming; SIGTRAN carries it over IP. Known weak spots allow location tracking.',
 'إشارات شبكة الهاتف لإعداد المكالمات والرسائل والتجوال، و SIGTRAN ينقلها فوق IP.',
 [['ISUP / MAP / TCAP / SCCP','Call control, mobility and transaction layers.','الطبقات.']]);
E('s1ap','telco','S1AP / NGAP / NAS','RAN-to-core signalling',[7],'SCTP 36412 / 38412','3GPP TS 36.413 / 38.413',
 'Signalling between base stations and the mobility core in LTE (S1AP to the MME) and 5G (NGAP to the AMF); NAS carries messages between the phone and the core.',
 'إشارات بين المحطات والشبكة الأساسية في LTE و 5G، و NAS ينقل رسائل الهاتف للشبكة.');
E('ims','telco','IMS / VoLTE','IP Multimedia Subsystem',[7],'SIP + Diameter','3GPP TS 23.228',
 'Mobile operators\' SIP-based core for voice over LTE and 5G (VoLTE, VoNR) and Wi-Fi calling.',
 'الشبكة الأساسية المبنية على SIP للمكالمات عبر LTE و 5G والاتصال عبر Wi-Fi.');

/* ── Discovery & zero-config ── */
E('ssdp','discovery','SSDP / UPnP','Simple Service Discovery Protocol',[7],'UDP 1900, 239.255.255.250','UPnP Forum',
 'Devices announce and search for services on the LAN; UPnP IGD lets apps open router ports automatically, which is a security risk on the WAN side.',
 'الأجهزة تعلن وتبحث عن الخدمات في الشبكة المحلية، و UPnP يسمح للتطبيقات بفتح منافذ الراوتر تلقائياً وهذا خطر أمني.',
 [['NAT-PMP / PCP','Apple\'s and the IETF\'s port mapping alternatives.','بدائل فتح المنافذ.'],['WS-Discovery','Windows and ONVIF camera discovery (UDP 3702).','اكتشاف ويندوز والكاميرات.']]);

/* ── Vendor protocols: MikroTik & Cisco ── */
E('winbox','vendor','Winbox','MikroTik Winbox protocol',[7],'TCP 8291','MikroTik',
 'Proprietary management protocol used by the Winbox app to configure RouterOS; can also connect by MAC address on the local segment. Restrict it to management networks.',
 'بروتوكول الإدارة الخاص بتطبيق Winbox لإعداد RouterOS، ويمكنه الاتصال بعنوان MAC. يجب حصره بشبكة الإدارة.');
E('mndp','vendor','MNDP','MikroTik Neighbor Discovery Protocol',[2,7],'UDP 5678','MikroTik',
 'MikroTik devices announce themselves so Winbox and "/ip neighbor print" can find them; RouterOS also speaks CDP and LLDP.',
 'أجهزة MikroTik تعلن عن نفسها فيجدها Winbox والأمر ip neighbor print، و RouterOS يدعم CDP و LLDP أيضاً.');
E('mactelnet','vendor','MAC-Telnet / MAC-Winbox','Layer 2 access to RouterOS',[2],'UDP 20561','MikroTik',
 'Reach a MikroTik device with no IP configured by using its MAC address on the same segment. Limit it with /tool mac-server.',
 'الوصول لجهاز MikroTik بدون عنوان IP باستخدام عنوان MAC في نفس الشبكة.');
E('romon','vendor','RoMON','Router Management Overlay Network',[2],'EtherType 0x88BF','MikroTik',
 'Builds a Layer 2 management overlay across MikroTik devices so you can reach any of them even when IP routing is broken.',
 'يبني شبكة إدارة فوق الطبقة الثانية بين أجهزة MikroTik للوصول لأي منها حتى لو تعطل التوجيه.');
E('btest','vendor','Bandwidth Test','MikroTik btest',[7],'TCP 2000 + dynamic UDP','MikroTik',
 'MikroTik\'s built-in throughput test between two RouterOS devices over TCP or UDP.',
 'اختبار السرعة المدمج بين جهازي RouterOS.');
E('eoip','vendor','EoIP','MikroTik Ethernet over IP',[2,3],'IP protocol 47 (GRE-based)','MikroTik',
 'Bridges two Ethernet segments across an IP network with a GRE-style tunnel; often paired with IPsec.',
 'يربط شبكتي إيثرنت عبر شبكة IP بنفق شبيه بـ GRE، ويقرن غالباً مع IPsec.',[],'gre');
E('capsman','vendor','CAPsMAN','MikroTik Controlled Access Point system Manager',[7],'UDP 5246 / 5247','MikroTik (CAPWAP-like)',
 'Central management of MikroTik access points: config, channels, roaming and optional data forwarding through the manager.',
 'إدارة مركزية لنقاط وصول MikroTik: الإعداد والقنوات والتنقل.');
E('vtp','vendor','VTP / DTP','Cisco VLAN Trunking and Dynamic Trunking Protocols',[2],'SNAP 0x2003 / 0x2004','Cisco proprietary',
 'VTP copies the VLAN database between Cisco switches (v1, v2, v3); DTP negotiates whether a port becomes a trunk. Both are usually turned off (VTP transparent, "switchport nonegotiate") to avoid accidents and VLAN hopping.',
 'VTP ينسخ قاعدة الـ VLAN بين سويجات سيسكو، و DTP يتفاوض على تحول المنفذ إلى Trunk. يعطلان عادة لتجنب الحوادث وهجمات VLAN hopping.');
E('isl','vendor','ISL','Inter-Switch Link (Cisco)',[2],'26-byte header','Cisco proprietary',
 'Cisco\'s original VLAN trunking encapsulation, replaced by 802.1Q.','وسم الـ VLAN الأصلي من سيسكو، حل محله 802.1Q.');
E('udld','vendor','UDLD','Unidirectional Link Detection (Cisco)',[2],'MAC 01:00:0C:CC:CC:CC','Cisco, RFC 5171',
 'Detects fibre links that only work in one direction and shuts them before they cause spanning-tree loops.',
 'يكشف روابط الفايبر التي تعمل باتجاه واحد ويغلقها قبل أن تسبب حلقات.');
E('ipsla','vendor','IP SLA / object tracking','Cisco active probes',[3,4,7],'UDP 1967 control + probes','Cisco proprietary',
 'Routers send test traffic (ICMP, UDP jitter, HTTP) and track the results to move routes or lower HSRP priority when a path degrades.',
 'الراوترات ترسل حركة اختبار وتتابع النتائج لتغيير المسارات أو خفض أولوية HSRP عند تدهور الطريق.');
}

window.HK_LIBCATS = [
 {id:'link', en:'Link layer & Ethernet', ar:'طبقة الربط والإيثرنت'},
 {id:'bridge', en:'Switching, VLANs & loops', ar:'السويجات والـ VLAN ومنع الحلقات'},
 {id:'wifi', en:'Wireless & short range', ar:'اللاسلكي والمدى القصير'},
 {id:'wan', en:'WAN & access lines', ar:'الشبكات الواسعة وخطوط الوصول'},
 {id:'net', en:'Internet layer (IP)', ar:'طبقة الإنترنت IP'},
 {id:'route', en:'Routing', ar:'التوجيه'},
 {id:'fhrp', en:'Gateway redundancy & HA', ar:'احتياط البوابة والتوافرية'},
 {id:'transport', en:'Transport', ar:'النقل'},
 {id:'name', en:'Naming, addressing & time', ar:'الأسماء والعناوين والوقت'},
 {id:'aaa', en:'AAA, identity & access', ar:'AAA والهوية والدخول'},
 {id:'vpn', en:'Encryption & VPN', ar:'التشفير والشبكات الخاصة'},
 {id:'tunnel', en:'Tunnels, overlays & data centre', ar:'الأنفاق ومراكز البيانات'},
 {id:'web', en:'Web & APIs', ar:'الويب والواجهات البرمجية'},
 {id:'mail', en:'Email & messaging', ar:'البريد والمراسلة'},
 {id:'file', en:'Files & storage', ar:'الملفات والتخزين'},
 {id:'voice', en:'Voice, video & streaming', ar:'الصوت والصورة والبث'},
 {id:'mgmt', en:'Management & monitoring', ar:'الإدارة والمراقبة'},
 {id:'remote', en:'Remote access', ar:'الوصول البعيد'},
 {id:'iot', en:'Industrial, IoT & buildings', ar:'الصناعي وإنترنت الأشياء'},
 {id:'telco', en:'Mobile & telecom core', ar:'شبكات الموبايل والاتصالات'},
 {id:'discovery', en:'Discovery & zero-config', ar:'الاكتشاف والإعداد التلقائي'},
 {id:'vendor', en:'MikroTik & Cisco protocols', ar:'بروتوكولات MikroTik و Cisco'}
];
