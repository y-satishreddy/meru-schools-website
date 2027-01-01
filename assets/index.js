const navbar = document.getElementById("navbar");
const topStrip = document.getElementById("top-strip");
const navbarPlaceholder = document.createElement("div");
navbarPlaceholder.id = "navbar-placeholder";

if (navbar && navbar.parentNode) {
  navbar.parentNode.insertBefore(navbarPlaceholder, navbar.nextSibling);
}

const updateNavbarState = () => {
  if (!navbar || !topStrip || !navbarPlaceholder) return;

  const stripHeight = topStrip.offsetHeight;
  const scrollPastStrip = window.scrollY >= stripHeight;

  navbar.classList.toggle("navbar-fixed", scrollPastStrip);
  topStrip.classList.toggle("strip-hidden", scrollPastStrip);

  if (scrollPastStrip) {
    navbarPlaceholder.style.display = "block";
    navbarPlaceholder.style.height = `${navbar.offsetHeight}px`;
  } else {
    navbarPlaceholder.style.display = "none";
    navbarPlaceholder.style.height = "0";
  }
};

window.addEventListener("scroll", updateNavbarState, { passive: true });
window.addEventListener("load", updateNavbarState);
window.addEventListener("resize", updateNavbarState);

const academicSwiper = new Swiper(".academicSwiper", {
  slidesPerView: 1,

  spaceBetween: 28,

  speed: 700,

  loop: true,

  autoplay: {
    delay: 4000,

    disableOnInteraction: false,
  },

  navigation: {
    nextEl: ".academic-next",

    prevEl: ".academic-prev",
  },

  pagination: {
    el: ".academic-pagination",

    clickable: true,
  },

  breakpoints: {
    768: {
      slidesPerView: 2,

      spaceBetween: 24,
    },

    1024: {
      slidesPerView: 3,

      spaceBetween: 30,
    },
  },
});

if (typeof Swiper !== "undefined") {
  const testimonialsSwiper = new Swiper(".testimonials-swiper-v4", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 6000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".testimonials-pagination-v4",
      clickable: true,
      dynamicBullets: false,
    },
    navigation: {
      nextEl:
        ".testimonials-button-next-v4, .testimonials-button-next-mobile-v4",
      prevEl:
        ".testimonials-button-prev-v4, .testimonials-button-prev-mobile-v4",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 16,
      },
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 3,
        spaceBetween: 24,
      },
    },
  });
}
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("mobileMenu");
const overlay = document.getElementById("overlay");

const icon = menuBtn.querySelector("i");

let isOpen = false;

menuBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  if (isOpen) {
    menu.classList.add("active");

    overlay.classList.add("active");

    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");

    document.body.style.overflow = "hidden";
  } else {
    menu.classList.remove("active");

    overlay.classList.remove("active");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

    document.body.style.overflow = "";
  }
});

overlay.addEventListener("click", closeMenu);

document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

function closeMenu() {
  isOpen = false;

  menu.classList.remove("active");

  overlay.classList.remove("active");

  icon.classList.remove("fa-xmark");
  icon.classList.add("fa-bars");

  document.body.style.overflow = "";
}
const branches = {
  miyapur: {
    title: "Meru International School Miyapur",

    address: "Hafeezpet, Madeenaguda, Hyderabad",

    map: "https://www.google.com/maps?q=Meru+International+School+Miyapur&output=embed",

    direction: "https://maps.google.com/?q=Meru+International+School+Miyapur",

    locations: [
      { name: "Chanda Nagar", distance: "1.1 km" },
      { name: "Madeenaguda", distance: "2.5 km" },
      { name: "Hafeezpet", distance: "5.6 km" },
      { name: "Serilingampalle", distance: "3.5 km" },
      { name: "Ameenpur", distance: "5.3 km" },
      { name: "Kukatpally", distance: "9.5 km" },
    ],
  },

  kondapur: {
    title: "Meru International School Kondapur",

    address: "Kondapur, Hyderabad",

    map: "https://www.google.com/maps?q=Kondapur+Hyderabad&output=embed",

    direction: "https://maps.google.com/?q=Kondapur+Hyderabad",

    locations: [
      { name: "Gachibowli", distance: "2 km" },
      { name: "Hitech City", distance: "3 km" },
      { name: "Madhapur", distance: "4 km" },
      { name: "Raidurg", distance: "5 km" },
      { name: "Financial District", distance: "6 km" },
    ],
  },

  banjara: {
    title: "Meru International School Banjara Hills",

    address: "Road No.12, Banjara Hills",

    map: "https://www.google.com/maps?q=Banjara+Hills+Hyderabad&output=embed",

    direction: "https://maps.google.com/?q=Banjara+Hills+Hyderabad",

    locations: [
      { name: "Jubilee Hills", distance: "2 km" },
      { name: "Panjagutta", distance: "3 km" },
      { name: "Somajiguda", distance: "4 km" },
      { name: "Ameerpet", distance: "5 km" },
      { name: "Khairatabad", distance: "6 km" },
    ],
  },
};

const select = document.getElementById("branchSelect");

const map = document.getElementById("branchMap");

const title = document.getElementById("branchTitle");

const address = document.getElementById("branchAddress");

const locations = document.getElementById("nearbyLocations");

const direction = document.getElementById("directionBtn");

function loadBranch(branch) {
  const data = branches[branch];

  title.textContent = data.title;

  address.textContent = data.address;

  map.src = data.map;

  direction.href = data.direction;

  locations.innerHTML = "";

  data.locations.forEach((location) => {
    locations.innerHTML += `

        <div class="flex justify-between items-center rounded-md border border-gray-200 p-2 hover:bg-[#F1EAE6] hover:border-[#DADA97] transition">

            <div class="flex items-center gap-3">

                <div class="w-11 h-11 rounded-full bg-[#F1EAE6] flex items-center justify-center text-xl shadow-md">

                    📍

                </div>

                <div>

                    <h4 class="">${location.name}</h4>

                    <p class="text-sm text-gray-500">Nearby Campus</p>

                </div>

            </div>

            <span class="bg-[#2F3D7E] text-white rounded-full px-4 py-1 text-sm">

                ${location.distance}

            </span>

        </div>

        `;
  });
}

select.addEventListener("change", function () {
  loadBranch(this.value);
});

loadBranch("miyapur");
