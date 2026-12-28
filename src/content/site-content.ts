/**
 * Fusion Infotech — Single Editable Content File
 *
 * Every claim, number, heading, and commitment below is taken verbatim
 * from the supplied Corporate Profile | 2026 Appendix.
 * Table of contents and page numbers are intentionally excluded.
 */

export const SITE_URL = "https://fusioninfotech.co";

export const company = {
  profileBadge: "CORPORATE PROFILE | 2026",
  name: "Fusion Infotech",
  wordmark: "FUSION INFOTECH",
  tagline: "Engineering Reliable Infrastructure for a Connected Future",
  verticalsBanner:
    "TELECOM INFRASTRUCTURE • OFC & HDD • ELECTRICAL & POWER • PIS & TRAFFIC SYSTEMS • TURNKEY & O&M",
  verticalsList: [
    "Telecom Infrastructure",
    "OFC & HDD",
    "Electrical & Power",
    "PIS & Traffic Systems",
    "Turnkey & O&M",
  ],
  address: {
    label: "Head Office",
    registeredLabel: "Registered & Corporate Office",
    line1: "B/304, Namrata Complex, Honey Park Road,",
    line2: "Adajan, Surat - 395009, Gujarat, India",
    full: "B/304, Namrata Complex, Honey Park Road, Adajan, Surat - 395009, Gujarat, India",
    city: "Surat",
    state: "Gujarat",
    postalCode: "395009",
    country: "India",
    mapEmbedUrl:
      "https://www.google.com/maps?q=Namrata+Complex,+Honey+Park+Road,+Adajan,+Surat+395009,+Gujarat,+India&output=embed",
  },
  contact: {
    gstin: "24KBWPS6817N1ZD",
    gstinQuickFact: "24KBWPS6817N1ZD (Registered in Gujarat)",
    phoneDisplay: "+91 63533 40277",
    phoneHref: "tel:+916353340277",
    whatsappNumber: "916353340277",
    whatsappHref: "https://wa.me/916353340277",
    email: "support@fusioninfotech.co",
    emailHref: "mailto:support@fusioninfotech.co",
  },
  quickFacts: [
    {
      label: "Registered Entity Name",
      value: "Fusion Infotech",
    },
    {
      label: "GST Registration Number",
      value: "24KBWPS6817N1ZD (Registered in Gujarat)",
    },
    {
      label: "Core Business Verticals",
      value:
        "Telecom (Active & Passive), OFC & HDD, Electrical & Power, PIS, Traffic Signals, Turnkey & O&M",
    },
    {
      label: "Clientele Segment",
      value:
        "Tier-1 Telecom Operators, Global OEMs, ISPs, Municipal Corporations & Government Bodies",
    },
  ],
  closingLine:
    "THANK YOU FOR CONSIDERING FUSION INFOTECH AS YOUR INFRASTRUCTURE PARTNER",
} as const;

export const navigation = {
  items: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Working Partners", href: "/projects-and-clients/" },
    { label: "Technologies", href: "/services/" },
    { label: "Commitments", href: "/safety-and-quality/" },
    { label: "Contact", href: "/contact/" },
  ],
  ctaLabel: "Contact Us",
  secondaryCtaLabel: "Explore Technologies",
} as const;

export const otdrSections = [
  { id: "hero", code: "00", label: "Signal Origin" },
  { id: "underground", code: "01", label: "HDD & Ducts" },
  { id: "services", code: "02", label: "Services" },
  { id: "about-snapshot", code: "03", label: "About" },
  { id: "delivery", code: "04", label: "Delivery" },
  { id: "smart-city", code: "05", label: "Smart City" },
  { id: "clients-safety", code: "06", label: "Clients & HSE" },
  { id: "contact-panel", code: "07", label: "Contact" },
] as const;

export const about = {
  title: "About Fusion Infotech",
  subtitle:
    "Building the Backbone of Modern Communication and Urban Infrastructure",
  paragraphs: [
    "Fusion Infotech is a professionally managed infrastructure engineering and technology services company specializing in Telecom, Electrical, Communication, and Smart Urban Infrastructure solutions. Headquartered in Surat, Gujarat, we deliver end-to-end capabilities spanning Engineering Consultation, Survey & Design, Installation & Commissioning (I&C), Operation & Maintenance (O&M), Regulatory Liaisoning, and Turnkey Project Execution for both government agencies and leading private sector enterprises.",
    "In an era defined by rapid digital transformation, high-speed broadband expansion, and smart city modernization, infrastructure reliability is mission-critical. Fusion Infotech bridges the gap between complex engineering design and disciplined on-ground execution. Backed by a dedicated team of qualified technocrats, field engineers, fiber splicers, electrical specialists, and project managers, we ensure every assignment is delivered within stringent Service Level Agreements (SLAs), budget parameters, and safety benchmarks.",
  ],
  valuePropositionTitle: "Our Integrated Value Proposition",
  valueProposition: [
    {
      title: "Single-Source Turnkey Accountability",
      description:
        "From initial Right-of-Way (ROW) municipal permitting and route surveys to civil trenching, active hardware commissioning, and 24/7 preventive maintenance, clients rely on one accountable partner.",
    },
    {
      title: "Multi-Domain Technical Mastery",
      description:
        "Deep operational expertise across both Active telecom layers (DWDM, OLT, ISP transport networks) and Passive physical layers (OFC, HDD, FTTH, telecom power, and traffic/PIS systems).",
    },
    {
      title: "Agility & Rapid Mobilization",
      description:
        "A nimble, project-aligned resource model enables fast crew deployment, real-time Daily Progress Report (DPR) broadcasting, and zero-gap project closure.",
    },
  ],
} as const;

