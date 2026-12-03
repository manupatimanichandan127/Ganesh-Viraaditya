/* ==========================================================================
   Ganesh Viraaditya â€” Central Data File
   Edit the values below to update content across the whole site.
   ========================================================================== */

/* ---------- Site / Company Configuration ---------- */
const siteConfig = {
  companyName: "Ganesh Viraaditya",
  domain: "charirealtygroup.com",

  whatsappDisplay: "+91 863 948 5950",
  whatsappNumber: "918639485950",
  whatsappMessage: "Hello, I would like to know more about your open plot projects in Hyderabad.",
  whatsappMessageSiteVisit: "Hello, I would like to book a site visit for one of your projects.",
  whatsappMessageNRI: "Hello, I am an NRI and would like to know about available real estate investment opportunities in Hyderabad.",
  whatsappMessageBrochure: "Hello, could you please share the project brochure?",
  email: "ganeshkolipaka@icloud.com",
  address: "H1 Vamika Arcade, Madhura Nagar, Ameerpet, Hyderabad, Telangana, India 500038",
  mapsEmbedSrc: "https://www.google.com/maps?q=H1+Vamika+Arcade,+Madhura+Nagar,+Ameerpet,+Hyderabad,+Telangana+500038&output=embed",
  mapsDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=H1+Vamika+Arcade,+Madhura+Nagar,+Ameerpet,+Hyderabad,+Telangana+500038",

  social: {
    facebook: "https://www.facebook.com/share/14uwyKi8Cix/",
    instagram: "https://www.instagram.com/charirealtygroup?igsi=emM2bGl5NDJ6bWtm",
    linkedin: "https://www.linkedin.com/in/chari-realty-group-9b184b303?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    youtube: "https://youtube.com/@charirealtygroup?si=xx7ZNbbBbn5_Ws3P",
    x: "https://x.com/ChariRealty",
    threads: "https://www.threads.com/@charirealtygroupp",
    whatsappBusiness: "https://wa.me/918639485950"
  }
};

