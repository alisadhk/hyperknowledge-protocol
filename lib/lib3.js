/*!
 * Hyper Knowledge Protocol
 * © 2026 HK · Hyper Knowledge. All rights reserved except as granted by the MIT License (see LICENSE).
 * https://hyperknowledge.info/ · https://github.com/alisadhk
 */
// Protocol library, part 3: security and VPN, tunnels and overlays, web, mail, files, voice and video.
{
const E = window.HK_E;

/* ── Security, encryption & VPN ── */
E('tls','vpn','TLS','Transport Layer Security',[6],'Over TCP (443, 853, 993 ...)','RFC 8446 (1.3), 5246 (1.2)',
 'Authenticates servers with certificates and encrypts application data. TLS 1.3 needs one round trip and removes old, weak ciphers.',
 'يثبت هوية الخوادم بالشهادات ويشفر بيانات التطبيقات. TLS 1.3 يحتاج رحلة واحدة ويحذف الشيفرات القديمة الضعيفة.',
 [['SSL 2.0 / 3.0, TLS 1.0 / 1.1','Old versions, all deprecated.','نسخ قديمة متروكة.'],['TLS 1.2','Still common; secure with AEAD ciphers and ECDHE.','ما زال شائعاً.'],['TLS 1.3','1-RTT, 0-RTT resumption, encrypted certificates.','رحلة واحدة وشهادات مشفرة.'],['mTLS','Both sides present certificates.','شهادات للطرفين.'],['SNI / ECH','Server name in the hello, and Encrypted Client Hello to hide it.','اسم الخادم وإخفاؤه.'],['OCSP / CRL','Certificate revocation checks.','فحص إلغاء الشهادات.']],'tls');
E('dtls','vpn','DTLS','Datagram TLS',[6],'Over UDP','RFC 9147 (1.3)',
 'TLS adapted for UDP with its own retransmission and replay protection; used by WebRTC, CAPWAP, OpenConnect and some VPNs.',
 'TLS معدل لـ UDP مع إعادة إرسال وحماية من التكرار، تستخدمه WebRTC و CAPWAP وبعض شبكات VPN.');
E('ssh','vpn','SSH','Secure Shell',[7],'TCP 22','RFC 4251-4254',
 'Encrypted remote login, command execution, file transfer and port forwarding.',
 'دخول بعيد مشفر وتنفيذ أوامر ونقل ملفات وتمرير منافذ.',
 [['SSH-1','Insecure, obsolete.','قديم وغير آمن.'],['SSH-2 layers','Transport, user authentication, connection.','الطبقات الثلاث.'],['Port forwarding','Local (-L), remote (-R), dynamic SOCKS (-D).','تمرير المنافذ.'],['SFTP / SCP','File transfer subsystems.','نقل الملفات.'],['Key types','ed25519, ECDSA, RSA; certificates with OpenSSH CA.','أنواع المفاتيح.']],'ssh');
E('ike','vpn','IKE','Internet Key Exchange',[7],'UDP 500 / 4500','RFC 7296 (v2), RFC 2409 (v1)',
 'Authenticates IPsec peers and negotiates the keys and settings for ESP.',
 'يصادق أطراف IPsec ويتفاوض على مفاتيح وإعدادات ESP.',
 [['IKEv1 main / aggressive mode','Phase 1 then quick mode (phase 2).','المرحلة الأولى والثانية.'],['IKEv2','Fewer messages, built-in NAT-T, EAP, MOBIKE.','رسائل أقل ودعم EAP والتنقل.'],['Auth methods','PSK, certificates, EAP.','طرق المصادقة.']],'ipsec');
E('ipsec','vpn','IPsec VPN','Site-to-site and remote-access IPsec',[3],'UDP 500 / 4500 + ESP','RFC 4301',
 'Standards-based encrypted tunnels between routers and firewalls, or for remote users, using IKE plus ESP.',
 'أنفاق مشفرة معيارية بين الراوترات والجدران أو للمستخدمين البعيدين باستخدام IKE و ESP.',
 [['Policy-based','Traffic selectors decide what is encrypted.','حسب السياسة.'],['Route-based (VTI)','A tunnel interface you route into.','واجهة نفق للتوجيه.'],['DMVPN','Cisco hub-and-spoke with dynamic spoke-to-spoke tunnels (mGRE + NHRP + IPsec).','شبكة سيسكو الديناميكية.'],['GETVPN / FlexVPN','Cisco group and IKEv2 frameworks.','أطر سيسكو.']],'ipsec');
E('wireguard','vpn','WireGuard','WireGuard VPN',[3],'UDP 51820 (default)','Noise protocol framework',
 'Small, fast VPN with public-key peers, a one round-trip handshake and modern crypto (Curve25519, ChaCha20-Poly1305). Built into Linux and RouterOS 7.',
 'شبكة VPN صغيرة وسريعة بأطراف معرفة بمفاتيح عامة ومصافحة برحلة واحدة وتشفير حديث. مدمجة في لينكس و RouterOS 7.',
 [['AllowedIPs','Cryptokey routing: which inner addresses a peer may use.','العناوين المسموحة لكل طرف.'],['Persistent keepalive','Keeps NAT mappings alive.','إبقاء ربط NAT.']],'wireguard');
E('openvpn','vpn','OpenVPN','OpenVPN',[7],'UDP/TCP 1194','OpenVPN project',
 'Popular open-source SSL/TLS VPN that runs over UDP or TCP and passes most firewalls.',
 'شبكة VPN مفتوحة المصدر شائعة تعمل فوق UDP أو TCP وتعبر أغلب الجدران.',
 [['TUN / TAP','Routed (Layer 3) or bridged (Layer 2) tunnels.','نفق موجه أو مجسور.'],['tls-auth / tls-crypt','Extra HMAC or encryption of the control channel.','حماية قناة التحكم.']]);
E('l2tp','vpn','L2TP','Layer 2 Tunnelling Protocol',[5],'UDP 1701','RFC 2661 (v2), 3931 (v3)',
 'Tunnels PPP sessions; on its own it is not encrypted, so remote-access setups pair it with IPsec (L2TP/IPsec). ISPs use L2TP to hand subscribers to other providers.',
 'ينقل جلسات PPP عبر نفق، وهو غير مشفر وحده فيقرن مع IPsec. المزودون يستخدمونه لتسليم المشتركين لمزودين آخرين.',
 [['LAC / LNS','Access concentrator and network server.','طرفا النفق.'],['L2TPv3','Pseudowires for Ethernet and other Layer 2 frames.','نقل إطارات الطبقة الثانية.']]);
E('pptp','vpn','PPTP','Point-to-Point Tunnelling Protocol',[5],'TCP 1723 + GRE (47)','RFC 2637',
 'Old Microsoft VPN using MS-CHAPv2 and MPPE; cryptographically broken, avoid.',
 'شبكة VPN قديمة من مايكروسوفت، تشفيرها مكسور ويجب تجنبها.');
E('sstp','vpn','SSTP','Secure Socket Tunnelling Protocol',[7],'TCP 443','Microsoft MS-SSTP',
 'PPP inside HTTPS, so the VPN passes firewalls that only allow web traffic. Supported by Windows and MikroTik.',
 'PPP داخل HTTPS فيعبر الجدران التي تسمح بالويب فقط. يدعمه ويندوز و MikroTik.');
E('ztna','vpn','Overlay mesh VPNs','ZeroTier, Tailscale, Nebula',[3],'UDP (varies)','Vendor / open source',
 'Peer-to-peer encrypted overlays that punch through NAT and connect devices by identity rather than location. Tailscale is built on WireGuard.',
 'شبكات مشفرة نظير لنظير تعبر NAT وتربط الأجهزة بالهوية لا بالموقع. Tailscale مبني على WireGuard.');
E('srtp','vpn','SRTP / ZRTP','Secure RTP',[7],'UDP (dynamic)','RFC 3711, 6189',
 'Encrypts and authenticates RTP voice and video. Keys come from DTLS-SRTP, SDES or ZRTP.',
 'يشفر ويوثق الصوت والصورة في RTP، والمفاتيح من DTLS-SRTP أو SDES أو ZRTP.');

/* ── Tunnels, overlays & data center ── */
E('gre','tunnel','GRE','Generic Routing Encapsulation',[3],'IP protocol 47','RFC 2784',
 'Wraps any packet (including multicast and routing protocols) inside IP. Simple and unencrypted, often combined with IPsec.',
 'يغلف أي حزمة ومنها البث المتعدد وبروتوكولات التوجيه داخل IP. بسيط وغير مشفر، ويقرن غالباً مع IPsec.',
 [['GRE keepalives','Detect a dead tunnel.','كشف النفق المعطل.'],['EoIP (MikroTik)','Ethernet over IP using GRE-style framing.','إيثرنت عبر IP في MikroTik.'],['mGRE / NHRP','Multipoint GRE for DMVPN.','متعدد النقاط.']],'gre');
E('ipip','tunnel','IP-in-IP & IPv6 transition','IPIP, 6in4, 6to4, 6rd, Teredo, DS-Lite',[3],'IP protocol 4 / 41','RFC 2003, 4213, 7526, 5969, 4380, 6333',
 'Simple encapsulations that carry one IP version inside another, mainly for the IPv4-to-IPv6 transition.',
 'تغليفات بسيطة تحمل نسخة IP داخل أخرى، أساساً للانتقال إلى IPv6.',
 [['IPIP','IPv4 in IPv4.','IPv4 داخل IPv4.'],['6in4 (proto 41)','Static IPv6 tunnels such as Hurricane Electric.','أنفاق IPv6 ثابتة.'],['6to4 / 6rd','Automatic tunnels; 6to4 is deprecated.','أنفاق تلقائية.'],['Teredo','IPv6 over UDP through NAT; deprecated.','عبر UDP ومتروك.'],['DS-Lite / MAP-E / 464XLAT','IPv4 as a service over IPv6-only networks.','IPv4 كخدمة فوق شبكة IPv6.']]);
E('vxlan','tunnel','VXLAN','Virtual Extensible LAN',[2,3],'UDP 4789','RFC 7348',
 'Carries Ethernet frames inside UDP with a 24-bit VNI, so up to 16 million Layer 2 segments can stretch across a routed data-centre fabric.',
 'ينقل إطارات الإيثرنت داخل UDP مع معرف 24 بت، فتمتد حتى 16 مليون شبكة طبقة ثانية عبر نسيج موجه.',
 [['VTEP','Tunnel endpoints that add and remove the header.','نقاط النفق.'],['Flood-and-learn vs EVPN','Data-plane learning or BGP control plane.','التعلم من البيانات أو عبر BGP.']],'vxlan');
E('evpn','tunnel','EVPN','Ethernet VPN',[7],'MP-BGP (AFI 25, SAFI 70)','RFC 7432, 8365',
 'Uses BGP to advertise MAC and IP addresses for VXLAN or MPLS overlays, replacing flooding with a control plane and enabling active-active multihoming.',
 'يستخدم BGP للإعلان عن عناوين MAC و IP في شبكات VXLAN أو MPLS بدل الغمر، ويدعم الاتصال المتعدد النشط.',
 [['Route types 1-5','Ethernet segment, MAC/IP, inclusive multicast, ES, IP prefix.','أنواع المسارات.']]);
E('geneve','tunnel','GENEVE / NVGRE','Other overlay encapsulations',[2,3],'UDP 6081 / GRE','RFC 8926 / RFC 7637',
 'GENEVE is an extensible overlay with TLV options used by cloud platforms; NVGRE was Microsoft\'s GRE-based alternative to VXLAN.',
 'GENEVE غلاف قابل للتوسع تستخدمه المنصات السحابية، و NVGRE كان بديل مايكروسوفت.');
E('lisp','tunnel','LISP','Locator/ID Separation Protocol',[3],'UDP 4341 / 4342','RFC 9300',
 'Separates who a host is (EID) from where it is (RLOC); used in Cisco SD-Access fabrics.',
 'يفصل هوية الجهاز عن مكانه، ويستخدم في شبكات SD-Access من سيسكو.');
E('rdma','tunnel','RDMA (RoCE / iWARP / InfiniBand)','Remote direct memory access',[2,4],'RoCEv2 UDP 4791','IBTA, RFC 5040',
 'Moves data straight between servers\' memory without the CPU, for AI clusters and storage. Needs a lossless network (PFC, ECN).',
 'ينقل البيانات مباشرة بين ذواكر الخوادم بدون المعالج، لعناقيد الذكاء الاصطناعي والتخزين، ويحتاج شبكة بلا فقدان.');

/* ── Web & APIs ── */
E('http','web','HTTP','Hypertext Transfer Protocol',[7],'TCP 80 / 443, UDP 443 (HTTP/3)','RFC 9110',
 'The request-response protocol of the web: methods, status codes, headers and bodies.',
 'بروتوكول الطلب والرد في الويب: الطرق ورموز الحالة والترويسات والمحتوى.',
 [['HTTP/1.0 / 1.1','Text messages; 1.1 adds keep-alive, Host header and chunking.','رسائل نصية.'],['HTTP/2','Binary frames, multiplexed streams, HPACK header compression.','إطارات ثنائية وتدفقات متعددة.'],['HTTP/3','HTTP over QUIC with QPACK.','عبر QUIC.'],['Methods','GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS, CONNECT.','الطرق.'],['Status classes','1xx info, 2xx success, 3xx redirect, 4xx client error, 5xx server error.','فئات رموز الحالة.'],['Caching / cookies / CORS','Cache-Control, Set-Cookie, cross-origin rules.','التخزين والكوكيز.']],'http');
E('https','web','HTTPS','HTTP over TLS',[7],'TCP 443 / UDP 443','RFC 9110 + TLS',
 'HTTP protected by TLS. HSTS tells browsers to always use it.',
 'HTTP محمي بـ TLS، و HSTS يلزم المتصفحات باستخدامه دائماً.',[],'https');
E('websocket','web','WebSocket','WebSocket',[7],'TCP 80 / 443','RFC 6455',
 'Full-duplex message channel opened with an HTTP Upgrade; used by chats and live dashboards.',
 'قناة رسائل باتجاهين تُفتح بترقية HTTP، للدردشة ولوحات المراقبة الحية.',[],'websocket');
E('sse','web','Server-Sent Events','EventSource',[7],'HTTP','WHATWG HTML',
 'One-way stream of text events from server to browser over a normal HTTP response; simpler than WebSocket for live feeds.',
 'تدفق أحداث باتجاه واحد من الخادم للمتصفح عبر رد HTTP عادي.');
E('grpc','web','gRPC','gRPC remote procedure calls',[7],'HTTP/2','CNCF gRPC',
 'High-performance RPC framework using Protocol Buffers over HTTP/2, with streaming in both directions; common between microservices and in gNMI.',
 'إطار استدعاء إجراءات عالي الأداء يستخدم Protocol Buffers فوق HTTP/2، شائع بين الخدمات المصغرة.');
E('rest','web','REST / GraphQL / SOAP','API styles over HTTP',[7],'HTTP','Fielding 2000 / GraphQL spec / W3C SOAP',
 'Ways to build APIs on HTTP: REST uses resources and verbs, GraphQL lets clients ask for exactly the fields they need, SOAP wraps XML envelopes.',
 'طرق بناء الواجهات البرمجية فوق HTTP: REST بالموارد والأفعال، GraphQL يطلب الحقول المطلوبة فقط، SOAP بأغلفة XML.');
E('webrtc','web','WebRTC','Web Real-Time Communication',[7],'UDP (ICE / DTLS / SRTP / SCTP)','RFC 8825',
 'Browser-to-browser audio, video and data with NAT traversal and mandatory encryption.',
 'صوت وصورة وبيانات من متصفح لمتصفح مع عبور NAT وتشفير إلزامي.',
 [['ICE / STUN / TURN','Finding a working path and relaying when needed.','إيجاد طريق والتمرير عند الحاجة.'],['SDP offer/answer','Session descriptions over any signalling.','وصف الجلسة.'],['Data channels','SCTP over DTLS.','قنوات البيانات.']],'webrtc');
E('proxy','web','Proxies','Forward, reverse, transparent, SOCKS',[5,7],'3128 / 8080 / 1080','RFC 9110, RFC 1928',
 'Middle boxes that make connections for clients (forward), in front of servers (reverse), or invisibly in the path (transparent).',
 'أجهزة وسيطة تتصل نيابة عن العملاء أو تقف أمام الخوادم أو تعمل بشكل خفي في الطريق.',
 [['HTTP CONNECT','Tunnels HTTPS through a forward proxy.','نفق HTTPS عبر البروكسي.'],['SOCKS4 / SOCKS5','Generic TCP/UDP relays.','تمرير عام.'],['Reverse proxy / load balancer','nginx, HAProxy; TLS offload and health checks.','البروكسي العكسي وموازن الحمل.'],['PROXY protocol','Passes the original client address to backends.','تمرير عنوان العميل الأصلي.'],['WPAD / PAC','Automatic browser proxy configuration.','إعداد تلقائي للمتصفح.']],'proxy');
E('cdn','web','CDN & anycast','Content delivery',[3,7],'BGP anycast + HTTP','Practice',
 'The same IP address is announced from many locations with BGP, so users reach the nearest cache. Cloudflare and Akamai work this way.',
 'نفس العنوان يُعلن من مواقع كثيرة عبر BGP فيصل المستخدم لأقرب نسخة، وهكذا تعمل Cloudflare و Akamai.');

/* ── Email & messaging ── */
E('smtp','mail','SMTP','Simple Mail Transfer Protocol',[7],'TCP 25 / 587 / 465','RFC 5321',
 'Sends and relays email between clients and servers and between providers.',
 'يرسل وينقل البريد بين العملاء والخوادم وبين المزودين.',
 [['ESMTP','EHLO extensions: SIZE, PIPELINING, AUTH, STARTTLS.','الامتدادات.'],['Submission 587 / 465','Authenticated client sending (STARTTLS or implicit TLS).','إرسال العملاء بالمصادقة.'],['MTA-STS / DANE','Enforce TLS between servers.','فرض TLS بين الخوادم.']],'smtp');
E('mailauth','mail','SPF / DKIM / DMARC / BIMI','Email authentication',[7],'DNS TXT records','RFC 7208, 6376, 7489',
 'DNS-published rules that let receivers check whether a message really came from the domain it claims, and what to do if not.',
 'قواعد منشورة في DNS تسمح للمستلم بالتحقق من أن الرسالة جاءت فعلاً من النطاق الذي تدعيه وماذا يفعل إن لم تكن.',
 [['SPF','Which servers may send for a domain.','الخوادم المسموح لها بالإرسال.'],['DKIM','Cryptographic signature on headers and body.','توقيع رقمي للرسالة.'],['DMARC','Policy (none, quarantine, reject) and reports.','السياسة والتقارير.'],['ARC','Keeps authentication results across forwarders.','حفظ نتائج المصادقة عند التحويل.'],['BIMI','Brand logo for authenticated mail.','شعار العلامة.']]);
E('pop3','mail','POP3','Post Office Protocol 3',[7],'TCP 110 / 995','RFC 1939',
 'Downloads mail from a server to one device.','ينزل البريد من الخادم لجهاز واحد.',[],'pop3');
E('imap','mail','IMAP','Internet Message Access Protocol',[7],'TCP 143 / 993','RFC 9051',
 'Keeps mail on the server and syncs folders and flags to every device.','يبقي البريد على الخادم ويزامن المجلدات على كل الأجهزة.',
 [['IDLE','Push notification of new mail.','إشعار فوري.'],['JMAP','Modern JSON-over-HTTP successor (RFC 8620).','البديل الحديث.']],'imap');
E('mime','mail','MIME','Multipurpose Internet Mail Extensions',[6,7],'Inside SMTP / HTTP','RFC 2045-2049',
 'Lets email carry attachments, non-ASCII text and multiple parts; its content types are also used by HTTP.',
 'يسمح للبريد بحمل المرفقات والنصوص غير الإنجليزية والأجزاء المتعددة، وأنواعه تستخدم في HTTP أيضاً.',
 [['S/MIME','Signed and encrypted mail with certificates.','بريد موقع ومشفر.'],['PGP / OpenPGP','Web-of-trust alternative (RFC 9580).','البديل بشبكة الثقة.']]);
E('xmpp','mail','XMPP','Extensible Messaging and Presence Protocol',[7],'TCP 5222 / 5269','RFC 6120',
 'Open XML-based chat and presence protocol, federated like email.','بروتوكول دردشة وحضور مفتوح قائم على XML.');
E('irc','mail','IRC / Matrix','Chat protocols',[7],'TCP 6667 / 6697, HTTPS','RFC 1459 / Matrix spec',
 'IRC is the classic text chat; Matrix is a modern federated, end-to-end encrypted chat network.',
 'IRC هو الدردشة النصية الكلاسيكية، و Matrix شبكة دردشة حديثة موزعة ومشفرة.');

/* ── File transfer & storage ── */
E('ftp','file','FTP','File Transfer Protocol',[7],'TCP 21 + data','RFC 959',
 'Classic file transfer with separate control and data connections.','نقل ملفات كلاسيكي بقناتي تحكم وبيانات منفصلتين.',
 [['Active / passive','Server connects back, or client connects to a server port.','الوضع النشط والسلبي.'],['FTPS','FTP with TLS (explicit or implicit 990).','FTP مع TLS.'],['SFTP','A different protocol: file transfer over SSH.','بروتوكول مختلف عبر SSH.']],'ftp');
E('tftp','file','TFTP','Trivial File Transfer Protocol',[7],'UDP 69','RFC 1350',
 'Tiny, unauthenticated file transfer used to boot devices (PXE) and back up router and switch configs or firmware.',
 'نقل ملفات بسيط جداً بدون مصادقة، يستخدم لإقلاع الأجهزة ونسخ إعدادات الراوترات والسويجات.',
 [['Opcodes','RRQ, WRQ, DATA (512-byte blocks), ACK, ERROR.','أنواع الرسائل.'],['PXE / Netinstall','Network boot; MikroTik Netinstall uses BOOTP + TFTP.','الإقلاع الشبكي.']],'tftp');
E('scp','file','SCP / rsync','File copy over SSH',[7],'TCP 22 / 873','OpenSSH / rsync',
 'Copy files securely; rsync sends only the changed parts of files.',
 'نسخ الملفات بأمان، و rsync ينقل الأجزاء المتغيرة فقط.');
E('smb','file','SMB / CIFS','Server Message Block',[7],'TCP 445 (139 via NetBIOS)','Microsoft MS-SMB2',
 'Windows file and printer sharing, also used by Samba and NAS devices.',
 'مشاركة الملفات والطابعات في ويندوز، وتستخدمها Samba وأجهزة NAS.',
 [['SMB1 / CIFS','Old and insecure; WannaCry spread through it. Disable it.','قديم وغير آمن، يجب تعطيله.'],['SMB2','Fewer commands, larger reads, credits.','أوامر أقل.'],['SMB3 / 3.1.1','Encryption, multichannel, pre-auth integrity.','تشفير وتعدد القنوات.']],'smb');
E('nfs','file','NFS','Network File System',[7],'TCP 2049','RFC 7530 (v4), 1813 (v3)',
 'Unix and Linux network file sharing; v4 adds state, locking and Kerberos security.',
 'مشاركة الملفات في يونكس ولينكس، والإصدار 4 يضيف الحالة والقفل وأمان Kerberos.',
 [['NFSv3','Stateless, needs rpcbind/mountd.','بدون حالة.'],['NFSv4 / 4.1 / 4.2','Single port, pNFS, server-side copy.','منفذ واحد ومزايا جديدة.']]);
E('iscsi','file','iSCSI','Internet SCSI',[5],'TCP 3260','RFC 7143',
 'Block storage over IP: a server sees a remote disk (LUN) as if it were local.',
 'تخزين كتلي عبر IP: الخادم يرى قرصاً بعيداً كأنه محلي.');
E('fc','file','Fibre Channel / FCoE','Storage area networks',[1,2],'EtherType 0x8906 (FCoE)','INCITS T11',
 'Dedicated lossless storage networking; FCoE carries FC frames over data-centre Ethernet. NVMe-oF is the modern successor.',
 'شبكات تخزين مخصصة بلا فقدان، و FCoE ينقلها فوق الإيثرنت. و NVMe-oF هو البديل الحديث.',
 [['NVMe-oF (RoCE / TCP / FC)','NVMe commands over fabrics.','أوامر NVMe عبر الشبكة.']]);
E('webdav','file','WebDAV','Web Distributed Authoring and Versioning',[7],'HTTP / HTTPS','RFC 4918',
 'Extends HTTP with methods to edit and manage files on a server; used by Nextcloud.',
 'يوسع HTTP بطرق لتعديل وإدارة الملفات على الخادم.');
E('s3','file','S3 API','Object storage protocol',[7],'HTTPS','AWS (de-facto standard)',
 'REST API for buckets and objects, copied by MinIO, Ceph and most cloud storage.',
 'واجهة REST للحاويات والكائنات، تقلدها MinIO و Ceph وأغلب التخزين السحابي.');

/* ── Voice, video & streaming ── */
E('sip','voice','SIP','Session Initiation Protocol',[7],'UDP/TCP 5060, TLS 5061','RFC 3261',
 'Sets up, changes and ends voice and video calls; the media flows separately over RTP.',
 'ينشئ ويعدل وينهي مكالمات الصوت والصورة، والوسائط تمر منفصلة عبر RTP.',
 [['Methods','REGISTER, INVITE, ACK, BYE, CANCEL, OPTIONS, REFER, SUBSCRIBE/NOTIFY.','الطرق.'],['Responses','1xx, 2xx, 3xx, 4xx, 5xx, 6xx.','الردود.'],['SIP trunk','PBX to provider connection.','ربط المقسم بالمزود.'],['SBC','Session border controller at the network edge.','متحكم حدود الجلسة.']],'sip');
E('rtp','voice','RTP / RTCP','Real-time Transport Protocol',[7],'UDP (even / odd ports)','RFC 3550',
 'Carries timed audio and video with sequence numbers and timestamps; RTCP reports loss and jitter.',
 'ينقل الصوت والصورة مع أرقام تسلسل وأختام زمنية، و RTCP يبلغ عن الفقدان والتذبذب.',
 [['Codecs','G.711 (PCMU/PCMA), G.722, G.729, Opus, H.264, VP8/VP9, AV1.','الترميزات.']],'sip');
E('sdp','voice','SDP','Session Description Protocol',[7],'Inside SIP / WebRTC / RTSP','RFC 8866',
 'Text format describing media streams: codecs, addresses and ports. Not sent alone but carried by signalling.',
 'صيغة نصية تصف الوسائط: الترميزات والعناوين والمنافذ، وتحملها بروتوكولات الإشارة.');
E('stun','voice','STUN / TURN / ICE','NAT traversal for media',[7],'UDP/TCP 3478, TLS 5349','RFC 8489, 8656, 8445',
 'STUN tells a client its public address, TURN relays media when direct paths fail, and ICE tries every candidate pair to pick the best.',
 'STUN يخبر العميل بعنوانه العام و TURN يمرر الوسائط عند فشل الطريق المباشر و ICE يجرب كل الاحتمالات ليختار الأفضل.',[],'webrtc');
E('h323','voice','H.323 / MGCP / SCCP','Legacy VoIP signalling',[7],'TCP 1720 / UDP 2427 / TCP 2000','ITU-T H.323, RFC 3435, Cisco',
 'Older call-control families: H.323 from ITU-T video conferencing, MGCP for media gateways, and Cisco Skinny for IP phones.',
 'عائلات تحكم بالمكالمات أقدم: H.323 لمؤتمرات الفيديو و MGCP للبوابات و Skinny لهواتف سيسكو.',
 [['IAX2','Asterisk\'s single-port VoIP protocol (UDP 4569).','بروتوكول Asterisk.']]);
E('rtsp','voice','RTSP','Real Time Streaming Protocol',[7],'TCP 554','RFC 7826 (2.0)',
 'Remote control for media streams, used by IP cameras and NVRs.','التحكم بتدفقات الوسائط، تستخدمه الكاميرات وأجهزة التسجيل.',
 [['ONVIF','Camera interoperability profile using RTSP plus SOAP.','توافق الكاميرات.']],'rtsp');
E('rtmp','voice','RTMP','Real-Time Messaging Protocol',[7],'TCP 1935','Adobe specification',
 'Pushes live streams from encoders like OBS to platforms.','يدفع البث المباشر من برامج مثل OBS للمنصات.',
 [['RTMPS','RTMP over TLS.','عبر TLS.'],['SRT','Secure Reliable Transport over UDP, a modern alternative.','بديل حديث فوق UDP.'],['WHIP','WebRTC ingest over HTTP.','إدخال عبر WebRTC.']],'rtmp');
E('hls','voice','HLS / MPEG-DASH','HTTP adaptive streaming',[7],'HTTPS','RFC 8216 / ISO/IEC 23009-1',
 'Video split into short segments listed in a playlist; the player switches quality as bandwidth changes. Used by YouTube, Netflix and IPTV apps.',
 'الفيديو مقسم لأجزاء قصيرة في قائمة تشغيل، والمشغل يغير الجودة حسب السرعة. تستخدمه يوتيوب ونتفلكس.',
 [['LL-HLS / LL-DASH / CMAF','Low-latency variants and a shared container.','نسخ منخفضة التأخير.']]);
E('multicastvideo','voice','IPTV multicast','MPEG-TS over UDP multicast',[7],'UDP multicast','ISO/IEC 13818-1',
 'Operators send TV channels as multicast groups that set-top boxes join with IGMP.',
 'المشغلون يرسلون القنوات كمجموعات بث متعدد تنضم لها أجهزة الاستقبال عبر IGMP.',[],'igmp');
}