export const visionMissionValues = {
  title: "Vision, Mission & Core Values",
  subtitle: "The Strategic Compass Guiding Every Project and Partnership",
  visionTitle: "OUR VISION",
  visionText:
    "To be recognized as a trusted and leading service provider in Telecom, Electrical, and Turnkey Infrastructure Projects—playing a major role in building India's connected future through innovative, reliable, and high-quality engineering solutions that exceed client expectations.",
  missionTitle: "OUR MISSION",
  missionItems: [
    "Deliver high-quality infrastructure services with uncompromising safety and operational efficiency.",
    "Ensure timely, cost-effective project execution with 100% SLA compliance.",
    "Build long-term client partnerships anchored in trust, transparency, and technical excellence.",
    "Continuously upgrade our engineering capabilities, Quality Management Systems, and customer support.",
  ],
  valuesTitle: "Six Pillars of Our Core Values",
  values: [
    {
      code: "01",
      title: "01. Safety First",
      description:
        "We prioritize the health and safety of our employees, clients, the public, and the environment across every stage of the project lifecycle.",
    },
    {
      code: "02",
      title: "02. Uncompromising Quality",
      description:
        "We adhere to strict QA/QC standards and continuous process improvement to deliver defect-free workmanship and durable infrastructure.",
    },
    {
      code: "03",
      title: "03. Technical Innovation",
      description:
        "We embrace modern testing instrumentation, NMS monitoring, trenchless HDD techniques, and smart urban technologies to optimize outcomes.",
    },
    {
      code: "04",
      title: "04. Integrity & Transparency",
      description:
        "We conduct every engagement with honesty, regulatory compliance, accurate DPR reporting, and ethical business practices.",
    },
    {
      code: "05",
      title: "05. Customer Centricity",
      description:
        "Every client is vital to us. We tailor project teams to client requirements and deliver added value that guarantees project success.",
    },
    {
      code: "06",
      title: "06. Timely Delivery",
      description:
        "Through disciplined bucketization, proactive liaisoning, and fast mobilization, we execute projects strictly on schedule and within cost.",
    },
  ],
} as const;

export const organization = {
  title: "Organizational Structure & Governance",
  subtitle:
    "Agile, Client-Aligned Teams Designed for Rapid Troubleshooting and Ownership",
  paragraphs: [
    "At Fusion Infotech, our organizational structure is purposefully engineered to adapt to each client's specific project scale, technical complexity, and geographical footprint. Rather than forcing rigid hierarchies, we deploy dedicated, cross-functional project cells that combine strategic management guidance with skilled on-site technical leadership.",
    "We firmly believe that qualified human capital is the decisive factor in infrastructure delivery. Every assignment is staffed with certified engineers, safety supervisors, liaisoning specialists, and trained field technicians—ensuring clear ownership, rapid escalation handling, and seamless coordination from mobilization to final handover.",
  ],
  hierarchyTitle: "Project Execution & Governance Hierarchy",
  hierarchy: [
    {
      tier: "TIER 01",
      title: "EXECUTIVE LEADERSHIP & MANAGING DIRECTOR",
      detail:
        "Strategic Direction, Key Account Governance, SLA Commitments & Resource Allocation",
    },
    {
      tier: "TIER 02",
      title: "PROJECT MANAGEMENT OFFICE (PMO) & QA/HSE HEAD",
      detail:
        "Bucketization, DPR Broadcasting, Cost Control, Quality Audits & Zero-Incident Safety Compliance",
    },
    {
      tier: "TIER 03",
      title: "DOMAIN ENGINEERING & LIAISONING LEADS",
      detail:
        "Active/Passive Telecom Leads | OFC & Electrical Leads | PIS & Traffic Leads | ROW & Municipal Liaisoning",
    },
    {
      tier: "TIER 04",
      title: "FIELD EXECUTION, SPLICING & 24/7 O&M TEAMS",
      detail:
        "Certified Engineers, Fiber Splicers, HDD Crew, Electricians, FRT (Fault Response Teams) & MIS Analysts",
    },
  ],
  advantagesTitle: "Core Operational Advantages of Our Structure",
  advantages: [
    {
      title: "Tailored Consultation & Supervision",
      description:
        "Project managers are empowered to make on-ground decisions and resolve technical bottlenecks immediately without bureaucratic delays.",
    },
    {
      title: "Dedicated Manpower & Equipment Pools",
      description:
        "In-house availability of optical splicing machines, OTDR testers, power meters, safety PPE kits, and rapid response vehicles.",
    },
    {
      title: "Transparent MIS & Daily Progress Reporting",
      description:
        "Structured tracking through daily progress reports (DPRs), milestone bucketization, and real-time client dashboards.",
    },
  ],
} as const;

