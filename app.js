/* ==========================================================================
   Ibrahim Abdalla — Interactive Real Estate Platform
   ========================================================================== */

/* Centralized Site Configuration — update these values with your real details */
const SITE_CONFIG = {
  brandName: "Ibrahim Abdalla",
  whatsappNumber: "971501234567", // UAE international digits only, no + or spaces
  displayPhone: "+971 50 123 4567",
  email: "advisory@ibrahimabdalla.ae",
  address: "Boulevard Plaza Tower 2, Level 14, Downtown Dubai, UAE",
  hours: "Mon – Sat: 9:00 AM – 8:00 PM GST • Sun by appointment",
  currencySymbol: "AED ",
};

/* Curated Gulf Property Catalog: Plots, Houses (Villas), and Buildings */
const PROPERTIES = [
  {
    id: "HA-P101",
    category: "Plot",
    title: "Al Barsha South Corner Villa Plot",
    purpose: "For Sale",
    price: 2850000,
    priceLabel: "AED 2,850,000",
    location: "Al Barsha South, Dubai, UAE",
    image: "assets/plot-1.jpg",
    featuredOrder: 1,
    dateAdded: "2026-12-18",
    verification: "DLD Freehold Title",
    specs: [
      { label: "Plot Area", value: "12,500 sq ft" },
      { label: "Permission", value: "G+1 Villa" },
      { label: "Ownership", value: "Freehold" },
    ],
    description:
      "Prime corner freehold residential plot inside a peaceful, established villa district in Dubai. Comes with an up-to-date affection plan, DEWA service connections nearby, and wide paved road access.",
    features: [
      "Dual-side corner road frontage",
      "Golden Visa eligible (AED 2M+)",
      "DEWA power & water infrastructure",
      "Affection plan & soil report ready",
      "12 min to Mall of the Emirates",
      "No service charge plot ownership",
    ],
  },
  {
    id: "HA-H201",
    category: "House",
    title: "Emirates Hills Signature Villa",
    purpose: "For Sale",
    price: 11500000,
    priceLabel: "AED 11,500,000",
    location: "Emirates Hills, Dubai, UAE",
    image: "assets/house-1.jpg",
    featuredOrder: 2,
    dateAdded: "2026-12-22",
    verification: "Golden Visa Eligible",
    specs: [
      { label: "Bedrooms", value: "5 Beds" },
      { label: "Bathrooms", value: "6 Baths" },
      { label: "Built-up", value: "6,850 sq ft" },
    ],
    description:
      "Contemporary limestone family residence framed by warm cedar soffits and expansive floor-to-ceiling glazing. Features a formal majlis, double-height living room, maid's & driver's suites, and landscaped garden.",
    features: [
      "Formal majlis & family living room",
      "Maid's room & separate driver suite",
      "Shaded garden & BBQ terrace",
      "Covered parking for 3 cars + EV",
      "Smart VRF cooling & CCTV system",
      "10-Year UAE Golden Visa eligible",
    ],
  },
  {
    id: "HA-B301",
    category: "Building",
    title: "Business Bay Commercial Block",
    purpose: "For Sale",
    price: 28500000,
    priceLabel: "AED 28,500,000",
    location: "Business Bay, Dubai, UAE",
    image: "assets/building-1.jpg",
    featuredOrder: 3,
    dateAdded: "2026-12-15",
    verification: "DLD Commercial Deed",
    specs: [
      { label: "Floors", value: "5 Stories" },
      { label: "Total BUA", value: "24,500 sq ft" },
      { label: "Net Yield", value: "8.4% / yr" },
    ],
    description:
      "Architectural five-story Grade-A commercial and mixed-use building clad in warm limestone and bronze-tinted curtain glass. Ground-floor retail frontage commands strong corporate footfall minutes from Downtown Dubai.",
    features: [
      "94% current corporate occupancy",
      "Ground-floor retail showroom units",
      "High-speed dual passenger lifts",
      "Basement parking (34 bays)",
      "Active annual tenancy contracts",
      "5 min drive to Downtown & DIFC",
    ],
  },
  {
    id: "HA-H202",
    category: "House",
    title: "Al Reef Courtyard Oasis Villa",
    purpose: "For Sale",
    price: 4750000,
    priceLabel: "AED 4,750,000",
    location: "Al Reef Gardens, Abu Dhabi, UAE",
    image: "assets/house-2.jpg",
    featuredOrder: 4,
    dateAdded: "2026-12-20",
    verification: "Freehold Title Deed",
    specs: [
      { label: "Bedrooms", value: "5 Beds" },
      { label: "Bathrooms", value: "5.5 Baths" },
      { label: "Built-up", value: "4,900 sq ft" },
    ],
    description:
      "Sunlit Mediterranean-modern villa arranged around a private travertine courtyard and shaded olive trees. Designed for Gulf family privacy with arched colonnades, an enclosed ladies' & guests' majlis, and generous outdoor seating.",
    features: [
      "High-privacy walled courtyard",
      "Separate guest majlis & dining",
      "Heated swimming pool approved",
      "Custom marble & lime-plaster finish",
      "Solar water heating installed",
      "Gated community with 24/7 security",
    ],
  },
  {
    id: "HA-P102",
    category: "Plot",
    title: "Saadiyat Island Reserve Plot",
    purpose: "For Sale",
    price: 4200000,
    priceLabel: "AED 4,200,000",
    location: "Saadiyat Cultural District, Abu Dhabi",
    image: "assets/plot-2.jpg",
    featuredOrder: 5,
    dateAdded: "2026-12-25",
    verification: "ADM Survey Verified",
    specs: [
      { label: "Plot Area", value: "16,800 sq ft" },
      { label: "Permission", value: "G+2 Villa" },
      { label: "Facing", value: "Park / Water" },
    ],
    description:
      "Rare corner estate plot bordering a manicured park promenade and calm coastal edge on Saadiyat Island. Ideal for commissioning a bespoke multigenerational family palace minutes from pristine beaches.",
    features: [
      "Direct park & coastal promenade",
      "Level, ready-to-build topography",
      "Flexible custom architect design",
      "Underground utilities connected",
      "Freehold for all nationalities",
      "10 min to Abu Dhabi Corniche",
    ],
  },
  {
    id: "HA-B302",
    category: "Building",
    title: "Al Majaz Boutique Apartment Building",
    purpose: "For Sale",
    price: 14900000,
    priceLabel: "AED 14,900,000",
    location: "Al Majaz Waterfront, Sharjah, UAE",
    image: "assets/building-2.jpg",
    featuredOrder: 6,
    dateAdded: "2026-12-12",
    verification: "Whole Building Deed",
    specs: [
      { label: "Units", value: "16 Apts" },
      { label: "Floors", value: "5 Stories" },
      { label: "Net Yield", value: "8.9% / yr" },
    ],
    description:
      "Turnkey five-story residential apartment building featuring planted stone balconies and warm architectural finishes near Al Majaz Waterfront. Stable annual rental income with strong family tenant retention.",
    features: [
      "16 fully leased 1 & 2 BR apartments",
      "Balconies with waterfront breeze",
      "Ground-floor lobby & watchman room",
      "Individual SEWA smart meters",
      "Low-maintenance limestone facade",
      "Proven 8.9% net annual ROI",
    ],
  },
  {
    id: "HA-H203",
    category: "House",
    title: "JVC Parkview Duplex Townhouse",
    purpose: "For Lease",
    price: 240000,
    priceLabel: "AED 240,000 / yr",
    location: "Jumeirah Village Circle, Dubai, UAE",
    image: "assets/house-3.jpg",
    featuredOrder: 7,
    dateAdded: "2026-12-27",
    verification: "Ejari Ready",
    specs: [
      { label: "Bedrooms", value: "3 Beds" },
      { label: "Bathrooms", value: "4 Baths" },
      { label: "Built-up", value: "2,780 sq ft" },
    ],
    description:
      "Modern duplex townhouse pairing warm timber cladding with quiet family comfort in JVC District 12. Features a private shaded driveway, planted balcony terrace, study room, and flexible cheque terms.",
    features: [
      "Available in 2 or 4 cheques",
      "Private gated 2-car driveway",
      "Maid's room & home office study",
      "Landscaped balcony terrace",
      "Chiller-free energy glazing",
      "Steps from community park & school",
    ],
  },
  {
    id: "HA-P103",
    category: "Plot",
    title: "Tilal City Mixed-Use Plot",
    purpose: "For Sale",
    price: 1650000,
    priceLabel: "AED 1,650,000",
    location: "Tilal City, Sharjah, UAE",
    image: "assets/plot-1.jpg",
    featuredOrder: 8,
    dateAdded: "2026-12-10",
    verification: "Freehold Title Deed",
    specs: [
      { label: "Plot Area", value: "8,200 sq ft" },
      { label: "Permission", value: "G+3 Res/Com" },
      { label: "Road", value: "Corner Plot" },
    ],
    description:
      "Accessible corner development plot approved for ground-floor retail with three residential stories above. Located in a fast-growing Sharjah corridor with easy access to Emirates Road (E611).",
    features: [
      "Approved for G+3 mixed-use build",
      "GCC & expat freehold ownership",
      "Zero commission direct transfer",
      "Full municipal road & lighting",
      "Direct access to E611 highway",
      "Strong 5-year appreciation zone",
    ],
  },
  {
    id: "HA-B303",
    category: "Building",
    title: "DIFC Executive Office Floor Plate",
    purpose: "For Lease",
    price: 1180000,
    priceLabel: "AED 1,180,000 / yr",
    location: "DIFC Gate Corridor, Dubai, UAE",
    image: "assets/building-1.jpg",
    featuredOrder: 9,
    dateAdded: "2026-12-08",
    verification: "Grade-A Fitted",
    specs: [
      { label: "Lease Area", value: "6,400 sq ft" },
      { label: "Floor", value: "4th Level" },
      { label: "Parking", value: "14 Bays" },
    ],
    description:
      "Full-floor fitted corporate office inside a landmark limestone and bronze-glass tower in Dubai's financial hub. Flooded with natural daylight and outfitted with executive majlis lounge, glass boardrooms, and reception.",
    features: [
      "Column-free open-plan layout",
      "24/7 biometric access & concierge",
      "3 glass-walled boardrooms + majlis",
      "Executive pantry & server room",
      "14 reserved covered parking bays",
      "Flexible multi-year corporate lease",
    ],
  },
];

