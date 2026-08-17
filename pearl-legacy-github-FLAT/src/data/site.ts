export const siteConfig = {
  name: "Pearl Legacy",
  tagline: "Built to Last. Built as a Legacy.",
  phone: "(647) 410-3985",
  email: "pearllegacycontracting@gmail.com",
  serviceArea: "Toronto & the Greater Toronto Area",
  address: "Toronto, Ontario",
  url: "https://www.pearllegacy.ca",
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  included: string[];
  idealFor: string;
  image: string;
};

export const services: Service[] = [
  {
    slug: "general-contracting",
    title: "General Contracting",
    short:
      "A successful renovation is about more than construction. It's about bringing every part of the project together with organization, communication, and attention to detail.",
    description:
      "As your general contractor, Pearl Legacy coordinates every trade, permit, and phase of your project under one accountable team. From the first site visit to the final inspection, we manage the details so you can focus on the outcome, not the logistics.",
    included: [
      "Project management from start to finish",
      "Trade coordination and scheduling",
      "Permit guidance and inspections",
      "On-site quality control",
      "Transparent, itemized budgeting",
    ],
    idealFor:
      "Homeowners managing a multi-trade project who want a single point of accountability from planning through completion.",
    image: "general-contracting",
  },
  {
    slug: "home-renovations",
    title: "Home Renovations",
    short:
      "Your home should evolve with the people who live in it. Pearl Legacy helps homeowners modernize, improve, and reimagine their spaces with thoughtful planning and quality craftsmanship.",
    description:
      "Whether it's a single room or a full interior transformation, our renovation process is built around your daily life. We look at flow, light, and function before a single wall comes down, so the finished home fits how you actually live.",
    included: [
      "Full interior renovation planning",
      "Design consultation and material selection",
      "Structural and layout changes",
      "Electrical, plumbing, and finishing coordination",
      "Detailed project timeline",
    ],
    idealFor:
      "Homeowners planning a whole-home refresh or a multi-room renovation.",
    image: "home-renovations",
  },
  {
    slug: "kitchen-renovations",
    title: "Kitchen Renovations",
    short:
      "The kitchen is the heart of the home. We create kitchens that combine beauty, function, and craftsmanship, designed around the way you actually live.",
    description:
      "A kitchen renovation touches nearly every trade in your home. We handle the cabinetry, counters, lighting, and layout decisions with the same care as the plumbing and electrical behind the walls, so the finished space performs as beautifully as it looks.",
    included: [
      "Layout and workflow planning",
      "Custom and semi-custom cabinetry",
      "Countertop, backsplash, and lighting selection",
      "Plumbing and electrical relocation",
      "Appliance integration",
    ],
    idealFor: "Homeowners ready to rebuild the most-used room in the house.",
    image: "kitchen-renovations",
  },
  {
    slug: "bathroom-renovations",
    title: "Bathroom Renovations",
    short:
      "A well-designed bathroom should bring comfort, function, and lasting quality to your daily routine. We approach every bathroom renovation with precision and care.",
    description:
      "Bathrooms demand precision, from waterproofing to tile layout to ventilation. We treat every detail as structural, not cosmetic, so your renovation holds up to daily use for decades, not just years.",
    included: [
      "Waterproofing and moisture protection",
      "Tile, vanity, and fixture selection",
      "Layout optimization for small or large spaces",
      "Heated flooring and ventilation upgrades",
      "Accessibility and aging-in-place options",
    ],
    idealFor:
      "Homeowners upgrading a primary, secondary, or powder bathroom.",
    image: "bathroom-renovations",
  },
  {
    slug: "basement-renovations",
    title: "Basement Renovations",
    short:
      "A finished basement can become a family room, home office, entertainment space, guest suite, or legal rental unit. We help homeowners unlock the full potential of their home.",
    description:
      "Basements come with unique challenges: moisture, egress, ceiling height, and code requirements. We plan around these realities from day one, so your finished basement is comfortable, legal, and built to last.",
    included: [
      "Moisture control and waterproofing",
      "Egress window and permit coordination",
      "Framing, insulation, and soundproofing",
      "Legal secondary suite planning",
      "Full finishing and trim work",
    ],
    idealFor:
      "Homeowners looking to add livable, income-generating, or family space below grade.",
    image: "basement-renovations",
  },
  {
    slug: "home-additions",
    title: "Home Additions",
    short:
      "When your home needs more room, a well-planned addition allows your space to grow with your lifestyle while maintaining quality, flow, and long-term value.",
    description:
      "An addition should feel like it was always part of the house. We plan for structural integration, exterior continuity, and interior flow, so the new space feels seamless rather than added on.",
    included: [
      "Structural design and engineering coordination",
      "Permit and zoning navigation",
      "Foundation and framing",
      "Exterior finish matching",
      "Full interior build-out",
    ],
    idealFor:
      "Homeowners needing more square footage without relocating.",
    image: "home-additions",
  },
  {
    slug: "garden-suites-adus",
    title: "Garden Suites & ADUs",
    short:
      "Modern families need flexible living solutions. Pearl Legacy helps plan and coordinate independent living spaces that are practical, beautiful, and built to last.",
    description:
      "Whether for a family member, a rental unit, or a home office, a garden suite is its own build from the ground up. We manage the planning approvals, servicing, and construction so your secondary structure meets every code requirement.",
    included: [
      "Site assessment and feasibility",
      "Municipal approvals and servicing",
      "Independent utility connections",
      "Full structural build",
      "Interior finishing to livable standard",
    ],
    idealFor:
      "Homeowners exploring multigenerational living or rental income potential.",
    image: "garden-suites-adus",
  },
  {
    slug: "finish-carpentry",
    title: "Finish Carpentry",
    short:
      "Trim, mouldings, doors, and finishing details are what transform a renovation into a truly finished home. Every detail matters.",
    description:
      "Finish carpentry is where a renovation earns its final impression. Baseboards, casings, wainscoting, and custom millwork are measured, cut, and installed with the precision that separates a good renovation from a great one.",
    included: [
      "Custom trim and moulding",
      "Interior door installation",
      "Wainscoting and millwork",
      "Built-ins and shelving",
      "Stair and railing detailing",
    ],
    idealFor:
      "Homeowners finishing a renovation or upgrading existing trim throughout the home.",
    image: "finish-carpentry",
  },
  {
    slug: "decks-fences",
    title: "Decks & Fences",
    short:
      "Outdoor spaces should feel just as inviting as the home itself. We build decks and fences with durability, thoughtful design, and lasting value.",
    description:
      "Outdoor structures face weather, frost, and years of use. We build decks and fences on properly engineered footings with materials chosen for your site, so they remain solid and beautiful season after season.",
    included: [
      "Custom deck design and layout",
      "Engineered footings and framing",
      "Composite, wood, or hybrid materials",
      "Privacy, perimeter, and pool fencing",
      "Railing and lighting integration",
    ],
    idealFor: "Homeowners investing in outdoor living and property definition.",
    image: "decks-fences",
  },
  {
    slug: "restoration-repairs",
    title: "Restoration & Repairs",
    short:
      "When damage disrupts your home, our goal is not only to repair the space, but to restore comfort, confidence, and peace of mind.",
    description:
      "Water damage, structural settling, or age-related wear each require a different approach. We diagnose the cause first, then repair and restore the affected space to match the rest of your home.",
    included: [
      "Water and structural damage assessment",
      "Insurance documentation support",
      "Structural and cosmetic repair",
      "Material and finish matching",
      "Preventative recommendations",
    ],
    idealFor:
      "Homeowners recovering from damage or addressing long-term wear.",
    image: "restoration-repairs",
  },
];