export const servicesOverview = [
  {
    id: "telecom-infrastructure",
    code: "SVC-01",
    shortTitle: "Telecom Infrastructure",
    title: "Telecom Infrastructure Solutions",
    subtitle:
      "End-to-End Active and Passive Network Deployment for Carriers & Enterprises",
    summary:
      "As a trusted telecom infrastructure partner, Fusion Infotech supports leading mobile network operators, internet service providers (ISPs), and global telecom equipment manufacturers across both network expansions and greenfield deployments.",
    highlights: [
      "CIENA DWDM Optical Transport Deployment & Upgrades",
      "Nokia OLT (Optical Line Terminal) Large-Scale Rollouts",
      "Underground & Aerial Optical Fiber Cable (OFC) Laying",
      "Duct Integrity Testing (DIT), Cable Blowing & Route Marking",
    ],
  },
  {
    id: "ftth-olt-dwdm",
    code: "SVC-02",
    shortTitle: "FTTH, OLT & DWDM",
    title: "FTTH, OLT & DWDM Optical Solutions",
    subtitle:
      "High-Capacity Fiber-to-the-Home and Dense Wavelength Division Multiplexing",
    summary:
      "Modern broadband demand requires ultra-low latency and multi-gigabit throughput from the core network all the way to residential and enterprise premises. Fusion Infotech delivers specialized engineering for high-density FTTH rollouts, central office OLT deployments, and high-capacity DWDM optical transport links.",
    highlights: [
      "Low-loss fusion splicing (<0.05 dB) & bidirectional OTDR verification",
      "Nokia and multi-vendor OLT chassis & DC power integration",
      "CIENA DWDM platforms, wavelength provisioning & amplifier commissioning",
      "OTDR, connector end-face inspection & BERT prior to AT handover",
    ],
  },
  {
    id: "ofc-hdd-row",
    code: "SVC-03",
    shortTitle: "OFC, HDD & ROW",
    title: "OFC Laying, HDD Works & ROW Liaisoning",
    subtitle:
      "Trenchless Underground Construction & Seamless Statutory Approvals",
    summary:
      "Building resilient underground optical fiber networks in dense urban corridors and highway stretches requires advanced trenchless construction capabilities paired with proactive municipal coordination.",
    highlights: [
      "Horizontal Directional Drilling (HDD) beneath roads, railways & canals",
      "Open Trenching, Micro-Trenching, HDPE ducts & surface reinstatement",
      "Air-assisted cable blowing & IP68-rated underground joint closures",
      "Statutory ROW approvals & utility coordination including SMC",
    ],
  },
  {
    id: "fiber-om",
    code: "SVC-04",
    shortTitle: "Fiber O&M & SLA",
    title: "Fiber Network Operation & Maintenance",
    subtitle:
      "24/7 Proactive Monitoring, Rapid Fault Restoration & High Uptime SLAs",
    summary:
      "Fusion Infotech manages mission-critical fiber networks across leading GSM operators and broadband providers, ensuring maximum network availability through both preventive and corrective maintenance.",
    highlights: [
      "24/7 Dedicated Fault Response Teams (FRT) at strategic nodes",
      "Rapid OTDR fault localization & emergency splicing",
      "Continuous dark fiber monitoring & NMS alerts",
      "Weekly & monthly MIS dashboards and SLA compliance scores",
    ],
  },
  {
    id: "electrical-power",
    code: "SVC-05",
    shortTitle: "Electrical & Power",
    title: "Electrical & Telecom Power Solutions",
    subtitle:
      "Reliable Power Distribution, Earthing & Uninterrupted Backup Systems",
    summary:
      "Every active communication node, data room, and smart city installation relies on clean, uninterrupted, and safe electrical power. Fusion Infotech delivers specialized electrical contracting and telecom power infrastructure services engineered for continuous 24/7 operation.",
    highlights: [
      "SMPS power plants, DC distribution, VRLA / Lithium-ion banks & UPS",
      "LT/HT electrical distribution, armored cabling & LT panels",
      "Maintenance-free chemical earthing, SPDs & lightning arrestors",
      "Thermography inspections, earth resistance & battery discharge audits",
    ],
  },
  {
    id: "smart-mobility",
    code: "SVC-06",
    shortTitle: "Traffic Signals & PIS",
    title: "Smart Mobility: Traffic Signals & PIS",
    subtitle: "Intelligent Urban Transit and Traffic Control Infrastructure",
    summary:
      "Supporting Smart City missions and municipal modernization programs, Fusion Infotech executes turnkey Installation, Commissioning, System Integration, and Maintenance of Intelligent Traffic Signal Systems and Passenger Information Systems (PIS).",
    highlights: [
      "High-brightness LED Passenger Information System (PIS) boards",
      "Traffic signal poles, cantilevers, LED aspects & countdown timers",
      "Integration with central traffic command centers & sensor calibration",
      "Real-time feed verification, pixel audits & preventive O&M",
    ],
  },
] as const;

