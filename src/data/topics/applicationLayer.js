export const applicationLayerLesson = {
  subjectId: 'computer-networks',
  topicId: 'application-layer',
  meta: {
    level: 'Foundational',
    estimatedTime: '45 min',
    prerequisites: ['Transport Layer'],
  },
  introduction: {
    paragraphs: [
      'The Application Layer defines the protocols end-user software actually speaks over TCP or UDP sockets: translating human domain names via DNS, fetching web pages via HTTP/HTTPS, transferring files via FTP, and exchanging email via SMTP, POP3, and IMAP.',
      'This topic reviews the official GATE CS application-layer syllabus including DNS resolution flows, non-persistent vs persistent HTTP RTT math, email push/pull architecture, client-server sockets, and standard port numbers.',
    ],
    highlights: [
      { label: 'Core Ports', value: 'DNS 53 | HTTP 80 | HTTPS 443 | SMTP 25' },
      { label: 'HTTP RTT Math', value: 'Non-persistent: 2·RTT per object' },
      { label: 'Email Split', value: 'SMTP (Push) vs POP3/IMAP (Pull)' },
    ],
  },
  objectives: [
    'Trace recursive and iterative DNS resolution across local resolver, Root, TLD, and Authoritative servers.',
    'Calculate total web-page fetch time for non-persistent, persistent, and parallel HTTP connections.',
    'Distinguish SMTP, POP3, IMAP, and FTP (separate control port 21 vs data port 20) workflows.',
    'Map standard application protocols to their underlying transport protocol (TCP/UDP), default port numbers, and statefulness.',
  ],
  theory: [
    {
      id: 'protocol-ports',
      heading: '1. Core Application Layer Protocols & Port Reference',
      table: {
        caption: 'High-yield GATE CS application protocol reference table',
        headers: ['Protocol', 'Transport', 'Default Port(s)', 'Statefulness', 'Purpose'],
        rows: [
          ['DNS', 'UDP (TCP >512 B / zone xfer)', '53', 'Stateless', 'Maps domain names to IP records (A, AAAA, CNAME, MX, NS)'],
          ['HTTP', 'TCP', '80', 'Stateless', 'Web request/response (uses Cookies for sessions)'],
          ['HTTPS', 'TCP (+ TLS)', '443', 'Stateless', 'Encrypted HTTP over TLS (supplementary: cert handshake)'],
          ['FTP', 'TCP', '21 (ctrl), 20 (data)', 'Stateful', 'Out-of-band file transfer (control + data connections)'],
          ['SMTP', 'TCP', '25 (587 submit)', 'Stateful', 'Pushes email from sender MUA→MTA and MTA→MTA'],
          ['POP3', 'TCP', '110', 'Stateful', 'Pulls email (usually download-and-delete)'],
          ['IMAP', 'TCP', '143', 'Stateful', 'Syncs email folders on server across devices'],
          ['DHCP', 'UDP', '67 (srv), 68 (cli)', 'Stateful lease', 'Dynamic IP assignment (DORA)'],
          ['SSH / Telnet', 'TCP', '22 / 23', 'Stateful', 'Secure encrypted / plaintext remote shell'],
        ],
      },
    },
    {
      id: 'dns-http',
      heading: '2. DNS Resolution & HTTP Timing Workflows',
      bullets: [
        'DNS hierarchy: Root (.) → Top-Level Domain (.com, .edu, .in) → Authoritative Name Server. Caching with TTL cuts repeated lookup latency dramatically.',
        'Recursive query: resolver asks one server which fetches the entire answer on its behalf. Iterative query: server replies with a referral to the next server down the hierarchy.',
        'Common DNS record types: A (IPv4), AAAA (IPv6), CNAME (alias to canonical hostname), MX (mail server), NS (authoritative name server).',
        'HTTP Non-Persistent (HTTP/1.0): opens a fresh TCP connection per object → 1 RTT (TCP handshake) + 1 RTT (HTTP GET + object) = 2 RTT per object! For base HTML + N embedded objects serially: 2(N + 1) RTT (+ DNS RTTs + transmit times).',
        'HTTP Persistent (HTTP/1.1 default): reuses ONE TCP connection for all objects → 1 RTT (TCP) + 1 RTT (HTML) + N × 1 RTT (non-pipelined) OR just 1 RTT for all N pipelined objects!',
        'HTTP is stateless: servers forget past requests; state (login/cart) is maintained using Cookies, URL tokens, or server sessions.',
      ],
    },
    {
      id: 'email-sockets',
      heading: '3. Email Architecture, FTP & Client-Server Sockets',
      bullets: [
        'Email flow: Sender’s Mail User Agent (MUA) → SMTP (push) → Sender’s Mail Transfer Agent (MTA) → SMTP (push) → Receiver’s Mail Server → POP3 or IMAP (pull) → Receiver’s MUA.',
        'SMTP transmits 7-bit ASCII natively; MIME extensions encode attachments, images, and non-ASCII text.',
        'FTP is "out-of-band": control commands stay open on TCP port 21 while each file transfer spawns a separate TCP data connection (port 20 in active mode).',
        'Client-Server Sockets: Server executes socket() → bind(port) → listen() → accept() (blocks until client connects); Client executes socket() → connect(server_ip, port) → send()/recv().',
      ],
    },
  ],
  definitions: [
    { term: 'Stateless Protocol', definition: 'Protocol where the server retains no session history between requests (e.g., HTTP without cookies).' },
    { term: 'Out-of-Band Control', definition: 'Sending commands over a separate TCP connection from the data payload (classic FTP: port 21 vs port 20).' },
    { term: 'MX Record', definition: 'DNS resource record identifying the canonical mail-exchange server responsible for accepting email for a domain.' },
    { term: 'Socket', definition: 'OS endpoint combining an IP address and port number allowing application processes to send/receive over TCP or UDP.' },
  ],
  keyConcepts: [
    'DNS typically uses UDP 53 for fast single-packet queries, switching to TCP 53 for responses > 512 bytes or zone transfers.',
    'Non-persistent HTTP costs 2·RTT per object; persistent pipelined HTTP reduces N embedded objects to ~1 RTT after the HTML.',
    'SMTP is strictly a PUSH protocol; POP3 and IMAP are PULL protocols used only between receiver mail server and receiver client.',
    'FTP maintains control state on port 21 throughout the session; HTTP is stateless.',
  ],
  diagrams: [
    {
      id: 'dns-http-flow-diagram',
      title: 'DNS Name Resolution & HTTP Request Workflow',
      caption: 'Browser resolves hostname to IP via DNS (UDP 53), then establishes TCP and requests the web object over HTTP/HTTPS.',
      takeaway: 'Cached DNS records eliminate Step 1 RTTs on subsequent visits to the same domain.',
    },
  ],
  examples: [
    {
      title: 'Example 1: Non-Persistent vs Persistent HTTP Fetch Time',
      problem: 'A web page has 1 base HTML file and 5 small images (negligible transmission time). RTT between client and server is 30 ms, and DNS is cached. Compare total time for (a) non-persistent HTTP (serial), (b) persistent non-pipelined HTTP, and (c) persistent pipelined HTTP.',
      steps: [
        'Total objects = 1 HTML + 5 images = 6 objects.',
        '(a) Non-persistent serial: 2 RTT × 6 objects = 12 RTT = 12 × 30 = 360 ms.',
        '(b) Persistent non-pipelined: 1 RTT (TCP) + 6 × 1 RTT = 7 RTT = 7 × 30 = 210 ms.',
        '(c) Persistent pipelined: 1 RTT (TCP) + 1 RTT (HTML) + 1 RTT (all 5 images together) = 3 RTT = 3 × 30 = 90 ms.',
      ],
      answer: 'Non-persistent = 360 ms | Persistent non-pipelined = 210 ms | Persistent pipelined = 90 ms.',
    },
    {
      title: 'Example 2: DNS Lookup + Non-Persistent HTTP Delay',
      problem: 'Fetching a page (base HTML + 3 objects) requires visiting 3 DNS servers sequentially (RTT₁ = 15 ms, RTT₂ = 25 ms, RTT₃ = 40 ms). Server RTT₀ = 50 ms. Ignore transmit time. Find total time with non-persistent serial HTTP.',
      steps: [
        'Total DNS lookup time = RTT₁ + RTT₂ + RTT₃ = 15 + 25 + 40 = 80 ms.',
        'Web objects = 1 HTML + 3 embedded = 4 objects.',
        'Non-persistent HTTP time = 4 × (2 × RTT₀) = 8 × 50 = 400 ms.',
        'Grand total = 80 + 400 = 480 ms.',
      ],
      answer: 'Total elapsed time = 480 ms.',
    },
    {
      title: 'Example 3: Identifying End-to-End Email Protocols',
      problem: 'Alice sends an email with a PDF attachment from her laptop (Thunderbird) to Bob, who reads it later on both his phone and laptop. List the exact protocol sequence.',
      steps: [
        'PDF attachment encoded into ASCII-safe format using MIME.',
        'Alice’s client → Alice’s mail server: SMTP (push, TCP 25/587).',
        'Alice’s mail server → Bob’s mail server: SMTP (push, TCP 25).',
        'Bob’s phone & laptop retrieve and stay synchronized with Bob’s mail server: IMAP (pull, TCP 143). (POP3 would usually download & delete instead of syncing folders.)',
      ],
      answer: 'MIME → SMTP (client→MTA) → SMTP (MTA→MTA) → IMAP (server→multiple clients).',
    },
  ],
  preAssessment: [
    {
      id: 'app-pre-1',
      question: 'Which protocol is used by a mail client to PUSH an outgoing email to a mail server?',
      options: ['POP3', 'IMAP', 'SMTP', 'SNMP'],
      correctIndex: 2,
      explanation: 'SMTP is the push protocol for sending email; POP3 and IMAP are pull protocols for retrieving email.',
    },
    {
      id: 'app-pre-2',
      question: 'What default port and transport protocol does standard DNS querying primarily use?',
      options: ['TCP 80', 'UDP 53', 'TCP 21', 'UDP 161'],
      correctIndex: 1,
      explanation: 'DNS uses UDP port 53 for fast request-response lookups (and TCP 53 for zone transfers / oversized replies).',
    },
    {
      id: 'app-pre-3',
      question: 'HTTP itself is described as which type of protocol?',
      options: ['Stateful connectionless', 'Stateless', 'Peer-to-peer routing', 'Out-of-band binary'],
      correctIndex: 1,
      explanation: 'HTTP servers store no built-in state between requests; cookies/sessions are layered on top when state is needed.',
    },
  ],
  postAssessment: [
    {
      id: 'app-post-1',
      question: 'A web page contains 1 base HTML file and 4 embedded images (DNS cached, negligible object transmission time). How many RTTs are needed with non-persistent serial HTTP?',
      options: ['5 RTT', '6 RTT', '9 RTT', '10 RTT'],
      correctIndex: 3,
      explanation: 'Non-persistent HTTP spends 2 RTT per object (1 TCP + 1 GET). For 5 total objects: 5 × 2 = 10 RTT.',
    },
    {
      id: 'app-post-2',
      question: 'Why does FTP use TWO separate TCP connections (ports 21 and 20 in active mode)?',
      options: [
        'One for IPv4 and one for IPv6',
        'Out-of-band separation: persistent control commands on port 21 and file data on port 20',
        'To replace DNS resolution',
        'To compress HTML headers',
      ],
      correctIndex: 1,
      explanation: 'FTP keeps its stateful control channel on port 21 and opens a fresh data connection on port 20 for transfers.',
    },
    {
      id: 'app-post-3',
      question: 'Which DNS record type maps an alias hostname (like www.example.com) to a canonical domain name (like example.com)?',
      options: ['A', 'AAAA', 'CNAME', 'MX'],
      correctIndex: 2,
      explanation: 'CNAME (Canonical Name) provides domain aliasing; A maps to IPv4, AAAA to IPv6, and MX to mail servers.',
    },
    {
      id: 'app-post-4',
      question: 'Which sequence of BSD socket system calls is executed by a TCP server to accept an incoming client connection?',
      options: [
        'socket() → connect() → send()',
        'socket() → bind() → listen() → accept()',
        'listen() → bind() → connect() → recv()',
        'accept() → socket() → bind()',
      ],
      correctIndex: 1,
      explanation: 'A server creates a socket, binds it to a local port, marks it passive with listen(), and blocks in accept().',
    },
  ],
};
