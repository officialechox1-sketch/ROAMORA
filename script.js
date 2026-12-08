
/* =========================================================
   ROAMORA — PREMIUM TRAVEL AGENCY
   Demo 07 | ECHOX Portfolio
   ========================================================= */

"use strict";

/* =========================================================
   CONFIGURATION & DATA
   ========================================================= */

const STORAGE_KEYS = {
  wishlist: "roamora_wishlist",
  enquiries: "roamora_enquiries",
  newsletter: "roamora_newsletter"
};

const packages = [
  {
    name: "Maldives Island Escape",
    location: "Maldives",
    category: "Beach & Romantic",
    duration: "5 Days / 4 Nights",
    price: 45999,
    rating: "4.9",
    reviews: 128,
    image: "package-1.png",
    description:
      "Experience the beauty of the Maldives with crystal-clear turquoise waters, private beaches, luxurious stays and unforgettable island experiences.",
    includes: [
      "4 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Island sightseeing",
      "Beach activities"
    ]
  },
  {
    name: "Swiss Alpine Adventure",
    location: "Switzerland",
    category: "Adventure & Nature",
    duration: "7 Days / 6 Nights",
    price: 58999,
    rating: "4.8",
    reviews: 96,
    image: "package-2.png",
    description:
      "Discover breathtaking alpine landscapes, beautiful mountain villages, scenic train journeys and unforgettable Swiss experiences.",
    includes: [
      "6 nights accommodation",
      "Daily breakfast",
      "Mountain sightseeing",
      "Local transfers",
      "Scenic travel experiences"
    ]
  },
  {
    name: "Bali Tropical Retreat",
    location: "Bali",
    category: "Nature & Romantic",
    duration: "6 Days / 5 Nights",
    price: 32999,
    rating: "4.9",
    reviews: 142,
    image: "package-3.png",
    description:
      "Escape to Bali and enjoy lush tropical landscapes, peaceful villas, beautiful waterfalls and the island's unique culture.",
    includes: [
      "5 nights accommodation",
      "Daily breakfast",
      "Airport transfers",
      "Waterfall sightseeing",
      "Local experiences"
    ]
  },
  {
    name: "Dubai Luxury Experience",
    location: "Dubai",
    category: "City & Adventure",
    duration: "5 Days / 4 Nights",
    price: 39999,
    rating: "4.8",
    reviews: 110,
    image: "package-4.png",
    description:
      "Explore Dubai's iconic skyline, luxury attractions, desert landscapes, shopping destinations and vibrant city life.",
    includes: [
      "4 nights accommodation",
      "Daily breakfast",
      "City sightseeing",
      "Desert safari experience",
      "Airport transfers"
    ]
  },
  {
    name: "Goa Coastal Getaway",
    location: "Goa",
    category: "Beach & Nature",
    duration: "4 Days / 3 Nights",
    price: 14999,
    rating: "4.7",
    reviews: 87,
    image: "package-5.png",
    description:
      "Enjoy golden beaches, beautiful coastal resorts, scenic sunsets and the relaxed atmosphere of Goa.",
    includes: [
      "3 nights accommodation",
      "Daily breakfast",
      "Local sightseeing",
      "Beach visits",
      "Local transfers"
    ]
  },
  {
    name: "Kerala Nature Escape",
    location: "Kerala",
    category: "Nature & Adventure",
    duration: "5 Days / 4 Nights",
    price: 18999,
    rating: "4.9",
    reviews: 103,
    image: "package-6.png",
    description:
      "Explore Kerala's tea plantations, peaceful backwaters, green mountains and beautiful natural landscapes.",
    includes: [
      "4 nights accommodation",
      "Daily breakfast",
      "Munnar sightseeing",
      "Backwater experience",
      "Local transfers"
    ]
  },
  {
    name: "Himalayan Discovery",
    location: "Nepal",
    category: "Adventure & Nature",
    duration: "6 Days / 5 Nights",
    price: 27999,
    rating: "4.8",
    reviews: 76,
    image: "package-7.png",
    description:
      "Discover the Himalayan region through mountain trails, beautiful valleys, scenic viewpoints and local culture.",
    includes: [
      "5 nights accommodation",
      "Daily breakfast",
      "Mountain sightseeing",
      "Local transfers",
      "Guided experiences"
    ]
  },
  {
    name: "Paris Romantic Journey",
    location: "Paris",
    category: "City & Romantic",
    duration: "6 Days / 5 Nights",
    price: 49999,
    rating: "4.9",
    reviews: 119,
    image: "package-8.png",
    description:
      "Experience the charm of Paris through iconic architecture, beautiful cafés, art, culture and unforgettable city views.",
    includes: [
      "5 nights accommodation",
      "Daily breakfast",
      "City sightseeing",
      "Local experiences",
      "Airport transfers"
    ]
  },
  {
    name: "Thailand Island Adventure",
    location: "Thailand",
    category: "Beach & Adventure",
    duration: "5 Days / 4 Nights",
    price: 36999,
    rating: "4.8",
    reviews: 94,
    image: "package-9.png",
    description:
      "Explore tropical islands, turquoise lagoons, beautiful beaches and the vibrant culture of Thailand.",
    includes: [
      "4 nights accommodation",
      "Daily breakfast",
      "Island hopping",
      "Local sightseeing",
      "Airport transfers"
    ]
  }
];