export const serviceDetails = {
  telecom: {
    id: "telecom-infrastructure",
    code: "SVC-01",
    title: "Telecom Infrastructure Solutions",
    subtitle:
      "End-to-End Active and Passive Network Deployment for Carriers & Enterprises",
    intro:
      "As a trusted telecom infrastructure partner, Fusion Infotech supports leading mobile network operators, internet service providers (ISPs), and global telecom equipment manufacturers across both network expansions and greenfield deployments. Our proven track record encompasses high-precision Active equipment integration as well as rugged Passive physical infrastructure rollouts.",
    activeTitle: "ACTIVE NETWORK DEPLOYMENT",
    activeItems: [
      "CIENA DWDM Optical Transport Deployment & Upgrades",
      "Nokia OLT (Optical Line Terminal) Large-Scale Rollouts",
      "ISP Core & Aggregation Transport Network Deployment",
      "Cisco Enterprise & Carrier Routing/Switching Integration",
      "Network Capacity Upgradation & Hardware Migration",
      "End-to-End Integration, BER Testing & Acceptance Testing (AT)",
    ],
    passiveTitle: "PASSIVE INFRASTRUCTURE DEPLOYMENT",
    passiveItems: [
      "Underground & Aerial Optical Fiber Cable (OFC) Laying",
      "FTTx / FTTH Last-Mile Distribution & Splitter Installation",
      "Fiber Termination, Splicing, Joint Closures & FMS Dressing",
      "Telecom Tower Site Civil, Earthing & Power Infrastructure",
      "Duct Integrity Testing (DIT), Cable Blowing & Route Marking",
      "Complete As-Built Documentation & GIS Route Mapping",
    ],
    scopeTitle: "Representative Telecom Deployment Scope",
    scopeRows: [
      {
        vertical: "Optical Transport & Active Core",
        clients: "Bharti Airtel Ltd., Nokia Corp., Vodafone Idea (Vi)",
        scope:
          "CIENA DWDM installation, large-scale OLT commissioning, network capacity expansion & AT sign-off",
        benchmark: "Zero-downtime cutover & 100% SLA adherence",
      },
      {
        vertical: "Passive Fiber & Broadband Backbone",
        clients:
          "Reliance Jio Infocomm Ltd., Tata Communications, Tata Sky",
        scope:
          "Backbone & metro OFC rollout, FTTx distribution, splicing, testing & end-to-end handover",
        benchmark: "On-schedule closure with full GIS/OTDR logs",
      },
    ],
  },
  ftth: {
    id: "ftth-olt-dwdm",
    code: "SVC-02",
    title: "FTTH, OLT & DWDM Optical Solutions",
    subtitle:
      "High-Capacity Fiber-to-the-Home and Dense Wavelength Division Multiplexing",
    intro:
      "Modern broadband demand requires ultra-low latency and multi-gigabit throughput from the core network all the way to residential and enterprise premises. Fusion Infotech delivers specialized engineering for high-density FTTH rollouts, central office OLT deployments, and high-capacity DWDM optical transport links.",
    ftthTitle: "FTTH (Fiber-to-the-Home) End-to-End Rollout",
    ftthItems: [
      {
        label: "Feasibility & GIS Route Survey",
        text: "Detailed home-pass mapping, pole/duct feasibility analysis, and optical power budget planning.",
      },
      {
        label: "Distribution & Access Network Build",
        text: "Installation of Fiber Distribution Hubs (FDH), splitter boxes, overhead/underground drop cables, and Optical Network Terminals (ONTs).",
      },
      {
        label: "Precision Splicing & Optical Testing",
        text: "Low-loss fusion splicing (<0.05 dB), bidirectional OTDR trace verification, and optical power meter certification.",
      },
    ],
    oltTitle: "OLT & CIENA DWDM Core Commissioning",
    oltItems: [
      {
        label: "OLT Rack & Hardware Installation",
        text: "Large-scale deployment of Nokia and multi-vendor OLT chassis, uplink cards, patch panels, and DC power integration.",
      },
      {
        label: "DWDM Optical Transport Systems",
        text: "Installation, fiber patching, wavelength provisioning, and optical amplifier commissioning for CIENA DWDM platforms.",
      },
      {
        label: "ISP Transport Network Integration",
        text: "End-to-end backhaul connectivity linking access nodes to core data centers with redundant ring protection.",
      },
    ],
    guaranteeTitle: "TECHNICAL PRECISION GUARANTEE",
    guaranteeText:
      "Every optical link commissioned by Fusion Infotech undergoes comprehensive Optical Time-Domain Reflectometer (OTDR) characterization, connector end-face inspection, and bit-error-rate testing (BERT) prior to client Acceptance Testing (AT) handover.",
  },
  ofc: {
    id: "ofc-hdd-row",
    code: "SVC-03",
    title: "OFC Laying, HDD Works & ROW Liaisoning",
    subtitle:
      "Trenchless Underground Construction & Seamless Statutory Approvals",
    intro:
      "Building resilient underground optical fiber networks in dense urban corridors and highway stretches requires advanced trenchless construction capabilities paired with proactive municipal coordination. Fusion Infotech executes complex Optical Fiber Cable (OFC) and Horizontal Directional Drilling (HDD) projects with minimal surface disruption.",
    capabilitiesTitle: "OFC & HDD Execution Capabilities",
    capabilities: [
      {
        label: "Horizontal Directional Drilling (HDD)",
        text: "Trenchless underground boring beneath busy roads, railways, canals, and utility crossings using calibrated HDD rigs and tracking systems.",
      },
      {
        label: "Open Trenching & Micro-Trenching",
        text: "Controlled excavation, HDPE duct laying, warning tape placement, concrete encasement where required, and high-standard surface reinstatement.",
      },
      {
        label: "Cable Blowing & Jointing",
        text: "High-speed air-assisted fiber blowing, manhole/handhole chamber construction, and IP68-rated underground joint closures.",
      },
    ],
    rowTitle: "Right-of-Way (ROW) & Government Liaisoning",
    rowIntro:
      "Permitting delays are the primary bottleneck in linear infrastructure projects. Fusion Infotech provides a complete, end-to-end liaisoning solution backed by established professional relationships with municipal corporations, state highway authorities, traffic police, and local regulators:",
    rowItems: [
      {
        label: "Statutory ROW Approvals",
        text: "Application filing, joint site inspections, demand note verification, and timely permission acquisition from Municipal Corporations (including SMC) and State Authorities.",
      },
      {
        label: "Traffic & Utility Coordination",
        text: "Traffic diversion permits, utilityNOCs (gas, water, power), and compliant restoration sign-offs to prevent penalties or project halts.",
      },
    ],
  },
  om: {
    id: "fiber-om",
    code: "SVC-04",
    title: "Fiber Network Operation & Maintenance",
    subtitle:
      "24/7 Proactive Monitoring, Rapid Fault Restoration & High Uptime SLAs",
    intro:
      "Network downtime translates directly into revenue loss and customer dissatisfaction for telecom operators and ISPs. Fusion Infotech manages mission-critical fiber networks across leading GSM operators and broadband providers, ensuring maximum network availability through both preventive and corrective maintenance.",
    correctiveTitle: "CORRECTIVE MAINTENANCE (MTTR FOCUS)",
    correctiveItems: [
      "24/7 Dedicated Fault Response Teams (FRT) stationed at strategic nodes.",
      "Rapid fiber cut localization using OTDR & immediate emergency splicing.",
      "Minimized Mean Time to Respond (MTTR) and Mean Time to Restore.",
      "Fully equipped mobile splicing vans with spare cable, closures, and power backup.",
    ],
    preventiveTitle: "PREVENTIVE MAINTENANCE & NMS",
    preventiveItems: [
      "Continuous dark fiber monitoring and Network Management System (NMS) alerts.",
      "Scheduled physical route patrolling to identify third-party digging risks early.",
      "Chamber inspection, route marker upkeep, and splice attenuation audits.",
      "Periodic network health checks and comprehensive MIS reporting for clients.",
    ],
    governanceTitle: "O&M Governance & MIS Reporting Framework",
    governanceItems: [
      {
        label: "Mean Time to Respond (MTTR) Optimization",
        text: "Pre-positioned technicians and spares ensure swift mobilization upon alarm generation.",
      },
      {
        label: "Actionable MIS Intelligence",
        text: "Clients receive detailed weekly and monthly MIS dashboards covering fiber health, attenuation trends, third-party encroachment alerts, and SLA compliance scores.",
      },
    ],
  },
  electrical: {
    id: "electrical-power",
    code: "SVC-05",
    title: "Electrical & Telecom Power Solutions",
    subtitle:
      "Reliable Power Distribution, Earthing & Uninterrupted Backup Systems",
    intro:
      "Every active communication node, data room, and smart city installation relies on clean, uninterrupted, and safe electrical power. Fusion Infotech delivers specialized electrical contracting and telecom power infrastructure services engineered for continuous 24/7 operation.",
    capabilitiesTitle: "Core Electrical & Power Capabilities",
    capabilities: [
      {
        label: "Telecom Power Plant & Rectifier Systems",
        text: "Installation and commissioning of SMPS power plants, DC distribution boards, battery banks (VRLA / Lithium-ion), and inverter/UPS systems.",
      },
      {
        label: "LT/HT Electrical Distribution & Cabling",
        text: "Armored power cable laying, cable tray erection, main LT panels, sub-distribution boards, and load balancing for telecom POPs and commercial facilities.",
      },
      {
        label: "Precision Earthing & Lightning Protection",
        text: "Maintenance-free chemical earthing pits, copper/GI earthing strips, surge protection devices (SPDs), and lightning arrestors to safeguard sensitive active electronics.",
      },
      {
        label: "Preventive Electrical Audits & Maintenance",
        text: "Thermography inspections, earth resistance testing, battery discharge testing, and statutory electrical safety compliance.",
      },
    ],
  },
  smartMobility: {
    id: "smart-mobility",
    code: "SVC-06",
    title: "Smart Mobility: Traffic Signals & PIS",
    subtitle: "Intelligent Urban Transit and Traffic Control Infrastructure",
    intro:
      "Supporting Smart City missions and municipal modernization programs, Fusion Infotech executes turnkey Installation, Commissioning, System Integration, and Maintenance of Intelligent Traffic Signal Systems and Passenger Information Systems (PIS).",
    pisBanner: "Digital LED Passenger Information System (PIS)",
    trafficBanner: "Smart Urban LED Traffic Signal Infrastructure",
    pisTitle: "Passenger Information System (PIS)",
    pisItems: [
      {
        label: "Installation & Commissioning (I&C)",
        text: "Mounting, power/data cabling, and controller integration of indoor and outdoor high-brightness LED display boards across transit hubs, bus terminals, and railway concourses.",
      },
      {
        label: "System Testing & Preventive O&M",
        text: "Real-time feed verification, network connectivity diagnostics, pixel health audits, and preventive maintenance to ensure clear commuter visibility.",
      },
    ],
    trafficTitle: "Traffic Signal Projects",
    trafficItems: [
      {
        label: "Signal Poles, Cantilevers & LED Aspects",
        text: "Civil foundation works, pole erection, high-visibility LED traffic signal lights, pedestrian countdown timers, and controller cabinet installation.",
      },
      {
        label: "System Integration & Synchronization",
        text: "Integration with central traffic command centers, loop/sensor calibration, and rigorous field testing for smooth urban traffic flow.",
      },
    ],
  },
} as const;

