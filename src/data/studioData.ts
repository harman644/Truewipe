export const STUDIO_INFO = {
  brandName: 'TRUE WIPE CAR WASH',
  shortName: 'TRUE WIPE',
  tagline: 'DRIVEN BY DETAIL. DEFINED BY SHINE.',
  address: 'Raikot Road, Sanghera, Barnala, Punjab, India',
  shortAddress: 'Raikot Road, Sanghera, Barnala',
  hours: '9:00 AM – 6:00 PM',
  daysOpen: 'Open 7 Days a Week',
  phones: [
    { display: '99214-00015', raw: '+919921400015', whatsapp: '919921400015' },
    { display: '99151-07272', raw: '+919915107272', whatsapp: '919915107272' },
  ],
  socials: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    whatsappBase: 'https://wa.me/919921400015',
  },
} as const;

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_obsidian_suv_1797488487732.jpg',
  about: '/src/assets/images/about_editorial_detailing_1797488489620.jpg',
  foamWash: '/src/assets/images/service_foam_wash_1797488488672.jpg',
  interior: '/src/assets/images/service_interior_leather_1797488488575.jpg',
  ppfShowcase: '/src/assets/images/ppf_gloss_matte_showcase_1797488490307.jpg',
  ceramicBeading: '/src/assets/images/gallery_ceramic_beading_1797488490757.jpg',
} as const;

export type ServiceCategory =
  | 'Car Wash & Cleaning'
  | 'Premium Detailing'
  | 'Paint Correction & Restoration'
  | 'Paint Protection & Customization'
  | 'Accessories & Additional Care';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Car Wash & Cleaning',
  'Premium Detailing',
  'Paint Correction & Restoration',
  'Paint Protection & Customization',
  'Accessories & Additional Care',
];

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  processSteps: string[];
  durationEstimate: string;
  idealFor: string;
  image: string;
  featured?: boolean;
}