/* ---------- Featured / All Projects ----------
   Real project names supplied by the client. Detailed specifications
   (plot sizes, pricing, RERA numbers) have not yet been confirmed â€”
   only the general information below should be shown until verified.
   status: "ongoing" | "upcoming" | "completed"
------------------------------------------------- */
const projects = [
  {
    slug: "nasa-valley",
    name: "Nasa Valley",
    image: "images/projects/nasa-valley.webp",
    location: "Penjarla",
    location_te: "à°ªà±†à°‚à°œà°°à±à°²",
    type: "Premium Villa Plots",
    type_te: "à°ªà±à°°à±€à°®à°¿à°¯à°‚ à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà±à°²à±",
    status: "ongoing",
    tagline: "HMDA-approved villa plots by Viraaditya Infra Developers, crafted for comfort, connectivity and long-term investment value.",
    tagline_te: "à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°…à°‚à°¦à°¿à°‚à°šà±‡ HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà±à°²à± â€” à°¸à±Œà°•à°°à±à°¯à°‚, à°•à°¨à±†à°•à±à°Ÿà°¿à°µà°¿à°Ÿà±€ à°®à°°à°¿à°¯à± à°¦à±€à°°à±à°˜à°•à°¾à°²à°¿à°• à°ªà±†à°Ÿà±à°Ÿà±à°¬à°¡à°¿ à°µà°¿à°²à±à°µ à°•à±‹à°¸à°‚ à°°à±‚à°ªà±Šà°‚à°¦à°¿à°‚à°šà°¬à°¡à±à°¡à°¾à°¯à°¿.",
    description: "Nasa Valley is a premium residential villa plot venture located within the city limits of Hyderabad, in the fast-growing Penjarla, Kothur Municipality. Developed by Viraaditya Infra Developers, this HMDA-approved layout is crafted for comfort, connectivity and long-term investment value.",
    description_te: "à°¨à°¾à°¸à°¾ à°µà±à°¯à°¾à°²à±€ à°¹à±ˆà°¦à°°à°¾à°¬à°¾à°¦à± à°¨à°—à°° à°ªà°°à°¿à°®à°¿à°¤à±à°²à±à°²à±‹, à°µà±‡à°—à°‚à°—à°¾ à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿ à°šà±†à°‚à°¦à±à°¤à±à°¨à±à°¨ à°ªà±†à°‚à°œà°°à±à°², à°•à±Šà°¤à±à°¤à±‚à°°à± à°®à±à°¨à±à°¸à°¿à°ªà°¾à°²à°¿à°Ÿà±€à°²à±‹ à°‰à°¨à±à°¨ à°’à°• à°ªà±à°°à±€à°®à°¿à°¯à°‚ à°°à±†à°¸à°¿à°¡à±†à°¨à±à°·à°¿à°¯à°²à± à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà± à°µà±†à°‚à°šà°°à±. à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿ à°šà±‡à°¸à°¿à°¨ à°ˆ HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°²à±‡à°…à°µà±à°Ÿà± à°¸à±Œà°•à°°à±à°¯à°‚, à°•à°¨à±†à°•à±à°Ÿà°¿à°µà°¿à°Ÿà±€ à°®à°°à°¿à°¯à± à°¦à±€à°°à±à°˜à°•à°¾à°²à°¿à°• à°ªà±†à°Ÿà±à°Ÿà±à°¬à°¡à°¿ à°µà°¿à°²à±à°µ à°•à±‹à°¸à°‚ à°°à±‚à°ªà±Šà°‚à°¦à°¿à°‚à°šà°¬à°¡à°¿à°‚à°¦à°¿."
  },
  {
    slug: "nandigama-elite",
    name: "Nandigama Elite",
    image: "images/projects/nandigama-elite.jpg",
    location: "Nandigama, Kothur",
    location_te: "à°¨à°‚à°¦à°¿à°—à°¾à°®",
    type: "Premium HMDA Villa Plots",
    type_te: "à°ªà±à°°à±€à°®à°¿à°¯à°‚ à°µà°¿à°²à±à°²à°¾à°²à±",
    status: "ongoing",
    tagline: "HMDA-approved villa plots (L.P. No: 2298/HMDA/SWDL/2026) at Nandigama, Kothur Municipality — ₹22,499/sq.yd, 100% clear title & spot registration.",
    tagline_te: "à°ªà±à°°à°¤à°¿ à°®à±‚à°²à°²à±‹ à°…à°‚à°¦à°‚, à°¬à°²à°‚ à°®à°°à°¿à°¯à± à°¸à±Œà°•à°°à±à°¯à°‚ â€” à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°¨à±à°‚à°¡à°¿, ORR à°®à°¾à°°à±à°—à°‚à°²à±‹ à°—à°šà±à°šà°¿à°¬à±Œà°²à°¿ à°¨à±à°‚à°¡à°¿ 30 à°¨à°¿à°®à°¿à°·à°¾à°² à°¦à±‚à°°à°‚à°²à±‹.",
    description: "Nandigama Elite by Viraaditya Infra Developers offers 54 HMDA-approved villa plots (150.3 to 355.5 sq. yds) across 4 Acres 12.6 Guntas at Nandigama, Kothur Municipality, 900m from Bangalore Highway with bank loan facility and spot registration.",
    description_te: "à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°…à°‚à°¦à°¿à°‚à°šà±‡ à°¨à°‚à°¦à°¿à°—à°¾à°® à°Žà°²à±ˆà°Ÿà± à°µà°¿à°²à±à°²à°¾à°²à± à°ªà±à°°à°¤à±à°¯à±‡à°•à°®à±ˆà°¨ à°«à±à°°à°‚à°Ÿà± à°Žà°²à°¿à°µà±‡à°·à°¨à±à°²à±, à°œà°¾à°—à±à°°à°¤à±à°¤à°—à°¾ à°°à±‚à°ªà±Šà°‚à°¦à°¿à°‚à°šà°¿à°¨ à°‡à°‚à°Ÿà±€à°°à°¿à°¯à°°à±à°²à± à°®à°°à°¿à°¯à± à°¦à±ƒà°¢à°®à±ˆà°¨, à°­à±‚à°•à°‚à°ª à°¨à°¿à°°à±‹à°§à°• à°¨à°¿à°°à±à°®à°¾à°£à°‚à°¤à±‹ à°…à°‚à°¦à°¾à°¨à±à°¨à°¿ à°•à±Šà°¤à±à°¤à°—à°¾ à°¨à°¿à°°à±à°µà°šà°¿à°¸à±à°¤à°¾à°¯à°¿, à°­à°µà°¿à°·à±à°¯à°¤à± à°¨à°—à°° à°•à±‡à°‚à°¦à±à°°à°‚à°²à±‹ à°µà±à°¯à±‚à°¹à°¾à°¤à±à°®à°•à°‚à°—à°¾ à°‰à°¨à±à°¨à°¾à°¯à°¿."
  },
  {
    slug: "shadnagar-elite",
    name: "Viraaditya Heights",
    image: "images/projects/shadnagar-elite.jpg",
    location: "Shadnagar",
    location_te: "à°·à°¾à°¦à±â€Œà°¨à°—à°°à±",
    type: "HMDA Project",
    type_te: "HMDA à°ªà±à°°à°¾à°œà±†à°•à±à°Ÿà±",
    status: "ongoing",
    tagline: "An HMDA-approved gated community facing DGP Commissioner's Office Road, 300 meters from the highway.",
    tagline_te: "DGP à°•à°®à°¿à°·à°¨à°°à± à°•à°¾à°°à±à°¯à°¾à°²à°¯ à°°à±‹à°¡à±à°¡à±à°•à± à°Žà°¦à±à°°à±à°—à°¾ à°‰à°¨à±à°¨ HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°—à±‡à°Ÿà±†à°¡à± à°•à°®à±à°¯à±‚à°¨à°¿à°Ÿà±€, à°¹à±ˆà°µà±‡ à°¨à±à°‚à°¡à°¿ 300 à°®à±€à°Ÿà°°à±à°² à°¦à±‚à°°à°‚à°²à±‹.",
    description: "Viraaditya Heights is a new HMDA-approved gated community venture in Shadnagar Town's commercial zone, facing DGP Commissioner's Office Road and just 300 meters from the highway.",
    description_te: "à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°¹à±ˆà°Ÿà±à°¸à± à°·à°¾à°¦à±â€Œà°¨à°—à°°à± à°Ÿà±Œà°¨à± à°•à°®à°°à±à°·à°¿à°¯à°²à± à°œà±‹à°¨à±â€Œà°²à±‹, DGP à°•à°®à°¿à°·à°¨à°°à± à°•à°¾à°°à±à°¯à°¾à°²à°¯ à°°à±‹à°¡à±à°¡à±à°•à± à°Žà°¦à±à°°à±à°—à°¾, à°¹à±ˆà°µà±‡ à°¨à±à°‚à°¡à°¿ à°•à±‡à°µà°²à°‚ 300 à°®à±€à°Ÿà°°à±à°² à°¦à±‚à°°à°‚à°²à±‹ à°‰à°¨à±à°¨ à°•à±Šà°¤à±à°¤ HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°—à±‡à°Ÿà±†à°¡à± à°•à°®à±à°¯à±‚à°¨à°¿à°Ÿà±€ à°µà±†à°‚à°šà°°à±."
  },
  {
    slug: "mogiligidha-elite",
    name: "Viraaditya Meadows",
    image: "images/projects/mogiligidha-elite.jpg",
    location: "Mogiligidha",
    location_te: "à°®à±Šà°—à°¿à°²à°¿à°—à°¿à°¦à±à°¦",
    type: "HMDA-Approved Venture",
    type_te: "HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°µà±†à°‚à°šà°°à±",
    status: "ongoing",
    tagline: "A new 15-acre HMDA venture on Shadnagar to Parigi Road, just 3 km from the highway, near the Adani Data Center.",
    tagline_te: "à°·à°¾à°¦à±â€Œà°¨à°—à°°à± à°¨à±à°‚à°¡à°¿ à°ªà°°à°¿à°—à°¿ à°°à±‹à°¡à±à°¡à±à°²à±‹ à°•à±Šà°¤à±à°¤ 15-à°Žà°•à°°à°¾à°² HMDA à°µà±†à°‚à°šà°°à±, à°¹à±ˆà°µà±‡ à°¨à±à°‚à°¡à°¿ à°•à±‡à°µà°²à°‚ 3 à°•à°¿.à°®à±€ à°¦à±‚à°°à°‚à°²à±‹, à°…à°¦à°¾à°¨à±€ à°¡à±‡à°Ÿà°¾ à°¸à±†à°‚à°Ÿà°°à±â€Œà°•à± à°¸à°®à±€à°ªà°‚à°²à±‹.",
    description: "Viraaditya Meadows is a new 15-acre HMDA-approved venture from Viraaditya Infra Developers on Shadnagar to Parigi Road, Mogiligidha, just 3 km from the highway and minutes from the Adani Data Center in Shadnagar.",
    description_te: "à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°®à±†à°¡à±‹à°¸à± à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°¨à±à°‚à°¡à°¿, à°®à±Šà°—à°¿à°²à°¿à°—à°¿à°¦à±à°¦à°²à±‹ à°·à°¾à°¦à±â€Œà°¨à°—à°°à±-à°ªà°°à°¿à°—à°¿ à°°à±‹à°¡à±à°¡à±à°²à±‹ à°‰à°¨à±à°¨ à°•à±Šà°¤à±à°¤ 15-à°Žà°•à°°à°¾à°² HMDA-à°†à°®à±‹à°¦à°¿à°¤ à°µà±†à°‚à°šà°°à±, à°¹à±ˆà°µà±‡ à°¨à±à°‚à°¡à°¿ à°•à±‡à°µà°²à°‚ 3 à°•à°¿.à°®à±€ à°®à°°à°¿à°¯à± à°·à°¾à°¦à±â€Œà°¨à°—à°°à±â€Œà°²à±‹à°¨à°¿ à°…à°¦à°¾à°¨à±€ à°¡à±‡à°Ÿà°¾ à°¸à±†à°‚à°Ÿà°°à± à°¨à±à°‚à°¡à°¿ à°¨à°¿à°®à°¿à°·à°¾à°² à°¦à±‚à°°à°‚à°²à±‹ à°‰à°‚à°¦à°¿."
  },
  {
    slug: "viraaditya-farmlands",
    name: "Viraaditya Farmlands",
    image: "images/projects/viraaditya-farmlands.jpg",
    location: "Manneguda, Chevella",
    location_te: "à°®à°¨à±à°¨à±†à°—à±‚à°¡, à°šà±‡à°µà±†à°³à±à°²",
    type: "Farm Villa Plots",
    type_te: "à°«à°¾à°°à±à°®à± à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà±à°²à±",
    status: "ongoing",
    tagline: "Fully developed farm villa plots (2, 3, 5 and 10 guntas) near Vikarabad, close to the 300 ft RRR, with a buy back offer.",
    tagline_te: "à°µà°¿à°•à°¾à°°à°¾à°¬à°¾à°¦à± à°¸à°®à±€à°ªà°‚à°²à±‹, 300 à°…à°¡à±à°—à±à°² RRRà°•à°¿ à°¦à°—à±à°—à°°à°—à°¾ à°ªà±‚à°°à±à°¤à°¿à°—à°¾ à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿ à°šà±‡à°¸à°¿à°¨ à°«à°¾à°°à±à°®à± à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà±à°²à± (2, 3, 5 à°®à°°à°¿à°¯à± 10 à°—à±à°‚à°Ÿà°²à±), à°¬à±ˆà°¬à±à°¯à°¾à°•à± à°†à°«à°°à±â€Œà°¤à±‹.",
    description: "Viraaditya Farmlands is a fully developed farm villa plot venture by Viraaditya Infra Developers at Manneguda, Chevella, near Vikarabad, with 100% clear title and spot registration.",
    description_te: "à°µà°¿à°°à°¾à°¦à°¿à°¤à±à°¯ à°«à°¾à°°à±à°®à±â€Œà°²à±à°¯à°¾à°‚à°¡à±à°¸à± à°µà°¿à°•à°¾à°°à°¾à°¬à°¾à°¦à± à°¸à°®à±€à°ªà°‚à°²à±‹à°¨à°¿ à°®à°¨à±à°¨à±†à°—à±‚à°¡, à°šà±‡à°µà±†à°³à±à°²à°²à±‹ à°µà±€à°°à°¾à°¦à°¿à°¤à±à°¯ à°‡à°¨à±â€Œà°«à±à°°à°¾ à°¡à±†à°µà°²à°ªà°°à±à°¸à± à°…à°‚à°¦à°¿à°‚à°šà±‡ à°ªà±‚à°°à±à°¤à°¿à°—à°¾ à°…à°­à°¿à°µà±ƒà°¦à±à°§à°¿ à°šà±‡à°¸à°¿à°¨ à°«à°¾à°°à±à°®à± à°µà°¿à°²à±à°²à°¾ à°ªà±à°²à°¾à°Ÿà± à°µà±†à°‚à°šà°°à±, 100% à°•à±à°²à°¿à°¯à°°à± à°Ÿà±ˆà°Ÿà°¿à°²à± à°®à°°à°¿à°¯à± à°¸à±à°ªà°¾à°Ÿà± à°°à°¿à°œà°¿à°¸à±à°Ÿà±à°°à±‡à°·à°¨à±â€Œà°¤à±‹."
  }
];

