// --- 1. WATER CANVAS ENGINE (respects prefers-reduced-motion) ---
const canvas = document.getElementById('vortexCanvas');
const ctx = canvas ? canvas.getContext('2d', { alpha: true }) : null;

const blueShades = ["14, 116, 144", "14, 165, 233", "56, 189, 248", "186, 230, 253"];

let width, height, maxRadius, cx, cy, dpr = 1;
let flushSpeedMultiplier = 1;
let mainParticles = [];
let mistParticles = [];
let animFrameId = null;
let canvasPaused = false;

const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Fewer particles on small screens / reduced motion
function particleCounts() {
    if (prefersReducedMotion()) return { main: 0, mist: 0 };
    const w = window.innerWidth || 800;
    if (w < 640) return { main: 40, mist: 60 };
    if (w < 1024) return { main: 70, mist: 100 };
    return { main: 100, mist: 150 };
}

function resize() {
    if (!canvas || !ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const cssW = parent.clientWidth;
    const cssH = parent.clientHeight;

    dpr = Math.min(window.devicePixelRatio || 1, prefersReducedMotion() ? 1 : 2);
    canvas.width = Math.floor(cssW * dpr);
    canvas.height = Math.floor(cssH * dpr);
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    width = cssW;
    height = cssH;
    cx = width / 2;
    cy = height / 2;
    maxRadius = Math.hypot(width, height) * 0.55;

    initParticles();
}

function initParticles() {
    const counts = particleCounts();
    mainParticles = Array.from({ length: counts.main }, (_, i) => ({
        angle: Math.random() * Math.PI * 2,
        radius: 20 + Math.random() * maxRadius,
        speed: 0.0015 + Math.random() * 0.0035,
        size: 30 + Math.random() * 25,
        color: blueShades[i % blueShades.length],
        opacity: 0.12 + Math.random() * 0.18
    }));

    mistParticles = Array.from({ length: counts.mist }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius: Math.random() * maxRadius,
        speed: 0.005 + Math.random() * 0.01,
        size: 2 + Math.random() * 6,
        opacity: 0.3 + Math.random() * 0.5
    }));
}

function drawCrispBubble(x, y, size, color, opacity) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, `rgba(${color}, ${opacity * 1.4})`);
    g.addColorStop(0.7, `rgba(${color}, ${opacity * 0.8})`);
    g.addColorStop(1, "transparent");

    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 1.8})`;
    ctx.beginPath();
    ctx.arc(x - size * 0.25, y - size * 0.25, size * 0.18, 0, Math.PI * 2);
    ctx.fill();
}

function animateWater() {
    if (!ctx || canvasPaused) {
        animFrameId = null;
        return;
    }

    ctx.fillStyle = "rgba(1, 8, 20, 0.28)";
    ctx.fillRect(0, 0, width, height);

    mainParticles.forEach(p => {
        const speedFactor = (1 + (1 - p.radius / maxRadius) * 2) * flushSpeedMultiplier;
        p.angle -= p.speed * speedFactor;
        p.radius -= 0.35 * speedFactor;
        if (p.radius < 5) p.radius = maxRadius;

        const x = cx + Math.cos(p.angle) * p.radius * 1.4;
        const y = cy + Math.sin(p.angle) * p.radius;
        const dynamicSize = p.size * (p.radius / maxRadius);
        drawCrispBubble(x, y, Math.max(3, dynamicSize), p.color, p.opacity);
    });

    mistParticles.forEach(p => {
        p.angle -= p.speed * flushSpeedMultiplier;
        p.radius -= 0.7 * flushSpeedMultiplier;
        if (p.radius < 3) p.radius = maxRadius;

        const x = cx + Math.cos(p.angle) * p.radius * 1.4;
        const y = cy + Math.sin(p.angle) * p.radius;
        ctx.fillStyle = `rgba(224, 242, 254, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    animFrameId = requestAnimationFrame(animateWater);
}

function startCanvas() {
    if (!canvas || !ctx) return;
    canvasPaused = prefersReducedMotion();
    if (canvasPaused) {
        // Static subtle background — no animation
        if (animFrameId) cancelAnimationFrame(animFrameId);
        animFrameId = null;
        ctx.fillStyle = "rgba(2, 6, 23, 1)";
        ctx.fillRect(0, 0, width || canvas.width, height || canvas.height);
        return;
    }
    if (!animFrameId) animateWater();
}

function stopCanvas() {
    canvasPaused = true;
    if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
    }
}