// Real photography available for specific services, keyed by the service's
// `image` slug. Falls back to the elegant placeholder for any service not
// listed here.
export const realServiceImages: Record<string, string> = {
  "general-contracting": "/images/services/general-contracting.jpg",
  "home-renovations": "/images/services/home-renovations.jpg",
  "kitchen-renovations": "/images/services/kitchen-renovations.jpg",
  "bathroom-renovations": "/images/services/bathroom-renovations.jpg",
  "basement-renovations": "/images/services/basement-renovations.jpg",
  "home-additions": "/images/services/home-additions.jpg",
  "garden-suites-adus": "/images/services/garden-suites-adus.jpg",
  "finish-carpentry": "/images/services/finish-carpentry.jpg",
  "decks-fences": "/images/services/decks-fences.jpg",
  "restoration-repairs": "/images/services/restoration-repairs.jpg",
};

// Descriptive alt text for the real service photos above, distinct from the
// service title, for accessibility and image search.
export const realServiceImageAlt: Record<string, string> = {
  "general-contracting": "Contractor and homeowner reviewing blueprints on-site during a renovation project",
  "home-renovations": "Home under renovation with new hardwood flooring and fireplace framing in progress",
  "kitchen-renovations": "Renovated kitchen with wood cabinetry, dark island, and pendant lighting",
  "bathroom-renovations": "Renovated bathroom with walk-in glass shower, wood vanity, and backlit mirror",
  "basement-renovations": "Finished basement lounge with stone accent wall and custom wet bar",
  "home-additions": "Glass-enclosed sunroom addition with sliding doors opening to the backyard",
  "garden-suites-adus": "Backyard garden suite with a living roof and lit outdoor patio",
  "finish-carpentry": "Carpenters installing plywood wall sheathing and framing inside a home",
  "decks-fences": "Custom wood deck with built-in seating, planters, and a privacy fence",
  "restoration-repairs": "Contractor patching and sanding a drywall repair before repainting",
};

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  location: string;
  scope: string;
  challenge: string;
  solution: string;
  result: string;
  testimonial?: { quote: string; author: string };
  image: string;
};

export const portfolioCategories = [
  "Full Renovations",
  "Kitchens",
  "Bathrooms",
  "Basements",
  "Additions",
  "Interior Renovations",
  "Exterior Projects",
  "Decks & Fences",
  "Finish Carpentry",
];

