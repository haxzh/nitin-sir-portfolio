export const profile = {
  name: "Dr. Nittin K.A.",
  role: "Visionary Entrepreneur · Cofounder & CEO",
  tagline: "Building Global Legacies.",
  email: "contact@drnittin.com",
  headquarters: "Dubai, UAE",
  portrait: "https://www.nittinka.com/images/Nitinsir.png",
  markets: "10+",
  experience: "20+",
};

export const pillars = [
  { id: "real-estate", number: "01", title: "Real Estate", line: "Development · Properties · Advisory", description: "Premium residential, commercial and mixed-use opportunities, supported by development, brokerage and strategic advisory.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1500&q=85" },
  { id: "education", number: "02", title: "Education", line: "Academy · Vocational learning · Future skills", description: "Practical, industry-focused learning, professional training and future-ready skills for a changing global workforce.", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=85" },
  { id: "hospitality", number: "03", title: "Hospitality", line: "Hotels · Dining · Experiences", description: "A varied hospitality portfolio spanning hotels, restaurants, clubs and memorable guest experiences.", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1500&q=85" },
];

export const ventures = [
  { name: "ONEX Development", category: "Real estate development", description: "Creating world-class infrastructure. The published portfolio describes premium residential and commercial developments, with selected projects in Canada, India and the UAE.", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1100&q=85", target: "#projects", sourceRoute: "/ventures" },
  { name: "ONEX Properties", category: "Brokerage · investment · advisory", description: "An international real-estate brokerage and investment firm focused on residential and commercial sales, luxury off-plan investments, and property advisory.", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85", target: "#projects", sourceRoute: "/ventures/properties" },
  { name: "ONEX Academy", category: "Education · professional training", description: "Global learning opportunities and industry-focused programmes designed to build practical expertise and career opportunities.", image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85", target: "#education", sourceRoute: "/ventures/academy" },
  { name: "Vocatech", category: "AI · vocational learning", description: "Powered by Braincruise, Vocatech presents AI-driven education, mentorship, consulting and industry-ready skills for a global workforce.", image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1100&q=85", target: "#education", sourceRoute: "/ventures/academy" },
  { name: "Seven Seas", category: "Hospitality · hotel", description: "The portfolio describes Seven Seas as a luxury hotel brand, and lists a Dubai property with 317 rooms and five dining outlets. Its star rating is inconsistent across pages and requires confirmation.", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1100&q=85", target: "#hospitality", sourceRoute: "/ventures/properties" },
  { name: "ONEX Entertainment", category: "Entertainment · global events", description: "Entertainment services supported by a global network, industry expertise, quality and customised solutions.", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1100&q=85", target: "#hospitality", sourceRoute: "/ventures" },
  { name: "ONEX Consulting", category: "Consulting · strategic advisory", description: "Real-estate lifecycle advisory for governments, developers and investors, including feasibility, highest-and-best-use, market analysis, investment strategy and portfolio optimisation.", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85", target: "#ventures", sourceRoute: "/ventures/services" },
  { name: "BPTX", category: "Blockchain · real-estate tokenisation", description: "A published concept for blockchain-powered fractional property ownership and a digital property-token marketplace. Any displayed returns are projections and not guaranteed; numeric claims need compliance review.", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1100&q=85", target: "#ventures", sourceRoute: "/ventures" },
  { name: "HOMEX", category: "Vacation homes · property management", description: "Vacation-home services designed to connect properties with guests through global reach and AI-assisted pricing insights.", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85", target: "#hospitality", sourceRoute: "/ventures" },
  { name: "ONEX Foundation", category: "Social impact · community initiatives", description: "A social-impact initiative focused on education, innovation, healthcare access and opportunity for underserved communities.", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1100&q=85", target: "#impact", sourceRoute: "/ventures/foundation" },
  { name: "Secure Investments", category: "Strategic portfolio category", description: "Listed as a strategic portfolio category on the homepage. A dedicated detail description was not available in the inspected page snapshot.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85", target: "#ventures", sourceRoute: "/", needsOwnerDetail: true }
];

export const canadaProjects = [
  "Moncton Projects", "Queen's Castle", "The Monarch", "Pine Glenn Road",
  "Highlandview Road", "Anne Street", "Amirault Street", "Route 440",
  "St. Ignace Golf Club", "Propeller of Moncton", "Cunard Street",
  "Water Street", "Downtown Hub", "Skyline Tower",
];

export const indiaProjects = [
  { name: "Palm Residency", location: "Greater Faridabad (NCR)", status: "100% completed", detail: "Successfully handed over to the RWA." },
  { name: "RAS Residency", location: "Sector 35, Karnal", status: "100% completed", detail: "Residential development." },
  { name: "RAS Residency II", location: "Sector 35/36, Karnal", status: "Approx. 50% completed", detail: "Residential development." },
  { name: "RAS Basera", location: "Integrated Township", status: "1,091 residential units", detail: "Integrated township development." },
];

export const uaeProjects = [
  { name: "Seven Seas Hotel", location: "Dubai, UAE", status: "4-star hotel", detail: "The official portfolio describes 317 rooms, five dining outlets, a pool, banquet facilities and a club." },
  { name: "Green County Villa Project", location: "Ajman, UAE", status: "100+ villas", detail: "A premium villa community designed for modern living." },
];

export const academyPrograms = [
  { name: "Real Estate Professional Program", duration: "5 weeks", level: "Beginner · Intermediate", detail: "AI-powered real estate tools, digital workflows and client engagement strategies." },
  { name: "Real Estate Manager Program", duration: "8 weeks", level: "Beginner · Intermediate", detail: "AI-driven marketing campaigns, lead generation and analytics." },
  { name: "Real Estate Expert Program", duration: "8 weeks", level: "Intermediate · Expert", detail: "AI-based market intelligence, predictive trends and scalable growth strategies." },
  { name: "Business Gateway Program", duration: "4 nights · 5 days", level: "Intermediate · Industry experts", detail: "A Dubai business immersion programme focused on cross-border trade dynamics." },
];

export const hospitalityBrands = [
  { name: "Al Bustan Hotel", location: "Sharjah, UAE", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=85" },
  { name: "Nesrine Hammamet", location: "Tunisia", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=85" },
  { name: "Geoffrey's Resto Bar", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=85" },
  { name: "Rockafellas Club", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=85" },
  { name: "OVO English Club", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85" },
  { name: "Nafas Al Balad", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=85" },
  { name: "Salt Restaurant", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=85" },
  { name: "Express Punjabi Dhaba", location: "Hospitality portfolio", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85" },
];

export const hubs = [
  { city: "Dubai", country: "United Arab Emirates", role: "Primary hub", detail: "Global headquarters & real estate empire", code: "UAE" },
  { city: "Toronto", country: "Canada", role: "North American hub", detail: "Academy & global ventures foundation", code: "CA" },
  { city: "Delhi / NCR", country: "India", role: "Emerging markets hub", detail: "Industrial infrastructure & smart cities", code: "IN" },
];

export const impactInitiatives = [
  { title: "One for One", category: "Education & essentials", detail: "The official site reports 10,000+ pairs of shoes provided to underprivileged children.", image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=900&q=85" },
  { title: "COVID Relief", category: "Healthcare support", detail: "Distribution of oxygen cylinders and frontline healthcare resources during COVID-19.", image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=900&q=85" },
  { title: "Gift of Sight", category: "Community health", detail: "Free eye-care services through medical camps, vision screening and corrective eyewear.", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=85" },
  { title: "Paralympic Support", category: "Inclusive opportunity", detail: "Support for athlete training, development and participation opportunities.", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=85" },
  { title: "Laptop Distribution", category: "Education", detail: "An initiative to support students through access to learning tools.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85" },
  { title: "Scholarship Program", category: "Education", detail: "The official site reports educational support that has enabled 300+ students.", image: "https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=900&q=85" },
  { title: "Shiksha Yatra", category: "Digital literacy", detail: "A computer-awareness initiative that began in February 2013, covering computer basics and common productivity tools.", image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85" },
  { title: "Blood Donation", category: "Community support", detail: "Organised donation campaigns to provide critical resources to communities.", image: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=85" },
];

export const awards = [
  { year: "2011", title: "Asia-Pacific Award", detail: "Best Sports Science Technology · Hong Kong" },
  { year: "2015", title: "Creative Design Award", detail: "Sports Design & Science Technology · Presented by Mr. Intaj Khan, Australia" },
  { year: "2016", title: "Thailand's Export Award", detail: "Exporter Performance · Thai government recognition" },
  { year: "2017", title: "WSA MAGIC TRADE Award", detail: "WSA @ Magic Fair · Las Vegas" },
];

export const articles = [
  { category: "Insights", date: "May 10, 2026", title: "The DNA of a Global Empire" },
  { category: "Business", date: "May 12, 2026", title: "Real Estate Tokenization: The 2026 Shift" },
  { category: "Academy", date: "May 15, 2026", title: "Education Equity: The Academy's Mission" },
  { category: "Foundation", date: "May 18, 2026", title: "Philanthropy as a Strategic Pillar" },
  { category: "Services", date: "May 20, 2026", title: "Strategic Consulting in Emerging Hubs" },
  { category: "Insights", date: "May 22, 2026", title: "The Art of Visionary Patience" },
  { category: "Business", date: "May 25, 2026", title: "Smart Cities and Sustainable Living" },
  { category: "Academy", date: "May 28, 2026", title: "Mentorship: Scaling the Human Element" },
  { category: "Foundation", date: "June 01, 2026", title: "Bridging the Digital Divide" },
  { category: "Services", date: "June 03, 2026", title: "Optimizing Asset Management" },
  { category: "Insights", date: "June 05, 2026", title: "The Psychology of High-Performance Teams" },
  { category: "Business", date: "June 08, 2026", title: "Cross-Vertical Synergy" },
];

export const gallery = [
  { title: "Dr. Nittin K.A.", category: "Portrait", image: "https://www.nittinka.com/images/Nitinsir.png" },
  { title: "Global architecture", category: "Real estate", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" },
  { title: "Learning & opportunity", category: "Education", image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85" },
  { title: "Hospitality", category: "Ventures", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85" },
  { title: "Community impact", category: "Foundation", image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85" },
  { title: "Business environment", category: "Leadership", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
];