/* Application State */
const state = {
  tier: "pro", // "basic" | "intermediate" | "pro"
  lang: "en",  // "en" | "ar"
  category: "All",
  purpose: "All",
  query: "",
  budget: "any",
  sort: "featured",
  savedIds: loadSavedIds(),
};

/* Tier Configuration */
const TIER_INFO = {
  basic: {
    label: "Basic",
    price: "AED 3,000",
    maxPerCategory: 2, // 6 total listings (2 Plots, 2 Houses, 2 Buildings)
  },
  intermediate: {
    label: "Intermediate",
    price: "AED 5,000",
    maxPerCategory: 3, // 9 total listings
  },
  pro: {
    label: "Pro",
    price: "AED 6,000",
    maxPerCategory: 99, // Full catalog + unlimited ready
  },
};

/* Arabic / English UI Dictionary (Pro Tier Language Toggle) */
const I18N = {
  en: {
    navCategories: "Categories",
    navProperties: "Properties",
    navPlots: "Plots",
    navHouses: "Houses",
    navBuildings: "Buildings",
    navEstimator: "Estimator",
    navContact: "Contact",
    heroEyebrow: "Dubai • Abu Dhabi • Sharjah • Freehold",
    heroTitle: "Spaces built to live in.<br /><em>Land built to last.</em>",
    heroSubtitle:
      "Discover DLD-verified freehold plots, luxury family villas, and high-yield commercial buildings across the Gulf — with transparent AED pricing and direct WhatsApp & email advisory.",
    heroBrowse: "Browse Listings",
    heroWa: "Talk on WhatsApp",
    catEyebrow: "Featured Collection",
    catHeading: "Curated listings ready for viewing",
    langBtn: "عربي",
  },
  ar: {
    navCategories: "الفئات",
    navProperties: "العقارات",
    navPlots: "الأراضي",
    navHouses: "الفلل والمنازل",
    navBuildings: "المباني",
    navEstimator: "حاسبة التمويل",
    navContact: "تواصل معنا",
    heroEyebrow: "دبي • أبوظبي • الشارقة • تملك حر",
    heroTitle: "مساحات صُممت للسكن.<br /><em>وأرضٌ تدوم للأجيال.</em>",
    heroSubtitle:
      "اكتشف أراضي التملك الحر الموثقة، والفلل العائلية الفاخرة، والمباني التجارية ذات العوائد العالية في الخليج بأسعار واضحة بالدرهم الإماراتي وتواصل مباشر عبر واتساب والبريد.",
    heroBrowse: "تصفح العقارات",
    heroWa: "تحدث عبر واتساب",
    catEyebrow: "المجموعة المختارة",
    catHeading: "عقارات جاهزة للمعاينة الآن",
    langBtn: "EN",
  },
};