/* =========================================================
   DOM HELPERS
   ========================================================= */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));


/* =========================================================
   LOCAL STORAGE HELPERS
   ========================================================= */

function readStorage(key, fallback = []) {
  try {
    const stored = localStorage.getItem(key);

    if (!stored) return fallback;

    const parsed = JSON.parse(stored);

    return parsed ?? fallback;
  } catch (error) {
    console.warn("Storage read failed:", error);
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn("Storage write failed:", error);
    showToast("Unable to save data on this device.");
    return false;
  }
}


/* =========================================================
   TOAST NOTIFICATIONS
   ========================================================= */

let toastTimer;

function showToast(message) {
  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}


/* =========================================================
   DATE SETUP & VALIDATION
   ========================================================= */

function setupDates() {
  const today = new Date();
  const formattedToday = getLocalDateString(today);

  const dateFields = [
    $("#travelDate"),
    $("#contactDate"),
    $("#bookingTravelDate")
  ];

  dateFields.forEach(field => {
    if (!field) return;

    field.min = formattedToday;
  });
}

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isPastDate(value) {
  if (!value) return false;

  const today = getLocalDateString(new Date());

  return value < today;
}


/* =========================================================
   CURRENT YEAR
   ========================================================= */

const currentYear = $("#currentYear");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

const menuToggle = $("#menuToggle");
const nav = $("#nav");

function closeMenu() {
  if (!menuToggle || !nav) return;

  menuToggle.classList.remove("active");
  nav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && nav) {
  menuToggle.setAttribute("aria-expanded", "false");

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  $$(".nav-link", nav).forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", event => {
    if (
      !nav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });
}


/* =========================================================
   HEADER SCROLL EFFECT
   ========================================================= */

const header = $("#header");
const backTop = $("#backTop");

function handleScroll() {
  const scrollY = window.scrollY;

  header?.classList.toggle("scrolled", scrollY > 50);
  backTop?.classList.toggle("show", scrollY > 450);
}

window.addEventListener("scroll", handleScroll, {
  passive: true
});

handleScroll();


/* =========================================================
   BACK TO TOP
   ========================================================= */

backTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


/* =========================================================
   REVEAL ANIMATIONS
   ========================================================= */