export const methodology = {
  title: "Turnkey Execution Methodology",
  subtitle: "Disciplined Lifecycle Management from Survey to Final Handover",
  intro:
    "Fusion Infotech's turnkey delivery model eliminates multi-vendor friction by consolidating planning, statutory approvals, procurement, field construction, testing, and documentation under a single governance framework. Our methodology relies on proactive tracking, Daily Progress Report (DPR) broadcasting, and milestone bucketization.",
  phases: [
    {
      phase: "PHASE 01",
      title: "Survey, Engineering & Bucketization",
      description:
        "Joint site survey, GIS route mapping, BOQ validation, and breaking project deliverables into trackable execution buckets.",
    },
    {
      phase: "PHASE 02",
      title: "ROW & Statutory Liaisoning",
      description:
        "Securing municipal, highway, traffic, and local regulatory permits ahead of field mobilization to prevent work stoppages.",
    },
    {
      phase: "PHASE 03",
      title: "Resource Mobilization & HSE Setup",
      description:
        "Deploying certified crews, calibrated machinery, materials, and conducting mandatory Tool Box Talks (TBT) and Work Permit checks.",
    },
    {
      phase: "PHASE 04",
      title: "Execution & DPR Broadcasting",
      description:
        "Disciplined civil, optical, electrical, or active installation with daily progress broadcasting, photo logs, and real-time issue resolution.",
    },
    {
      phase: "PHASE 05",
      title: "QA/QC Testing & Commissioning",
      description:
        "Comprehensive OTDR, power, BER, and functional integration testing verified against client quality checklists.",
    },
    {
      phase: "PHASE 06",
      title: "As-Built Handover & O&M Transition",
      description:
        "Submission of complete As-Built drawings, test reports, statutory clearance certificates, and seamless handover to O&M teams.",
    },
  ],
} as const;

