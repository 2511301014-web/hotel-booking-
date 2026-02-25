/* ============================================
   Google Anti-Gravity Hotel Booking India
   script.js — Interactive Logic
   ============================================ */

// ─── Hotel Data ────────────────────────────────────────
// Simulated hotel database with Indian properties
const hotels = [
  {
    id: 1,
    name: "The Taj Palace",
    city: "Mumbai",
    price: 12500,
    rating: 5,
    badge: "Luxury",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop"
  },
  {
    id: 2,
    name: "The Oberoi Amarvilas",
    city: "Agra",
    price: 18000,
    rating: 5,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop"
  },
  {
    id: 3,
    name: "Radisson Blu Jaipur",
    city: "Jaipur",
    price: 5500,
    rating: 4,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop"
  },
  {
    id: 4,
    name: "Goa Marriott Resort",
    city: "Goa",
    price: 8500,
    rating: 4,
    badge: "Beachfront",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop"
  },
  {
    id: 5,
    name: "ITC Maurya",
    city: "Delhi",
    price: 11000,
    rating: 5,
    badge: "Luxury",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&h=400&fit=crop"
  },
  {
    id: 6,
    name: "The Leela Palace",
    city: "Udaipur",
    price: 22000,
    rating: 5,
    badge: "Heritage",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&h=400&fit=crop"
  },
  {
    id: 7,
    name: "Taj Kumarakom Resort",
    city: "Kerala",
    price: 9500,
    rating: 4,
    badge: "Wellness",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=600&h=400&fit=crop"
  },
  {
    id: 8,
    name: "Wildflower Hall",
    city: "Shimla",
    price: 15000,
    rating: 5,
    badge: "Mountain",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&h=400&fit=crop"
  },
  {
    id: 9,
    name: "Taj Ganges Varanasi",
    city: "Varanasi",
    price: 4500,
    rating: 4,
    badge: "Heritage",
    image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=600&h=400&fit=crop"
  },
  {
    id: 10,
    name: "The Park Kolkata",
    city: "Kolkata",
    price: 3800,
    rating: 3,
    badge: "Value",
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&h=400&fit=crop"
  },
  {
    id: 11,
    name: "ITC Grand Chola",
    city: "Chennai",
    price: 9000,
    rating: 5,
    badge: "Luxury",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&h=400&fit=crop"
  },
  {
    id: 12,
    name: "The Ritz-Carlton",
    city: "Bangalore",
    price: 14000,
    rating: 5,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1590490360182-c33d955bc49c?w=600&h=400&fit=crop"
  }
];

// ─── DOM References ────────────────────────────────────
const hotelGrid       = document.getElementById("hotelGrid");
const filterCity      = document.getElementById("filterCity");
const filterRating    = document.getElementById("filterRating");
const filterPrice     = document.getElementById("filterPrice");
const applyFilters    = document.getElementById("applyFilters");
const searchForm      = document.getElementById("searchForm");
const searchCity      = document.getElementById("searchCity");
const menuToggle      = document.getElementById("menuToggle");
const navLinks        = document.getElementById("navLinks");
const header          = document.getElementById("header");
const bookingModal    = document.getElementById("bookingModal");
const bookingDetails  = document.getElementById("bookingDetails");
const closeModal      = document.getElementById("closeModal");
const contactForm     = document.getElementById("contactForm");
const contactModal    = document.getElementById("contactModal");
const closeContactBtn = document.getElementById("closeContactModal");

// ─── Render Hotel Cards ────────────────────────────────
/**
 * Generates HTML for the star rating display.
 * @param {number} rating - Hotel star rating (1-5).
 * @returns {string} HTML string of star icons.
 */
function renderStars(rating) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += `<span class="star ${i <= rating ? "" : "empty"}">★</span>`;
  }
  return html;
}

/**
 * Renders hotel cards to the grid based on the provided array.
 * @param {Array} list - Array of hotel objects to display.
 */
function renderHotels(list) {
  if (list.length === 0) {
    hotelGrid.innerHTML = `
      <div class="no-results">
        <p>😕 No hotels found matching your criteria. Try adjusting the filters.</p>
      </div>`;
    return;
  }

  hotelGrid.innerHTML = list.map((hotel, index) => `
    <div class="hotel-card" style="animation-delay: ${index * 0.15}s;">
      <div class="hotel-card-img-wrapper">
        <img class="hotel-card-img" src="${hotel.image}" alt="${hotel.name}" loading="lazy" />
        <span class="hotel-card-badge">${hotel.badge}</span>
      </div>
      <div class="hotel-card-body">
        <h3>${hotel.name}</h3>
        <div class="hotel-card-location">📍 ${hotel.city}, India</div>
        <div class="hotel-card-rating">${renderStars(hotel.rating)}</div>
        <div class="hotel-card-footer">
          <div class="hotel-price">₹${hotel.price.toLocaleString("en-IN")}<small>/night</small></div>
          <button class="btn-book" data-id="${hotel.id}">Book Now</button>
        </div>
      </div>
    </div>
  `).join("");

  // Attach booking event listeners to all "Book Now" buttons
  document.querySelectorAll(".btn-book").forEach(btn => {
    btn.addEventListener("click", () => handleBooking(Number(btn.dataset.id)));
  });
}