if (canvas && ctx) {
    window.addEventListener('resize', () => {
        resize();
        startCanvas();
    });
    if (window.matchMedia) {
        window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
            resize();
            startCanvas();
        });
    }
    resize();
    startCanvas();
}


// --- International Plumbing Code — Random Code (changes on every page load) ---
// Plain-language paraphrases of common IPC requirements (not verbatim copyrighted code text).
const ipcCodes = [
    { code: 'IPC 301.1', title: 'Scope — General Regulations', summary: 'This section establishes that Chapter 3 applies to the general regulations governing materials, fittings, appliances, and the installation of plumbing systems. It sets the foundation for how pipes are selected, protected, supported, tested, and identified. Work that does not meet these baseline rules is not considered code-compliant, even if later chapters appear to be satisfied.' },
    { code: 'IPC 303.1', title: 'Identification of materials', summary: 'Each length of pipe, fitting, and fixture material must be marked by the manufacturer so the type, grade, and standard can be verified in the field. Inspectors and installers rely on these marks to confirm that only approved materials enter the system. Unmarked, rebranded, or unknown products are not acceptable substitutes and must be rejected before installation.' },
    { code: 'IPC 305.1', title: 'Protection of pipes and plumbing components', summary: 'Piping and related components must be protected from corrosion, impact, abrasion, and other damage that could cause leaks or structural failure. Where pipes pass through concrete, masonry, or corrosive soils, sleeves, coatings, wrap, or other approved protection is required. Temporary protection during construction is also expected so finished systems are not damaged before occupancy.' },
    { code: 'IPC 305.4', title: 'Freezing', summary: 'Water, soil, and waste pipes must be protected from freezing. In cold climates this means burial below the frost line outdoors, or adequate insulation and heat where pipes run through unheated spaces. A frozen pipe that bursts can flood a structure; prevention is far cheaper than remediation.' },
    { code: 'IPC 308.1', title: 'General — Piping support', summary: 'All plumbing piping must be supported to prevent sagging, stress at joints, and damage from vibration or thermal movement. Support spacing depends on pipe material and diameter; hangers, straps, and anchors must be compatible with the pipe so they do not cut or corrode it over time.' },
    { code: 'IPC 312.1', title: 'Required tests', summary: 'Drain, waste, vent, and water-distribution systems must be tested before they are concealed or put into service. Typical tests use water or air pressure held for a specified period while joints are inspected for leaks. A failed test means the system cannot be approved until the defect is corrected and the test is repeated.' },
    { code: 'IPC 405.3', title: 'Water closets, urinals, lavatories and bidets', summary: 'Fixtures must be installed so they are accessible for use and cleaning, with proper clearances from walls and other fixtures. Seals at the floor or wall must prevent leakage into the structure. Improper setting is a common source of chronic odor and floor damage.' },
    { code: 'IPC 406.1', title: 'Automatic clothes washers', summary: 'Clothes washers require an approved drain receptor or standpipe of adequate size, and a water supply with an accessible shutoff. The discharge must not back up into the machine or flood the laundry area. Proper air gaps or standpipe height prevent contamination of the potable supply.' },
    { code: 'IPC 417.1', title: 'Showers', summary: 'Shower compartments and receptors must be watertight, properly sloped to the drain, and constructed of approved materials. Thresholds, liners, and sealing details keep water out of the wall and floor assembly. A poorly built shower pan is one of the most expensive residential plumbing failures to repair.' },
    { code: 'IPC 504.6', title: 'Requirements for discharge piping', summary: 'Temperature and pressure relief valve discharge piping on water heaters must be of approved material, full size, and terminate in a safe location where the discharge will be visible and will not cause injury or property damage. Plugging or reducing the discharge line is a serious safety violation.' },
    { code: 'IPC 608.1', title: 'General — Protection of potable water supply', summary: 'The potable water supply must be protected from contamination by backflow, back-siphonage, and cross-connections. Approved devices such as air gaps, vacuum breakers, and reduced-pressure principle assemblies are required based on the degree of hazard. Unprotected connections to boilers, irrigation, or chemical systems are not allowed.' },
    { code: 'IPC 701.2', title: 'Sewer required', summary: 'Every building with plumbing fixtures must be connected to a public sewer or to an approved private sewage disposal system. Temporary or makeshift discharges to the ground or storm system are prohibited. Proper connection protects public health and the environment.' },
    { code: 'IPC 708.1', title: 'Cleanouts required', summary: 'Cleanouts must be installed at required intervals and at changes of direction so the drainage system can be cleared of stoppages without cutting pipe. Accessible cleanouts save time and money when a drain backs up; buried or omitted cleanouts turn a simple clearing into a major excavation.' },
    { code: 'IPC 903.1', title: 'Roof extension', summary: 'Vent pipes that terminate outdoors must extend through the roof (or approved sidewall location) a required distance above the surface and away from openings into the building. Proper termination prevents sewer gas from entering living spaces and maintains trap seals.' },
    { code: 'IPC 1002.1', title: 'Fixture traps', summary: 'Each plumbing fixture must be protected by a water seal trap that prevents sewer gas from entering the building. Traps must be of approved design and size, properly vented, and accessible for cleaning. A dry or missing trap is a common cause of odor complaints.' },
    { code: 'IPC 1101.2', title: 'Disposal of stormwater and groundwater', summary: 'Stormwater and groundwater must not be discharged into the sanitary sewer unless the system is specifically designed as a combined sewer. Sump pumps, foundation drains, and area drains should discharge to the yard, storm system, or other approved location. Improper connections overload treatment plants and increase basement backup risk.' },
    { code: 'IPC 1113.1', title: 'Sump pump discharge', summary: 'Sump pumps that remove groundwater or stormwater must discharge to an approved location outside the sanitary sewer where local rules require separation. Check valves, sealed lids, and properly sized discharge lines keep basements dry and protect the public collection system from excess wet-weather flow.' },
    { code: 'IPC 1401.1', title: 'Subsurface landscape irrigation systems — Scope', summary: 'Subsurface landscape irrigation systems that apply nonpotable water must be designed so effluent does not surface, pond, or migrate to potable wells and streams. Setbacks from property lines, buildings, and water sources; soil evaluation; and dosing controls are part of a compliant design. Surface irrigation with untreated gray water is restricted or prohibited in many jurisdictions.' }
];