function getTierProperties() {
  const limit = TIER_INFO[state.tier].maxPerCategory;
  const counts = { Plot: 0, House: 0, Building: 0 };
  return PROPERTIES.filter((p) => {
    if (counts[p.category] < limit) {
      counts[p.category]++;
      return true;
    }
    return false;
  });
}

function loadSavedIds() {
  try {
    const raw = localStorage.getItem("ibrahim_abdalla_saved");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveSavedIds() {
  try {
    localStorage.setItem("ibrahim_abdalla_saved", JSON.stringify(state.savedIds));
  } catch {
    /* ignore storage restrictions */
  }
}

/* URL Builders for WhatsApp & Email */
function buildWhatsAppUrl(message) {
  const num = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

function buildEmailUrl(subject, body) {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function formatMoney(amount) {
  return `${SITE_CONFIG.currencySymbol}${Math.round(amount).toLocaleString("en-US")}`;
}

/* Toast Feedback */
let toastTimer;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
}

/* Initialize Contact Links across page */
function initSiteConfig() {
  const defaultWaMsg = `Hello ${SITE_CONFIG.brandName}, I'd like to inquire about available plots, houses, or buildings.`;
  const defaultEmailSub = `Property Inquiry — ${SITE_CONFIG.brandName}`;
  const defaultEmailBody = `Hello ${SITE_CONFIG.brandName} Team,\n\nI am interested in exploring your available plots, houses, and buildings. Please share your current listings and availability.\n\nThank you.`;

  document.querySelectorAll(".js-general-whatsapp").forEach((el) => {
    el.setAttribute("href", buildWhatsAppUrl(defaultWaMsg));
  });

  document.querySelectorAll(".js-general-email").forEach((el) => {
    el.setAttribute("href", buildEmailUrl(defaultEmailSub, defaultEmailBody));
  });

  const phoneEl = document.getElementById("displayPhone");
  const emailEl = document.getElementById("displayEmail");
  const addrEl = document.getElementById("displayAddress");
  const hoursEl = document.getElementById("displayHours");
  if (phoneEl) phoneEl.textContent = SITE_CONFIG.displayPhone;
  if (emailEl) emailEl.textContent = SITE_CONFIG.email;
  if (addrEl) addrEl.textContent = SITE_CONFIG.address;
  if (hoursEl) hoursEl.textContent = SITE_CONFIG.hours;

  document.querySelectorAll(".js-phone-text").forEach((el) => (el.textContent = SITE_CONFIG.displayPhone));
  document.querySelectorAll(".js-email-text").forEach((el) => (el.textContent = SITE_CONFIG.email));
}

/* Update Category Counts */
function updateCounts() {
  const visible = getTierProperties();
  const total = visible.length;
  const plots = visible.filter((p) => p.category === "Plot").length;
  const houses = visible.filter((p) => p.category === "House").length;
  const buildings = visible.filter((p) => p.category === "Building").length;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText("countAll", total);
  setText("countPlot", plots);
  setText("countHouse", houses);
  setText("countBuilding", buildings);
  setText("countSaved", state.savedIds.length);

  setText("catCountPlot", `${plots} Listings`);
  setText("catCountHouse", `${houses} Listings`);
  setText("catCountBuilding", `${buildings} Listings`);
}

/* Filtering & Sorting Logic */
function getFilteredProperties() {
  let list = [...getTierProperties()];

  if (state.tier === "pro" && state.category === "Saved") {
    list = list.filter((p) => state.savedIds.includes(p.id));
  } else if (state.category !== "All" && state.category !== "Saved") {
    list = list.filter((p) => p.category === state.category);
  }

  if (state.tier !== "basic" && state.purpose !== "All") {
    list = list.filter((p) => p.purpose === state.purpose);
  }

  if (state.tier === "pro" && state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q)
    );
  }

  if (state.tier === "pro" && state.budget !== "any") {
    const [minStr, maxStr] = state.budget.split("-");
    const min = Number(minStr);
    const max = Number(maxStr);
    list = list.filter((p) => p.purpose === "For Sale" && p.price >= min && p.price <= max);
  }

  if (state.tier !== "basic") {
    switch (state.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        list.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
        break;
      default:
        list.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }
  }

  return list;
}

/* Render Property Grid */
function renderProperties() {
  const grid = document.getElementById("propertyGrid");
  const empty = document.getElementById("emptyState");
  const activeBar = document.getElementById("activeFilterBar");
  const activeText = document.getElementById("activeFilterText");
  if (!grid || !empty) return;

  // Sync active pill UI
  document.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === state.category);
  });
  document.querySelectorAll(".search-tab").forEach((btn) => {
    if (state.category !== "Saved") {
      btn.classList.toggle("is-active", btn.dataset.heroType === state.category);
    }
  });
  const purposeSelect = document.getElementById("purposeFilter");
  if (purposeSelect) purposeSelect.value = state.purpose;

  const filtered = getFilteredProperties();
  updateCounts();

  // Active filter summary banner
  const parts = [];
  if (state.category !== "All") parts.push(state.category === "Saved" ? "Saved Shortlist" : `${state.category}s`);
  if (state.purpose !== "All") parts.push(state.purpose);
  if (state.query.trim()) parts.push(`"${state.query.trim()}"`);
  if (state.budget !== "any") {
    const budgetEl = document.getElementById("heroBudget");
    const label = budgetEl ? budgetEl.options[budgetEl.selectedIndex]?.text : state.budget;
    parts.push(label);
  }

  if (parts.length > 0 && activeBar && activeText) {
    activeText.innerHTML = `Showing <strong>${filtered.length}</strong> ${filtered.length === 1 ? "property" : "properties"} for: ${parts.join(" &bull; ")}`;
    activeBar.hidden = false;
  } else if (activeBar) {
    activeBar.hidden = true;
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map((p) => {
      const isSaved = state.savedIds.includes(p.id);
      const waMsg = `Hello ${SITE_CONFIG.brandName}, I'm interested in *${p.title}* (Ref: ${p.id}, ${p.category}, ${p.priceLabel}, ${p.location}). Could you share more details and viewing availability?`;
      const emailSub = `Inquiry: ${p.title} (${p.id})`;
      const emailBody = `Hello ${SITE_CONFIG.brandName} Team,\n\nI would like more details regarding:\n- Property: ${p.title}\n- Reference: ${p.id}\n- Category: ${p.category}\n- Price: ${p.priceLabel}\n- Location: ${p.location}\n\nPlease let me know available times for a site visit or virtual tour.\n\nThank you.`;

      return `
      <article class="property-card">
        <div class="property-media" data-open-id="${p.id}">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <div class="badge-group">
            <span class="badge badge-cat">${p.category}</span>
            <span class="badge badge-status">${p.purpose}</span>
          </div>
          <button type="button" class="fav-btn ${isSaved ? "is-saved" : ""}" data-fav-id="${p.id}" data-min-tier="pro" aria-label="${isSaved ? "Remove from saved" : "Save property"}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>

        <div class="property-body">
          <div class="property-price-row">
            <span class="property-price">${p.priceLabel}</span>
            <span class="property-id">${p.id}</span>
          </div>
          <h3 class="property-title" data-open-id="${p.id}">${p.title}</h3>
          <div class="property-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <span>${p.location}</span>
          </div>

          <div class="property-specs">
            ${p.specs
              .map(
                (s) => `
              <div class="spec-item">
                <span class="spec-value">${s.value}</span>
                <span class="spec-label">${s.label}</span>
              </div>`
              )
              .join("")}
          </div>

          <div class="property-actions">
            ${
              state.tier === "basic"
                ? `<a href="${buildWhatsAppUrl(waMsg)}" class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer">WhatsApp</a>`
                : `<button type="button" class="btn btn-primary btn-sm" data-open-id="${p.id}">View Details</button>`
            }
            <a href="${buildWhatsAppUrl(waMsg)}" class="icon-action-btn icon-action-wa" target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp about ${p.title}" aria-label="Inquire via WhatsApp about ${p.title}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12.05 2a9.95 9.95 0 0 0-8.578 14.996L2 22l5.158-1.353A9.95 9.95 0 1 0 12.05 2zm0 18.23a8.24 8.24 0 0 1-4.2-1.15l-.301-.179-3.061.803.817-2.985-.196-.312A8.26 8.26 0 1 1 12.05 20.23z"/>
              </svg>
            </a>
            <a href="${buildEmailUrl(emailSub, emailBody)}" class="icon-action-btn" title="Email about ${p.title}" aria-label="Inquire via email about ${p.title}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

/* Reset all filters */
function resetFilters() {
  state.category = "All";
  state.purpose = "All";
  state.query = "";
  state.budget = "any";
  state.sort = "featured";
  const heroQuery = document.getElementById("heroQuery");
  const heroPurpose = document.getElementById("heroPurpose");
  const heroBudget = document.getElementById("heroBudget");
  const sortFilter = document.getElementById("sortFilter");
  if (heroQuery) heroQuery.value = "";
  if (heroPurpose) heroPurpose.value = "All";
  if (heroBudget) heroBudget.value = "any";
  if (sortFilter) sortFilter.value = "featured";
  renderProperties();
}

/* Toggle Favorite / Shortlist */
function toggleFavorite(id) {
  const idx = state.savedIds.indexOf(id);
  if (idx >= 0) {
    state.savedIds.splice(idx, 1);
    showToast("Removed from your shortlist");
  } else {
    state.savedIds.push(id);
    showToast("Saved to your shortlist");
  }
  saveSavedIds();
  renderProperties();
}

/* Estimate monthly mortgage */
function calcMonthlyPayment(price, downPct, ratePct, years) {
  const principal = price * (1 - downPct / 100);
  const monthlyRate = ratePct / 100 / 12;
  const n = years * 12;
  if (monthlyRate === 0) {
    return { monthly: principal / n, principal, totalInterest: 0 };
  }
  const factor = Math.pow(1 + monthlyRate, n);
  const monthly = (principal * monthlyRate * factor) / (factor - 1);
  const totalPaid = monthly * n;
  return { monthly, principal, totalInterest: totalPaid - principal };
}

/* Property Detail Modal */
function openPropertyModal(id) {
  if (state.tier === "basic") return; // Full detail modal unlocked from Intermediate+
  const p = PROPERTIES.find((item) => item.id === id);
  if (!p) return;

  const modal = document.getElementById("propertyModal");
  const content = document.getElementById("modalContent");
  if (!modal || !content) return;

  const waMsg = `Hello ${SITE_CONFIG.brandName}, I'd like to inquire about *${p.title}* (Ref: ${p.id}, ${p.category}, ${p.priceLabel}, located at ${p.location}). Please share the brochure and site visit slots.`;
  const emailSub = `Property Inquiry: ${p.title} (${p.id})`;
  const emailBody = `Hello ${SITE_CONFIG.brandName} Team,\n\nI'm interested in the following listing:\n- Property: ${p.title}\n- Reference ID: ${p.id}\n- Category: ${p.category} (${p.purpose})\n- Price: ${p.priceLabel}\n- Location: ${p.location}\n\nCould you send over the full property dossier and available viewing dates?\n\nBest regards.`;

  const isForSale = p.purpose === "For Sale";
  const emiData = isForSale ? calcMonthlyPayment(p.price, 20, 4.75, 25) : null;
  const isSaved = state.savedIds.includes(p.id);

  content.innerHTML = `
    <div class="modal-hero">
      <img src="${p.image}" alt="${p.title}" />
    </div>
    <div class="modal-inner">
      <div>
        <div class="modal-meta-row">
          <span class="badge badge-cat">${p.category}</span>
          <span class="badge badge-status">${p.purpose}</span>
          <span class="verified-pill">&#10003; ${p.verification}</span>
          <span class="property-id">Ref: ${p.id}</span>
        </div>

        <h2 class="modal-title" id="modalTitle">${p.title}</h2>
        <div class="property-location" style="margin-bottom:0.6rem;">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
          </svg>
          <span>${p.location}</span>
        </div>
        <div class="modal-price">${p.priceLabel}</div>

        <div class="modal-specs">
          ${p.specs
            .map(
              (s) => `
            <div class="spec-item">
              <span class="spec-value" style="font-size:1rem;">${s.value}</span>
              <span class="spec-label">${s.label}</span>
            </div>`
            )
            .join("")}
        </div>

        <p class="modal-desc">${p.description}</p>

        <div class="modal-features">
          <h4>Key Highlights &amp; Specifications</h4>
          <ul class="feature-list">
            ${p.features.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>
      </div>

      <aside class="modal-sidebar">
        <div class="modal-contact-box">
          <h4>Inquire directly</h4>
          <p>Speak with our specialist regarding ${p.title}. Instant reply on WhatsApp or structured details via email.</p>

          <div class="modal-cta-stack">
            <a href="${buildWhatsAppUrl(waMsg)}" class="btn btn-whatsapp btn-block" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <a href="${buildEmailUrl(emailSub, emailBody)}" class="btn btn-primary btn-block">
              Send Email Inquiry
            </a>
            <button type="button" class="btn btn-outline-dark btn-sm btn-block" id="modalCopyBtn">
              Copy Property Summary
            </button>
            <button type="button" class="text-link-btn" id="modalSaveBtn" data-min-tier="pro" style="margin-top:0.2rem; text-align:center;">
              ${isSaved ? "★ Saved in your shortlist" : "☆ Save to shortlist"}
            </button>
          </div>

          <form class="visit-form" id="modalVisitForm" data-min-tier="pro">
            <strong style="font-size:0.86rem; color:var(--pine);">Schedule a Site Visit</strong>
            <input type="text" id="visitName" placeholder="Your name" required />
            <input type="date" id="visitDate" required />
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
              <button type="button" class="btn btn-whatsapp btn-sm" id="visitWaBtn">Book via WhatsApp</button>
              <button type="button" class="btn btn-outline-dark btn-sm" id="visitEmailBtn">Book via Email</button>
            </div>
          </form>
        </div>

        ${
          emiData
            ? `<div class="modal-emi-note" data-min-tier="pro">
                Estimated UAE mortgage (20% down, 4.75%, 25 yrs): <strong>${formatMoney(emiData.monthly)} / mo</strong>.
                <button type="button" class="text-link-btn" id="modalLoadCalcBtn" style="display:block; margin-top:0.35rem;">Open in AED Mortgage Estimator &rarr;</button>
              </div>`
            : `<div class="modal-emi-note" data-min-tier="pro">
                Flexible cheque terms available (2 or 4 cheques) with full Ejari / tenancy registration. Reach us on WhatsApp or email to request the lease sheet.
              </div>`
        }
      </aside>
    </div>
  `;

  // Set default visit date to tomorrow
  const visitDate = document.getElementById("visitDate");
  if (visitDate) {
    const tomorrow = new Date(Date.now() + 86400000);
    visitDate.value = tomorrow.toISOString().split("T")[0];
  }

  // Modal internal actions
  document.getElementById("modalCopyBtn")?.addEventListener("click", () => {
    const summary = `${p.title} (${p.id}) — ${p.category} | ${p.purpose} | ${p.priceLabel} | ${p.location}\nWhatsApp: ${SITE_CONFIG.displayPhone} | Email: ${SITE_CONFIG.email}`;
    copyText(summary, "Property summary copied to clipboard");
  });

  document.getElementById("modalSaveBtn")?.addEventListener("click", (e) => {
    toggleFavorite(p.id);
    const nowSaved = state.savedIds.includes(p.id);
    e.currentTarget.textContent = nowSaved ? "★ Saved in your shortlist" : "☆ Save to shortlist";
  });

  document.getElementById("modalLoadCalcBtn")?.addEventListener("click", () => {
    closePropertyModal();
    setCalculatorValues(p.price, 20, 25);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  });

  const handleVisit = (channel) => {
    const name = document.getElementById("visitName")?.value.trim() || "Prospective Buyer";
    const date = document.getElementById("visitDate")?.value || "an upcoming date";
    const msg = `Hello ${SITE_CONFIG.brandName}, my name is ${name}. I'd like to schedule a site visit for *${p.title}* (${p.id}, ${p.location}) on ${date}. Please confirm availability.`;
    if (channel === "wa") {
      window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
      showToast("Opening WhatsApp to confirm your visit");
    } else {
      window.location.href = buildEmailUrl(`Site Visit Request: ${p.title} (${p.id})`, msg.replace(/\*/g, ""));
      showToast("Opening email draft for your visit request");
    }
  };

  document.getElementById("visitWaBtn")?.addEventListener("click", () => handleVisit("wa"));
  document.getElementById("visitEmailBtn")?.addEventListener("click", () => handleVisit("email"));

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closePropertyModal() {
  const modal = document.getElementById("propertyModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

/* Clipboard Helper */
function copyText(text, successMsg) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("Copy failed — please select manually");
  }
  ta.remove();
}

/* Mortgage Calculator Setup */
function updateCalculator() {
  const price = Number(document.getElementById("calcPrice").value);
  const down = Number(document.getElementById("calcDown").value);
  const rate = Number(document.getElementById("calcRate").value);
  const years = Number(document.getElementById("calcYears").value);

  const downAmount = price * (down / 100);
  const { monthly, principal, totalInterest } = calcMonthlyPayment(price, down, rate, years);
  const total = principal + totalInterest;
  const principalPct = total > 0 ? Math.round((principal / total) * 100) : 100;

  document.getElementById("calcPriceVal").textContent = formatMoney(price);
  document.getElementById("calcDownVal").textContent = `${down}% (${formatMoney(downAmount)})`;
  document.getElementById("calcRateVal").textContent = `${rate}%`;
  document.getElementById("calcYearsVal").textContent = `${years} Years`;
  document.getElementById("calcMonthly").textContent = formatMoney(monthly);
  document.getElementById("calcPrincipalOut").textContent = formatMoney(principal);
  document.getElementById("calcInterestOut").textContent = formatMoney(totalInterest);
  document.getElementById("calcBarPrincipal").style.width = `${principalPct}%`;
  document.getElementById("calcBarInterest").style.width = `${100 - principalPct}%`;

  return { price, down, rate, years, monthly, principal, totalInterest };
}

function setCalculatorValues(price, down, years) {
  document.getElementById("calcPrice").value = Math.min(35000000, Math.max(500000, price));
  document.getElementById("calcDown").value = down;
  document.getElementById("calcYears").value = years;
  updateCalculator();
}

function initCalculator() {
  ["calcPrice", "calcDown", "calcRate", "calcYears"].forEach((id) => {
    document.getElementById(id)?.addEventListener("input", updateCalculator);
  });

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      setCalculatorValues(Number(chip.dataset.price), Number(chip.dataset.down), Number(chip.dataset.years));
    });
  });

  document.getElementById("calcShareWa")?.addEventListener("click", () => {
    const c = updateCalculator();
    const msg = `Hello ${SITE_CONFIG.brandName}, I used your estimator:\n- Property Price: ${formatMoney(c.price)}\n- Down Payment: ${c.down}%\n- Rate: ${c.rate}% over ${c.years} yrs\n- Est. Monthly Payment: ${formatMoney(c.monthly)}\nCould you recommend matching plots, houses, or buildings?`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  });

  document.getElementById("calcShareEmail")?.addEventListener("click", () => {
    const c = updateCalculator();
    const sub = `Financing Estimate Inquiry (${formatMoney(c.price)})`;
    const body = `Hello ${SITE_CONFIG.brandName} Team,\n\nHere is my financing estimate:\n- Property Price: ${formatMoney(c.price)}\n- Down Payment: ${c.down}%\n- Interest Rate: ${c.rate}%\n- Term: ${c.years} Years\n- Estimated Monthly Payment: ${formatMoney(c.monthly)}\n\nPlease share suitable options and lender guidance.`;
    window.location.href = buildEmailUrl(sub, body);
  });

  updateCalculator();
}