export const SERVICES_CATALOG: ServiceItem[] = [
  // ── 1. Car Wash & Cleaning (9) ───────────────────────────────────────
  {
    id: 'foam-wash',
    name: 'Foam Wash',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Dense pH-neutral snow foam blanket that lifts road film without marring delicate clearcoat.',
    fullDescription:
      'Our signature snow foam pre-wash encapsulates abrasive dust and grit before any wash mitt touches your paintwork, followed by a two-bucket microfiber rinse and filtered air dry.',
    processSteps: [
      'Pre-rinse wheel arches and lower sills',
      'Thick pH-neutral snow foam dwell cycle',
      'Two-bucket ultra-plush microfiber contact wash',
      'De-ionized spot-free rinse and warm air blow-dry',
    ],
    durationEstimate: '45 – 60 mins',
    idealFor: 'Daily drivers, luxury SUVs, and ceramic-coated vehicles',
    image: STUDIO_IMAGES.foamWash,
    featured: true,
  },
  {
    id: 'steam-wash',
    name: 'Steam Wash',
    category: 'Car Wash & Cleaning',
    shortDescription: 'High-temperature dry-vapor sanitization for exterior crevices, emblems, and cabin surfaces.',
    fullDescription:
      'Controlled pressurized dry steam loosens embedded grime, grease, and bacteria without harsh chemicals or excess water runoff, making it ideal for sensitive trims and tight panel gaps.',
    processSteps: [
      'Precision steam pass around badges, grilles, and door shuts',
      'Sanitizing steam treatment for vents and touchpoints',
      'Microfiber lift of emulsified contaminants',
      'Trim and seal dressing finish',
    ],
    durationEstimate: '60 – 75 mins',
    idealFor: 'Allergenic cabin sanitization and intricate trim detailing',
    image: STUDIO_IMAGES.foamWash,
  },
  {
    id: 'automatic-car-washing',
    name: 'Automatic Car Washing',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Efficient automated studio wash cycle calibrated for consistent, time-saving vehicle care.',
    fullDescription:
      'Designed for busy owners who expect reliable studio standards in minimal time. Controlled water pressure, calibrated foam dosing, and gentle finishing dryers deliver a crisp, uniform clean.',
    processSteps: [
      'Automated underbody and side-spray pre-soak',
      'Active foam detergent coverage',
      'High-flow purified rinse cycle',
      'Blower drying and manual towel touch-up',
    ],
    durationEstimate: '25 – 35 mins',
    idealFor: 'Express weekly maintenance washes',
    image: STUDIO_IMAGES.foamWash,
  },
  {
    id: 'pressure-car-washing',
    name: 'Pressure Car Washing',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Calibrated high-pressure rinsing engineered to dislodge caked mud and highway residue safely.',
    fullDescription:
      'Using variable-PSI nozzles calibrated for automotive clearcoats, our pressure wash clears stubborn highway bug splatter, brake dust, and wheel-well buildup without stressing seals or trim.',
    processSteps: [
      'Safe-distance high-flow pre-rinse',
      'Targeted wheel barrel and suspension flush',
      'Detergent wash and pressure rinse',
      'Chamois and microfiber finish dry',
    ],
    durationEstimate: '30 – 45 mins',
    idealFor: 'Post-highway journeys and monsoon mud removal',
    image: STUDIO_IMAGES.foamWash,
  },
  {
    id: 'hand-washing',
    name: 'Hand Washing',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Meticulous manual wash using dedicated lambskin mitts and paint-safe lubricants.',
    fullDescription:
      'Every panel is washed by hand in straight-line passes with separate mitts for upper bodywork and lower rocker panels, eliminating circular wash-induced swirl marks.',
    processSteps: [
      'Separate wheel & tire brush decontamination',
      'Top-down straight-line mitt wash with grit guards',
      'Door jamb, fuel cap, and trunk channel wipe',
      'Plush drying towel and detailer mist',
    ],
    durationEstimate: '50 – 65 mins',
    idealFor: 'Dark obsidian finishes and freshly corrected paint',
    image: STUDIO_IMAGES.about,
  },
  {
    id: 'self-service-car-washing',
    name: 'Self-Service Car Washing',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Dedicated studio bay access equipped with pro-grade lances, foam cannons, and filtered water.',
    fullDescription:
      'For enthusiasts who enjoy caring for their own automobile with professional equipment—gain access to our clean bay, pH-balanced snow foam, pressure wand, and vacuum station.',
    processSteps: [
      'Guided bay orientation and chemical setup',
      'High-pressure rinse and snow foam lance access',
      'Dedicated microfiber and drying area',
      'Air-blower and vacuum bay use',
    ],
    durationEstimate: '30 – 60 mins',
    idealFor: 'Automotive enthusiasts who prefer hands-on washing',
    image: STUDIO_IMAGES.foamWash,
  },
  {
    id: 'car-window-cleaning',
    name: 'Car Window Cleaning',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Streak-free optical clarity treatment for windshields, sunroofs, and tinted glass.',
    fullDescription:
      'Ammonia-free optical glass cleaners remove oily interior haze, wiper chatter residue, and hard-water spots to restore crystal-clear night and rain visibility.',
    processSteps: [
      'Exterior glass clay and mineral film lift',
      'Two-towel ammonia-free interior glass polish',
      'Frameless window edge and mirror detailing',
      'Optional hydrophobic rain-repellent wipe',
    ],
    durationEstimate: '25 – 35 mins',
    idealFor: 'Night driving clarity and tinted glass maintenance',
    image: STUDIO_IMAGES.ceramicBeading,
  },
  {
    id: 'undercarriage-washing',
    name: 'Undercarriage Washing',
    category: 'Car Wash & Cleaning',
    shortDescription: 'High-reach chassis flush removing corrosive dirt, road salts, and packed mud.',
    fullDescription:
      'Protects vital suspension arms, brake lines, and floor pans from premature rust and corrosion by thoroughly flushing the entire underbody with angled high-pressure jets.',
    processSteps: [
      'Angled underbody lance pre-soak',
      'Degreasing treatment for suspension and subframes',
      'High-pressure chassis and exhaust tunnel rinse',
      'Underbody inspection and drip dry',
    ],
    durationEstimate: '30 – 45 mins',
    idealFor: 'SUVs, off-roaders, and post-monsoon chassis care',
    image: STUDIO_IMAGES.hero,
  },
  {
    id: 'dry-cleaning',
    name: 'Dry Cleaning',
    category: 'Car Wash & Cleaning',
    shortDescription: 'Deep dry-foam extraction for headliners, carpets, seats, and delicate cabin fabrics.',
    fullDescription:
      'Low-moisture dry-foam cleaning lifts deep-seated stains, odors, and dust from interior fabrics without over-saturating foam cushions or electronic seat sensors.',
    processSteps: [
      'High-suction crevice vacuum extraction',
      'Controlled dry-foam agitation with soft horsehair brushes',
      'Hot-water / microfiber stain extraction',
      'Rapid cabin dehumidification and fresh scent finish',
    ],
    durationEstimate: '90 – 120 mins',
    idealFor: 'Fabric interiors, family SUVs, and pre-sale refreshes',
    image: STUDIO_IMAGES.interior,
  },

  // ── 2. Premium Detailing (11) ────────────────────────────────────────
  {
    id: 'auto-detailing',
    name: 'Auto Detailing',
    category: 'Premium Detailing',
    shortDescription: 'Comprehensive bumper-to-bumper interior and exterior studio restoration.',
    fullDescription:
      'Our flagship holistic treatment addresses every millimeter of your vehicle—combining chemical decontamination, gloss enhancement, wheel detailing, and full cabin conditioning.',
    processSteps: [
      'Multi-stage exterior wash & iron/tar decontamination',
      'Single-stage gloss polish and sealant protection',
      'Full interior deep clean, leather nourishment, and glass polish',
      'Engine bay dress, wheel ceramic mist, and final studio inspection',
    ],
    durationEstimate: '4 – 6 hours',
    idealFor: 'Complete showroom-grade rejuvenation',
    image: STUDIO_IMAGES.hero,
    featured: true,
  },
  {
    id: 'interior-cleaning',
    name: 'Interior Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'Refined cabin refresh for dashboards, door cards, screens, and seating.',
    fullDescription:
      'Restores a crisp, factory-matte interior aesthetic using pH-balanced cleaners that eliminate dust, fingerprints, and smudges without leaving greasy silicone shine.',
    processSteps: [
      'Compressed air purge of switchgear and vents',
      'Matte-finish dashboard and trim wipe-down',
      'Infotainment screen and piano-black anti-static clean',
      'Full floor mat wash and cabin fragrance',
    ],
    durationEstimate: '60 – 75 mins',
    idealFor: 'Maintaining a clean, dust-free executive cabin',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'deep-interior-cleaning',
    name: 'Deep Interior Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'Intensive multi-hour sanitization of carpets, seams, AC vents, and upholstery.',
    fullDescription:
      'Goes far beyond surface wiping—targeting coffee spills, ingrained soil in carpets, headliner marks, and seat rails using steam, extraction, and specialist detailing brushes.',
    processSteps: [
      'Complete seat rail, console, and boot vacuuming',
      'Steam sanitization of AC ducts and high-touch controls',
      'Deep carpet & upholstery extraction',
      'UV-protective matte dressing and leather conditioning',
    ],
    durationEstimate: '2.5 – 3.5 hours',
    idealFor: 'Restoring heavily used interiors to like-new freshness',
    image: STUDIO_IMAGES.interior,
    featured: true,
  },
  {
    id: 'vacuuming',
    name: 'Vacuuming',
    category: 'Premium Detailing',
    shortDescription: 'High-powered studio vacuum extraction for floors, mats, and cargo compartments.',
    fullDescription:
      'Commercial dual-motor extraction removes fine sand, gravel, and dust from deep carpet weaves, trunk liners, and under-seat tracks.',
    processSteps: [
      'Mat removal and individual beat-and-vacuum pass',
      'Compressed air sweep from under seats',
      'Deep carpet fiber vacuuming',
      'Boot and spare-tire compartment clean',
    ],
    durationEstimate: '25 – 30 mins',
    idealFor: 'Quick interior dust and debris removal',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'auto-interior-vacuuming',
    name: 'Auto Interior Vacuuming',
    category: 'Premium Detailing',
    shortDescription: 'Precision micro-nozzle vacuuming for seat stitching, speaker grilles, and tight crevices.',
    fullDescription:
      'Tailored detailing attachments reach inside perforated leather seams, cup-holder recesses, window channels, and center console tracks where standard vacuums cannot reach.',
    processSteps: [
      'Micro-brush agitation of vents and buttons',
      'Crevice-tool extraction along seat bolsters and tracks',
      'Door pocket and console compartment cleanout',
      'Final lint-free inspection',
    ],
    durationEstimate: '35 – 45 mins',
    idealFor: 'Perforated seats and intricate luxury cabins',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'vehicle-upholstery-cleaning',
    name: 'Vehicle Upholstery Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'Targeted stain lift and fiber conditioning for cloth, Alcantara, and synthetic seating.',
    fullDescription:
      'Gentle enzymatic and pH-balanced fabric treatments break down organic spills and brighten fabric textures while preserving factory stitching and bolster support.',
    processSteps: [
      'Pre-vacuum and stain chemistry assessment',
      'Low-moisture foam agitation with soft bristles',
      'Warm extraction rinse for residue-free fibers',
      'Optional fabric hydrophobic guard',
    ],
    durationEstimate: '75 – 90 mins',
    idealFor: 'Stained fabric seats and Alcantara inserts',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'leather-suede-cleaning',
    name: 'Leather & Suede Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'pH-neutral hide cleansing and lanolin-rich matte conditioning to prevent cracking.',
    fullDescription:
      'Fine Nappa leather and delicate suede require specialized nourishment. We lift body oils that cause glossy wear and restore a supple, factory-satin finish.',
    processSteps: [
      'Soft boar-hair brush lather with pH-neutral leather cleanser',
      'Gentle damp microfiber wipe of pores and stitching',
      'Suede nap brushing and spot treatment',
      'Matte UV-blocking leather cream application',
    ],
    durationEstimate: '90 – 120 mins',
    idealFor: 'Nappa, perforated, and luxury two-tone leather cabins',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'engine-cleaning',
    name: 'Engine Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'Safe low-moisture engine bay degreasing and OEM satin plastic dressing.',
    fullDescription:
      'Sensitive alternators, sensors, and intakes are carefully masked before oil mist and dust are emulsified with gentle citrus degreasers and dressed to a clean non-sticky satin finish.',
    processSteps: [
      'Masking of sensitive electronics and air intakes',
      'Controlled citrus degreasing and brush agitation',
      'Low-pressure mist rinse and warm air blow-dry',
      'OEM-look non-greasy hose and cover dressing',
    ],
    durationEstimate: '45 – 60 mins',
    idealFor: 'Showroom presentation and thermal inspection readiness',
    image: STUDIO_IMAGES.about,
  },
  {
    id: 'rims-wheels-cleaning',
    name: 'Rims & Wheels Cleaning',
    category: 'Premium Detailing',
    shortDescription: 'Iron-dissolving decontamination for multi-spoke alloys, calipers, and inner wheel barrels.',
    fullDescription:
      'Baked-on metallic brake dust is safely dissolved with acid-free iron fallout removers, reaching deep inside wheel barrels and lug recesses with soft wool wheelies.',
    processSteps: [
      'Cool-wheel inspection and pre-rinse',
      'Acid-free pH-neutral iron fallout dissolve',
      'Soft wool brush scrub of inner barrels and brake calipers',
      'Dedicated lug-nut detailing and rinse',
    ],
    durationEstimate: '35 – 45 mins',
    idealFor: 'Diamond-cut, gloss black, and forged performance alloys',
    image: STUDIO_IMAGES.hero,
  },
  {
    id: 'tire-gloss',
    name: 'Tire Gloss',
    category: 'Premium Detailing',
    shortDescription: 'Water-based satin rubber conditioning that prevents browning without sling.',
    fullDescription:
      'Unlike cheap oily dressings that fling onto fenders, our polymer tire conditioner penetrates cleaned rubber sidewalls to deliver a deep, rich satin-black appearance.',
    processSteps: [
      'Rubber sidewall scrub to strip old browning',
      'Air-dry preparation of tire tread edge',
      'Even foam-applicator satin polymer coat',
      'Buffed excess for zero-sling highway driving',
    ],
    durationEstimate: '20 – 25 mins',
    idealFor: 'Crisp wheel-and-tire presentation',
    image: STUDIO_IMAGES.hero,
  },
  {
    id: 'air-freshener-treatment',
    name: 'Air Freshener Treatment',
    category: 'Premium Detailing',
    shortDescription: 'Cabin odor neutralization and refined luxury fragrance misting.',
    fullDescription:
      'Eliminates stale smoke, food, and moisture odors at the molecular level before infusing the cabin with subtle, long-lasting leather, cedar, or crisp citrus notes.',
    processSteps: [
      'Odor-source inspection and cabin filter area mist',
      'Microbial odor-neutralizing fogger cycle',
      'Under-seat and vent subtle scent application',
      'Fresh-air circulation check',
    ],
    durationEstimate: '25 – 35 mins',
    idealFor: 'Eliminating persistent cabin odors cleanly',
    image: STUDIO_IMAGES.interior,
  },

  // ── 3. Paint Correction & Restoration (6) ────────────────────────────
  {
    id: 'car-polishing',
    name: 'Car Polishing',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Dual-action machine polishing to refine clarity, depth, and mirror-like gloss.',
    fullDescription:
      'Using precision dual-action polishers and micro-abrasive compounds, we level light oxidation and micro-marring to dramatically elevate paintwork depth and reflection.',
    processSteps: [
      'Paint thickness gauge mapping across panels',
      'Chemical and clay bar surface prep',
      'Precision dual-action foam pad machine polish',
      'IPA panel wipe and protective sealant layer',
    ],
    durationEstimate: '3 – 4 hours',
    idealFor: 'Dull clearcoat needing vivid optical clarity',
    image: STUDIO_IMAGES.about,
    featured: true,
  },
  {
    id: 'rubbing-polishing',
    name: 'Rubbing & Polishing',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Multi-step compound cutting and finishing polish for weathered paint surfaces.',
    fullDescription:
      'Combines controlled cutting compounds with fine jeweling polishes to remove heavier surface imperfections, water etching, and dullness while preserving clearcoat integrity.',
    processSteps: [
      'Tape masking of delicate rubber and matte plastics',
      'Stage 1 cutting compound pass on targeted panels',
      'Stage 2 refining polish to remove haze and holograms',
      'Protective wax or ceramic topper application',
    ],
    durationEstimate: '4 – 6 hours',
    idealFor: 'Weathered finishes with visible oxidation and haze',
    image: STUDIO_IMAGES.about,
  },
  {
    id: 'scratch-removal',
    name: 'Scratch Removal',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Targeted defect leveling to diminish swirls, key scuffs, and clearcoat scratches.',
    fullDescription:
      'Under high-CRI inspection lighting, our technicians assess defect depth and perform localized micro-leveling and multi-pad polishing to safely minimize or erase visible scratches.',
    processSteps: [
      'LED swirl-finder depth evaluation',
      'Localized wet-sand leveling where safe on clearcoat',
      'Compound & jeweling refinement pass',
      'Seamless panel blend and protection',
    ],
    durationEstimate: '1.5 – 3 hours',
    idealFor: 'Door-handle marks, brush scuffs, and wash swirls',
    image: STUDIO_IMAGES.about,
  },
  {
    id: 'paint-restoration',
    name: 'Paint Restoration',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Full multi-stage paint correction restoring showroom richness to aged automotive finishes.',
    fullDescription:
      'Our highest tier of clearcoat refinement—eliminating years of swirling, hard-water rings, and environmental dullness through methodical three-stage correction.',
    processSteps: [
      'Full decontamination and ultrasonic clearcoat reading',
      'Heavy-cut defect removal across all painted panels',
      'Medium correction and final mirror-jeweling pass',
      'Studio inspection under multi-kelvin lighting',
    ],
    durationEstimate: '1 – 2 days',
    idealFor: 'Black cars, collector vehicles, and pre-coating prep',
    image: STUDIO_IMAGES.ppfShowcase,
    featured: true,
  },
  {
    id: 'car-waxing',
    name: 'Car Waxing',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Hand-applied Carnauba and polymer wax delivering warm depth and water beading.',
    fullDescription:
      'Rich Brazilian Carnauba blends nourish paintwork with a warm, liquid glow and crisp hydrophobic behavior while shielding against UV rays and dust adhesion.',
    processSteps: [
      'Full wash and light surface prep wipe',
      'Thin hand application of Carnauba-polymer wax',
      'Controlled curing haze period',
      'Ultra-soft edgeless microfiber final buff',
    ],
    durationEstimate: '60 – 75 mins',
    idealFor: 'Show-car warmth and seasonal paint protection',
    image: STUDIO_IMAGES.ceramicBeading,
  },
  {
    id: 'clay-bar-treatment',
    name: 'Clay Bar Treatment',
    category: 'Paint Correction & Restoration',
    shortDescription: 'Mechanical surface decontamination extracting bonded tree sap, rail dust, and overspray.',
    fullDescription:
      'Even after washing, paintwork often feels rough like sandpaper due to embedded industrial fallout. Our lubricated fine-grade detailing clay leaves every panel glass-smooth.',
    processSteps: [
      'Iron and tar chemical pre-treatment',
      'Lubricated fine-grade clay bar glide across paint & glass',
      'Tactile smoothness verification',
      'Protective spray sealant or wax finish',
    ],
    durationEstimate: '60 – 75 mins',
    idealFor: 'Rough-feeling paintwork and pre-polish preparation',
    image: STUDIO_IMAGES.about,
  },

  // ── 4. Paint Protection & Customization (11) ─────────────────────────
  {
    id: 'ceramic-coating',
    name: 'Ceramic Coating',
    category: 'Paint Protection & Customization',
    shortDescription: 'SiO2 nano-ceramic armor delivering intense gloss, UV resistance, and effortless washing.',
    fullDescription:
      'Chemically bonds to your factory clearcoat to create a slick, hydrophobic shield that resists bird droppings, UV fading, chemical stains, and road grime while amplifying mirror depth.',
    processSteps: [
      'Multi-stage decontamination & swirl-removal polish',
      'Oil-stripping IPA panel preparation',
      'Cross-hatch hand application of SiO2 ceramic',
      'Infrared curing and hydrophobic inspection',
    ],
    durationEstimate: '1 – 2 days',
    idealFor: 'New vehicles and freshly corrected glossy paintwork',
    image: STUDIO_IMAGES.ceramicBeading,
    featured: true,
  },
  {
    id: 'multi-year-ceramic-packages',
    name: 'Multi-Year Ceramic Protection Packages',
    category: 'Paint Protection & Customization',
    shortDescription: 'Layered 3-year and 5-year ceramic systems covering paint, wheels, glass, and trim.',
    fullDescription:
      'Comprehensive multi-layer protection engineered for long-term Punjab sun and highway exposure, paired with scheduled annual studio maintenance inspections.',
    processSteps: [
      '2-stage paint correction for flawless base clarity',
      'Dual-layer base + high-gloss ceramic topcoat',
      'Dedicated wheel, glass, and exterior trim coatings',
      'Controlled curing and maintenance care briefing',
    ],
    durationEstimate: '2 days',
    idealFor: 'Long-term owners seeking complete exterior armor',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'graphene-coating',
    name: 'Graphene Coating',
    category: 'Paint Protection & Customization',
    shortDescription: 'Carbon-lattice infused coating engineered for reduced water spotting and slickness.',
    fullDescription:
      'Graphene-infused ceramic matrices disperse surface heat more effectively than conventional coatings, reducing hard-water mineral etching and delivering an ultra-slick obsidian sheen.',
    processSteps: [
      'Full decontamination and clarity polishing',
      'Panel prep degreaser wipe',
      'Precision graphene-ceramic matrix application',
      'Dust-free studio curing period',
    ],
    durationEstimate: '1 – 2 days',
    idealFor: 'Dark-colored vehicles parked outdoors',
    image: STUDIO_IMAGES.ceramicBeading,
  },
  {
    id: 'borophene-coating',
    name: 'Borophene Coating',
    category: 'Paint Protection & Customization',
    shortDescription: 'Next-generation 2D boron-lattice protection offering exceptional surface hardness and gloss.',
    fullDescription:
      'Our most advanced nano-coating tier combines superior chemical resilience, extreme water contact angles, and a striking glass-like luminance across modern clearcoats.',
    processSteps: [
      'Multi-stage mirror paint correction',
      'Surgical surface preparation under inspection LEDs',
      'Borophene nano-layer application and leveling',
      'Controlled curing and gloss verification',
    ],
    durationEstimate: '2 days',
    idealFor: 'Flagship luxury sedans, SUVs, and exotics',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'paint-protection-film',
    name: 'Paint Protection Film (PPF)',
    category: 'Paint Protection & Customization',
    shortDescription: 'Self-healing optical urethane armor shielding paint from stone chips, scratches, and abrasions.',
    fullDescription:
      'Virtually invisible polyurethane film absorbs highway gravel impacts, minor parking scuffs, and swirl marks—self-healing light scratches with ambient warmth.',
    processSteps: [
      'Full decontamination and paint perfection polish',
      'Precision film alignment and slip-solution install',
      'Wrapped edges for seamless OEM appearance',
      'Heat-set edge sealing and 24-hour studio check',
    ],
    durationEstimate: '2 – 4 days',
    idealFor: 'Front bumpers, bonnets, or full-body stone-chip defense',
    image: STUDIO_IMAGES.ppfShowcase,
    featured: true,
  },
  {
    id: 'pre-cut-ppf',
    name: 'Pre-Cut PPF',
    category: 'Paint Protection & Customization',
    shortDescription: 'Plotter-cut vehicle-specific templates eliminating blade contact on your factory paint.',
    fullDescription:
      'Digitally mapped to your exact vehicle year and trim, pre-cut patterns ensure exact sensor, headlamp, and badge cutouts with zero risk of knife marks on bodywork.',
    processSteps: [
      'Exact vehicle chassis template selection',
      'Precision plotter cutting of optical TPU film',
      'Clean-bay dust-free installation',
      'Edge wrapping and post-cure inspection',
    ],
    durationEstimate: '2 – 3 days',
    idealFor: 'Zero-blade-on-paint luxury installations',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'gloss-ppf',
    name: 'Gloss PPF',
    category: 'Paint Protection & Customization',
    shortDescription: 'High-clarity crystal film that boosts factory depth while guarding against physical impacts.',
    fullDescription:
      'Optical-grade non-yellowing clear film amplifies metallic flake and mirror reflection while providing heavy-duty protection against road debris.',
    processSteps: [
      'Paint correction prior to film bonding',
      'High-clarity gloss TPU installation',
      'Edge tucking and tension-free squeegee pass',
      'Final optical clarity check',
    ],
    durationEstimate: '2 – 4 days',
    idealFor: 'Owners wanting amplified showroom gloss + chip protection',
    image: STUDIO_IMAGES.hero,
  },
  {
    id: 'matte-ppf',
    name: 'Matte PPF',
    category: 'Paint Protection & Customization',
    shortDescription: 'Transform any glossy factory paint into a bespoke satin stealth finish with full PPF protection.',
    fullDescription:
      'Delivers an unmistakable frozen satin aesthetic while providing the same self-healing, stone-chip resistant properties as our flagship clear PPF.',
    processSteps: [
      'Deep decontamination and defect masking prep',
      'Seamless panel-by-panel satin TPU installation',
      'Precision wrapped edges to conceal glossy seams',
      'Matte-safe sealant topper',
    ],
    durationEstimate: '3 – 4 days',
    idealFor: 'Bespoke stealth transformations on black & dark vehicles',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'colored-custom-ppf',
    name: 'Colored & Custom PPF',
    category: 'Paint Protection & Customization',
    shortDescription: 'Bespoke pigmented TPU films uniting custom color styling with thick stone-chip armor.',
    fullDescription:
      'Change your vehicle’s character—from deep obsidian metallic to satin emerald or slate—while gaining true polyurethane impact protection superior to standard vinyl.',
    processSteps: [
      'Color swatch consultation under studio lighting',
      'Trim removal for seamless edge wrapping',
      'Pigmented TPU film installation',
      'Reassembly and quality assurance check',
    ],
    durationEstimate: '3 – 5 days',
    idealFor: 'Bespoke color changes with genuine PPF durability',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'vehicle-wraps',
    name: 'Vehicle Wraps',
    category: 'Paint Protection & Customization',
    shortDescription: 'Architectural color-change vinyl wraps, roof blackouts, and chrome-delete accents.',
    fullDescription:
      'Reversible aesthetic transformations using cast architectural films—whether full-body satin finishes, gloss black roof wraps, or refined de-chrome window trim packages.',
    processSteps: [
      'Panel prep and precision trim disassembly',
      'Tension-controlled cast vinyl wrapping',
      'Post-heating of recesses and edges',
      'Clean reassembly and seam inspection',
    ],
    durationEstimate: '2 – 4 days',
    idealFor: 'De-chrome packages, roof accents, and custom colors',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'glass-tinting',
    name: 'Glass Tinting',
    category: 'Paint Protection & Customization',
    shortDescription: 'Heat-rejecting IR ceramic window films for cooler cabin comfort and UV defense.',
    fullDescription:
      'Precision-cut nano-ceramic window films block harsh infrared heat and 99% UV radiation to protect interior leather and improve air-conditioning efficiency without signal interference.',
    processSteps: [
      'Optical interior & exterior glass decontamination',
      'Heat-shrink forming to exact glass curvature',
      'Dust-free slip application and micro-edge finishing',
      'Curing guidance and clarity inspection',
    ],
    durationEstimate: '2 – 3 hours',
    idealFor: 'Summer heat rejection and interior leather preservation',
    image: STUDIO_IMAGES.hero,
  },

  // ── 5. Accessories & Additional Care (3) ─────────────────────────────
  {
    id: 'car-accessories',
    name: 'Car Accessories',
    category: 'Accessories & Additional Care',
    shortDescription: 'Curated floor mats, microfiber care kits, wiper blades, and refined cabin essentials.',
    fullDescription:
      'Handpicked automotive essentials designed to complement your newly detailed vehicle—from custom-fit 7D luxury floor mats to plush drying towels and detailing sprays.',
    processSteps: [
      'Vehicle model compatibility consultation',
      'Precision fitment of mats and cabin accessories',
      'Quality check and installation',
    ],
    durationEstimate: '20 – 45 mins',
    idealFor: 'Protecting freshly detailed floors and interiors',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'premium-cosmetic-care',
    name: 'Premium Cosmetic Care',
    category: 'Accessories & Additional Care',
    shortDescription: 'Targeted restoration for faded black trims, headlamp lenses, and chrome accents.',
    fullDescription:
      'Addresses the subtle aging details that separate a good car from an immaculate one—restoring oxidized headlamps, sun-bleached exterior plastics, and tarnished exhaust tips.',
    processSteps: [
      'Headlamp lens clarity restoration & UV seal',
      'Trim dye/ceramic darkening treatment',
      'Chrome and exhaust tip metal polish',
    ],
    durationEstimate: '60 – 90 mins',
    idealFor: 'Restoring crisp contrast to trims, lenses, and brightwork',
    image: STUDIO_IMAGES.about,
  },
  {
    id: 'vehicle-appearance-enhancement',
    name: 'Vehicle Appearance Enhancement',
    category: 'Accessories & Additional Care',
    shortDescription: 'Tailored pre-delivery, wedding, or collector presentation prep for standout presence.',
    fullDescription:
      'A bespoke appearance package combining high-gloss finishing, spotless glass, dressed wheels, and cabin fragrance so your automobile arrives in commanding showroom form.',
    processSteps: [
      'Consultation tailored to event or delivery goals',
      'Exterior gloss-boost wash and sealant',
      'Cabin refresh, glass polish, and wheel presentation',
    ],
    durationEstimate: '2 – 3 hours',
    idealFor: 'Special occasions, events, and vehicle handovers',
    image: STUDIO_IMAGES.hero,
  },
];

