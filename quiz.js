const QUESTIONS = [
  { type:"single", q:"What does R1 use as the MAC address of the destination when constructing the frame that will go from R1 to Server B?",
    exhibit:"R1       MAC 00-0B-85-7F-86-B0   IPv4 192.168.10.1\nS1       MAC 00-0B-85-D0-BB-F7   IPv4 192.168.11.1\nServer B MAC 00-0B-85-7F-0A-0B   IPv4 192.168.10.16\nPC A     MAC 00-0B-85-7F-47-00   IPv4 192.168.12.10\n\nTopology: PC A - (cloud) - R1 - S1 - Server B",
    options:["If the destination MAC address that corresponds to the IPv4 address is not in the ARP cache, R1 sends an ARP request.","The packet is encapsulated into a PPP frame, and R1 adds the PPP destination address to the frame.","R1 uses the destination MAC address of S1.","R1 leaves the field blank and forwards the data to the PC."], answer:0,
    why:"Server B (192.168.10.16) is on the same network as R1's LAN interface (192.168.10.1), so R1 needs Server B's own MAC address. It checks its ARP cache and, if there is no entry, sends an ARP request. S1 is only a Layer 2 device passing the frame along, so its MAC is not used as the destination. PPP is a serial WAN protocol, not used on this Ethernet LAN, and the field is never left blank." },
  { type:"multi", q:"Which two commands could be used to check if DNS name resolution is working properly on a Windows PC?", hint:"Choose two.",
    options:["nslookup cisco.com","net cisco.com","ping cisco.com","nbtstat cisco.com","ipconfig /flushdns"], answer:[0,2],
    why:"nslookup queries the DNS server directly and shows the address returned. ping cisco.com also has to resolve the name first, so a reply showing the IP address proves DNS is working. nbtstat deals with NetBIOS names, net cisco.com is not a valid use of that command, and ipconfig /flushdns only clears the local DNS cache without testing anything." },
  { type:"single", q:"What IPv4-related DNS record type is used by a DNS server in response to a host requesting a web server address via the URL?",
    options:["A record","NS record","MX record","AAAA record"], answer:0,
    why:"An A record maps a hostname to an IPv4 address. An AAAA record is the IPv6 equivalent, an NS record identifies the authoritative name server, and an MX record identifies a mail server." },
  { type:"single", q:"What does the value of the window size specify?",
    exhibit:"Transmission Control Protocol, Src Port: https (443), Dst Port: 53167\n  Sequence number: 1   Acknowledgment number: 2\n  Header length: 32 bytes\n  Flags: 0x010 (ACK)\n  Window size: 8017   <-- value in question\n  Checksum: 0xfdcl [validation disabled]",
    options:["the amount of data that can be sent at one time","the total number of bits received during this TCP session","the amount of data that can be sent before an acknowledgment is required","a random number that is used in establishing a connection with the 3-way handshake"], answer:2,
    why:"The TCP window size is how much data the sender may transmit before it must wait for an acknowledgment. It is the basis of TCP flow control. It is not the total received, and the random number used in the three-way handshake is the initial sequence number." },
  { type:"single", q:"A network administrator enters the service password-encryption command into the configuration mode of a router. What does this command accomplish?",
    options:["This command encrypts passwords as they are transmitted across serial WAN links.","This command prevents someone from viewing the running configuration passwords.","This command enables a strong encryption algorithm for the enable secret password command.","This command automatically encrypts passwords in configuration files that are currently stored in NVRAM.","This command provides an exclusive encrypted password for external service personnel who are required to do router maintenance."], answer:1,
    why:"service password-encryption scrambles plain-text passwords in the running configuration so they cannot be read over someone's shoulder. It does not encrypt traffic on WAN links, it does not affect enable secret (which is already hashed), and it does not rewrite files already saved in NVRAM until the configuration is saved again." },
  { type:"single", q:"A user issues a ping 198.51.100.5 command and receives a response that includes a code of 3. What does this code represent?",
    options:["port unreachable","host unreachable","protocol unreachable","network unreachable"], answer:0,
    why:"In the ICMP Destination Unreachable message, code 3 means port unreachable. Network unreachable is code 0, host unreachable is code 1, and protocol unreachable is code 2." },
  { type:"single", q:"Two network interns are working for a company that is installing new networks with both copper and fiber-optic cabling. The interns are reviewing information in preparation for the work. What is a property of a fiber-optic connector?",
    options:["A straight-tip connector locks securely with a “twist-on/twist-off” bayonet-style mechanism.","An LC connector is a widely-adopted LAN and WAN connector that uses a push-pull mechanism to ensure positive insertion.","An LC connector is a smaller version of the straight-tip connector.","A Duplex Multimode LC connector is similar to an SC connector, but uses a duplex connector."], answer:0,
    why:"The ST (straight-tip) connector is the one that locks with a twist-on/twist-off bayonet-style mechanism. The push-pull description belongs to the SC connector, and the LC connector is a small-form-factor connector in its own right, not a smaller ST or a duplex SC." },
  { type:"single", q:"How do goodput, throughput, and bandwidth relate to network data transmissions?",
    options:["Goodput is always lower than throughput, which is generally lower than bandwidth.","Throughput is always lower than bandwidth, which is generally lower than goodput.","Goodput is always lower than bandwidth, which is generally lower than throughput.","Throughput is always lower than goodput, which is generally lower than bandwidth."], answer:0,
    why:"Bandwidth is the theoretical capacity of the link. Throughput is what is actually measured, and it is generally lower because of congestion and overhead. Goodput counts only the usable application data, after removing protocol overhead and retransmissions, so it is always lower than throughput." },
  { type:"single", q:"Although CSMA/CD is still a feature of Ethernet, why is it no longer necessary?",
    options:["the virtually unlimited availability of IPv6 addresses","the use of CSMA/CA","the use of full-duplex capable Layer 2 switches","the development of half-duplex switch operation","the use of Gigabit Ethernet speeds"], answer:2,
    why:"CSMA/CD detects collisions on shared, half-duplex media. Full-duplex switch ports give each device its own send and receive path, so collisions no longer occur. CSMA/CA is a wireless method, and neither IPv6 addresses nor higher speeds remove collisions." },
  { type:"single", q:"What routing table entry has a next hop address associated with a destination network?",
    options:["directly-connected routes","local routes","remote routes","C and L source routes"], answer:2,
    why:"A remote route points to a network that is not directly attached, so it needs a next-hop address to get there. Directly connected (C) and local (L) routes are on the router's own interfaces, so they list an exit interface instead." },
  { type:"match", q:"Match the IPv6 address to the IPv6 address type.",
    items:["FE80:0:56BA:FFEE:A0B4:47FF:FE36:532B","FF02::2","2001:DB8:A1:0B:C78::1","FE80::1","FF02::1:FF3A:25C9","2001:DB8:10::12"],
    choices:["Link-Local","Global Unicast","Multicast"], answer:[0,2,1,0,2,1],
    why:"FE80::/10 addresses are link-local. 2001:DB8:: addresses are global unicast (2000::/3). Addresses starting with FF are multicast: FF02::2 is the all-routers group and FF02::1:FF3A:25C9 is a solicited-node multicast address. Both start with FF, not FE80, so they are multicast, not link-local." },
  { type:"match", q:"Place the ICMPv6 ND messages in the correct function category.",
    items:["Neighbor solicitation","Router solicitation","Router advertisement","Redirect"],
    choices:["Providing address resolution","Supporting dynamic address allocation and SLAAC","Informing a better next-hop selection"], answer:[0,1,1,2],
    why:"Neighbor solicitation (and advertisement) resolve an IPv6 address to a MAC address, taking the place of ARP. Router solicitation and router advertisement support dynamic addressing and SLAAC, since the router tells hosts the prefix to use. A redirect tells a host about a better next hop for a destination." },
  { type:"single", q:"What type of Ethernet cable would be used to connect one switch to another switch when neither switch supports the auto-MDIX feature?",
    options:["straight-through","crossover","coaxial","rollover"], answer:1,
    why:"Like devices (switch to switch) need a crossover cable, so that one device's transmit pins meet the other's receive pins, unless auto-MDIX adjusts it automatically. Straight-through is for unlike devices, rollover is for console access, and coaxial is not used for Ethernet switch links." },
  { type:"single", q:"The command output is from a wireless DHCP host connected to a Linksys integrated router. What can be determined from the output?",
    exhibit:"C:\\>ipconfig\nEthernet adapter Wireless Network Connection:\n\n   IP Address. . . . . . . . . . . : 192.168.10.100\n   Subnet Mask . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . : 192.168.1.1\n\nC:\\>ping 192.168.1.1\nPinging 192.168.1.1 with 32 bytes of data:\nRequest timed out.\nRequest timed out.\nRequest timed out.\nRequest timed out.",
    options:["There is a DNS problem.","A new wireless NIC needs to be installed.","The DHCP configuration needs to be checked.","The connection to the SSID needs to be verified.","An incorrect cable is being used between the host and the router."], answer:2,
    why:"The host address (192.168.10.100 /24) and the default gateway (192.168.1.1) are on different networks, which is why the ping fails. Since the host got these settings by DHCP, the DHCP configuration on the router is where the problem is. The host has an address, so the NIC and the wireless connection are working, and a ping by IP address does not involve DNS." }
];