export const hseQuality = {
  title: "HSE & Quality Management Policy",
  subtitle:
    "Zero-Incident Safety Culture and Continuous Quality Improvement",
  intro:
    "At Fusion Infotech, Safety and Quality are non-negotiable foundations of every project. We believe no assignment can be deemed successful unless it is executed without harm to people, assets, or the environment while meeting the highest technical workmanship standards.",
  safetyTitle: "ZERO-INCIDENT SAFETY PROTOCOL",
  safetyItems: [
    {
      label: "Mandatory PPE Compliance",
      text: "Helmets, high-visibility vests, safety shoes, insulated gloves, and safety harnesses at all active sites.",
    },
    {
      label: "Tool Box Talks (TBT)",
      text: "Daily pre-shift safety briefings identifying site-specific hazards and emergency protocols.",
    },
    {
      label: "Permit-to-Work (PTW) System",
      text: "Strict authorization controls for excavation, electrical work, confined spaces, and height works.",
    },
    {
      label: "Public & Traffic Barricading",
      text: "Reflective cones, caution tapes, signage, and flagmen deployed to protect pedestrians and motorists.",
    },
    {
      label: "Regulatory & Environmental Care",
      text: "Full adherence to local municipal laws, debris clearance, and eco-responsible execution.",
    },
  ],
  qualityTitle: "QUALITY ASSURANCE & QC POLICY",
  qualityItems: [
    {
      label: "Technocrat-Led QMS",
      text: "Enthusiastic technocrats continuously evolving our Quality Management System for operational excellence.",
    },
    {
      label: "Approved Materials & Calibration",
      text: "Strict verification of OEM materials and periodic calibration of OTDR, splicers, and electrical meters.",
    },
    {
      label: "Multi-Stage QA/QC Checklists",
      text: "Stage-wise inspections during trenching, ducting, cabling, termination, and commissioning.",
    },
    {
      label: "First-Time-Right Execution",
      text: "Eliminating rework through skilled workmanship and thorough pre-AT internal audits.",
    },
    {
      label: "Customer-Driven Standards",
      text: "Aligning every deliverable with operator-specific engineering specifications and SLA benchmarks.",
    },
  ],
} as const;