// A straight photo set for the "Full Renovations" filter — real project
// photography without individual case-study write-ups. Shown as its own
// gallery grid rather than as portfolio cards.
export const fullRenovationsGallery: { src: string; alt: string }[] = [
  { src: "/images/portfolio/full-renovations/gallery-01.jpg", alt: "Renovated bedroom with dark wood flooring and built-in closet" },
  { src: "/images/portfolio/full-renovations/gallery-02.jpg", alt: "Primary bathroom with dark tile shower and wood vanity" },
  { src: "/images/portfolio/full-renovations/gallery-03.jpg", alt: "Bedroom with dark green walls and new hardwood flooring" },
  { src: "/images/portfolio/full-renovations/gallery-04.jpg", alt: "Bathroom hallway with double vanity and navy walls" },
  { src: "/images/portfolio/full-renovations/gallery-05.jpg", alt: "Renovated kitchen with light wood cabinetry and quartz counters" },
  { src: "/images/portfolio/full-renovations/gallery-06.jpg", alt: "Living room with renovated brick fireplace and built-ins" },
  { src: "/images/portfolio/full-renovations/gallery-07.jpg", alt: "Galley kitchen renovation with new tile flooring" },
  { src: "/images/portfolio/full-renovations/gallery-08.jpg", alt: "Kitchen coffee station with quartz counters" },
  { src: "/images/portfolio/full-renovations/gallery-09.jpg", alt: "New hardwood flooring detail in a renovated bedroom" },
  { src: "/images/portfolio/full-renovations/gallery-10.jpg", alt: "Renovated staircase with white risers and stained treads" },
  { src: "/images/portfolio/full-renovations/gallery-11.jpg", alt: "Renovated bedroom with green walls and large window" },
  { src: "/images/portfolio/full-renovations/gallery-12.jpg", alt: "Powder room with patterned wallpaper and wainscoting" },
  { src: "/images/portfolio/full-renovations/gallery-13.jpg", alt: "Kitchen renovation in progress with new tile and cabinetry" },
  { src: "/images/portfolio/full-renovations/gallery-14.jpg", alt: "Renovated hallway with blue walls leading to staircase" },
  { src: "/images/portfolio/full-renovations/gallery-15.jpg", alt: "Rooftop framing and sheathing with the Toronto skyline and CN Tower in view" },
  { src: "/images/portfolio/full-renovations/gallery-16.jpg", alt: "Exterior renovation in progress with scaffolding and new siding" },
  { src: "/images/portfolio/full-renovations/gallery-17.jpg", alt: "Finished home office with statement wallpaper and framed art" },
  { src: "/images/portfolio/full-renovations/gallery-18.jpg", alt: "New addition framing with house wrap and window installation" },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "leaside-kitchen-remodel",
    title: "Leaside Kitchen Remodel",
    category: "Kitchens",
    location: "Leaside, Toronto",
    scope: "Full kitchen renovation, layout change, custom cabinetry",
    challenge:
      "A closed-off, dated kitchen limited natural light and disconnected the family from the main living space.",
    solution:
      "We removed a load-bearing wall with proper engineering, opened the kitchen to the living area, and introduced a large island as the new gathering point.",
    result:
      "A bright, connected kitchen that has become the true center of the home, completed on schedule and within budget.",
    testimonial: {
      quote:
        "They treated our home like it mattered. The communication throughout was better than we expected from any contractor.",
      author: "Homeowner, Leaside",
    },
    image: "kitchen-1",
  },
  {
    slug: "riverdale-bathroom-suite",
    title: "Riverdale Bathroom Suite",
    category: "Bathrooms",
    location: "Riverdale, Toronto",
    scope: "Primary bathroom renovation with heated flooring",
    challenge:
      "An outdated bathroom with poor ventilation and a cramped shower layout.",
    solution:
      "We reconfigured the layout for a curbless shower, added heated flooring, and improved ventilation to prevent future moisture issues.",
    result:
      "A spa-like primary bathroom with improved function and long-term durability.",
    image: "bathroom-1",
  },
  {
    slug: "oakville-basement-suite",
    title: "Oakville Legal Basement Suite",
    category: "Basements",
    location: "Oakville, ON",
    scope: "Full basement finish with legal secondary suite",
    challenge:
      "An unfinished basement with moisture concerns and no legal egress.",
    solution:
      "We waterproofed the foundation, installed a code-compliant egress window, and finished the space as a fully legal secondary suite.",
    result:
      "A permitted, income-generating suite that added long-term value to the property.",
    testimonial: {
      quote:
        "Every step was explained clearly. We always knew what was happening and why.",
      author: "Homeowner, Oakville",
    },
    image: "basement-1",
  },
  {
    slug: "etobicoke-rear-addition",
    title: "Etobicoke Rear Addition",
    category: "Additions",
    location: "Etobicoke, Toronto",
    scope: "Two-storey rear addition with structural integration",
    challenge:
      "A growing family needed more space without losing the character of their original home.",
    solution:
      "We designed a rear addition that matched the home's original roofline and exterior finishes, integrating new structural framing seamlessly.",
    result:
      "Nearly 500 additional square feet that reads as part of the original home, not an add-on.",
    image: "addition-1",
  },
  {
    slug: "north-york-interior-refresh",
    title: "North York Interior Refresh",
    category: "Interior Renovations",
    location: "North York, Toronto",
    scope: "Whole-home interior renovation across three floors",
    challenge:
      "A dated interior with inconsistent finishes across every floor of the home.",
    solution:
      "We developed a cohesive material and finish palette and executed the renovation floor by floor to minimize disruption.",
    result:
      "A unified, modern interior throughout the entire home, delivered in phases to fit the family's schedule.",
    image: "interior-1",
  },
  {
    slug: "mississauga-exterior-refresh",
    title: "Mississauga Exterior Refresh",
    category: "Exterior Projects",
    location: "Mississauga, ON",
    scope: "Exterior siding, entry, and landscaping coordination",
    challenge:
      "An aging exterior that no longer matched the quality of the renovated interior.",
    solution:
      "We refreshed the siding, entry door, and lighting, and coordinated with a landscaper for a complete curb appeal transformation.",
    result:
      "An exterior that now matches the caliber of the home's interior renovation.",
    image: "exterior-1",
  },
  {
    slug: "scarborough-cedar-deck",
    title: "Scarborough Cedar Deck",
    category: "Decks & Fences",
    location: "Scarborough, Toronto",
    scope: "Custom cedar deck with privacy fencing",
    challenge:
      "An unused backyard with no defined outdoor living space.",
    solution:
      "We designed and built a multi-level cedar deck with integrated lighting and a matching privacy fence along the property line.",
    result:
      "A backyard the family now uses year-round, built on engineered footings for long-term stability.",
    image: "deck-1",
  },
  {
    slug: "forest-hill-millwork",
    title: "Forest Hill Custom Millwork",
    category: "Finish Carpentry",
    location: "Forest Hill, Toronto",
    scope: "Whole-home trim, wainscoting, and built-in shelving",
    challenge:
      "A newly built home with unfinished, builder-grade trim throughout.",
    solution:
      "We installed custom mouldings, wainscoting in the dining room, and built-in shelving in the study.",
    result:
      "Finishing details that elevated the entire home beyond its original builder-grade standard.",
    image: "millwork-1",
  },
];

export type Testimonial = {
  quote: string;
  author: string;
  location: string;
  project: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They treated our home like it mattered. The communication throughout was better than we expected from any contractor.",
    author: "M. Chen",
    location: "Leaside, Toronto",
    project: "Kitchen Renovation",
    rating: 5,
  },
  {
    quote:
      "Every step was explained clearly. We always knew what was happening and why, and there were no surprises on the invoice.",
    author: "R. Alves",
    location: "Oakville, ON",
    project: "Basement Renovation",
    rating: 5,
  },
  {
    quote:
      "The finished addition looks like it was always part of the house. That level of care isn't common.",
    author: "S. Whitfield",
    location: "Etobicoke, Toronto",
    project: "Home Addition",
    rating: 5,
  },
  {
    quote:
      "From the first estimate to the final walkthrough, everything was organized and honest. That's rare in this industry.",
    author: "J. Nguyen",
    location: "Mississauga, ON",
    project: "Bathroom Renovation",
    rating: 5,
  },
  {
    quote:
      "They respected our home and our schedule. The trim work alone made the whole house feel new.",
    author: "A. Bianchi",
    location: "Forest Hill, Toronto",
    project: "Finish Carpentry",
    rating: 5,
  },
  {
    quote:
      "We got three quotes. Pearl Legacy was the only one that asked real questions before giving us a number.",
    author: "T. Osei",
    location: "Scarborough, Toronto",
    project: "Deck & Fence",
    rating: 5,
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
  // SEO fields. metaTitle/metaDescription feed <title> and the meta
  // description tag on each article page; keywords informs internal
  // targeting and can be surfaced in structured data later.
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
};