export const VEHICLE_BRANDS: Record<string, string[]> = {
  'Range Rover / Land Rover': ['Range Rover Vogue', 'Range Rover Sport', 'Defender 110', 'Discovery', 'Evoque'],
  'Mercedes-Benz': ['S-Class', 'E-Class', 'C-Class', 'GLE', 'GLS', 'G-Class', 'GLA'],
  BMW: ['3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X7', 'M340i'],
  Audi: ['A4', 'A6', 'A8 L', 'Q3', 'Q5', 'Q7', 'Q8'],
  Porsche: ['Cayenne', 'Macan', '911 Carrera', 'Panamera', 'Taycan'],
  Toyota: ['Fortuner', 'Innova Hycross', 'Innova Crysta', 'Hilux', 'Camry', 'Land Cruiser'],
  Mahindra: ['Scorpio-N', 'XUV700', 'Thar', 'Thar Roxx', 'XUV 3XO'],
  Tata: ['Harrier', 'Safari', 'Nexon', 'Curvv', 'Altroz'],
  Hyundai: ['Creta', 'Alcazar', 'Tucson', 'Verna', 'i20'],
  Kia: ['Seltos', 'Sonet', 'Carens', 'Carnival', 'EV6'],
  'Maruti Suzuki': ['Grand Vitara', 'Jimny', 'Brezza', 'Baleno', 'Swift', 'Invicto'],
  Volkswagen: ['Virtus', 'Taigun', 'Tiguan'],
  Skoda: ['Slavia', 'Kushaq', 'Kodiaq', 'Superb'],
  Volvo: ['XC40', 'XC60', 'XC90'],
  Honda: ['City', 'Elevate', 'Civic', 'CR-V'],
  Jeep: ['Compass', 'Meridian', 'Wrangler'],
  MG: ['Hector', 'Gloster', 'Astor'],
  'Other / Custom': ['Custom Model'],
};

