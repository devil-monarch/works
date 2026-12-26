(() => {
  "use strict";

  const OG = "https://devil-monarch.github.io";

  const MOTIFS = {
    grid: `<svg viewBox="0 0 460 300" width="100%" height="100%" preserveAspectRatio="none"><defs><pattern id="mGrid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.7"/></pattern></defs><rect width="460" height="300" fill="url(#mGrid)"/><rect x="300" y="34" width="124" height="74" rx="10" fill="none" stroke="rgba(103,232,249,0.55)" stroke-width="1.2"/></svg>`,
    windows: `<svg viewBox="0 0 460 300" width="100%" height="100%"><rect x="245" y="28" width="185" height="118" rx="12" fill="none" stroke="rgba(244,114,182,0.5)" stroke-width="1.2"/><line x1="245" y1="50" x2="430" y2="50" stroke="rgba(255,255,255,0.28)"/><circle cx="260" cy="39" r="3" fill="#f43f5e"/><circle cx="272" cy="39" r="3" fill="#f59e0b"/><circle cx="284" cy="39" r="3" fill="#10b981"/><rect x="285" y="96" width="150" height="92" rx="10" fill="rgba(15,23,42,0.35)" stroke="rgba(232,121,249,0.55)" stroke-width="1.2"/></svg>`,
    editorial: `<svg viewBox="0 0 460 300" width="100%" height="100%"><line x1="28" y1="74" x2="432" y2="74" stroke="rgba(255,255,255,0.25)"/><line x1="312" y1="24" x2="312" y2="276" stroke="rgba(244,114,182,0.4)"/><text x="328" y="138" fill="rgba(255,255,255,0.28)" font-family="Georgia,serif" font-style="italic" font-size="68">04</text></svg>`,
    kernel: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g stroke="rgba(16,185,129,0.48)" fill="none" stroke-width="1.1"><rect x="292" y="36" width="136" height="36" rx="6"/><rect x="292" y="84" width="136" height="36" rx="6"/><rect x="292" y="132" width="136" height="36" rx="6"/><path d="M360 72 V84 M360 120 V132"/></g><g fill="rgba(110,231,183,0.7)" font-family="monospace" font-size="10"><text x="306" y="58">CR3 → PML4</text><text x="306" y="106">EPT → HPA</text><text x="306" y="154">eBPF: PASS</text></g></svg>`,
    wave: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g fill="rgba(192,132,252,0.55)"><rect x="280" y="92" width="6" height="44" rx="3"/><rect x="294" y="70" width="6" height="88" rx="3"/><rect x="308" y="52" width="6" height="124" rx="3"/><rect x="322" y="82" width="6" height="64" rx="3"/><rect x="336" y="42" width="6" height="144" rx="3"/><rect x="350" y="66" width="6" height="96" rx="3"/><rect x="364" y="86" width="6" height="56" rx="3"/><rect x="378" y="60" width="6" height="108" rx="3"/><rect x="392" y="96" width="6" height="36" rx="3"/></g></svg>`,
    neural: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g stroke="rgba(56,189,248,0.42)" stroke-width="1"><line x1="290" y1="68" x2="355" y2="54"/><line x1="290" y1="68" x2="355" y2="108"/><line x1="290" y1="138" x2="355" y2="54"/><line x1="290" y1="138" x2="355" y2="108"/><line x1="290" y1="138" x2="355" y2="162"/><line x1="355" y1="54" x2="416" y2="108"/><line x1="355" y1="108" x2="416" y2="108"/><line x1="355" y1="162" x2="416" y2="108"/></g><g fill="#38bdf8"><circle cx="290" cy="68" r="5"/><circle cx="290" cy="138" r="5"/><circle cx="355" cy="54" r="5"/><circle cx="355" cy="108" r="5"/><circle cx="355" cy="162" r="5"/><circle cx="416" cy="108" r="7"/></g></svg>`,
    rings: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g fill="none" stroke="rgba(192,132,252,0.52)" stroke-width="1.2"><circle cx="366" cy="112" r="74" stroke-dasharray="6 5"/><circle cx="366" cy="112" r="50"/><circle cx="366" cy="112" r="24" stroke="#67e8f9"/></g></svg>`,
    saas: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g stroke="rgba(226,232,240,0.28)" fill="none"><rect x="260" y="38" width="174" height="28" rx="6"/><rect x="260" y="76" width="174" height="28" rx="6"/><rect x="260" y="114" width="174" height="28" rx="6"/><rect x="260" y="152" width="174" height="28" rx="6"/></g></svg>`,
    radar: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g fill="none" stroke="rgba(103,232,249,0.42)"><circle cx="362" cy="114" r="76"/><circle cx="362" cy="114" r="48"/><circle cx="362" cy="114" r="20"/><line x1="286" y1="114" x2="438" y2="114"/><line x1="362" y1="38" x2="362" y2="190"/></g><circle cx="390" cy="84" r="4" fill="#f472b6"/><circle cx="332" cy="138" r="4" fill="#67e8f9"/></svg>`,
    packets: `<svg viewBox="0 0 460 300" width="100%" height="100%"><path d="M268 62 L422 92 L268 126 L422 158" fill="none" stroke="rgba(167,139,250,0.6)" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="268" cy="62" r="4.5" fill="#67e8f9"/><circle cx="422" cy="92" r="4.5" fill="#c084fc"/><circle cx="268" cy="126" r="4.5" fill="#67e8f9"/><circle cx="422" cy="158" r="4.5" fill="#10b981"/></svg>`,
    code: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g fill="rgba(251,191,36,0.48)" font-family="monospace" font-size="13"><text x="278" y="64">&gt;&gt;&gt; import wasm</text><text x="278" y="92">def solve(G):</text><text x="294" y="118">return opt</text><text x="278" y="148">0x20080 -&gt; OK</text></g></svg>`,
    arcade: `<svg viewBox="0 0 460 300" width="100%" height="100%"><g fill="none" stroke="rgba(236,72,153,0.48)" stroke-width="1.3"><polygon points="362,38 416,132 308,132"/><polygon points="362,64 396,122 328,122" stroke="#67e8f9"/></g></svg>`
  };

  const ITEMS = [
    {
      id: "ui-aurelia", cat: "uiux", type: "uiux", level: "C3",
      spineA: 0x67e8f9, spineB: 0xf472b6, accentCss: "#67e8f9", glowCss: "rgba(103,232,249,0.26)", motif: MOTIFS.grid,
      badge: "UI/UX PAGE 01 // FINTECH",
      title: "Aurelia Pay — Swiss Fintech UI",
      desc: "Clean light-mode neo-banking interface with live currency conversion, metal card freeze toggle, and hairline Swiss grid discipline.",
      tags: "FIGMA • DESIGN SYSTEM • LIGHT UI", cta: "Open Full Page →",
      bg: "radial-gradient(circle at 80% 20%, rgba(103,232,249,0.40), transparent 55%), linear-gradient(135deg, rgba(248,250,252,0.18), rgba(15,23,42,0.62))"
    },
    {
      id: "os", cat: "worlds", type: "link", level: "C5",
      spineA: 0xf43f5e, spineB: 0xe879f9, accentCss: "#fb7185", glowCss: "rgba(244,63,94,0.28)", motif: MOTIFS.windows,
      badge: "LIVE BUILD // WEB DESKTOP",
      title: "MONARCH OS & eBPF Guard",
      desc: "Bootable Arch/Hyprland browser desktop with draggable glass windows, live GitHub REST telemetry, and an interactive Kernel eBPF syscall filter.",
      tags: "HTML5 • JS • KERNEL eBPF • PWA", cta: "Launch on OG Site ↗",
      href: `${OG}/os.html`,
      bg: "radial-gradient(circle at 20% 25%, rgba(244,63,94,0.34), transparent 55%), linear-gradient(135deg, rgba(15,23,42,0.62), rgba(30,27,75,0.65))"
    },
    {
      id: "ui-kuro", cat: "uiux", type: "uiux", level: "C7",
      spineA: 0xf472b6, spineB: 0xfde68a, accentCss: "#f472b6", glowCss: "rgba(244,114,182,0.26)", motif: MOTIFS.editorial,
      badge: "UI/UX PAGE 02 // EDITORIAL",
      title: "Kuro Atelier — Luxury Commerce",
      desc: "High-fashion brutalist editorial storefront featuring oversized serif typography, interactive garment colorways, and minimal bag flow.",
      tags: "EDITORIAL • SERIF • E-COMMERCE UI", cta: "Open Full Page →",
      bg: "radial-gradient(circle at 75% 80%, rgba(244,114,182,0.38), transparent 55%), linear-gradient(135deg, rgba(39,35,32,0.62), rgba(15,23,42,0.68))"
    },
    {
      id: "systems", cat: "systems", type: "link", level: "T2",
      spineA: 0x10b981, spineB: 0x38bdf8, accentCss: "#34d399", glowCss: "rgba(16,185,129,0.28)", motif: MOTIFS.kernel,
      badge: "LIVE BUILD // 7 SIMULATORS",
      title: "OS, VT-x/EPT & eBPF Systems Lab",
      desc: "Seven browser-native systems simulators: CPU Scheduler, Virtual Memory, x86 Debugger, VM-Exit, ELF32 CrackMe, Intel VT-x/EPT Walker & eBPF.",
      tags: "KERNEL • x86 • VT-x • SECCOMP", cta: "Launch on OG Site ↗",
      href: `${OG}/systems-lab.html`,
      bg: "radial-gradient(circle at 30% 75%, rgba(16,185,129,0.36), transparent 55%), linear-gradient(135deg, rgba(6,78,59,0.40), rgba(15,23,42,0.72))"
    },
    {
      id: "ui-solstice", cat: "uiux", type: "uiux", level: "T4",
      spineA: 0xc084fc, spineB: 0x38bdf8, accentCss: "#c084fc", glowCss: "rgba(192,132,252,0.28)", motif: MOTIFS.wave,
      badge: "UI/UX PAGE 03 // SPATIAL GLASS",
      title: "Solstice — Spatial Audio OS",
      desc: "Vibrant aurora-backed frosted glass media player with working track switching, real-time EQ sliders, and spatial depth cues.",
      tags: "GLASSMORPHISM • SPATIAL • MEDIA UI", cta: "Open Full Page →",
      bg: "radial-gradient(circle at 25% 20%, rgba(192,132,252,0.48), transparent 55%), radial-gradient(circle at 80% 80%, rgba(56,189,248,0.42), transparent 55%)"
    },
    {
      id: "ai-lab", cat: "ai", type: "link", level: "T7",
      spineA: 0x38bdf8, spineB: 0x818cf8, accentCss: "#38bdf8", glowCss: "rgba(56,189,248,0.28)", motif: MOTIFS.neural,
      badge: "LIVE BUILD // 5 AI TOOLS",
      title: "Interactive AI & ML Mini-Lab v2",
      desc: "Zero-library Neural Network backpropagation, Transformer Self-Attention heatmaps, Draw-a-Digit (0–9) Classifier, A* Pathfinding & K-Means.",
      tags: "NEURAL NETS • TRANSFORMER • CANVAS", cta: "Launch on OG Site ↗",
      href: `${OG}/ai-lab.html`,
      bg: "radial-gradient(circle at 75% 25%, rgba(56,189,248,0.42), transparent 55%), linear-gradient(135deg, rgba(12,74,110,0.46), rgba(15,23,42,0.72))"
    },
    {
      id: "kvm", cat: "systems", type: "link", level: "T10",
      spineA: 0xa855f7, spineB: 0x38bdf8, accentCss: "#c084fc", glowCss: "rgba(168,85,247,0.30)", motif: MOTIFS.rings,
      badge: "OPEN SOURCE // C & LINUX KVM",
      title: "tiny-kvm-vmm (16 & 64-Bit VMM)",
      desc: "From-scratch Linux /dev/kvm hypervisor in C booting 64-bit Long Mode guests with 4-level page tables, COM1 serial VM-Exits & green CI.",
      tags: "C11 • /dev/kvm • x86-64 • PAGING", cta: "Inspect GitHub Repo ↗",
      href: "https://github.com/devil-monarch/tiny-kvm-vmm",
      bg: "radial-gradient(circle at 50% 25%, rgba(168,85,247,0.45), transparent 55%), linear-gradient(135deg, rgba(59,7,100,0.46), rgba(15,23,42,0.76))"
    },
    {
      id: "ui-linearis", cat: "uiux", type: "uiux", level: "T12",
      spineA: 0xe2e8f0, spineB: 0x67e8f9, accentCss: "#e2e8f0", glowCss: "rgba(226,232,240,0.22)", motif: MOTIFS.saas,
      badge: "UI/UX PAGE 04 // SAAS PRODUCT",
      title: "Linearis — Monochrome AI SaaS",
      desc: "Ultra-crisp keyboard-first dark SaaS workspace with interactive issue status cycling, sprint filtering, and tight developer ergonomics.",
      tags: "SAAS • PRODUCT UI • DARK MODE", cta: "Open Full Page →",
      bg: "radial-gradient(circle at 80% 25%, rgba(148,163,184,0.32), transparent 55%), linear-gradient(135deg, rgba(24,24,27,0.72), rgba(9,9,11,0.86))"
    },
    {
      id: "world", cat: "worlds", type: "link", level: "L1",
      spineA: 0x22d3ee, spineB: 0xf472b6, accentCss: "#22d3ee", glowCss: "rgba(34,211,238,0.28)", motif: MOTIFS.radar,
      badge: "LIVE BUILD // THREE.JS 3D",
      title: "3D Cyber-Sanctuary (9 Monoliths)",
      desc: "Walkable Three.js courtyard with 9 holographic monoliths, live Courtyard Radar, Arcade Trophy Pedestal, eBPF Dome Defense & 5 Shards.",
      tags: "THREE.JS • WEB AUDIO • 3D WORLD", cta: "Enter 3D World ↗",
      href: `${OG}/world.html`,
      bg: "radial-gradient(circle at 20% 80%, rgba(34,211,238,0.40), transparent 55%), radial-gradient(circle at 80% 20%, rgba(244,114,182,0.35), transparent 55%)"
    },
    {
      id: "net-lab", cat: "systems", type: "link", level: "L3",
      spineA: 0x8b5cf6, spineB: 0x10b981, accentCss: "#a78bfa", glowCss: "rgba(139,92,246,0.28)", motif: MOTIFS.packets,
      badge: "LIVE BUILD // NET & SECURITY",
      title: "Networks & Security Lab",
      desc: "Interactive TCP 3-Way Handshake with packet loss/RTO retransmission, TLS 1.3 Diffie-Hellman key math, and a Token-Bucket DDoS Firewall.",
      tags: "TCP/IP • TLS 1.3 • FIREWALL", cta: "Launch on OG Site ↗",
      href: `${OG}/net-lab.html`,
      bg: "radial-gradient(circle at 60% 70%, rgba(139,92,246,0.42), transparent 55%), linear-gradient(135deg, rgba(30,27,75,0.55), rgba(15,23,42,0.76))"
    },
    {
      id: "ide", cat: "ai", type: "link", level: "L5",
      spineA: 0xf59e0b, spineB: 0x38bdf8, accentCss: "#fbbf24", glowCss: "rgba(245,158,11,0.28)", motif: MOTIFS.code,
      badge: "LIVE BUILD // WEBASSEMBLY",
      title: "MONARCH Python WASM IDE & Shaders",
      desc: "Execute real CPython 3.12 directly inside the browser via Pyodide WebAssembly, paired with a 60 FPS WebGL GLSL Raymarching Studio.",
      tags: "PYODIDE • CPYTHON 3.12 • GLSL", cta: "Launch Python IDE ↗",
      href: `${OG}/ide.html`,
      bg: "radial-gradient(circle at 25% 30%, rgba(251,191,36,0.38), transparent 55%), linear-gradient(135deg, rgba(69,26,3,0.42), rgba(15,23,42,0.76))"
    },
    {
      id: "games", cat: "worlds", type: "link", level: "S1",
      spineA: 0xec4899, spineB: 0xef4444, accentCss: "#f472b6", glowCss: "rgba(236,72,153,0.30)", motif: MOTIFS.arcade,
      badge: "LIVE BUILD // 15 GAMES + STUDIO",
      title: "Crimson Arcade & Client Studio",
      desc: "15 offline-capable browser games (including swept-ray CCD Crimson Ricochet) plus live 24/7 Discord bot & Playwright scraping sandboxes.",
      tags: "15 GAMES • DISCORD.PY • PLAYWRIGHT", cta: "Open 15-Game Hub ↗",
      href: `${OG}/games.html`,
      bg: "radial-gradient(circle at 70% 30%, rgba(236,72,153,0.42), transparent 55%), linear-gradient(135deg, rgba(80,7,36,0.45), rgba(15,23,42,0.76))"
    }
  ];

  window.PORTFOLIO_DATA = {
    OG,
    PORTRAIT: "me.jpeg",
    EMAIL: "avinaba.maity0@gmail.com",
    ITEMS,
    UI_PAGES: ITEMS.filter((it) => it.type === "uiux").map((it) => it.id)
  };

  window.STYLE_ENGINES = window.STYLE_ENGINES || [];
})();