// ─── Filtering Logic ──────────────────────────────────
/**
 * Filters the hotel list based on current filter selections.
 * @returns {Array} Filtered hotel array.
 */
function getFilteredHotels() {
  const city      = filterCity.value;
  const rating    = filterRating.value;
  const maxPrice  = filterPrice.value;

  return hotels.filter(h => {
    if (city && h.city !== city) return false;
    if (rating && h.rating < Number(rating)) return false;
    if (maxPrice && h.price > Number(maxPrice)) return false;
    return true;
  });
}

// Apply filters on button click
applyFilters.addEventListener("click", () => {
  renderHotels(getFilteredHotels());
});

// Hero search form: filter by city and scroll to hotels
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = searchCity.value;
  filterCity.value = city;           // sync filter dropdown
  filterRating.value = "";
  filterPrice.value = "";
  renderHotels(getFilteredHotels());
  document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
});

// ─── Booking System ───────────────────────────────────
/**
 * Handles the booking flow:
 * finds hotel by ID, displays confirmation popup.
 * @param {number} hotelId - ID of the hotel to book.
 */
function handleBooking(hotelId) {
  const hotel = hotels.find(h => h.id === hotelId);
  if (!hotel) return;

  // Get dates from hero search (or generate defaults)
  const checkIn  = document.getElementById("checkIn").value || getTomorrow();
  const checkOut = document.getElementById("checkOut").value || getDayAfterTomorrow();
  const guests   = document.getElementById("guests").value || "2";

  // Populate booking details in the modal
  bookingDetails.innerHTML = `
    <p><strong>Hotel:</strong> ${hotel.name}</p>
    <p><strong>Location:</strong> ${hotel.city}, India</p>
    <p><strong>Check-In:</strong> ${formatDate(checkIn)}</p>
    <p><strong>Check-Out:</strong> ${formatDate(checkOut)}</p>
    <p><strong>Guests:</strong> ${guests}</p>
    <p><strong>Price:</strong> ₹${hotel.price.toLocaleString("en-IN")}/night</p>
    <p><strong>Booking ID:</strong> AG-${Date.now().toString(36).toUpperCase()}</p>
  `;

  // Show modal
  bookingModal.classList.add("active");
}

// Close booking modal
closeModal.addEventListener("click", () => bookingModal.classList.remove("active"));
bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) bookingModal.classList.remove("active");
});

// ─── Date Helpers ─────────────────────────────────────
function getTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function getDayAfterTomorrow() {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  return d.toISOString().split("T")[0];
}

function formatDate(dateStr) {
  if (!dateStr) return "—";
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateStr).toLocaleDateString("en-IN", options);
}

// ─── Contact Form Validation ──────────────────────────
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  // Name validation
  const name = document.getElementById("contactName").value.trim();
  toggleError("errorName", name.length < 2);
  if (name.length < 2) isValid = false;

  // Email validation
  const email = document.getElementById("contactEmail").value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  toggleError("errorEmail", !emailValid);
  if (!emailValid) isValid = false;

  // Phone validation (10-digit Indian number)
  const phone = document.getElementById("contactPhone").value.trim();
  const phoneValid = /^\d{10}$/.test(phone);
  toggleError("errorPhone", !phoneValid);
  if (!phoneValid) isValid = false;

  // Message validation
  const message = document.getElementById("contactMessage").value.trim();
  toggleError("errorMessage", message.length < 5);
  if (message.length < 5) isValid = false;

  // If all fields valid, show success modal
  if (isValid) {
    contactForm.reset();
    // Hide any lingering error messages
    document.querySelectorAll(".error-msg").forEach(el => el.classList.remove("visible"));
    contactModal.classList.add("active");
  }
});

/**
 * Shows or hides a specific error message element.
 * @param {string} id - ID of the error span.
 * @param {boolean} show - Whether to display the error.
 */
function toggleError(id, show) {
  const el = document.getElementById(id);
  if (show) {
    el.classList.add("visible");
  } else {
    el.classList.remove("visible");
  }
}

// Close contact modal
closeContactBtn.addEventListener("click", () => contactModal.classList.remove("active"));
contactModal.addEventListener("click", (e) => {
  if (e.target === contactModal) contactModal.classList.remove("active");
});

// ─── Mobile Menu Toggle ───────────────────────────────
menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile nav on link click
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ─── Active Nav Highlighting ──────────────────────────
const sections = document.querySelectorAll("section[id]");

function highlightNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute("id");
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    }
  });
}

// ─── Header Scroll Shadow ─────────────────────────────
function handleScroll() {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
  highlightNav();
}

window.addEventListener("scroll", handleScroll);

// ─── Set Minimum Dates ────────────────────────────────
// Prevent selecting past dates in the search form
function setMinDates() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("checkIn").setAttribute("min", today);
  document.getElementById("checkOut").setAttribute("min", today);

  // When check-in changes, update check-out min
  document.getElementById("checkIn").addEventListener("change", (e) => {
    document.getElementById("checkOut").setAttribute("min", e.target.value);
  });
}

// ─── Initialization ───────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  renderHotels(hotels);   // Render all hotels on page load
  setMinDates();          // Configure date pickers
  handleScroll();         // Set initial header state
});