export const VEHICLE_CATEGORIES = [
  'Hatchback',
  'Sedan',
  'SUV / MUV',
  'Luxury / Exotic',
  '2-Wheeler / Superbike',
] as const;

export const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
] as const;

export const SERVICE_MODES = [
  'Workshop Visit',
  'Home / On-Site Service',
] as const;

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Ceramic & Coatings' | 'Paint Protection Film' | 'Interior Craft' | 'Studio Wash';
  vehicle: string;
  treatment: string;
  description: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Obsidian Mirror Finish',
    category: 'Ceramic & Coatings',
    vehicle: 'Range Rover Vogue',
    treatment: 'Multi-Stage Correction & Borophene Coating',
    description: 'Deep obsidian clearcoat perfected under studio LEDs and sealed with multi-year hydrophobic protection.',
    image: STUDIO_IMAGES.hero,
  },
  {
    id: 'gal-2',
    title: 'Satin Stealth & Gloss PPF',
    category: 'Paint Protection Film',
    vehicle: 'Performance Sports Sedan',
    treatment: 'Full-Body Matte & Gloss PPF',
    description: 'Wrapped edges with optical self-healing polyurethane film delivering stone-chip resilience and dramatic contrast.',
    image: STUDIO_IMAGES.ppfShowcase,
  },
  {
    id: 'gal-3',
    title: 'Extreme Hydrophobic Beading',
    category: 'Ceramic & Coatings',
    vehicle: 'Luxury Coupe',
    treatment: 'Graphene & Ceramic Armor',
    description: 'Tight water contact angles engineered to shed dust, road film, and monsoon rain effortlessly.',
    image: STUDIO_IMAGES.ceramicBeading,
  },
  {
    id: 'gal-4',
    title: 'pH-Neutral Snow Foam Dwell',
    category: 'Studio Wash',
    vehicle: 'Mercedes-Benz GLS',
    treatment: 'Signature Foam Wash & Decontamination',
    description: 'Dense studio snow foam encapsulating highway dust prior to two-bucket microfiber washing.',
    image: STUDIO_IMAGES.foamWash,
  },
  {
    id: 'gal-5',
    title: 'Hand-Conditioned Cabin',
    category: 'Interior Craft',
    vehicle: 'Executive Sedan',
    treatment: 'Deep Interior & Leather Conditioning',
    description: 'Matte pH-neutral hide cleansing and steam sanitization across switchgear, stitched bolsters, and console trims.',
    image: STUDIO_IMAGES.interior,
  },
  {
    id: 'gal-6',
    title: 'Master Detailer Precision',
    category: 'Ceramic & Coatings',
    vehicle: 'Black Metallic Grand Tourer',
    treatment: 'Paint Restoration & Microfiber Buff',
    description: 'Methodical hand-finishing under calibrated warm studio lighting for swirl-free mirror reflections.',
    image: STUDIO_IMAGES.about,
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Professional Automotive Care',
    description: 'Trained detailing specialists working with calibrated studio lighting, filtered water, and surface-safe chemistry.',
  },
  {
    number: '02',
    title: 'Precision Detailing',
    description: 'From emblem crevices and perforated leather to inner wheel barrels, every millimeter receives deliberate care.',
  },
  {
    number: '03',
    title: 'Advanced Paint Protection',
    description: 'Optical PPF, Ceramic, Graphene, and Borophene systems tailored for long-term durability against UV and road debris.',
  },
  {
    number: '04',
    title: 'Premium Finish Enhancement',
    description: 'Multi-stage polishing and gloss refinement that reveal the true depth and metallic clarity of your factory paint.',
  },
  {
    number: '05',
    title: 'Dedicated Customer Service',
    description: 'Transparent consultations, honest recommendations without upsell pressure, and attentive post-service guidance.',
  },
  {
    number: '06',
    title: 'Convenient Booking',
    description: 'Reserve your preferred studio bay slot online in seconds or connect directly via phone and WhatsApp.',
  },
  {
    number: '07',
    title: 'On-Site Services Where Available',
    description: 'Select doorstep washing and interior refresh options available across Barnala and surrounding neighborhoods.',
  },
] as const;