/* Contact Form Dual-Send (WhatsApp & Email) */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const errorBox = document.getElementById("formError");
  const successBox = document.getElementById("formSuccess");
  const successText = document.getElementById("formSuccessText");

  const getValidatedInquiry = () => {
    const name = document.getElementById("inqName").value.trim();
    const phone = document.getElementById("inqPhone").value.trim();
    const email = document.getElementById("inqEmail").value.trim();
    const category = document.getElementById("inqCategory").value;
    const budget = document.getElementById("inqBudget").value;
    const message = document.getElementById("inqMessage").value.trim();

    if (!name || !phone || !email || !message) {
      errorBox.textContent = "Please complete your name, phone number, email, and message before sending.";
      errorBox.hidden = false;
      return null;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "Please enter a valid email address.";
      errorBox.hidden = false;
      return null;
    }
    errorBox.hidden = true;
    return { name, phone, email, category, budget, message };
  };

  document.getElementById("sendFormWa")?.addEventListener("click", () => {
    const data = getValidatedInquiry();
    if (!data) return;
    const waText = `Hello ${SITE_CONFIG.brandName}, I'm sending a property inquiry:\n\n• Name: ${data.name}\n• Phone: ${data.phone}\n• Email: ${data.email}\n• Interest: ${data.category}\n• Budget: ${data.budget}\n• Message: ${data.message}`;
    window.open(buildWhatsAppUrl(waText), "_blank", "noopener,noreferrer");
    form.hidden = true;
    successText.textContent = `Your ${data.category.toLowerCase()} inquiry has opened in WhatsApp. Just tap Send to reach our advisory team immediately.`;
    successBox.hidden = false;
    showToast("WhatsApp chat opened with your inquiry");
  });

  document.getElementById("sendFormEmail")?.addEventListener("click", () => {
    const data = getValidatedInquiry();
    if (!data) return;
    const subject = `${data.category} Inquiry from ${data.name}`;
    const body = `Name: ${data.name}\nPhone/WhatsApp: ${data.phone}\nEmail: ${data.email}\nProperty Interest: ${data.category}\nBudget Range: ${data.budget}\n\nMessage:\n${data.message}`;
    window.location.href = buildEmailUrl(subject, body);
    form.hidden = true;
    successText.textContent = `Your email app has opened with a pre-filled draft to ${SITE_CONFIG.email}. Click Send whenever you're ready.`;
    successBox.hidden = false;
    showToast("Email draft opened with your inquiry");
  });

  document.getElementById("formResetBtn")?.addEventListener("click", () => {
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
  });

  // Quick topic chips fill category & message helper
  document.querySelectorAll(".topic-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const topic = chip.dataset.topic;
      const select = document.getElementById("inqCategory");
      const msg = document.getElementById("inqMessage");
      if (select) select.value = topic;
      if (msg) {
        const templates = {
          Plot: "Hi, I'm looking for a freehold residential or mixed-use corner plot in Dubai, Abu Dhabi, or Sharjah. Please share affection plans and pricing in AED.",
          House: "Hi, I'm interested in viewing move-in ready family villas or townhouses (Golden Visa eligible options welcome). Please share listings matching my AED budget.",
          Building: "Hi, I'm exploring commercial towers or whole residential apartment buildings for investment in the UAE. Please share occupancy, ROI, and AED asking prices.",
          Sell: "Hi, I would like to list my Gulf property with Ibrahim Abdalla. Please let me know the valuation and RERA onboarding steps.",
        };
        msg.value = templates[topic] || "";
        msg.focus();
      }
      form.hidden = false;
      successBox.hidden = true;
    });
  });

  // Copy buttons for contact details
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.copyTarget;
      if (target === "phone") copyText(SITE_CONFIG.displayPhone, "WhatsApp number copied");
      if (target === "email") copyText(SITE_CONFIG.email, "Email address copied");
    });
  });
}