const revealElements = $$(
  ".section-heading, .destination-card, .experience-content, " +
  ".package-card, .why-card, .testimonial-card, " +
  ".gallery-item, .contact-form"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


/* =========================================================
   PACKAGE ELEMENTS
   ========================================================= */

const packageGrid = $("#packageGrid");
const packageCards = $$(".package-card");
const packageFilters = $$("#packageFilters .filter-btn");
const packageSort = $("#packageSort");
const packageEmpty = $("#packageEmpty");

let activeFilter = "all";
let searchLocation = "";

const wishlist = new Set(
  readStorage(STORAGE_KEYS.wishlist, [])
);


/* =========================================================
   PACKAGE FILTERING
   ========================================================= */

function getFilteredPackages() {
  return packageCards.filter(card => {
    const category = card.dataset.category || "";
    const location = (card.dataset.location || "").toLowerCase();

    const matchesCategory =
      activeFilter === "all" ||
      category.split(/\s+/).includes(activeFilter);

    const matchesSearch =
      !searchLocation ||
      location.includes(searchLocation) ||
      card.textContent.toLowerCase().includes(searchLocation);

    return matchesCategory && matchesSearch;
  });
}

function updatePackages() {
  const filteredCards = getFilteredPackages();

  const sortMode = packageSort?.value || "featured";

  filteredCards.sort((a, b) => {
    const priceA = Number(a.dataset.price);
    const priceB = Number(b.dataset.price);

    if (sortMode === "low") return priceA - priceB;
    if (sortMode === "high") return priceB - priceA;

    return 0;
  });

  packageCards.forEach(card => {
    card.hidden = true;
  });

  filteredCards.forEach(card => {
    card.hidden = false;
    packageGrid?.appendChild(card);
  });

  if (packageEmpty) {
    packageEmpty.hidden = filteredCards.length > 0;
  }
}

packageFilters.forEach(button => {
  button.addEventListener("click", () => {
    packageFilters.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    activeFilter = button.dataset.filter || "all";

    updatePackages();
  });
});

packageSort?.addEventListener("change", updatePackages);


/* =========================================================
   RESET PACKAGE FILTERS
   ========================================================= */

function resetPackages() {
  activeFilter = "all";
  searchLocation = "";

  if (packageSort) {
    packageSort.value = "featured";
  }

  packageFilters.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "all"
    );
  });

  const searchInput = $("#searchDestination");

  if (searchInput) {
    searchInput.value = "";
  }

  updatePackages();
}

$("#resetPackages")?.addEventListener("click", resetPackages);


/* =========================================================
   DESTINATION CARD FILTERING
   ========================================================= */

$$(".destination-card").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("a")) {
      // Let the anchor navigate normally.
    }

    const destination = (
      card.dataset.destination || ""
    ).toLowerCase();

    if (!destination) return;

    searchLocation = destination;

    activeFilter = "all";

    packageFilters.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === "all"
      );
    });

    updatePackages();

    showToast(`Showing trips for ${card.querySelector("h3")?.textContent || destination}`);

  });
});


/* =========================================================
   TRAVEL SEARCH
   ========================================================= */

const travelSearch = $("#travelSearch");

travelSearch?.addEventListener("submit", event => {
  event.preventDefault();

  const destination = (
    $("#searchDestination")?.value || ""
  ).trim().toLowerCase();

  const date = $("#travelDate")?.value || "";

  if (isPastDate(date)) {
    showToast("Please choose a future travel date.");
    return;
  }

  searchLocation = destination;

  activeFilter = "all";

  packageFilters.forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === "all"
    );
  });

  updatePackages();

  document.querySelector("#packages")?.scrollIntoView({
    behavior: "smooth"
  });

  if (destination) {
    const count = getFilteredPackages().length;

    showToast(
      count
        ? `${count} package(s) found for ${destination}.`
        : `No packages found for ${destination}.`
    );
  } else {
    showToast("Showing all available travel packages.");
  }
});


/* =========================================================
   INITIAL PACKAGE STATE
   ========================================================= */

function restoreWishlist() {
  $$(".wishlist-btn").forEach(button => {
    const card = button.closest(".package-card");
    const index = packageCards.indexOf(card);

    const active = wishlist.has(index);

    button.classList.toggle("active", active);
    button.textContent = active ? "♥" : "♡";
    button.setAttribute(
      "aria-pressed",
      String(active)
    );
  });
}