const $ = id => document.getElementById(id);
const show = id => ["start","quiz","results"].forEach(s => $(s).hidden = s !== id);
let cur = 0, name = "", answers = [];

const fmt = (q, a) => {
  if (a == null || (Array.isArray(a) && !a.length)) return "(no answer)";
  if (q.type === "single") return q.options[a];
  if (q.type === "multi") return a.map(i => q.options[i]).join("; ");
  return q.items.map((t, i) => `${q.choices[a[i]] ?? "(blank)"} -> ${t}`).join("; ");
};
const fmtCorrect = q => q.type === "single" ? q.options[q.answer]
  : q.type === "multi" ? q.answer.map(i => q.options[i]).join("; ")
  : q.items.map((t, i) => `${q.choices[q.answer[i]]} -> ${t}`).join("; ");
const isRight = (q, a) => {
  if (a == null) return false;
  if (q.type === "single") return a === q.answer;
  if (q.type === "multi") return a.length === q.answer.length && q.answer.every(i => a.includes(i));
  return q.answer.every((c, i) => a[i] === c);
};

function render() {
  const q = QUESTIONS[cur], a = answers[cur];
  $("progress").textContent = `Question ${cur + 1} of ${QUESTIONS.length}`;
  $("fill").style.width = `${(cur / QUESTIONS.length) * 100}%`;
  $("qText").textContent = q.q;
  $("hint").textContent = q.hint || (q.type === "match" ? "Pick the utility for each description." : "");
  $("exhibit").hidden = !q.exhibit; $("exhibit").textContent = q.exhibit || "";
  $("ansErr").hidden = true;
  const box = $("answers"); box.innerHTML = "";
  if (q.type === "match") {
    q.items.forEach((t, i) => {
      const row = document.createElement("div"); row.className = "match";
      const sel = document.createElement("select"); sel.setAttribute("aria-label", t);
      sel.innerHTML = `<option value="">Select…</option>` + q.choices.map((c, j) => `<option value="${j}">${c}</option>`).join("");
      if (a && a[i] != null) sel.value = a[i];
      sel.onchange = () => { const arr = answers[cur] || Array(q.items.length).fill(null); arr[i] = sel.value === "" ? null : +sel.value; answers[cur] = arr; };
      const span = document.createElement("span"); span.textContent = t;
      row.append(span, sel); box.append(row);
    });
  } else {
    q.options.forEach((o, i) => {
      const lab = document.createElement("label"); lab.className = "opt";
      const inp = document.createElement("input");
      inp.type = q.type === "multi" ? "checkbox" : "radio"; inp.name = "opt";
      inp.checked = q.type === "multi" ? !!(a && a.includes(i)) : a === i;
      inp.onchange = () => {
        if (q.type === "multi") { const s = new Set(answers[cur] || []); inp.checked ? s.add(i) : s.delete(i); answers[cur] = [...s].sort((x, y) => x - y); }
        else answers[cur] = i;
      };
      const span = document.createElement("span"); span.textContent = o;
      lab.append(inp, span); box.append(lab);
    });
  }
  $("backBtn").disabled = cur === 0;
  $("nextBtn").textContent = cur === QUESTIONS.length - 1 ? "Finish quiz" : "Next";
}