export const clients = {
  title: "Esteemed Clients & Operational Presence",
  subtitle:
    "Trusted by India's Leading Telecom Operators, Global OEMs & Municipal Bodies",
  intro:
    "Our commitment to timeline adherence, technical precision, and transparent governance has earned us repeat assignments from India's premier telecommunications carriers, global technology leaders, and civic authorities.",
  list: [
    {
      logoId: "jio",
      name: "Reliance Jio Infocomm Ltd.",
      work: "Passive Fiber Rollout, FTTH & Infrastructure",
    },
    {
      logoId: "airtel",
      name: "Bharti Airtel Limited",
      work: "CIENA DWDM Deployment & Network Projects",
    },
    {
      logoId: "vi",
      name: "Vodafone Idea Limited (Vi)",
      work: "Active Network Upgradation & Fiber O&M",
    },
    {
      logoId: "tata-comm",
      name: "TATA Communications",
      work: "Enterprise & ISP Transport Network Solutions",
    },
    {
      logoId: "tata-play",
      name: "Tata Sky (Tata Play)",
      work: "Passive Domain & Last-Mile Connectivity",
    },
    {
      logoId: "nokia",
      name: "Nokia Corporation",
      work: "Large-Scale OLT Deployment & Commissioning",
    },
    {
      logoId: "cisco",
      name: "Cisco Systems",
      work: "Enterprise & Carrier Routing/Switching Integration",
    },
    {
      logoId: "smc",
      name: "Surat Municipal Corporation (SMC)",
      work: "Smart City, Traffic Signals, PIS & ROW Projects",
    },
  ],
  caseStudiesPlaceholder: {
    label: "CASE STUDIES",
    title: "Project Case Studies",
    note: "Reserved for future project case studies.",
  },
} as const;

export const whyChooseUs = {
  title: "Why Partner With Fusion Infotech",
  subtitle:
    "Your Trusted Partner for Quality, Safety, and Execution Excellence",
  items: [
    {
      label: "Proven Multi-Domain Expertise",
      text: "Demonstrated success across Active & Passive Telecom, OFC/HDD, Electrical Power, Traffic Signals, and PIS.",
    },
    {
      label: "Fast Mobilization & Agile Execution",
      text: "Rapid deployment of skilled teams and equipment to meet aggressive rollout targets.",
    },
    {
      label: "Strong Municipal & ROW Liaisoning",
      text: "Established regulatory coordination ensuring faster right-of-way clearances and zero-gap project closure.",
    },
    {
      label: "24/7 O&M & SLA Accountability",
      text: "Dedicated fault response teams and preventive NMS monitoring minimizing network downtime.",
    },
    {
      label: "Cost-Effective & Transparent Delivery",
      text: "Optimized resource planning, accurate DPR broadcasting, and complete budget discipline.",
    },
    {
      label: "Uncompromising HSE & QA Standards",
      text: "Zero-incident safety mindset paired with rigorous OTDR, power, and acceptance testing.",
    },
  ],
} as const;

export const pledge = {
  title: "OUR CORPORATE PLEDGE",
  lines: [
    "The Safety of People & The Protection of the Environment",
    "The Assurance of Speed & The Control of Your Cost",
    "The Highest Quality of Services & 100% Project Success",
  ],
} as const;