/* =========================================================
   WISHLIST
   ========================================================= */

packageGrid?.addEventListener("click", event => {
  const button = event.target.closest(".wishlist-btn");

  if (!button) return;

  const card = button.closest(".package-card");
  const index = packageCards.indexOf(card);

  if (index < 0) return;

  if (wishlist.has(index)) {
    wishlist.delete(index);
    button.classList.remove("active");
    button.textContent = "♡";
    showToast("Removed from your wishlist.");
  } else {
    wishlist.add(index);
    button.classList.add("active");
    button.textContent = "♥";
    showToast("Added to your wishlist.");
  }

  button.setAttribute(
    "aria-pressed",
    String(wishlist.has(index))
  );

  writeStorage(
    STORAGE_KEYS.wishlist,
    Array.from(wishlist)
  );
});


/* =========================================================
   PACKAGE MODAL
   ========================================================= */

const packageModal = $("#packageModal");
const packageModalBody = $("#packageModalBody");

function openModal(modal) {
  if (!modal) return;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");

  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}

function closeAllModals() {
  $$(".modal.open").forEach(closeModal);
}

function openPackageDetails(index) {
  const item = packages[index];

  if (!item || !packageModalBody) return;

  const includesHTML = item.includes
    .map(value => `<li>✓ ${value}</li>`)
    .join("");

  packageModalBody.innerHTML = `
    <img
      class="package-modal-image"
      src="${item.image}"
      alt="${item.name}"
    >

    <span class="eyebrow">${item.location.toUpperCase()}</span>

    <h2>${item.name}</h2>

    <p>${item.description}</p>

    <div class="modal-package-meta">
      <span>★ ${item.rating} (${item.reviews} reviews)</span>
      <span>◷ ${item.duration}</span>
      <span>✦ ${item.category}</span>
    </div>

    <strong class="modal-package-price">
      ₹${item.price.toLocaleString("en-IN")} / person
    </strong>

    <h4 style="color:#12304A;margin:15px 0 10px;">
      Package Highlights
    </h4>

    <ul class="modal-includes">
      ${includesHTML}
    </ul>

    <button
      type="button"
      class="btn btn-dark modal-action"
      id="modalEnquireButton"
    >
      Enquire About This Trip ↗
    </button>
  `;

  $("#modalEnquireButton")?.addEventListener("click", () => {
    closeModal(packageModal);
    openBookingModal(index);
  });

  openModal(packageModal);
}


/* =========================================================
   PACKAGE MODAL EVENTS
   ========================================================= */

packageGrid?.addEventListener("click", event => {
  const button = event.target.closest(".package-view");

  if (!button) return;

  const index = Number(button.dataset.package);

  if (!Number.isInteger(index)) return;

  openPackageDetails(index);
});


/* =========================================================
   BOOKING MODAL
   ========================================================= */

const bookingModal = $("#bookingModal");

function openBookingModal(index) {
  const item = packages[index];

  if (!item) return;

  $("#bookingPackage").value = String(index);
  $("#bookingPackageName").textContent = item.name;

  $("#bookingForm")?.reset();

  $("#bookingPackage").value = String(index);

  const travelDate = $("#bookingTravelDate");

  if (travelDate) {
    travelDate.min = getLocalDateString(new Date());
  }

  openModal(bookingModal);
}


/* =========================================================
   BOOKING ENQUIRY FORM
   ========================================================= */

const bookingForm = $("#bookingForm");