/* Header scroll state & mobile drawer */
function initNavigation() {
  const header = document.getElementById("siteHeader");
  const toggle = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");

  const onScroll = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle?.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    drawer.setAttribute("aria-hidden", String(!isOpen));
  });

  // Close mobile drawer on link click
  drawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      toggle?.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
    });
  });

  // Nav & footer category filter shortcuts
  document.querySelectorAll("[data-nav-filter]").forEach((link) => {
    link.addEventListener("click", () => {
      state.category = link.dataset.navFilter;
      state.purpose = "All";
      state.budget = "any";
      state.query = "";
      renderProperties();
    });
  });

  // Category showcase cards
  document.querySelectorAll("[data-jump-category]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      state.category = el.dataset.jumpCategory;
      state.purpose = "All";
      state.budget = "any";
      state.query = "";
      renderProperties();
      document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* Hero search form & filter toolbar listeners */
function initFiltersAndEvents() {
  // Hero category tabs
  document.querySelectorAll(".search-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".search-tab").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
    });
  });

  // Hero search submit
  document.getElementById("heroSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const activeTab = document.querySelector(".search-tab.is-active");
    state.category = activeTab ? activeTab.dataset.heroType : "All";
    state.query = document.getElementById("heroQuery")?.value || "";
    state.purpose = document.getElementById("heroPurpose")?.value || "All";
    state.budget = document.getElementById("heroBudget")?.value || "any";
    renderProperties();
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  });

  // Catalog filter pills
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.category = pill.dataset.filter;
      renderProperties();
    });
  });

  // Purpose & sort selects
  document.getElementById("purposeFilter")?.addEventListener("change", (e) => {
    state.purpose = e.target.value;
    renderProperties();
  });

  document.getElementById("sortFilter")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProperties();
  });

  document.getElementById("clearFiltersBtn")?.addEventListener("click", resetFilters);
  document.getElementById("emptyResetBtn")?.addEventListener("click", resetFilters);

  // Delegated property card events
  document.getElementById("propertyGrid")?.addEventListener("click", (e) => {
    const favBtn = e.target.closest("[data-fav-id]");
    if (favBtn) {
      e.stopPropagation();
      toggleFavorite(favBtn.dataset.favId);
      return;
    }
    const openEl = e.target.closest("[data-open-id]");
    if (openEl) {
      openPropertyModal(openEl.dataset.openId);
    }
  });

  // Modal close handlers
  document.getElementById("modalCloseBtn")?.addEventListener("click", closePropertyModal);
  document.getElementById("propertyModal")?.addEventListener("click", (e) => {
    if (e.target.id === "propertyModal") closePropertyModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePropertyModal();
  });

  // Newsletter form
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    if (!input || !input.value.trim()) return;
    showToast("Subscribed to weekly property alerts!");
    input.value = "";
  });
}