export const blogCategories = [
  "Renovation Planning",
  "Kitchen Renovations",
  "Bathroom Renovations",
  "Basement Renovations",
  "Home Additions",
  "Garden Suites & ADUs",
  "Finish Carpentry",
  "Contractor Tips",
  "Costs & Budgeting",
  "Permits & Regulations",
  "GTA Home Improvement",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-much-does-a-home-renovation-cost-in-toronto",
    title: "How Much Does a Home Renovation Cost in Toronto? (2026 Guide)",
    category: "Costs & Budgeting",
    excerpt:
      "A realistic, room-by-room breakdown of what home renovations actually cost across Toronto and the GTA in 2026, and what drives the price up or down.",
    date: "2026-05-28",
    readTime: "9 min read",
    metaTitle: "How Much Does a Home Renovation Cost in Toronto? 2026 Price Guide",
    metaDescription:
      "Real 2026 home renovation costs for Toronto and the GTA, broken down by room and project type, plus the factors that most affect your final price.",
    keywords: ["home renovation cost Toronto", "renovation cost GTA", "how much does a renovation cost", "Toronto renovation prices 2026"],
    content: [
      "One of the first questions every homeowner asks is also the hardest to answer cleanly: how much will my renovation cost? In Toronto and the wider GTA, the honest answer is that it depends on scope, finishes, and the age and condition of your home, but that doesn't mean you should be left guessing. This guide lays out realistic ranges so you can plan with confidence.",
      "As a rough starting point in 2026, cosmetic updates to a single room tend to land in the lower five figures, mid-range full-room renovations like a kitchen or bathroom commonly run from the mid five figures upward, and whole-home renovations frequently reach into the six figures once structural work, permits, and quality finishes are included. These are ballpark figures, not quotes, but they help frame the conversation.",
      "The biggest cost drivers are almost always the parts you can't see. Moving plumbing or electrical, addressing knob-and-tube wiring in older Toronto homes, correcting past water damage, or altering load-bearing walls all add cost because they add labour, engineering, and permits. Finishes matter too, but structure and systems usually move the number more than the tile you pick.",
      "Where homeowners save the most is in planning, not in cutting corners. A clear scope agreed on before demolition prevents the change orders that quietly inflate a budget. So does choosing finishes early, ordering long-lead materials in advance, and building in a contingency of 10 to 15 percent for the surprises older homes reliably deliver.",
      "The most useful thing you can do before requesting quotes is to separate your must-haves from your nice-to-haves and set a number you're genuinely comfortable with. A good contractor will then tell you honestly what's achievable at that level, and where spending a little more delivers lasting value versus where it simply adds cost. If you'd like a realistic figure for your specific home, a free estimate is the fastest way to replace guesswork with a real plan.",
    ],
  },
  {
    slug: "how-much-does-a-kitchen-renovation-cost-in-the-gta",
    title: "How Much Does a Kitchen Renovation Cost in the GTA?",
    category: "Costs & Budgeting",
    excerpt:
      "From modest refreshes to full custom kitchens, here's what GTA homeowners are really spending on kitchen renovations, and where the money goes.",
    date: "2026-05-20",
    readTime: "8 min read",
    metaTitle: "Kitchen Renovation Cost in the GTA: What to Budget in 2026",
    metaDescription:
      "A clear breakdown of kitchen renovation costs across Toronto and the GTA, including cabinetry, countertops, appliances, and labour, plus how to budget wisely.",
    keywords: ["kitchen renovation cost GTA", "kitchen remodel cost Toronto", "how much is a kitchen renovation", "kitchen reno budget Toronto"],
    content: [
      "The kitchen is the most expensive room to renovate per square foot, and also the one that returns the most in daily enjoyment and resale value. Understanding where the money goes helps you make choices that fit both your life and your budget.",
      "Cabinetry is typically the single largest line item, often 30 to 40 percent of a kitchen budget. Stock cabinets keep costs down, semi-custom offers a middle path, and full custom cabinetry sits at the top. Countertops are the next major decision, where quartz and natural stone command a premium over laminate but reward you with durability and a higher-end feel.",
      "Behind the finishes, the invisible work shapes the budget. Relocating a sink, moving the range, adding an island with power and water, or upgrading the electrical panel to handle modern appliances all add labour and permit costs. A like-for-like layout is far cheaper than a full reconfiguration, so if budget is tight, keeping major services where they are saves meaningfully.",
      "Appliances are easy to underestimate. A quality appliance package can range widely, and it's worth deciding early whether you're outfitting for everyday function or for a showpiece kitchen, because that single choice can swing the budget by tens of thousands.",
      "The smartest kitchen budgets spend where it's felt every day, on layout, storage, and durable surfaces, and hold back on features that photograph well but add little to daily life. If you're weighing options for your own kitchen, we're glad to walk through the trade-offs and give you an honest estimate before you commit to anything.",
    ],
  },
  {
    slug: "do-i-need-a-permit-to-renovate-my-home-in-ontario",
    title: "Do I Need a Permit to Renovate My Home in Ontario?",
    category: "Permits & Regulations",
    excerpt:
      "Some renovations need a building permit and some don't. Here's a plain-language guide to what requires a permit in Ontario, and why it matters.",
    date: "2026-05-12",
    readTime: "7 min read",
    metaTitle: "Do I Need a Permit to Renovate in Ontario? A Homeowner's Guide",
    metaDescription:
      "Learn which home renovations require a building permit in Ontario, which don't, and why pulling the right permits protects your home, safety, and resale value.",
    keywords: ["renovation permit Ontario", "do I need a building permit", "Toronto building permit renovation", "home renovation permits GTA"],
    content: [
      "Permits are one of the most misunderstood parts of renovating, and getting them wrong can cost you far more than the permit itself. Here's a plain-language overview of when you generally need one in Ontario, though your municipality is always the final authority.",
      "As a general rule, work that affects the structure, safety, or major systems of your home requires a permit. That includes removing or altering load-bearing walls, building an addition, finishing a basement with new bedrooms, adding or relocating plumbing, and many electrical changes. Decks above a certain height and secondary suites also typically require permits.",
      "Purely cosmetic work usually does not require a permit: painting, flooring, replacing cabinets in the same layout, or swapping fixtures like-for-like. The grey area is wide, though, which is why a quick check with your municipality or contractor before starting is always worth it.",
      "Skipping a required permit can seem faster and cheaper, but it creates real risk. Unpermitted work can stall a future home sale, void insurance claims, and force expensive retroactive fixes if it doesn't meet code. Buyers and their lawyers increasingly ask for proof that renovations were permitted.",
      "A reputable contractor treats permits as part of the job, not an obstacle, and will handle the application and inspections for you. If you're unsure whether your project needs one, that's exactly the kind of question we answer up front, before any work begins.",
    ],
  },
  {
    slug: "how-much-does-it-cost-to-finish-a-basement-in-toronto",
    title: "How Much Does It Cost to Finish a Basement in Toronto?",
    category: "Basement Renovations",
    excerpt:
      "Finishing a basement is one of the best value-per-dollar projects in the GTA. Here's what it costs and what affects the final number.",
    date: "2026-05-06",
    readTime: "8 min read",
    metaTitle: "Cost to Finish a Basement in Toronto (2026): Full Breakdown",
    metaDescription:
      "What it really costs to finish a basement in Toronto and the GTA in 2026, including waterproofing, egress, framing, and legal secondary suites.",
    keywords: ["cost to finish basement Toronto", "basement renovation cost GTA", "finished basement price", "basement suite cost Toronto"],
    content: [
      "A finished basement is one of the highest-return renovations a GTA homeowner can make, adding livable space, rental potential, and resale value without changing your home's footprint. The cost, though, depends heavily on the condition you're starting from.",
      "A straightforward finish of a dry, structurally sound basement, adding framing, insulation, drywall, flooring, and lighting, sits at the lower end of the range. The cost climbs when you add a bathroom, a kitchen, or bedrooms, each of which brings plumbing, ventilation, and code requirements.",
      "Two factors most often surprise homeowners. The first is moisture: if there's any history of water intrusion, waterproofing must come first, and it isn't optional. The second is egress: a legal bedroom or secondary suite needs a code-compliant egress window, which can mean cutting the foundation, a meaningful line item.",
      "A legal secondary suite costs more than a simple family-room finish, but it's the version that can generate rental income and add the most resale value, particularly given demand for rental units across the GTA. It also requires permits and must meet specific fire-separation and ceiling-height rules.",
      "The right budget depends entirely on how you plan to use the space, so the best first step is a conversation about your goals and an on-site look at your foundation. We're happy to assess your basement and give you a clear, honest estimate before you commit.",
    ],
  },
  {
    slug: "are-garden-suites-worth-it-in-toronto",
    title: "Are Garden Suites Worth It in Toronto? Costs, Rules & ROI",
    category: "Garden Suites & ADUs",
    excerpt:
      "Garden suites and laneway homes are booming across Toronto. Here's what they cost, what the rules allow, and whether the investment pays off.",
    date: "2026-04-29",
    readTime: "9 min read",
    metaTitle: "Are Garden Suites Worth It in Toronto? Cost, Rules & ROI (2026)",
    metaDescription:
      "A homeowner's guide to garden suites and ADUs in Toronto: what they cost to build, current zoning rules, rental income potential, and return on investment.",
    keywords: ["garden suite Toronto", "ADU Toronto cost", "laneway house Toronto", "garden suite worth it", "secondary suite ROI GTA"],
    content: [
      "Garden suites and accessory dwelling units have become one of the most talked-about projects in Toronto, driven by zoning changes that made them far easier to build and by a rental market that rewards extra housing. But they're a significant build, so it's worth understanding the full picture before committing.",
      "A garden suite is essentially a small, independent home built in your backyard, with its own kitchen, bathroom, and utilities. Because it's a ground-up structure with full servicing, it costs considerably more than finishing existing space, but it also creates the most flexible new square footage you can add to a property.",
      "The financial case rests on two pillars: rental income and property value. In much of the GTA, a well-built suite can command meaningful monthly rent, and it adds a distinct, sought-after asset to your property. Many homeowners also build them for multigenerational living, giving aging parents or adult children independence while staying close.",
      "The rules matter enormously. Setbacks, height limits, servicing connections, tree protection, and fire access all shape what you can build and where. Toronto has streamlined approvals compared to a few years ago, but a garden suite still requires careful planning and permits, and not every lot qualifies.",
      "Whether a garden suite is worth it comes down to your lot, your goals, and your time horizon. For many GTA homeowners the answer is yes, but it's a decision best made with a feasibility assessment specific to your property. We can help you understand what's possible on your lot before you invest in full design.",
    ],
  },
  {
    slug: "how-long-does-a-home-renovation-take",
    title: "How Long Does a Home Renovation Take? Realistic Timelines",
    category: "Renovation Planning",
    excerpt:
      "From a single bathroom to a whole-home renovation, here are realistic timelines for GTA projects, and why good ones are rarely the fastest.",
    date: "2026-04-22",
    readTime: "6 min read",
    metaTitle: "How Long Does a Home Renovation Take? GTA Timeline Guide",
    metaDescription:
      "Realistic timelines for kitchen, bathroom, basement, and whole-home renovations in the GTA, plus the factors that speed projects up or slow them down.",
    keywords: ["how long does a renovation take", "renovation timeline GTA", "kitchen renovation timeline", "home reno duration Toronto"],
    content: [
      "Timeline is often as important to homeowners as budget, especially when you're living through the work. While every project is different, understanding typical durations helps you plan realistically and spot a quote that's promising more than it can deliver.",
      "A bathroom renovation commonly takes a few weeks of active work, a kitchen often runs several weeks to a couple of months, and a whole-home renovation can span several months once structural work and multiple trades are involved. An addition or garden suite typically takes longest because it includes foundation, framing, and exterior work.",
      "What most homeowners underestimate is the planning phase before construction even starts. Design decisions, permit approvals, and ordering long-lead items like cabinetry or windows can take as long as the build itself. Time invested here is what keeps the construction phase on schedule.",
      "Delays usually trace back to a handful of causes: mid-project scope changes, slow decision-making on finishes, hidden conditions uncovered during demolition, and permit or inspection timing. A contractor who plans for these, rather than pretending they won't happen, is the one who actually finishes on time.",
      "The fastest timeline and the best outcome are rarely the same thing. A realistic schedule with clear milestones beats an optimistic one that slips. When we estimate a project, we give you an honest timeline and explain what it depends on, so there are no surprises once work begins.",
    ],
  },
  {
    slug: "how-to-choose-a-general-contractor-in-the-gta",
    title: "How to Choose a General Contractor in the GTA",
    category: "Contractor Tips",
    excerpt:
      "The contractor you choose matters more than any single design decision. Here's how to vet one properly and avoid the common, costly mistakes.",
    date: "2026-04-15",
    readTime: "7 min read",
    metaTitle: "How to Choose a General Contractor in the GTA (Checklist)",
    metaDescription:
      "A practical checklist for hiring a general contractor in Toronto and the GTA: licensing, insurance, references, contracts, and the red flags to avoid.",
    keywords: ["how to choose a contractor", "general contractor GTA", "hiring a contractor Toronto", "best contractor checklist"],
    content: [
      "Choosing the right general contractor is the single most important decision in any renovation. Get it right and the process is smooth and the result lasts; get it wrong and no amount of good design can save the experience. Here's how to vet one properly.",
      "Start with the fundamentals: proper insurance, including liability and WSIB coverage, and a willingness to speak plainly about permits for your specific project. A contractor who is vague about insurance or dismissive about permits is telling you something important.",
      "Ask for references tied to projects similar in scope to yours, and actually call them. Ask those past clients the questions that reveal character: Did the project stay on budget? How were problems handled? Would you hire them again? A five-minute conversation often tells you more than an hour of online reviews.",
      "Scrutinize the quote and the contract. A detailed, itemized estimate signals an organized business, while a vague lump sum invites disputes later. The contract should spell out scope, payment schedule, timeline, and how change orders are priced and approved. Never rely on a handshake for a project of this size.",
      "Finally, trust how they communicate before you've signed anything, because that's the best predictor of how they'll communicate once work is underway. Clear, honest, responsive answers up front tend to continue. That standard of communication is exactly what we aim to set from the first conversation.",
    ],
  },
  {
    slug: "kitchen-renovation-ideas-that-add-long-term-value",
    title: "Kitchen Renovation Ideas That Add Long-Term Value",
    category: "Kitchen Renovations",
    excerpt:
      "Not every upgrade pays off equally. These are the kitchen investments that hold their value years after the renovation is complete.",
    date: "2026-04-02",
    readTime: "8 min read",
    metaTitle: "Kitchen Renovation Ideas That Add Long-Term Value (2026)",
    metaDescription:
      "The kitchen upgrades that hold their value: layout improvements, durable materials, smart storage, and lighting that pays off years after your renovation.",
    keywords: ["kitchen renovation ideas", "kitchen value upgrades", "kitchen remodel ROI", "best kitchen renovations Toronto"],
    content: [
      "A kitchen renovation is one of the highest-impact projects a homeowner can take on, but not every dollar spent returns equal value. The upgrades that hold up over time tend to be the ones that improve daily function, not just visual trend.",
      "Layout changes that improve workflow, like relocating an island or opening a wall between the kitchen and living space, tend to outperform surface-level upgrades in long-term satisfaction. These changes are more disruptive during construction, but they change how a home actually lives.",
      "Material choices matter more than most homeowners expect. Durable, timeless surfaces like natural stone or quality quartz tend to age better than trend-driven finishes that can feel dated within a few years, and they hold their appeal for future buyers too.",
      "Storage is quietly one of the best investments in any kitchen. Deep drawers, well-designed pantry space, and hardware that makes everything reachable improve daily life more than almost any decorative feature, and they cost far less than most homeowners assume.",
      "Lighting is consistently underinvested. Layered lighting, task lighting under cabinets, ambient lighting overhead, and accent lighting where needed, transforms how a kitchen feels without requiring structural changes. If you're planning a kitchen, we can help you focus your budget on the choices that last.",
    ],
  },
  {
    slug: "bathroom-renovation-cost-and-what-to-expect-gta",
    title: "Bathroom Renovation Cost and What to Expect in the GTA",
    category: "Bathroom Renovations",
    excerpt:
      "Bathrooms are small rooms with big price ranges. Here's what a GTA bathroom renovation costs and what actually drives the number.",
    date: "2026-03-27",
    readTime: "7 min read",
    metaTitle: "Bathroom Renovation Cost in the GTA: 2026 Guide & Tips",
    metaDescription:
      "What a bathroom renovation costs in Toronto and the GTA, from powder rooms to primary ensuites, plus waterproofing, tiling, and layout factors that affect price.",
    keywords: ["bathroom renovation cost GTA", "bathroom remodel cost Toronto", "ensuite renovation price", "bathroom reno budget"],
    content: [
      "Bathrooms are among the most rewarding rooms to renovate and among the trickiest to budget, because a small space can hide a lot of complexity. Understanding what drives the cost helps you plan realistically.",
      "A powder room refresh sits at the low end, while a full primary ensuite with a custom shower, double vanity, and premium tile sits much higher. The size of the room matters less than what you're changing: fixtures, layout, and waterproofing drive the number more than square footage.",
      "The work you can't see is where quality is won or lost. Proper waterproofing behind tile, correct slope in a shower, and adequate ventilation prevent the moisture problems that ruin bathrooms within a few years. Cutting corners here is the most expensive kind of saving.",
      "Moving plumbing is the biggest swing factor. Keeping the toilet, sink, and shower roughly where they are keeps costs down, while relocating them for a better layout adds labour and, often, permits. Heated floors, niche lighting, and frameless glass are worthwhile upgrades but should be planned into the budget from the start.",
      "The best bathroom renovations spend on durability and function first, then on the finishes you touch every day. If you're planning a bathroom, we're glad to give you an honest estimate and flag where your budget will have the most impact.",
    ],
  },
  {
    slug: "signs-your-home-needs-a-renovation",
    title: "7 Signs Your Home Is Ready for a Renovation",
    category: "GTA Home Improvement",
    excerpt:
      "Some renovation needs are obvious, others creep up slowly. Here are seven signs it's time to seriously consider renovating your home.",
    date: "2026-03-19",
    readTime: "6 min read",
    metaTitle: "7 Signs Your Home Is Ready for a Renovation | Pearl Legacy",
    metaDescription:
      "From cramped layouts to aging systems, here are seven clear signs your Toronto or GTA home is ready for a renovation, and how to prioritize what to tackle first.",
    keywords: ["signs you need a renovation", "should I renovate my home", "when to renovate", "home renovation signs GTA"],
    content: [
      "Sometimes the need to renovate announces itself with a burst pipe or a failing roof. More often, it builds quietly until one day the house simply doesn't work for you anymore. Here are seven signs worth paying attention to.",
      "First, your layout fights your daily life. If you're constantly working around a cramped kitchen, a closed-off main floor, or too few bathrooms, the house is telling you something. Second, your space no longer fits your household, whether that's a growing family, a new work-from-home reality, or aging parents moving in.",
      "Third, the systems are aging. Older GTA homes often reach a point where wiring, plumbing, or insulation need attention, and renovating lets you address these while improving the space above them. Fourth, comfort issues like cold rooms, poor airflow, or persistent moisture point to problems worth solving properly.",
      "Fifth, maintenance is becoming constant, a sign that piecemeal fixes are costing more than a planned renovation would. Sixth, you're planning to stay long-term and want the home to match that commitment. And seventh, you're thinking about selling, where a targeted renovation can meaningfully affect both price and speed of sale.",
      "If several of these ring true, it's worth having a conversation before small problems become expensive ones. We're always glad to take a look and help you prioritize what to tackle first, on a timeline and budget that make sense for you.",
    ],
  },
  {
    slug: "how-to-budget-for-a-home-addition-in-the-gta",
    title: "How to Budget for a Home Addition in the GTA",
    category: "Home Additions",
    excerpt:
      "A home addition is one of the largest projects you can take on. Here's how to budget for one properly and avoid the most common financial surprises.",
    date: "2026-03-11",
    readTime: "8 min read",
    metaTitle: "How to Budget for a Home Addition in the GTA (2026)",
    metaDescription:
      "A practical guide to budgeting for a home addition in Toronto and the GTA, from foundation and framing to permits, finishes, and the contingency you'll need.",
    keywords: ["home addition cost GTA", "home addition budget", "house addition Toronto", "second storey addition cost"],
    content: [
      "A home addition is one of the most transformative projects a homeowner can undertake, and one of the largest. Budgeting for it well means understanding that an addition is essentially building a small house attached to your existing one, with all the trades that implies.",
      "The major cost categories are foundation, framing and structure, exterior envelope, mechanical systems, and interior finishing. Because an addition touches all of these, it costs more per square foot than finishing existing space, though less than many homeowners fear once they see the value it adds.",
      "Two structural realities shape the budget most. The first is whether you're building out or up: a second-storey addition avoids new foundation but requires confirming the existing structure can carry the load. The second is how cleanly the new space integrates with the old, matching rooflines, siding, and interior flow so it reads as original rather than added on.",
      "Permits, zoning, and setbacks are unavoidable and take time, so build them into both your budget and your timeline. Older neighbourhoods across the GTA sometimes require variances that add months. A contingency of 10 to 15 percent is essential, because opening up an existing home almost always reveals something.",
      "The best-budgeted additions start with a clear scope and a realistic contingency, not an optimistic bottom line. If you're considering an addition, we can help you understand the real cost for your home and lot before you're committed to a design. Reach out for an honest estimate.",
    ],
  },
  {
    slug: "renovation-mistakes-gta-homeowners-should-avoid",
    title: "10 Renovation Mistakes GTA Homeowners Should Avoid",
    category: "Renovation Planning",
    excerpt:
      "Most renovation regrets are avoidable. Here are ten of the most common mistakes GTA homeowners make, and how to sidestep each one.",
    date: "2026-03-04",
    readTime: "8 min read",
    metaTitle: "10 Renovation Mistakes GTA Homeowners Should Avoid",
    metaDescription:
      "The ten most common home renovation mistakes made by Toronto and GTA homeowners, from skipping permits to under-budgeting, and how to avoid each one.",
    keywords: ["renovation mistakes", "home renovation tips", "renovation planning GTA", "common reno errors"],
    content: [
      "Most renovation regrets aren't bad luck, they're predictable mistakes that show up again and again. Knowing them in advance is the cheapest insurance you can buy. Here are ten worth avoiding.",
      "The first three are financial: not setting a realistic budget, skipping the contingency fund, and chasing the lowest quote without understanding what it excludes. A suspiciously low bid usually means something was left out, and you'll pay for it later.",
      "The next set are about planning: starting demolition before decisions are finalized, changing scope mid-project, and choosing finishes too late, which stalls the whole schedule. Every decision made under pressure mid-build tends to cost more and satisfy less.",
      "Then there are the technical mistakes: skipping required permits, ignoring moisture or structural issues in favour of cosmetic upgrades, and underestimating how much older GTA homes hide behind their walls. These are the ones that come back to haunt a future home sale.",
      "The tenth and most important mistake is hiring the wrong contractor, because it amplifies every other risk on this list. Choosing a team that communicates honestly and plans thoroughly prevents most of the others from ever happening. If you'd like a partner who helps you avoid these pitfalls, we'd be glad to talk through your project.",
    ],
  },
  {
    slug: "how-to-add-a-legal-basement-apartment-in-toronto",
    title: "How to Add a Legal Basement Apartment in Toronto",
    category: "Basement Renovations",
    excerpt:
      "A legal basement apartment can generate real rental income, but only if it meets code. Here's what's required to do it right in Toronto.",
    date: "2026-02-25",
    readTime: "9 min read",
    metaTitle: "How to Add a Legal Basement Apartment in Toronto (2026)",
    metaDescription:
      "Everything Toronto homeowners need to know about creating a legal basement apartment: egress, ceiling height, fire separation, permits, and rental income potential.",
    keywords: ["legal basement apartment Toronto", "basement suite requirements", "secondary suite Toronto", "basement rental unit code"],
    content: [
      "A legal basement apartment is one of the most reliable ways to add income and value to a Toronto home, but the word that matters most is legal. A finished basement and a legal secondary suite are not the same thing, and the difference protects you, your tenants, and your insurance.",
      "The core requirements center on safety. A legal suite needs a compliant means of egress, typically a properly sized egress window or a separate entrance, so occupants can escape in an emergency. Minimum ceiling height, fire separation between units, interconnected smoke and carbon monoxide alarms, and adequate ventilation are all part of the code.",
      "Beyond life safety, a legal suite needs proper permits and inspections. This is what makes it insurable and rentable without risk, and what a future buyer's lawyer will look for. Skipping this step can mean being ordered to undo the work, or worse, being uninsured if something goes wrong.",
      "The investment is higher than a simple family-room finish, but so is the return. A legal suite generates rental income the moment it's tenanted and adds a distinct income-producing asset to your property, which is increasingly valuable across the GTA's tight rental market.",
      "Because the rules are specific and the stakes are real, this is a project worth doing properly from the start. We can assess your basement, confirm what's achievable, and manage the permits and inspections so your suite is genuinely legal. Reach out for a free assessment.",
    ],
  },
  {
    slug: "best-time-of-year-to-renovate-in-the-gta",
    title: "The Best Time of Year to Renovate in the GTA",
    category: "Renovation Planning",
    excerpt:
      "Does timing your renovation actually matter in the GTA? Yes, and choosing the right season can affect cost, scheduling, and how you live through it.",
    date: "2026-02-17",
    readTime: "6 min read",
    metaTitle: "Best Time of Year to Renovate in the GTA | Seasonal Guide",
    metaDescription:
      "When is the best time to renovate in Toronto and the GTA? A season-by-season guide to how timing affects cost, contractor availability, and project comfort.",
    keywords: ["best time to renovate", "when to renovate GTA", "renovation season Toronto", "off-season renovation"],
    content: [
      "Homeowners often ask whether the season they renovate in actually matters. In the GTA, with its distinct seasons, the answer is yes, timing affects everything from exterior work to contractor availability to how comfortable you'll be living through it.",
      "Exterior projects like additions, decks, and anything involving the foundation or roof are best scheduled for the warmer, drier months, when weather cooperates and materials cure properly. Interior projects, by contrast, can happen year-round, which makes them a smart way to use the winter months productively.",
      "Contractor availability shifts with the seasons too. Spring and summer are peak demand, which can mean longer waits and busier crews. Booking an interior project for the fall or winter often means more scheduling flexibility and a contractor who can give your project focused attention.",
      "There's also the question of how you'll live through it. A kitchen renovation is easier to endure when you can grill outside; a basement or bathroom project barely notices the season at all. Matching the project to the time of year can make the disruption far more livable.",
      "The best time to renovate is ultimately when your planning is done and your decisions are made, because a well-prepared project in any season beats a rushed one in the perfect month. If you're planning ahead, talking early lets us find the timing that works best for both your project and your life.",
    ],
  },
  {
    slug: "how-to-increase-home-value-with-renovations-gta",
    title: "How to Increase Your Home's Value With Renovations",
    category: "GTA Home Improvement",
    excerpt:
      "Not all renovations add resale value equally. Here's where GTA homeowners get the best return, and where to be cautious.",
    date: "2026-02-10",
    readTime: "7 min read",
    metaTitle: "How to Increase Home Value With Renovations in the GTA",
    metaDescription:
      "Which renovations add the most resale value for Toronto and GTA homeowners? A guide to high-ROI projects, from kitchens and basements to curb appeal.",
    keywords: ["increase home value renovations", "best ROI renovations GTA", "renovations that add value", "home resale value Toronto"],
    content: [
      "If resale value is part of your motivation to renovate, it pays to know where the return is strongest. Not every dollar spent comes back at sale time, and the highest-ROI projects aren't always the flashiest ones.",
      "Kitchens and bathrooms consistently rank among the best returns, because buyers weigh them heavily and dated versions are a common deal-breaker. You don't always need a full gut, either, targeted updates that modernize the look and function often deliver strong value without the cost of a complete rebuild.",
      "Adding usable, legal square footage is another reliable value driver. A finished basement, especially a legal secondary suite, or a well-integrated addition adds space that buyers can see and appraisers can measure. Income potential from a suite is especially compelling in the GTA market.",
      "Don't overlook the less glamorous work. Updated systems, better energy efficiency, and solid curb appeal all influence how buyers perceive a home's condition and how much they'll offer. First impressions from the street and the entry set the tone for everything that follows.",
      "The caution is over-improving for your neighbourhood, spending so much that you can't recover it at sale. The sweet spot is renovating to the top of what your area supports, with quality that lasts. If resale is a goal, we can help you focus your budget on the improvements most likely to pay off.",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Let's Talk",
    description:
      "Every successful project starts with a conversation. We take the time to understand your vision, answer your questions, and learn what matters most to you.",
  },
  {
    number: "02",
    title: "Planning & Estimate",
    description:
      "Good planning creates better results. Once we understand your goals, we prepare a clear estimate, discuss your options, and recommend solutions that fit your project, priorities, and budget.",
  },
  {
    number: "03",
    title: "Building With Care",
    description:
      "From site preparation to final finishing details, every stage is completed with professionalism, organization, and respect for your home.",
  },
  {
    number: "04",
    title: "Final Walkthrough",
    description:
      "Before the project is complete, we walk through it together, review the details, answer questions, and make sure the finished work meets expectations.",
  },
  {
    number: "05",
    title: "Building a Lasting Relationship",
    description:
      "Pearl Legacy's work does not end when the project is finished. The goal is to earn trust for every project that comes after.",
  },
];