bookingForm?.addEventListener("submit", event => {
  event.preventDefault();

  const index = Number($("#bookingPackage")?.value);
  const item = packages[index];

  if (!item) {
    showToast("Please select a valid travel package.");
    return;
  }

  const name = $("#bookingName").value.trim();
  const email = $("#bookingEmail").value.trim();
  const date = $("#bookingTravelDate").value;
  const guests = $("#bookingGuests").value;

  if (!name || !email) {
    showToast("Please complete the required fields.");
    return;
  }

  if (isPastDate(date)) {
    showToast("Please choose a future travel date.");
    return;
  }

  const enquiries = readStorage(
    STORAGE_KEYS.enquiries,
    []
  );

  enquiries.push({
    id: `RM-${Date.now()}`,
    name,
    email,
    destination: item.location,
    package: item.name,
    travelDate: date,
    travelers: guests,
    createdAt: new Date().toISOString(),
    status: "Demo enquiry"
  });

  if (!writeStorage(STORAGE_KEYS.enquiries, enquiries)) {
    return;
  }

  bookingForm.reset();
  closeModal(bookingModal);

  showToast("Your demo travel enquiry has been saved!");
});


/* =========================================================
   CLOSE MODALS
   ========================================================= */

$$("[data-close-modal]").forEach(element => {
  element.addEventListener("click", () => {
    closeAllModals();
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeAllModals();
    closeMenu();
  }
});


/* =========================================================
   CONTACT FORM
   ========================================================= */

const contactForm = $("#contactForm");

contactForm?.addEventListener("submit", event => {
  event.preventDefault();

  const name = $("#contactName").value.trim();
  const email = $("#contactEmail").value.trim();
  const destination = $("#contactDestination").value.trim();
  const travelers = $("#contactPeople").value;
  const date = $("#contactDate").value;
  const message = $("#contactMessage").value.trim();

  if (!name || !email || !destination) {
    showToast("Please fill in all required fields.");
    return;
  }

  if (isPastDate(date)) {
    showToast("Please select a future travel date.");
    return;
  }

  const enquiries = readStorage(
    STORAGE_KEYS.enquiries,
    []
  );

  enquiries.push({
    id: `RM-${Date.now()}`,
    name,
    email,
    destination,
    travelers,
    travelDate: date,
    message,
    createdAt: new Date().toISOString(),
    status: "Demo enquiry"
  });

  if (!writeStorage(STORAGE_KEYS.enquiries, enquiries)) {
    return;
  }

  contactForm.reset();

  showToast("Thank you! Your demo enquiry has been saved.");
});


/* =========================================================
   NEWSLETTER
   ========================================================= */

const newsletterForm = $("#newsletterForm");

newsletterForm?.addEventListener("submit", event => {
  event.preventDefault();

  const email = $("#newsletterEmail").value.trim();

  if (!email) {
    showToast("Please enter your email address.");
    return;
  }

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    showToast("Please enter a valid email address.");
    return;
  }

  const subscribers = readStorage(
    STORAGE_KEYS.newsletter,
    []
  );

  if (
    subscribers.some(
      item => item.email.toLowerCase() === email.toLowerCase()
    )
  ) {
    showToast("This email is already subscribed.");
    return;
  }

  subscribers.push({
    email,
    subscribedAt: new Date().toISOString()
  });

  if (!writeStorage(STORAGE_KEYS.newsletter, subscribers)) {
    return;
  }

  newsletterForm.reset();

  showToast("Thank you for subscribing to ROAMORA!");
});


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

const sections = $$("main section[id]");
const navLinks = $$(".nav-link");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          const isActive =
            link.getAttribute("href") === `#${entry.target.id}`;

          link.classList.toggle("active", isActive);
        });
      });
    },
    {
      rootMargin: "-30% 0px -60% 0px",
      threshold: 0
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}


/* =========================================================
   IMAGE ERROR HANDLING
   ========================================================= */

$$("img").forEach(img => {
  img.addEventListener("error", () => {
    img.classList.add("image-error");
    console.warn("Image could not load:", img.src);
  });
});


/* =========================================================
   INITIALIZATION
   ========================================================= */

function initializeRoamora() {
  setupDates();

  restoreWishlist();

  updatePackages();

  console.log(
    "%c ROAMORA ",
    "background:#12304A;color:#fff;padding:8px 15px;font-weight:bold;"
  );

  console.log(
    "Explore Beyond. Discover More. | ECHOX Demo 07"
  );
}

initializeRoamora();


/* =========================================================
   END OF ROAMORA SCRIPT
   ========================================================= */