function showRandomIpcCode() {
    const pick = ipcCodes[Math.floor(Math.random() * ipcCodes.length)];
    const numEl = document.getElementById('ipcCodeNum');
    const titleEl = document.getElementById('ipcCodeTitle');
    const sumEl = document.getElementById('ipcCodeSummary');
    const linkEl = document.getElementById('ipcCodeLink');
    if (numEl) numEl.textContent = pick.code;
    if (titleEl) titleEl.textContent = pick.title;
    if (sumEl) sumEl.textContent = pick.summary || '';
    if (linkEl) {
        const q = encodeURIComponent('"' + pick.code + '" "International Plumbing Code"');
        linkEl.href = 'https://www.google.com/search?q=' + q;
        linkEl.setAttribute('aria-label', 'Look up ' + pick.code + ' in the International Plumbing Code');
    }
}


// --- 2. CATEGORIES & REAL RSS NEWS ENGINE (with solid fallbacks + localStorage cache) ---
const CACHE_PREFIX = 'vgp_news_';
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

const categories = [
    {
        id: 'ancient',
        name: '🏺 Ancient Plumbing News',
        rssUrl: 'https://news.google.com/rss/search?q=%22ancient+plumbing%22+OR+%22Roman+aqueduct%22+OR+%22Roman+plumbing%22+OR+%22Indus+Valley+plumbing%22+OR+%22history+of+plumbing%22+OR+%22clay+pipe%22+ancient+OR+%22lead+pipe%22+Roman+OR+aqueduct+(archaeology+OR+history+OR+museum)&hl=en-US&gl=US&ceid=US:en',
        fallback: [
            {
                title: "Roman aqueducts: engineering that still shapes modern water supply",
                author: "History of Plumbing",
                pubDate: "2026-04-01T12:00:00Z",
                link: "https://en.wikipedia.org/wiki/Aqueduct_(water_supply)",
                description: "Roman aqueducts moved water for miles with precise grade and stone channels. Many principles—gravity flow, settling basins, and distribution networks—still inform how cities design water systems today.",
                image: null
            },
            {
                title: "Cloaca Maxima: Rome’s great sewer and the birth of urban drainage",
                author: "Archaeology & Infrastructure",
                pubDate: "2026-03-10T12:00:00Z",
                link: "https://en.wikipedia.org/wiki/Cloaca_Maxima",
                description: "The Cloaca Maxima drained the Roman Forum and surrounding districts. It is one of the earliest large-scale urban sewer works and a reminder that public health has always depended on moving waste away from living areas.",
                image: null
            },
            {
                title: "Indus Valley cities: standardized drains and household connections",
                author: "Ancient Urban Studies",
                pubDate: "2026-02-15T12:00:00Z",
                link: "https://en.wikipedia.org/wiki/Sanitation_of_the_Indus_Valley_Civilisation",
                description: "Harappa and Mohenjo-daro featured brick-lined drains, latrines, and covered sewers—evidence of planned sanitation thousands of years before modern plumbing codes.",
                image: null
            },
            {
                title: "Lead pipes (fistulae) in Roman plumbing — material lessons for today",
                author: "Materials History",
                pubDate: "2026-01-20T12:00:00Z",
                link: "https://en.wikipedia.org/wiki/Lead_pipe",
                description: "Romans used lead for flexible water service lines. Modern codes ban lead in potable systems; the historical use is a useful reminder of why material standards and corrosion control matter.",
                image: null
            }
        ]
    },
    {
        id: 'state',
        name: '🔥 State Water Heaters',
        rssUrl: 'https://news.google.com/rss/search?q=%22State+Water+Heaters%22+OR+%22State+water+heater%22+OR+%22State+Industries%22+(water+heater+OR+product+OR+launch+OR+hybrid+OR+heat+pump+OR+tankless+OR+commercial+OR+residential)&hl=en-US&gl=US&ceid=US:en',
        fallback: [
            {
                title: "State Water Heaters — residential tank and tankless options for Johnson County homes",
                author: "Product Spotlight",
                pubDate: "2026-06-01T12:00:00Z",
                link: "https://www.statewaterheaters.com/",
                description: "State offers conventional tank, hybrid heat-pump, and tankless water heaters used widely by residential plumbers. Correct sizing, venting, and discharge piping remain critical for safe, efficient installs.",
                image: null
            },
            {
                title: "Heat pump water heaters: efficiency gains and install considerations",
                author: "Efficiency Brief",
                pubDate: "2026-05-12T12:00:00Z",
                link: "https://www.energy.gov/energysaver/heat-pump-water-heaters",
                description: "Hybrid heat-pump units can cut water-heating energy use substantially when space, condensate drainage, and ambient temperature requirements are met. Not every basement or utility closet is a good fit without evaluation.",
                image: null
            },
            {
                title: "T&P relief valve discharge: a non-negotiable safety detail",
                author: "Code & Safety",
                pubDate: "2026-04-08T12:00:00Z",
                link: "https://www.google.com/search?q=IPC+504.6+temperature+pressure+relief+valve+discharge",
                description: "Every tank-style water heater needs a temperature-and-pressure relief valve with full-size discharge piping to a safe termination. Plugged or reduced discharge lines are a serious hazard.",
                image: null
            }
        ]
    },
    {
        id: 'bradford',
        name: '🔵 Bradford White',
        rssUrl: 'https://news.google.com/rss/search?q=%22Bradford+White%22+(water+heater+OR+product+OR+launch+OR+AeroTherm+OR+workforce+OR+training+OR+education+OR+trades+OR+PHCC+OR+%22skilled+trades%22)&hl=en-US&gl=US&ceid=US:en',
        fallback: [
            {
                title: "Bradford White — American-made water heaters for residential service",
                author: "Manufacturer Spotlight",
                pubDate: "2026-06-15T12:00:00Z",
                link: "https://www.bradfordwhite.com/",
                description: "Bradford White manufactures residential and commercial water heaters widely used by independent plumbers. Proper installation, expansion control, and annual maintenance extend service life.",
                image: null
            },
            {
                title: "AeroTherm and hybrid options: when a heat-pump water heater makes sense",
                author: "Product Notes",
                pubDate: "2026-05-01T12:00:00Z",
                link: "https://www.bradfordwhitecorporation.com/",
                description: "Hybrid units combine heat-pump efficiency with electric resistance backup. Installers must verify clearances, condensate handling, and electrical service before recommending a swap.",
                image: null
            },
            {
                title: "Workforce and trades training support from major manufacturers",
                author: "Trades Education",
                pubDate: "2026-03-20T12:00:00Z",
                link: "https://www.bradfordwhitecorporation.com/category/newsroom/",
                description: "Manufacturers and industry groups continue to invest in apprenticeship and continuing education so the next generation of plumbers can install increasingly efficient equipment correctly.",
                image: null
            }
        ]
    },
    {
        id: 'fixtures',
        name: '🚿 Faucets & Fixtures',
        rssUrl: 'https://news.google.com/rss/search?q=Moen+(faucet+OR+shower+OR+Magnetix+OR+Smyth+OR+%22new+product%22+OR+launch)+OR+%22Delta+Faucet%22+(product+OR+launch+OR+faucet+OR+shower+OR+collection)&hl=en-US&gl=US&ceid=US:en',
        fallback: [
            {
                title: "Moen and Delta: reliable residential faucet platforms",
                author: "Fixture Notes",
                pubDate: "2026-06-01T12:00:00Z",
                link: "https://www.moen.com/",
                description: "Cartridge design, finish durability, and available parts support long service life. Matching the valve body to the trim and confirming supply stop quality prevents callbacks.",
                image: null
            },
            {
                title: "Delta multi-function showers and kitchen pull-downs",
                author: "Product Spotlight",
                pubDate: "2026-05-10T12:00:00Z",
                link: "https://www.deltafaucet.com/",
                description: "Multi-function shower systems and magnetic docking kitchen faucets remain popular remodel upgrades. Proper valve rough-in depth and waterproofing details matter as much as the trim finish.",
                image: null
            },
            {
                title: "When to replace stops and supply lines during a faucet swap",
                author: "Field Tip",
                pubDate: "2026-04-02T12:00:00Z",
                link: "https://www.google.com/search?q=replace+shutoff+valves+when+installing+new+faucet",
                description: "Old multi-turn stops and brittle supply lines are a leading cause of post-install leaks. Many pros replace both as standard practice on kitchen and bath faucet upgrades.",
                image: null
            }
        ]
    },
    {
        id: 'local',
        name: '🏠 Local KC Supply',
        rssUrl: 'https://news.google.com/rss/search?q=%22Reeves-Wiedeman%22+OR+%22Reeves+Wiedeman%22+OR+RWCO+OR+%22Neenan+Company%22+OR+%22Neenan+Plumbing%22+OR+%22Pyramid+Pipe%22+OR+%22Pyramid+Pipe+%26+Supply%22+(plumbing+OR+supply)&hl=en-US&gl=US&ceid=US:en',
        fallback: [
            {
                title: "Reeves-Wiedeman — regional plumbing wholesale for Kansas City pros",
                author: "Local Supply Spotlight",
                pubDate: "2026-06-01T12:00:00Z",
                link: "https://www.rwco.com/",
                description: "Reeves-Wiedeman serves contractors across Kansas and Missouri with major lines including Bradford White, Delta, Moen, Kohler, and a full range of pipe, pumps, and fixtures.",
                image: null
            },
            {
                title: "Neenan Showrooms — fixture selection for Johnson County remodels",
                author: "Neenan Company",
                pubDate: "2026-05-20T12:00:00Z",
                link: "https://www.neenanshowroom.com/",
                description: "Trained staff help homeowners and builders select faucets, sinks, tubs, and bath suites. Leawood and Liberty showrooms serve the greater Kansas City and Johnson County market.",
                image: null
            },
            {
                title: "Pyramid Pipe & Supply — Kansas City plumbing wholesale",
                author: "Local Supply Spotlight",
                pubDate: "2026-06-01T12:00:00Z",
                link: "https://www.yelp.com/search?find_desc=Plumbing+Supply+Store&find_loc=Kansas+City%2C+MO",
                description: "Pyramid Pipe & Supply is a trusted local wholesale source for pipe, fittings, and plumbing materials serving contractors throughout the Kansas City metro.",
                image: null
            },
            {
                title: "Local supply partners for Johnson County Master Plumbers",
                author: "Very Good Plumber",
                pubDate: "2026-07-15T12:00:00Z",
                link: "https://verygoodplumber.com",
                description: "Working with Reeves-Wiedeman, Neenan, and Pyramid Pipe keeps parts available fast for water heater swaps, re-pipes, fixture upgrades, and emergency service calls across Overland Park, Olathe, Shawnee, and Lenexa.",
                image: null
            }
        ]
    },
    {
        id: 'waterquality',
        name: '💧 Water Filtration & Treatment',
        rssUrl: 'https://www.pmmag.com/rss/topic/2657-water-treatment',
        fallback: [
            {
                title: "Whole-home water filtration: what Johnson County homeowners should know",
                author: "Water Quality Basics",
                pubDate: "2026-06-01T12:00:00Z",
                link: "https://www.waterone.org/339/Water-Quality-Reports",
                description: "Municipal water in Johnson County meets federal standards, but many households still choose sediment, carbon, or softener systems for taste, scale, or specific contaminant reduction. Start with a recent WaterOne quality report and a clear goal before sizing equipment.",
                image: null
            },
            {
                title: "Water softeners vs. filters — different jobs, different installs",
                author: "Treatment Guide",
                pubDate: "2026-05-15T12:00:00Z",
                link: "https://www.epa.gov/watersense",
                description: "Softeners exchange hardness minerals; carbon and specialty filters target chlorine taste, sediment, or specific chemicals. Bypass valves, drain connections, and correct resin or media sizing are essential for a long-lived system.",
                image: null
            },
            {
                title: "Point-of-use vs. point-of-entry: choosing the right scale",
                author: "Home Systems",
                pubDate: "2026-04-20T12:00:00Z",
                link: "https://www.cdc.gov/healthywater/drinking/public/water_quality.html",
                description: "Under-sink RO or carbon units treat water at one tap. Point-of-entry systems treat water for the whole house. A Master Plumber can help match the technology to your water report and plumbing layout.",
                image: null
            },
            {
                title: "Scale, spots, and tankless water heaters",
                author: "Maintenance Tip",
                pubDate: "2026-03-10T12:00:00Z",
                link: "https://www.google.com/search?q=tankless+water+heater+descaling+hard+water",
                description: "Hard water accelerates scale on heat exchangers. Regular descaling and, where appropriate, softener or template-assisted crystallization devices help protect tankless units in hard-water areas of the Midwest.",
                image: null
            }
        ]
    }
];