/* IntersectionObserver Scroll Reveal */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => observer.observe(el));
}

/* Tier Switcher & Proposal Quotation Modal */
function setLanguage(lang) {
  state.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.setAttribute("dir", state.lang === "ar" ? "rtl" : "ltr");
  document.documentElement.setAttribute("lang", state.lang);
  const dict = I18N[state.lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  const btn = document.getElementById("langToggleBtn");
  if (btn) btn.textContent = dict.langBtn;
}

function setTier(tier, notify = true) {
  if (!TIER_INFO[tier]) tier = "pro";
  state.tier = tier;
  document.body.classList.remove("tier-basic", "tier-intermediate", "tier-pro");
  document.body.classList.add(`tier-${tier}`);

  // Update active tab in showcase bar
  document.querySelectorAll(".tier-tab").forEach((tab) => {
    const active = tab.dataset.tier === tier;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  // Reset non-pro states cleanly when downgrading preview
  if (tier !== "pro") {
    if (state.lang === "ar") setLanguage("en");
    if (state.category === "Saved") state.category = "All";
    state.query = "";
    state.budget = "any";
  }
  if (tier === "basic") {
    state.purpose = "All";
    state.sort = "featured";
  }

  // Keep URL query param in sync for easy single-link sharing
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("plan", tier);
    window.history.replaceState({}, "", url.toString());
  } catch {
    /* ignore */
  }

  renderProperties();
  if (notify) {
    showToast(`Previewing ${TIER_INFO[tier].label} Plan (${TIER_INFO[tier].price})`);
  }
}

function openQuotationModal() {
  const modal = document.getElementById("quotationModal");
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeQuotationModal() {
  const modal = document.getElementById("quotationModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initTierShowcaseAndQuotation() {
  // Plan selector tabs
  document.querySelectorAll(".tier-tab").forEach((tab) => {
    tab.addEventListener("click", () => setTier(tab.dataset.tier, true));
  });

  // Preview buttons inside quotation modal
  document.querySelectorAll("[data-preview-from-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeQuotationModal();
      setTier(btn.dataset.previewFromQuote, true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Pre-fill WhatsApp approval links inside quotation modal
  document.querySelectorAll(".js-approve-plan").forEach((link) => {
    const plan = link.dataset.planName;
    const price = link.dataset.planPrice;
    const msg = `Hello, I reviewed the Website Proposal & Quotation (Ref: QT-2026-IA01) for *${SITE_CONFIG.brandName}* and would like to proceed with the *${plan} Plan (${price})*. Please share the next steps.`;
    link.setAttribute("href", buildWhatsAppUrl(msg));
  });

  // Quotation modal triggers
  document.getElementById("openQuotationBtn")?.addEventListener("click", openQuotationModal);
  document.getElementById("quoteCloseBtn")?.addEventListener("click", closeQuotationModal);
  document.getElementById("quotationModal")?.addEventListener("click", (e) => {
    if (e.target.id === "quotationModal") closeQuotationModal();
  });
  document.getElementById("printQuoteBtn")?.addEventListener("click", () => window.print());

  // Escape key closes quotation modal too
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeQuotationModal();
  });

  // Pro Arabic/RTL toggle
  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    setLanguage(state.lang === "en" ? "ar" : "en");
    showToast(state.lang === "ar" ? "تم التبديل إلى العربية" : "Switched to English");
  });

  // Load initial plan from ?plan= query string if present
  const urlPlan = new URLSearchParams(window.location.search).get("plan");
  if (urlPlan === "quote" || urlPlan === "quotation") {
    setTier("pro", false);
    openQuotationModal();
  } else if (urlPlan && TIER_INFO[urlPlan]) {
    setTier(urlPlan, false);
  } else {
    setTier("pro", false);
  }
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  initSiteConfig();
  initNavigation();
  initFiltersAndEvents();
  initCalculator();
  initContactForm();
  initTierShowcaseAndQuotation();
  initScrollReveal();
});