export const founder = {
  name: "Lazaro Martinez",
  role: "Founder, Pearl Legacy",
};

export const aboutValues = [
  {
    title: "Craftsmanship",
    description:
      "We believe quality is never accidental. Every detail deserves the same level of care and attention, regardless of the size of the project. Because true craftsmanship is measured in the details people notice, and the ones they never have to.",
  },
  {
    title: "Integrity",
    description:
      "Trust is earned through honesty, transparency, and doing the right thing even when nobody is watching. We believe in honest recommendations, fair pricing, and standing behind our work long after the project is complete.",
  },
  {
    title: "Communication",
    description:
      "Successful projects begin with clear expectations and open communication. Our clients deserve to know what is happening, when it is happening, and why it matters. No surprises. No unanswered calls. No disappearing contractors.",
  },
  {
    title: "Accountability",
    description:
      "If we make a commitment, we honor it. We take responsibility for our work, our communication, and our standards from beginning to end. Because accountability creates confidence.",
  },
  {
    title: "Long-Term Relationships",
    description:
      "We're not looking to become the contractor you hire once. We want to become the company you confidently call whenever your home needs attention in the future. The relationships we build matter just as much as the projects we complete.",
  },
];

export const values = [
  {
    title: "Trust",
    description:
      "Trust isn't promised. It's earned through honesty, transparency, and consistently doing what we say we'll do.",
  },
  {
    title: "Craftsmanship",
    description:
      "Quality isn't something we inspect at the end. It's something we build into every step of the project.",
  },
  {
    title: "Communication",
    description:
      "Clear communication builds better projects. Clients deserve honest conversations, realistic expectations, and updates throughout every stage.",
  },
  {
    title: "Long-Term Relationships",
    description:
      "Pearl Legacy is not here for just one project. The goal is to become the company homeowners confidently call whenever their home needs attention.",
  },
];