let activeCategory = categories[0];
let allArticles = [];

function cacheKey(categoryId) {
    return CACHE_PREFIX + categoryId;
}

function readCache(categoryId) {
    try {
        const raw = localStorage.getItem(cacheKey(categoryId));
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.items) || !parsed.savedAt) return null;
        if (Date.now() - parsed.savedAt > CACHE_TTL_MS) return null;
        return parsed.items;
    } catch (e) {
        return null;
    }
}

function writeCache(categoryId, items) {
    try {
        if (!items || !items.length) return;
        localStorage.setItem(cacheKey(categoryId), JSON.stringify({
            savedAt: Date.now(),
            items: items.slice(0, 20)
        }));
    } catch (e) {
        // Quota or private mode — ignore
    }
}

function triggerFlushAnimation() {
    const overlay = document.getElementById('flushOverlay');
    if (overlay) {
        overlay.classList.add('flushing');
        const status = overlay.querySelector('[data-flush-status]');
        if (status) status.textContent = 'Loading live headlines…';
    }
    flushSpeedMultiplier = prefersReducedMotion() ? 1 : 8;

    setTimeout(() => {
        fetchNews(activeCategory, { forceLive: true });
        if (overlay) overlay.classList.remove('flushing');
        flushSpeedMultiplier = 1;
    }, prefersReducedMotion() ? 400 : 1000);
}

