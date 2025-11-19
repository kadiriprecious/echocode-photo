document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lbImage");
  const lbCaption = document.getElementById("lbCaption");
  const lbClose = document.getElementById("lbClose");

  // classes of images targeted
  const selectors = [
    ".gallery-grid .card img", // gallery page
    ".service-card img", // service page
    ".featured-section img", // homepage
  ];

  // Combine all matching images
  const images = document.querySelectorAll(selectors.join(","));

  images.forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = img.alt;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    lbImg.src = "";
    document.body.style.overflow = "";
  }

  lbClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false")
      closeModal();
  });
});

// gallery

document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Array.from(cards).indexOf(entry.target);
          //  stagger delay based on index
          setTimeout(() => {
            entry.target.classList.add("show");
          }, index * 140);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  cards.forEach((card) => {
    card.classList.add("fade-in");
    observer.observe(card);
  });
});

//hamburger

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

// Toggle sidebar
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Close sidebar on link click
const sidebarLinks = sidebar.querySelectorAll("a");
sidebarLinks.forEach((link) => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("active");
  });
});

// Close sidebar when clicking outside
document.addEventListener("click", (e) => {
  if (
    sidebar.classList.contains("active") &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    sidebar.classList.remove("active");
  }
});

(function () {
  // set footer year
  const yearEl = document.getElementById("yearFooter");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // back-to-top
  const btn = document.getElementById("back-to-top");
  if (btn) {
    const showAfter = 300;
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > showAfter) {
          btn.style.display = "block";
          btn.style.opacity = "1";
        } else {
          btn.style.opacity = "0";
          btn.style.display = "none";
        }
      },
      { passive: true }
    );

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // footer signup handling (lightweight)
  const fs = document.getElementById('footer-signup');
  if (fs) {
    fs.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('fs-email') || fs.querySelector('input[type="email"]');
      if (!input) return;
      const email = input.value.trim();
      // basic validation
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(email)) {
        input.style.border = '1px solid #ff6b6b';
        input.focus();
        return alert('Please enter a valid email address.');
      }
      // placeholder behavior
      input.value = '';
      alert('Thanks — we will be in touch');
    });
  } 
})();