export const FAQS = [
  {
    q: 'How long does a Ceramic, Graphene, or Borophene coating take?',
    a: 'Depending on paint condition and required correction stages, our studio coatings typically take 1 to 2 full days so every panel cures properly in our dust-controlled bay.',
  },
  {
    q: 'Should I choose Gloss PPF, Matte PPF, or Ceramic Coating?',
    a: 'PPF provides physical impact protection against stone chips and scratches, with Gloss preserving factory shine and Matte creating a satin stealth finish. Ceramic, Graphene, and Borophene coatings protect against UV fading, chemical stains, and dirt adhesion while enhancing gloss. Many owners combine PPF on high-impact panels with Ceramic over the entire vehicle.',
  },
  {
    q: 'Do you offer home or on-site car care services in Barnala?',
    a: 'Yes, workshop detailing at our Raikot Road, Sanghera studio is recommended for polishing, coatings, and PPF, while select wash and interior care services are available as on-site visits where feasible. Select "Home / On-Site Service" when booking and our team will confirm availability.',
  },
  {
    q: 'What makes TRUE WIPE Foam Wash safer than roadside washes?',
    a: 'Roadside washes often use harsh alkaline detergents and dirty rags that create circular swirl marks. We use pH-neutral snow foam, filtered water, separate wheel brushes, and clean plush microfiber towels for every vehicle.',
  },
  {
    q: 'What are your studio hours and how can I reach you directly?',
    a: 'We are open from 9:00 AM to 6:00 PM at Raikot Road, Sanghera, Barnala, Punjab. You can call or WhatsApp us anytime on 99214-00015 or 99151-07272.',
  },
] as const;