/* ---------- Testimonials ----------
   Only verified customer testimonials should be displayed. Until names
   and photographs are supplied and verified, quotes are shown without
   fabricated attribution.
------------------------------------------------- */
const testimonials = [
  { quote: "Professional guidance and clear communication throughout the process.", quote_te: "à°ªà±à°°à°•à±à°°à°¿à°¯ à°®à±Šà°¤à±à°¤à°‚à°²à±‹ à°µà±ƒà°¤à±à°¤à°¿à°ªà°°à°®à±ˆà°¨ à°®à°¾à°°à±à°—à°¦à°°à±à°¶à°•à°¤à±à°µà°‚ à°®à°°à°¿à°¯à± à°¸à±à°ªà°·à±à°Ÿà°®à±ˆà°¨ à°¸à°‚à°­à°¾à°·à°£ à°²à°­à°¿à°‚à°šà°¿à°‚à°¦à°¿." },
  { quote: "The project details were explained clearly and the site visit was well organised.", quote_te: "à°ªà±à°°à°¾à°œà±†à°•à±à°Ÿà± à°µà°¿à°µà°°à°¾à°²à± à°¸à±à°ªà°·à±à°Ÿà°‚à°—à°¾ à°µà°¿à°µà°°à°¿à°‚à°šà°¾à°°à± à°®à°°à°¿à°¯à± à°¸à±ˆà°Ÿà± à°µà°¿à°œà°¿à°Ÿà± à°šà°•à±à°•à°—à°¾ à°¨à°¿à°°à±à°µà°¹à°¿à°‚à°šà°¾à°°à±." },
  { quote: "Good experience from enquiry to registration.", quote_te: "à°µà°¿à°šà°¾à°°à°£ à°¨à±à°‚à°¡à°¿ à°°à°¿à°œà°¿à°¸à±à°Ÿà±à°°à±‡à°·à°¨à± à°µà°°à°•à± à°®à°‚à°šà°¿ à°…à°¨à±à°­à°µà°‚ à°²à°­à°¿à°‚à°šà°¿à°‚à°¦à°¿." }
];