export const undergroundDiagram = {
  eyebrow: "SUBTERRANEAN ROUTE CROSS-SECTION",
  title: "Going Underground",
  subtitle:
    "Horizontal Directional Drilling (HDD): Trenchless underground boring beneath busy roads, railways, canals, and utility crossings using calibrated HDD rigs and tracking systems.",
  labels: {
    rig: "HDD RIG",
    road: "ROAD SURFACE",
    warningTape: "WARNING TAPE",
    duct: "HDPE DUCT",
    ofc: "OFC CABLE",
    chamber: "JOINT CHAMBER",
    borePath: "TRENCHLESS BORE PATH",
    closure: "IP68 JOINT CLOSURE",
  },
} as const;

export const smartCitySection = {
  eyebrow: "SMART MOBILITY INFRASTRUCTURE",
  title: "Smart Mobility: Traffic Signals & PIS",
  subtitle:
    "Intelligent Urban Transit and Traffic Control Infrastructure",
  ledBoardLabel: "PASSENGER INFORMATION SYSTEM // LED FEED",
  ledBoardItems: [
    "TELECOM INFRASTRUCTURE",
    "OFC & HDD",
    "FTTH, OLT & DWDM",
    "FIBER O&M & SLA",
    "ELECTRICAL & POWER",
    "TRAFFIC SIGNALS & PIS",
    "TURNKEY & O&M",
  ],
  signalLabel: "LED TRAFFIC SIGNAL",
} as const;

export const contactForm = {
  panelStatus: "Connection established",
  heading: "GET IN TOUCH WITH FUSION INFOTECH",
  description:
    "Complete the project enquiry details below. Choose WhatsApp or Email to send your pre-filled enquiry directly.",
  fields: {
    name: { label: "Name", placeholder: "Your full name" },
    company: { label: "Company", placeholder: "Organization name" },
    phone: { label: "Phone", placeholder: "+91 ..." },
    email: { label: "Email", placeholder: "name@company.com" },
    service: {
      label: "Service",
      options: [
        "Telecom Infrastructure (Active & Passive)",
        "FTTH, OLT & DWDM Optical Solutions",
        "OFC Laying, HDD Works & ROW Liaisoning",
        "Fiber Network Operation & Maintenance (O&M)",
        "Electrical & Telecom Power Solutions",
        "Smart Mobility: Traffic Signals & PIS",
        "Turnkey Project Execution",
      ],
    },
    location: { label: "Location", placeholder: "City / State" },
    message: {
      label: "Message",
      placeholder: "Brief scope, timeline, or enquiry details",
    },
  },
  buttons: {
    whatsapp: "Send on WhatsApp",
    email: "Send by Email",
  },
  helperNote:
    "No data is stored on this website. Selecting an option opens WhatsApp or your email client with the enquiry pre-filled.",
} as const;

export const seoMeta = {
  home: {
    title:
      "Fusion Infotech | OFC Contractor & Telecom Infrastructure Company in Surat, Gujarat",
    description:
      "Fusion Infotech is a telecom infrastructure company in Surat, Gujarat delivering OFC contractor services, HDD trenchless works, FTTH installation, DWDM/OLT deployment, fiber maintenance, electrical power, and smart mobility systems.",
  },
  about: {
    title: "About Us | Fusion Infotech — Surat, Gujarat",
    description:
      "About Fusion Infotech: company snapshot, key strengths, vision, mission, core values, governance, and why choose Fusion Infotech for telecom and infrastructure engineering in Surat, Gujarat.",
  },
  services: {
    title:
      "Technologies & Services | OFC, HDD, FTTH Installation & Smart Mobility",
    description:
      "Explore Fusion Infotech technologies and services: Active & Passive Telecom, FTTH/OLT/DWDM optical solutions, OFC laying, HDD contractor works, ROW liaisoning, 24/7 fiber maintenance, electrical power, traffic signals, and PIS.",
  },
  projects: {
    title: "Working Partners | Fusion Infotech — Surat, Gujarat",
    description:
      "Working partners of Fusion Infotech: Reliance Jio Infocomm Ltd., Bharti Airtel Limited, Vodafone Idea Limited (Vi), TATA Communications, Tata Sky (Tata Play), Nokia Corporation, Cisco Systems, and Surat Municipal Corporation (SMC).",
  },
  safety: {
    title: "Safety & Quality (HSE & QA/QC) | Fusion Infotech",
    description:
      "Zero-incident safety protocol, Permit-to-Work system, Tool Box Talks, and technocrat-led QA/QC policy at Fusion Infotech.",
  },
  contact: {
    title: "Contact Fusion Infotech | Adajan, Surat, Gujarat",
    description:
      "Get in touch with Fusion Infotech for OFC, HDD, FTTH, telecom infrastructure, fiber maintenance, electrical power, and smart mobility enquiries in Surat, Gujarat.",
  },
} as const;