function answered(q, a) {
  if (a == null) return false;
  if (q.type === "multi") return a.length > 0;
  if (q.type === "match") return a.every(x => x != null);
  return true;
}

function next() {
  const q = QUESTIONS[cur];
  if (!answered(q, answers[cur])) {
    $("ansErr").textContent = q.type === "match" ? "Match every description before continuing." : "Choose an answer before continuing.";
    $("ansErr").hidden = false; return;
  }
  if (cur === QUESTIONS.length - 1) return finish();
  cur++; render();
}

function buildReport() {
  const score = QUESTIONS.filter((q, i) => isRight(q, answers[i])).length;
  const lines = [`Name: ${name}`, `Quiz: ${CONFIG.QUIZ_TITLE}`, `Score: ${score}/${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`, `Submitted: ${new Date().toLocaleString()}`, ""];
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    lines.push(`Q${i + 1}. ${q.q}`, `Result: ${ok ? "CORRECT" : "INCORRECT"}`, `Student answer: ${fmt(q, answers[i])}`);
    if (!ok) lines.push(`Correct answer: ${fmtCorrect(q)}`);
    lines.push("");
  });
  return { score, text: lines.join("\n") };
}

async function finish() {
  show("results");
  const { score, text } = buildReport();
  $("score").textContent = `${name}, you scored ${score} of ${QUESTIONS.length} (${Math.round(score / QUESTIONS.length * 100)}%)`;
  const rev = $("review"); rev.innerHTML = "";
  QUESTIONS.forEach((q, i) => {
    const ok = isRight(q, answers[i]);
    const d = document.createElement("div"); d.className = "rv " + (ok ? "ok" : "no");
    const h = document.createElement("h3"); h.innerHTML = `<span class="tag">${ok ? "Correct" : "Incorrect"}</span>`;
    h.append(`${i + 1}. ${q.q}`);
    const p1 = document.createElement("p"); p1.textContent = "Your answer: " + fmt(q, answers[i]);
    d.append(h, p1);
    if (!ok) { const p2 = document.createElement("p"); p2.textContent = "Correct answer: " + fmtCorrect(q); d.append(p2); }
    const p3 = document.createElement("p"); p3.textContent = (ok ? "Why this is right: " : "Why: ") + q.why;
    d.append(p3); rev.append(d);
  });
  $("mailLink").href = `mailto:${CONFIG.TEACHER_EMAIL}?subject=${encodeURIComponent(`${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`)}&body=${encodeURIComponent(text)}`;
  const st = $("emailStatus");
  if (!CONFIG.WEB3FORMS_KEY || CONFIG.WEB3FORMS_KEY.startsWith("PASTE")) {
    st.textContent = "Automatic emailing is not set up yet. Use the button below to send your results.";
    $("mailFallback").hidden = false; return;
  }
  st.textContent = "Sending your results…";
  try {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: CONFIG.WEB3FORMS_KEY, subject: `${CONFIG.QUIZ_TITLE} - ${name} - ${score}/${QUESTIONS.length}`, from_name: name, name, score: `${score}/${QUESTIONS.length}`, message: text })
    });
    const j = await r.json();
    if (!j.success) throw new Error(j.message);
    st.textContent = "Your results were emailed to your instructor.";
  } catch (e) {
    st.textContent = "Your results could not be sent automatically. Use the button below to email them.";
    $("mailFallback").hidden = false;
  }
}

$("startBtn").onclick = () => {
  name = $("name").value.trim();
  if (!name) { $("nameErr").hidden = false; $("name").focus(); return; }
  $("nameErr").hidden = true; cur = 0; answers = []; show("quiz"); render();
};
$("name").addEventListener("keydown", e => { if (e.key === "Enter") $("startBtn").click(); });
$("nextBtn").onclick = next;
$("backBtn").onclick = () => { if (cur > 0) { cur--; render(); } };
$("retryBtn").onclick = () => { $("mailFallback").hidden = true; show("start"); };
