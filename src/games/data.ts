export interface GameDownload {
  platform: "macOS" | "Windows";
  label: string;
  sublabel: string;
  url: string;
}

export interface Game {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: "action" | "simulation" | "puzzle" | "arcade" | "rhythm";
  badge: string;
  badgeColor: string; // Tailwind class
  accentColor: string; // Tailwind hex or class
  releaseYear: string;
  playUrl?: string;
  githubUrl?: string;
  statusLabel?: string;
  downloads?: GameDownload[];
  releasesUrl?: string;
  imagePng: string;
  imageWebp: string;
  summary: string;
  fullDescription: string[];
  keyFeatures: {
    title: string;
    description: string;
  }[];
  controls: {
    device:
      | "Desktop Keyboard & Mouse"
      | "Gamepad Controller"
      | "Touchscreen & Mobile";
    items: string[];
  }[];
  techStack: string[];
  stats: {
    label: string;
    value: string;
  }[];
}

export const GAMES: Game[] = [
  {
    id: "puerto-bling",
    title: "Puerto Bling",
    subtitle: "Marbella Vice — Open-World Demo",
    tagline:
      "Sun-Drenched Costa del Sol Supercars, Wakeboarding & Arcade Action in Unreal Engine 5.9",
    category: "action",
    badge: "Open-World Action · UE 5.9",
    badgeColor: "bg-fuchsia-500/10 text-fuchsia-400 border-fuchsia-500/30",
    accentColor: "from-amber-500/20 via-fuchsia-500/10 to-transparent",
    releaseYear: "2026",
    statusLabel: "Desktop Demo · macOS & Windows",
    downloads: [
      {
        platform: "macOS",
        label: "Download for macOS",
        sublabel: "Apple Silicon (.zip)",
        url: "https://github.com/karlhiramoto/karl.github.io/releases/latest/download/PuertoBling-macOS.zip",
      },
      {
        platform: "Windows",
        label: "Download for Windows",
        sublabel: "Windows 64-bit (.zip)",
        url: "https://github.com/karlhiramoto/karl.github.io/releases/latest/download/PuertoBling-Windows.zip",
      },
    ],
    releasesUrl: "https://github.com/karlhiramoto/karl.github.io/releases",
    imagePng: "../images/games/puerto-bling.png",
    imageWebp: "../images/games/puerto-bling.webp",
    summary:
      "Cruise Puerto Banús, carve across La Concha Bay on a wakeboard, and dodge slapstick police pursuits down the Golden Mile in a sun-drenched Unreal Engine 5.9 open-world action demo inspired by real-world Marbella.",
    fullDescription: [
      "Puerto Bling: Marbella Vice pairs coastal Andalusian atmosphere—golden-hour sunlight, palm-lined promenades, whitewashed Old Town alleys, and glowing Vice-Night marinas—with snappy arcade driving and classic Spanish comedy.",
      "Take the wheel of distinct parody supercars like the Lamborgold Aventadoro, trigger a police chase with escalating pursuit sectors, escape onto watercraft in Puerto Banús, and chain wakeboard carves, pops, and tricks while completing Act I missions to build Clout and earn Euros.",
    ],
    keyFeatures: [
      {
        title: "Puerto Banús & Golden Mile Open World",
        description:
          "Explore Puerto Banús Marina, La Concha Bay, Puente Romano, Marbella Club, El Pirulí, Farmacia Gallego, and Plaza de los Naranjos across dynamic Midday, Golden Hour, and Vice Night lighting.",
      },
      {
        title: "Arcade Supercar Handling & Drift Feel",
        description:
          "Responsive weight transfer, controllable powerslides, boost flames, tyre smoke, sparks, curb step-ups, and collision physics tuned across distinct parody supercars.",
      },
      {
        title: "La Concha Bay Watercraft & Wakeboarding",
        description:
          "Deterministic Gerstner wave buoyancy powers marina jet skis and boats—carve outside the wake, build load, launch off waves, and land combo tricks.",
      },
      {
        title: "Spanish Police Pursuit & Comedy",
        description:
          "Readable heat escalation with flanking SUV interceptors, all-blue Spanish lightbars, near misses, escape routes, and slapstick bust sequences.",
      },
      {
        title: "Act I Campaign, Clout & Euro Loop",
        description:
          "Play through varied Act I story beats featuring MetaHuman cast members, subtitles, rank progression, and an earn-and-spend loop.",
      },
      {
        title: "Native UE 5.9 Build with KB & Gamepad",
        description:
          "Packaged native desktop builds for macOS (Apple Silicon) and Windows (64-bit) featuring main menu, pause, graphics/audio/subtitle settings, save/load, and full controller support.",
      },
    ],
    controls: [
      {
        device: "Desktop Keyboard & Mouse",
        items: [
          "WASD / Arrow Keys — Drive, Steer & On-Foot Movement",
          "Space — Handbrake Drift / Wake Jump",
          "Shift — Nitro Boost | F — Rev-Flex / Bling Flex",
          "E — Enter / Exit Vehicle or Watercraft",
          "Q — Cycle Active Landmark / Mission Flow",
          "ESC — Pause Menu, Settings & Save / Load",
        ],
      },
      {
        device: "Gamepad Controller",
        items: [
          "RT / LT — Accelerate & Brake / Reverse",
          "Left Stick — Steer, Move & Carve Wake",
          "A / X — Handbrake Drift & Wake Jump",
          "RB — Nitro Boost | B — Rev-Flex / Bling Flex",
          "Y — Enter / Exit Vehicle or Watercraft",
          "Menu / Options — Pause, Settings & Save / Load",
        ],
      },
    ],
    techStack: [
      "Unreal Engine 5.9",
      "C++",
      "Lumen Global Illumination",
      "MetaHuman",
      "Enhanced Input",
      "macOS & Windows",
    ],
    stats: [
      { label: "Engine", value: "UE 5.9" },
      { label: "Platforms", value: "macOS / Win" },
      { label: "Setting", value: "Marbella" },
      { label: "Input", value: "KB + Pad" },
    ],
  },
  {
    id: "neon-stride",
    title: "Neon Stride",
    subtitle: "3D Cyber Skating Arcade",
    tagline:
      "Mobile-First 3D Synthwave Rollerblading, Rhythm Dance & Downhill Powerslides in Three.js",
    category: "rhythm",
    badge: "3D Synthwave Skating · Three.js",
    badgeColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    accentColor: "from-cyan-500/20 via-fuchsia-500/10 to-transparent",
    releaseYear: "2026",
    playUrl: "https://karlhiramoto.github.io/neon-stride/",
    githubUrl: "https://github.com/karlhiramoto/neon-stride",
    imagePng: "../images/games/neon-stride.png",
    imageWebp: "../images/games/neon-stride.webp",
    summary:
      "A mobile-first, instant-play 3D retro synthwave rollerblading and skating arcade game built with TypeScript, Three.js, procedural BPM-synced Web Audio, and a pure 60 Hz deterministic simulation engine across three distinct skating modes.",
    fullDescription: [
      "Carve glowing synthwave highways in Speed Cardio Rush (90s across escalating 118–146 BPM waves), perform 3-act beat-synced dance routines on a 4-lane rhythm highway in Figure & Freestyle Jam, or bomb a 2,600m banked canyon descent past 95 km/h with spark-throwing switchback powerslides in Downhill Bomb.",
      "Customize your look in a fair-play 3D Skate Garage (4 skate models, 4 LED palettes, and 4 trail styles with normalized physics), compete on deterministic UTC Daily Challenge seeds, race serverless deflate-raw URL ghost replays rendered as a 3D holographic rival, and play seamlessly in Portrait or Landscape on touchscreens and desktop keyboards.",
    ],
    keyFeatures: [
      {
        title: "Speed Cardio Rush (90s · 118–146 BPM)",
        description:
          "Rhythm Double-Push cadence, pass-through beat gates, overhead duck bars, low jump bars, oscillating drones, jump ramps, near-miss chains, and hairpin powerslide snap boosts with 3 energy shields.",
      },
      {
        title: "Figure & Freestyle Jam (3-Act Rhythm Dance)",
        description:
          "4-lane rhythm dance highway across 3 tracks (Midnight Ice, Neon Disco, Hyper Gala) and 3 difficulties (Showcase, Freestyle, Championship) with Axel jumps, spiral holds, glowing floor ribbons, and 3-judge scoring.",
      },
      {
        title: "Downhill Bomb (2,600m Mountain Descent)",
        description:
          "High-speed banked canyon time trial past 95 km/h featuring aero-tuck straights, spark-throwing switchback powerslides, glowing skid marks, slalom time-bonus gates, shortcut ramps, and 3 sector splits.",
      },
      {
        title: "Mobile-First Portrait & Landscape Controls",
        description:
          "Zero-permission Gesture Flow default, orientation-compensated Tilt-to-Carve gyro steering with 1-tap calibration, and multi-touch Arcade Thumb Pads plus 4-lane Figure touch receptors.",
      },
      {
        title: "Fair-Play Skate Garage, Daily Seeds & Ghost Replays",
        description:
          "4 skate models, 4 LED palettes, and 4 trail styles with normalized physics, deterministic UTC Daily Challenges, shareable deflate-raw URL ghost replays, and 1-click emoji scorecards.",
      },
      {
        title: "60 Hz Deterministic Core & Procedural Web Audio",
        description:
          "DOM-free 60 Hz physics powering headless multi-persona AI playtesting and paired-seed A/B balance tuning, paired with a 4-layer BPM-synced Web Audio synth and skating foley engine.",
      },
    ],
    controls: [
      {
        device: "Desktop Keyboard & Mouse",
        items: [
          "A / D or Left / Right — Carve & Figure Edge Steps",
          "Space, W, or Up — Jump / Ollie & Axel Jump",
          "Shift, S, or Down — Powerslide (Snap Boost) & Spiral Hold",
          "C — Duck under Laser Bars / Aero Tuck",
          "Q / E — Spin Left / Right (Mid-Air & Spotlight Rings)",
          "F or Enter — Rhythm Double-Push on Beat",
          "R — Restart Run | P or Esc — Pause & Settings",
        ],
      },
      {
        device: "Touchscreen & Mobile",
        items: [
          "Gesture Flow (Default) — Drag to carve, Swipe Up to jump, Swipe Down & Hold to powerslide/duck, Tap on beat to push",
          "Figure Rhythm Pads — Tap / Hold ◀ ▼ ▲ ▶ lanes on the beat",
          "Tilt-to-Carve — Orientation-aware gyro steering with 1-tap calibration",
          "Arcade Thumb Pads — Multi-touch safe-area buttons in Portrait & Landscape",
        ],
      },
    ],
    techStack: [
      "TypeScript",
      "Three.js",
      "Web Audio API",
      "60 Hz Deterministic Sim",
      "Vite",
      "Vitest",
    ],
    stats: [
      { label: "Game Modes", value: "3" },
      { label: "Sim Rate", value: "60 Hz" },
      { label: "Rendering", value: "3D WebGL" },
      { label: "Input", value: "Touch + KB" },
    ],
  },
  {
    id: "harbor-master",
    title: "Harbor Master",
    subtitle: "Marina Boat Docking Simulator",
    tagline: "Realistic 2D Marina Boat Docking with 3-DOF Hydrodynamics & Rapier2D Physics",
    category: "simulation",
    badge: "Hydrodynamics Simulation",
    badgeColor: "bg-sky-500/10 text-sky-400 border-sky-500/30",
    accentColor: "from-sky-500/20 via-cyan-500/10 to-transparent",
    releaseYear: "2026",
    playUrl: "https://karlhiramoto.github.io/harbor-master/",
    githubUrl: "https://github.com/karlhiramoto/harbor-master",
    imagePng: "../images/games/harbor-master.png",
    imageWebp: "../images/games/harbor-master.webp",
    summary:
      "Berthing a boat in a crowded marina under brisk crosswinds is widely considered one of the ultimate tests of seamanship. Harbor Master simulates this challenging art with physical precision, powered by a 120 Hz 3-DOF Fossen hydrodynamics engine and Rapier2D WebAssembly rigid-body physics.",
    fullDescription: [
      "Unlike arcade steering games, vessels in Harbor Master experience true water drag, cross-body drift, leeward windage, prop walk (the transverse lateral paddle-wheel force of a spinning propeller), and forward prop-wash rudder deflection ('prop kicking').",
      "Captain three distinct vessel types—from an agile 7m outboard runabout to a 250 HP cabin cruiser with bow thrusters, and a classic 12m fin-keel auxiliary sailboat. Deploy rubber side fenders across bow, midships, and quarter presets to cushion gentle kisses (<= 0.9 kn), throw spring-line cleat lassos to pivot cleanly against 25-knot gusts, and earn your Skipper License across a 10-stage progressive campaign or custom wind sandbox.",
    ],
    keyFeatures: [
      {
        title: "120 Hz 3-DOF Fossen Marine Hydrodynamics",
        description:
          "Physics-based lateral drift, surge/sway resistance, and rotational damping formulated from naval architecture equations.",
      },
      {
        title: "Rapier2D Rust/WASM Rigid-Body Engine",
        description:
          "High-performance collision restitution for timber docks, pilings, moored yachts, and protruding rubber fenders.",
      },
      {
        title: "3 Realistic Vessel Classes",
        description:
          "7m Outboard Runabout (200 HP vectored thrust), 8m Cabin Cruiser (250 HP + tunnel bow thrusters), and 12m Auxiliary Sailboat (40 HP diesel, fin keel grip & authentic reverse prop walk).",
      },
      {
        title: "Mooring Gear & Spring-Line Cleat Lasso",
        description:
          "Adjustable side fenders (Bow, Mid, Quarter) prevent costly gelcoat repair bills. Lasso glowing dock cleats within 4.3m to pivot against heavy crosswinds.",
      },
      {
        title: "10-Stage License Campaign & Wind Sandbox",
        description:
          "Progress from calm morning slip departures to 25-knot crosswind berthing, plus a freeform sandbox with configurable wind vectors (0–25 kn, 0°–355°).",
      },
      {
        title: "Hydrodynamic Force X-Ray HUD",
        description:
          "Toggle live force vectors showing thrust, rudder lift, hull drag, and windage in real time, accompanied by procedural Web Audio soundscapes.",
      },
    ],
    controls: [
      {
        device: "Desktop Keyboard & Mouse",
        items: [
          "W / S or Up / Down — Throttle (Reverse, Neutral, Forward 1–4)",
          "A / D or Left / Right — Steer Helm",
          "Q / E — Bow Thruster (Cabin Cruiser)",
          "M or Click Cleat — Attach Spring-Line Lasso",
          "Space — Quick Neutral | C — Center Helm",
          "X — Toggle Force Vector X-Ray | R — Restart Stage",
        ],
      },
      {
        device: "Touchscreen & Mobile",
        items: [
          "Vertical Throttle Lever with tactile detents",
          "Horizontal Helm Arc Slider with auto-center",
          "Bow Thruster Port/Starboard hold buttons",
          "Tap glowing dock cleats to lasso spring line",
        ],
      },
    ],
    techStack: [
      "TypeScript",
      "Rapier2D (Rust/WASM)",
      "HTML5 Canvas 2D",
      "Web Audio API",
      "Fossen Hydrodynamics",
      "Vitest",
    ],
    stats: [
      { label: "Engine Rate", value: "120 Hz" },
      { label: "Vessel Classes", value: "3" },
      { label: "License Stages", value: "10" },
      { label: "Wind Range", value: "0–25 kn" },
    ],
  },
  {
    id: "mahjong",
    title: "Mahjong Solitaire",
    subtitle: "Classic Chinese Tile-Matching Puzzle",
    tagline: "Modern HTML5 Canvas Mahjong with 3D Layer Elevation & Guaranteed-Solvable Deals",
    category: "puzzle",
    badge: "Solvable 3D Puzzle",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    accentColor: "from-emerald-500/20 via-teal-500/10 to-transparent",
    releaseYear: "2026",
    playUrl: "https://karlhiramoto.github.io/mahjong/",
    githubUrl: "https://github.com/karlhiramoto/mahjong",
    imagePng: "../images/games/mahjong.png",
    imageWebp: "../images/games/mahjong.webp",
    summary:
      "A modern, responsive web-based Mahjong Solitaire puzzle rendered on HTML5 Canvas. Features vibrant procedural vector tiles, authentic 3D layered elevation with ivory and jade acrylic side walls, guaranteed-solvable deals, and an intelligent hint solver.",
    fullDescription: [
      "Mahjong Solitaire challenges players to clear a multi-layered pyramid of 144 tiles by identifying and matching identical open pairs. In this browser edition, every tile is generated entirely procedurally using vector mathematics—ensuring razor-sharp resolution on high-DPI Retina screens without blurred bitmap textures.",
      "Players can toggle seamlessly between a realistic 3D angled perspective with directional sun lighting, multi-layer drop shadows, and side walls, and a classic flat 2D top-down view. A reverse layer-peeling algorithm mathematically guarantees that every deal is 100% winnable, eliminating unwinnable deadlocks. An automated solver framework even allows you to watch an AI bot complete games in real time.",
    ],
    keyFeatures: [
      {
        title: "3D Angled Elevation & 2D Flat Toggle",
        description:
          "Realistic 3D perspective with physical ivory & jade side walls, progressive drop shadows, and layer-based sun lighting (press V to toggle).",
      },
      {
        title: "100% Solvable Deal Generator",
        description:
          "Reverse layer-peeling simulation constructs boards backwards, mathematically guaranteeing every game has a valid winning path.",
      },
      {
        title: "Procedural Canvas Tile Rendering",
        description:
          "Crisp vector graphics for Dots, Bamboo (including custom 1-Bamboo peacock), English-labeled Characters, Winds, Dragons, and Flowers.",
      },
      {
        title: "Intelligent Hint Engine",
        description:
          "Strategic heuristic analyzes open matching pairs to uncover the highest number of blocked lower-layer tiles, tracking total hints used.",
      },
      {
        title: "3 Board Layouts",
        description:
          "Classic Turtle (144 tiles), Fortress (64 tiles), and Quick Mini (36 tiles) for fast sessions.",
      },
      {
        title: "Autonomous Bot Solver & Visual Auto-Play",
        description:
          "Watch the autonomous solver clear boards move-by-move in browser, backed by headless tests playing 144-tile games in seconds.",
      },
      {
        title: "Procedural Web Audio Synthesizer",
        description:
          "Realistic tile tap clacks, match chimes, hint pings, tile shuffles, and victory fanfare synthesized via Web Audio API.",
      },
    ],
    controls: [
      {
        device: "Desktop Keyboard & Mouse",
        items: [
          "Click — Select / Match free tiles",
          "Mouse Wheel — Smooth zoom in and out",
          "Click & Drag — Pan across zoomed canvas",
          "V — Toggle 3D Perspective / 2D Top-Down View",
          "H — Request Intelligent Hint",
          "U — Undo Move | S — Shuffle Remaining | F — Fit Board",
          "N — New Deal",
        ],
      },
      {
        device: "Touchscreen & Mobile",
        items: [
          "Tap to select and clear matching pairs",
          "Pinch-to-zoom for close-up tile inspection",
          "One-finger drag to pan viewport",
          "Ergonomic bottom toolbar with large touch targets",
        ],
      },
    ],
    techStack: [
      "TypeScript",
      "HTML5 Canvas 2D",
      "Procedural Vector Graphics",
      "Web Audio API",
      "Reverse Peeling Solver",
      "Vitest",
    ],
    stats: [
      { label: "Board Tiles", value: "144" },
      { label: "Winnable Rate", value: "100%" },
      { label: "Layouts", value: "3" },
      { label: "View Modes", value: "3D / 2D" },
    ],
  },
  {
    id: "botica",
    title: "Farmacia Gallego",
    subtitle: "Botica de Guardia",
    tagline: "Andalusian Pharmacy Simulation & Mini-Game Collection",
    category: "arcade",
    badge: "Pharmacy Simulation",
    badgeColor: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    accentColor: "from-amber-500/20 via-lime-500/10 to-transparent",
    releaseYear: "2026",
    playUrl: "https://karlhiramoto.github.io/botica/",
    githubUrl: "https://github.com/karlhiramoto/botica",
    imagePng: "../images/games/botica.png",
    imageWebp: "../images/games/botica.webp",
    summary:
      "Step behind the counter of an authentic on-call community pharmacy in sun-drenched Andalusia, Spain. Triage patient symptoms, decode messy cursive doctor prescriptions, compound custom magistral formulas, slice barcode flaps, and protect cold-chain vaccines from 42°C heatwaves!",
    fullDescription: [
      "Farmacia Gallego: Botica de Guardia blends authentic pharmaceutical practice, Spanish cultural charm, and addictive arcade gameplay. Set in picturesque towns across Andalusia (Arcos de la Frontera, Seville, Córdoba), players manage on-call shifts across 5 diverse mini-games.",
      "Listen closely to patients at the counter to flag urgent medical emergencies, avoid dangerous drug interactions (like NSAIDs for gastric ulcers), and reject illegal OTC antibiotic requests. In the lab, weigh powders on analytical balances and blend medicinal ointments. Decipher messy handwriting under UV filters, slice prescription barcodes cleanly, and rush temperature-sensitive insulins into refrigeration before the Andalusian summer heat takes its toll.",
    ],
    keyFeatures: [
      {
        title: "5 Diverse Playable Mini-Games",
        description:
          "Symptom Triage (Mostrador), Prescription Handwriting Decoder (Receta Médica), Magistral Compounding Lab (Rebotica), Barcode Slicing & Co-Pay (Corte de Cupón), and Cold-Chain Rush (Cadena de Frío).",
      },
      {
        title: "Authentic Clinical & Regulatory Nuance",
        description:
          "Simulates real Spanish pharmacy protocols: Tarjeta Sanitaria tiers, emergency triage to Urgencias, Punto SIGRE waste disposal, and narcotic safe routing.",
      },
      {
        title: "Bilingual Spanish (es) & English (en)",
        description:
          "Full dual-language support with authentic Andalusian medical dialogue, colloquial expressions, and local culture.",
      },
      {
        title: "Doctor Handwriting Magnifier & UV Filter",
        description:
          "Interactive magnifying loupe and contrast filter to decode Dr. Gregorio's messy cursive prescriptions for dosage, frequency, and active ingredients.",
      },
      {
        title: "Laboratory Magistral Compounding",
        description:
          "Analytical balances, porcelain mortar and pestle grinding, liquid meniscus alignment in graduated cylinders, and hot water bath emulsification.",
      },
      {
        title: "10-Shift Progressive Campaign & Free-Play Arcade",
        description:
          "Earn funds and pharmacy reputation, unlock equipment upgrades, and save progress via localStorage.",
      },
    ],
    controls: [
      {
        device: "Desktop Keyboard & Mouse",
        items: [
          "Click / Drag — Interactive dialog options & item handling",
          "Magnifier Loupe & UV Contrast slider to read prescriptions",
          "Pestle circular stirring motion in compounding lab",
          "Box cutter drag along perforated barcode lines",
        ],
      },
      {
        device: "Touchscreen & Mobile",
        items: [
          "Fully responsive mobile layout with optimized touch targets",
          "Direct touch gestures for dragging medicines, pestle, and pipettes",
          "Quick language switcher (ES/EN) and audio toggle in header",
        ],
      },
    ],
    techStack: [
      "TypeScript",
      "HTML5 Canvas 2D",
      "Web Audio API",
      "Bilingual i18n",
      "LocalStorage Persistence",
      "Vitest",
    ],
    stats: [
      { label: "Mini-Games", value: "5" },
      { label: "Campaign Shifts", value: "10" },
      { label: "Languages", value: "ES / EN" },
      { label: "Backend", value: "0 (Static)" },
    ],
  },
];