function switchPage(page) {
    const newsSec = document.getElementById('pageNews');
    const aboutSec = document.getElementById('pageAbout');
    const inflowSec = document.getElementById('pageInflow');
    const navNewsBtn = document.getElementById('navNewsBtn');
    const navAboutBtn = document.getElementById('navAboutBtn');
    const navInflowBtn = document.getElementById('navInflowBtn');

    const inactive = 'px-5 py-1.5 rounded-md text-xs font-semibold transition text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';
    const active = 'px-5 py-1.5 rounded-md text-xs font-semibold transition bg-[#0084C8] text-white shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950';

    [newsSec, aboutSec, inflowSec].forEach(el => el && el.classList.add('hidden'));
    [navNewsBtn, navAboutBtn, navInflowBtn].forEach(btn => {
        if (!btn) return;
        btn.className = inactive;
        btn.removeAttribute('aria-current');
    });

    if (page === 'about') {
        if (aboutSec) aboutSec.classList.remove('hidden');
        if (navAboutBtn) {
            navAboutBtn.className = active;
            navAboutBtn.setAttribute('aria-current', 'page');
        }
    } else if (page === 'inflow') {
        if (inflowSec) inflowSec.classList.remove('hidden');
        if (navInflowBtn) {
            navInflowBtn.className = active;
            navInflowBtn.setAttribute('aria-current', 'page');
        }
    } else {
        if (newsSec) newsSec.classList.remove('hidden');
        if (navNewsBtn) {
            navNewsBtn.className = active;
            navNewsBtn.setAttribute('aria-current', 'page');
        }
    }

    // Keep URL hash in sync for shareable deep links (optional, non-breaking)
    try {
        if (history.replaceState) {
            history.replaceState(null, '', page === 'about' ? '#services' : page === 'inflow' ? '#inflow' : '#news');
        }
    } catch (e) {}
}