/* ---------- Gallery ----------
   Real Nasa Valley and Nandigama Elite site photography and approval documentation.
   category: "nasa-valley" | "nandigama-elite" | "developments" | "achievements"
------------------------------------------------- */
const galleryItems = [
  { src: "images/gallery/nasa-valley-1.webp", category: "nasa-valley", caption: "Nasa Valley — Entrance & Blacktop Roads" },
  { src: "images/gallery/nasa-valley-2.webp", category: "nasa-valley", caption: "Nasa Valley — Landscaped Park & Avenue Plantation" },
  { src: "images/gallery/nasa-valley-3.webp", category: "nasa-valley", caption: "Nasa Valley — Developed Villa Plot Layout" },
  { src: "images/gallery/nasa-valley-4.webp", category: "nasa-valley", caption: "Nasa Valley — Underground Infrastructure & Street Lights" },
  { src: "images/gallery/site-1.jpeg", category: "developments", caption: "Viraaditya Infra — Site Development Progress" },
  { src: "images/gallery/site-2.jpeg", category: "developments", caption: "Viraaditya Infra — Internal Road & Plotting" },
  { src: "images/gallery/site-3.jpeg", category: "nandigama-elite", caption: "Nandigama Elite — Site View" },
  { src: "images/gallery/site-4.jpeg", category: "nandigama-elite", caption: "Nandigama Elite — Ready to Construct Surroundings" },
  { src: "images/gallery/site-5.jpeg", category: "developments", caption: "Viraaditya Infra — Layout Infrastructure" },
  { src: "images/gallery/site-6.jpeg", category: "developments", caption: "Viraaditya Infra — Avenue & Compound Wall" },
  { src: "images/gallery/site-7.jpeg", category: "nandigama-elite", caption: "Nandigama Elite — Site Inspection" },
  { src: "images/gallery/site-8.jpeg", category: "achievements", caption: "Viraaditya Infra — Customer Site Visit" }
];