function extractImageFromItem(item) {
    if (item.enclosure) {
        const enc = item.enclosure;
        const link = enc.link || enc.url || '';
        const type = (enc.type || '').toLowerCase();
        if (link && (type.startsWith('image/') || /\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(link))) {
            return link;
        }
    }
    if (item.thumbnail && String(item.thumbnail).startsWith('http') && !/placeholder|default|no[-_]?image/i.test(item.thumbnail)) {
        return item.thumbnail;
    }
    if (item.description && /<img/i.test(item.description)) {
        const m = String(item.description).match(/<img[^>]+src=["']([^"']+)["']/i);
        if (m && m[1] && m[1].startsWith('http')) return m[1];
    }
    return null;
}

function cleanDescription(html) {
    if (!html) return '';
    let t = String(html).replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
    if (t.length > 200) t = t.substring(0, 200) + '...';
    return t;
}

async function fetchNews(category, options = {}) {
    const newsGrid = document.getElementById('newsGrid');
    const currentCategoryTitle = document.getElementById('currentCategoryTitle');
    const articleCount = document.getElementById('articleCount');
    if (!newsGrid || !category) return;

    const forceLive = !!options.forceLive;

    if (currentCategoryTitle) {
        currentCategoryTitle.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-[#0084C8]"></span> ${escapeHtml(category.name)}`;
    }
    if (articleCount) articleCount.innerText = 'Loading…';

    // 1) Immediate: static fallback so the page is never empty
    const staticFallback = (category.fallback && category.fallback.length) ? category.fallback.slice() : [];
    allArticles = staticFallback.slice();
    if (allArticles.length) renderArticles(allArticles);

    // 2) Cached live results (unless forcing a refresh)
    if (!forceLive) {
        const cached = readCache(category.id);
        if (cached && cached.length) {
            allArticles = cached;
            renderArticles(allArticles);
            if (articleCount) articleCount.innerText = `${cached.length} articles (cached)`;
        }
    }

    // 3) Live RSS via public JSON proxies
    const tryFetch = async (apiBase) => {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const apiUrl = `${apiBase}?rss_url=${encodeURIComponent(category.rssUrl)}`;
        try {
            const res = await fetch(apiUrl, { signal: controller.signal });
            clearTimeout(timeoutId);
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const data = await res.json();
            if (!data || data.status !== 'ok' || !Array.isArray(data.items) || data.items.length === 0) {
                throw new Error('Empty or invalid feed');
            }
            return data.items.map((item) => {
                const image = extractImageFromItem(item);
                return {
                    title: item.title || 'Untitled',
                    author: (item.author || '').replace(/.*\(([^)]+)\).*/, '$1').trim() || category.name.replace(/^[^\w]+/, '').trim() || 'Plumbing News',
                    pubDate: item.pubDate || new Date().toISOString(),
                    link: item.link || '#',
                    description: cleanDescription(item.description),
                    image: image
                };
            }).filter(a => a.title && a.title.length > 3);
        } catch (err) {
            clearTimeout(timeoutId);
            throw err;
        }
    };

    const endpoints = [
        'https://api.rss2json.com/v1/api.json',
        'https://rss2json.com/api.json'
    ];

    let liveArticles = null;
    for (const ep of endpoints) {
        try {
            liveArticles = await tryFetch(ep);
            if (liveArticles && liveArticles.length >= 2) break;
        } catch (err) {
            console.log('Feed attempt failed via', ep, err.message || err);
        }
    }

    if (liveArticles && liveArticles.length >= 2) {
        allArticles = liveArticles;
        writeCache(category.id, liveArticles);
        const searchVal = (document.getElementById('searchInput') || {}).value || '';
        if (!searchVal.trim()) {
            renderArticles(allArticles);
        } else {
            // Re-apply current search filter on new data
            const q = searchVal.toLowerCase();
            const filtered = allArticles.filter(item =>
                (item.title || '').toLowerCase().includes(q) ||
                (item.description || '').toLowerCase().includes(q)
            );
            renderArticles(filtered);
        }
        if (articleCount) articleCount.innerText = `${allArticles.length} articles (live)`;
    } else {
        // Keep whatever we already showed (cache or static fallback)
        if (!allArticles.length && staticFallback.length) {
            allArticles = staticFallback;
            renderArticles(allArticles);
        }
        if (!allArticles.length) {
            if (articleCount) articleCount.innerText = 'Feed temporarily unavailable';
            newsGrid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-400 space-y-3">
                <p>Live news feed is temporarily unavailable.</p>
                <p class="text-sm">Tap <strong class="text-slate-200">Refresh News</strong> to retry, or check back soon. Offline highlights will appear here when available.</p>
            </div>`;
        } else if (articleCount && !String(articleCount.innerText).includes('cached')) {
            articleCount.innerText = `${allArticles.length} articles (offline highlights)`;
        }
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function formatArticleDate(pubDate) {
    try {
        const d = new Date(pubDate);
        if (isNaN(d.getTime())) return '';
        return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch (e) {
        return '';
    }
}

function renderArticles(articles) {
    const newsGrid = document.getElementById('newsGrid');
    const articleCount = document.getElementById('articleCount');
    if (!newsGrid) return;
    newsGrid.innerHTML = '';

    const list = Array.isArray(articles) ? articles : [];
    if (articleCount) {
        articleCount.innerText = `${list.length} article${list.length === 1 ? '' : 's'} available`;
    }

    if (!list.length) {
        newsGrid.innerHTML = `<div class="col-span-full text-center py-10 text-slate-500 text-sm">No articles match your search.</div>`;
        return;
    }

    list.forEach(item => {
        const card = document.createElement('article');
        card.className = 'news-card bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-lg';

        const date = formatArticleDate(item.pubDate);
        const safeTitle = escapeHtml(item.title || 'Untitled');
        const safeAuthor = escapeHtml(item.author || 'Plumbing News');
        const safeDesc = escapeHtml(item.description || '');
        const safeLink = (item.link && String(item.link).startsWith('http')) ? item.link : '#';
        const hasImage = item.image && String(item.image).startsWith('http');

        const thumbBlock = hasImage
            ? `<a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="block aspect-[16/9] overflow-hidden bg-slate-800 border-b border-slate-800">
                    <img src="${escapeHtml(item.image)}" alt="" loading="lazy" referrerpolicy="no-referrer"
                         class="w-full h-full object-cover transition duration-300 hover:scale-[1.03]"
                         onerror="this.closest('a').style.display='none'" />
               </a>`
            : '';

        card.innerHTML = `
            ${thumbBlock}
            <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div>
                    <div class="flex items-center justify-between text-xs text-slate-400 mb-3 gap-2">
                        <span class="bg-slate-800 text-[#0084C8] px-2.5 py-1 rounded border border-slate-700 font-semibold line-clamp-1 max-w-[180px]">${safeAuthor}</span>
                        <time class="text-slate-400 shrink-0">${date}</time>
                    </div>
                    <h4 class="font-bold text-slate-100 text-base mb-2 hover:text-[#0084C8] transition leading-snug">
                        <a href="${safeLink}" target="_blank" rel="noopener noreferrer">${safeTitle}</a>
                    </h4>
                    <p class="text-xs text-slate-400 line-clamp-4 leading-relaxed">${safeDesc}</p>
                </div>
                <a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0084C8] hover:text-sky-300 transition pt-3 border-t border-slate-800/80">
                    Read Full Article
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                </a>
            </div>
        `;

        newsGrid.appendChild(card);
    });
}

function setupCategories() {
    const container = document.getElementById('categoryContainer');
    if (!container) return;
    container.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
            cat.id === activeCategory.id
            ? 'bg-[#0084C8] text-white border-[#0084C8] shadow-md shadow-sky-900/30'
            : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800'
        }`;
        btn.innerText = cat.name;

        btn.addEventListener('click', () => {
            activeCategory = cat;
            document.querySelectorAll('#categoryContainer button').forEach(b => {
                b.className = 'px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800';
            });
            btn.className = 'px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 border focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 bg-[#0084C8] text-white border-[#0084C8] shadow-md shadow-sky-900/30';
            fetchNews(activeCategory);
        });

        container.appendChild(btn);
    });
}

function initFromHash() {
    const hash = (location.hash || '').replace('#', '').toLowerCase();
    if (hash === 'news' || hash === 'feed') return 'news';
    if (hash === 'inflow' || hash === 'joco') return 'inflow';
    return 'about'; // default: Services
}

document.addEventListener('DOMContentLoaded', () => {
    const initial = initFromHash();
    switchPage(initial);
    showRandomIpcCode();
    setupCategories();
    // Only fetch news data up front so cache/fallback is ready; page may not be visible yet
    fetchNews(activeCategory);

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = allArticles.filter(item =>
                (item.title || '').toLowerCase().includes(query) ||
                (item.description || '').toLowerCase().includes(query)
            );
            renderArticles(filtered);
        });
    }

    window.addEventListener('hashchange', () => {
        switchPage(initFromHash());
    });
});
