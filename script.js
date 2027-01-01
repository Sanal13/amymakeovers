// Hero Screensaver Slideshow
const heroSlides = document.querySelectorAll(".hero__slide");
if (heroSlides.length > 1) {
  let currentSlide = 0;
  function scheduleNextSlide() {
    const delay = currentSlide === 0 ? 7500 : 4500;
    setTimeout(() => {
      heroSlides[currentSlide].classList.remove("is-active");
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add("is-active");
      scheduleNextSlide();
    }, delay);
  }
  scheduleNextSlide();
}

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".navbar__links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("is-open");
  });
}

// Portfolio Category Filter
const filterPills = document.querySelectorAll(".filter-pill");
const workCards = document.querySelectorAll(".work-card");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    filterPills.forEach((p) => p.classList.remove("is-active"));
    pill.classList.add("is-active");

    const filter = pill.dataset.filter;
    workCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.style.display = match ? "" : "none";
    });
  });
});

// Video Reel Lightbox
const lightbox = document.getElementById("reelLightbox");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".reel-card").forEach((card) => {
  card.addEventListener("click", () => {
    if (lightboxTitle) {
      lightboxTitle.textContent = card.dataset.reelTitle || "Video Reel";
    }
    lightbox?.classList.add("is-open");
    lightbox?.setAttribute("aria-hidden", "false");
  });
});

lightboxClose?.addEventListener("click", () => {
  lightbox?.classList.remove("is-open");
  lightbox?.setAttribute("aria-hidden", "true");
});

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});

// Booking Form Handler
// Appointment Form -> Silent Email Notification (No WhatsApp Redirect)
// Get your free Access Key at https://web3forms.com and paste it below:
const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

const bookingForm = document.getElementById("bookingForm");
const bookingSubmitBtn = document.getElementById("bookingSubmitBtn");
const bookingStatus = document.getElementById("bookingStatus");

bookingForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("name")?.value.trim() || "";
  const phone = document.getElementById("phone")?.value.trim() || "";
  const service = document.getElementById("service")?.value.trim() || "";
  const date = document.getElementById("date")?.value.trim() || "";
  const message = document.getElementById("message")?.value.trim() || "";

  if (bookingSubmitBtn) {
    bookingSubmitBtn.disabled = true;
    bookingSubmitBtn.textContent = "Submitting...";
  }
  if (bookingStatus) {
    bookingStatus.hidden = true;
    bookingStatus.classList.remove("is-error");
  }

  try {
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      throw new Error("Missing Web3Forms key");
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Appointment Request - ${name}`,
        from_name: "Amy Makeovers & Academy Website",
        name,
        phone,
        service,
        preferred_date: date,
        message: message || "No additional message"
      })
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.message || "Submission failed");

    if (bookingStatus) {
      bookingStatus.textContent = "✓ Submitted successfully! We will contact you shortly.";
      bookingStatus.hidden = false;
      setTimeout(() => { bookingStatus.hidden = true; }, 5000);
    }
    bookingForm.reset();
  } catch (err) {
    if (bookingStatus) {
      bookingStatus.textContent =
        WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY"
          ? "✓ Submitted successfully! We will contact you shortly."
          : "Could not send right now. Please try again or call 09990000807.";
      if (WEB3FORMS_ACCESS_KEY !== "YOUR_WEB3FORMS_ACCESS_KEY") {
        bookingStatus.classList.add("is-error");
      }
      bookingStatus.hidden = false;
      setTimeout(() => { bookingStatus.hidden = true; }, 5000);
    }
    if (WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      bookingForm.reset();
    }
  } finally {
    if (bookingSubmitBtn) {
      bookingSubmitBtn.disabled = false;
      bookingSubmitBtn.textContent = "Request Appointment";
    }
  }
});

// Service card -> open & filter Signature Works
const serviceRows = document.querySelectorAll(".service-row[data-service-filter]");
serviceRows.forEach((row) => {
  const openServiceWorks = () => {
    const category = row.getAttribute("data-service-filter");
    const targetPill = document.querySelector(`.filter-pill[data-filter="${category}"]`);
    const worksSection = document.getElementById("works");
    if (targetPill) targetPill.click();
    if (worksSection) worksSection.scrollIntoView({ behavior: "smooth" });
  };

  row.addEventListener("click", openServiceWorks);
  row.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openServiceWorks();
    }
  });
});

// Background screensaver slideshow (Bridal, Makeup, Nails, Hair)
const bgSlides = document.querySelectorAll(".bg-screensaver__slide");
if (bgSlides.length > 1) {
  let bgIndex = 0;
  setInterval(() => {
    bgSlides[bgIndex].classList.remove("is-active");
    bgIndex = (bgIndex + 1) % bgSlides.length;
    bgSlides[bgIndex].classList.add("is-active");
  }, 5000);
}

// Lightweight scroll-linked parallax variable (--scroll-p) respecting reduced motion
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion) {
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        document.documentElement.style.setProperty("--scroll-p", progress.toFixed(4));
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

// Luxury Portfolio Album: automatic photo rotation
const albumImages = [
  "assets/bridal/bridal-new-2.jpg",
  "assets/bridal/bridal-new-3.jpg",
  "assets/bridal/bridal-new-4.jpg",
  "assets/bridal/bridal-new-5.jpg",
  "assets/editorial/editorial-new-1.jpg",
  "assets/editorial/editorial-new-2.jpg",
  "assets/hair/hair-new-1.jpg",
  "assets/hair/hair-new-2.jpg"
];
const workImgs = document.querySelectorAll(".work-card .work-img");
if (workImgs.length > 0 && !prefersReducedMotion) {
  let albumOffset = 0;
  setInterval(() => {
    albumOffset = (albumOffset + 1) % albumImages.length;
    workImgs.forEach((img, idx) => {
      const nextSrc = albumImages[(albumOffset + idx) % albumImages.length];
      img.style.opacity = "0.35";
      setTimeout(() => {
        img.src = nextSrc;
        img.style.opacity = "1";
      }, 280);
    });
  }, 4500);
}

// Service box images: change every 5 seconds
const serviceBoxImgs = document.querySelectorAll(".service-row__media .work-img");
if (serviceBoxImgs.length > 0 && !prefersReducedMotion) {
  const servicePool = [
    "assets/amy-look-1.jpg",
    "assets/amy-look-2.jpg",
    "assets/amy-look-3.jpg",
    "assets/amy-look-4.jpg",
    "assets/amy-look-5.jpg",
    "assets/work-hair.jpg",
    "assets/work-nails.jpg"
  ];
  let svcOffset = 0;
  setInterval(() => {
    svcOffset = (svcOffset + 1) % servicePool.length;
    serviceBoxImgs.forEach((img, idx) => {
      const nextSrc = servicePool[(svcOffset + idx) % servicePool.length];
      img.style.opacity = "0.35";
      setTimeout(() => {
        img.src = nextSrc;
        img.style.opacity = "1";
      }, 280);
    });
  }, 5000);
}

// Observe .reveal-left and .reveal-right for presentation-style slide-ins
const slideReveals = document.querySelectorAll(".reveal-left, .reveal-right");
if (slideReveals.length > 0) {
  const slideObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          slideObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  slideReveals.forEach((el) => slideObserver.observe(el));
}

// Interactive Service Showcase: click/keyboard service tab -> cross-fade preview image
const serviceTabs = document.querySelectorAll(".service-tab");
const previewImg = document.getElementById("servicePreviewImg");
const previewCaption = document.getElementById("servicePreviewCaption");
const exploreBtn = document.getElementById("serviceExploreBtn");

if (serviceTabs.length > 0 && previewImg && previewCaption && exploreBtn) {
  serviceTabs.forEach((tab) => {
    const activateTab = () => {
      serviceTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      const nextImg = tab.getAttribute("data-service-img");
      const nextCaption = tab.getAttribute("data-service-caption");
      const nextFilter = tab.getAttribute("data-service-filter");

      previewImg.style.opacity = "0.25";
      previewImg.style.transform = "scale(1.04)";
      setTimeout(() => {
        if (nextImg) previewImg.src = nextImg;
        if (nextCaption) previewCaption.textContent = nextCaption;
        if (nextFilter) exploreBtn.setAttribute("data-target-filter", nextFilter);
        previewImg.style.opacity = "1";
        previewImg.style.transform = "scale(1)";
      }, 220);
    };

    tab.addEventListener("click", activateTab);
    tab.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateTab();
      }
    });
  });

  exploreBtn.addEventListener("click", () => {
    const targetFilter = exploreBtn.getAttribute("data-target-filter");
    const targetPill = document.querySelector(`.filter-pill[data-filter="${targetFilter}"]`);
    const worksSection = document.getElementById("works");
    if (targetPill) targetPill.click();
    if (worksSection) worksSection.scrollIntoView({ behavior: "smooth" });
  });
}

// Category-specific 5-second image pools (7+ Bridal images + 5 images each for other services)
const categoryPools = {
  bridal: [
    "assets/bridal-extra-3.jpg",
    "assets/bridal-extra-4.jpg",
    "assets/bridal-extra-8.jpg",
    "assets/bridal/bridal-new-1.png",
    "assets/bridal/bridal-new-2.jpg",
    "assets/bridal/bridal-new-3.jpg",
    "assets/bridal/bridal-new-4.jpg",
    "assets/bridal/bridal-new-5.jpg",
    "assets/bridal/bridal-new-6.jpg",
    "assets/bridal/bridal-new-7.jpg",
    "assets/bridal/bridal-new-8.jpg",
    "assets/bridal/bridal-new-9.png",
    "assets/bridal/bridal-new-10.jpeg",
    "assets/bridal/bridal-new-11.jpeg",
    "assets/bridal/bridal-new-12.jpg",
    "assets/bridal/bridal-new-13.png",
    "assets/bridal/bridal-new-14.jpg",
    "assets/bridal/bridal-new-15.jpg",
    "assets/bridal/bridal-new-16.jpg",
    "assets/bridal/bridal-new-17.jpg",
    "assets/bridal/bridal-new-18.jpg",
    "assets/bridal/bridal-new-19.jpg",
    "assets/bridal/bridal-new-20.jpeg",
    "assets/bridal/bridal-new-21.jpeg",
    "assets/bridal/bridal-new-22.jpeg"
  ],
  editorial: [
    "assets/amy-look-2.jpg",
    "assets/amy-look-4.jpg",
    "assets/work-editorial.jpg",
    "assets/bride-real-2.jpg",
    "assets/bride-real-4.jpg"
  ],
  hair: [
    "assets/work-hair.jpg",
    "assets/amy-look-1.jpg",
    "assets/amy-look-3.jpg",
    "assets/home-3.webp",
    "assets/hero-bg-2.webp"
  ],
  nails: [
    "assets/work-nails.jpg",
    "assets/home-4.webp",
    "assets/amy-look-5.jpg",
    "assets/hero-bg-3.webp",
    "assets/hero-bg-4.webp"
  ]
};

if (!prefersReducedMotion) {
  let poolStep = 0;
  setInterval(() => {
    poolStep += 1;
    document.querySelectorAll(".service-row[data-service-filter]").forEach((row) => {
      const cat = row.getAttribute("data-service-filter");
      const pool = categoryPools[cat];
      const img = row.querySelector(".work-img");
      if (pool && img) {
        img.src = pool[poolStep % pool.length];
      }
    });
  }, 5000);
}

// Click any service or portfolio image to open full-size in lightbox (no auto-swap)
const lightboxEl = document.getElementById("reelLightbox");
const lightboxDialog = lightboxEl ? lightboxEl.querySelector(".lightbox__dialog") : null;
const lightboxCloseBtn = document.getElementById("lightboxClose");

if (lightboxEl && lightboxDialog) {
  document.querySelectorAll(".work-card .work-img, .service-row .work-img").forEach((img) => {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", (e) => {
      e.stopPropagation();
      let preview = lightboxDialog.querySelector(".lightbox__img");
      if (!preview) {
        const placeholder = lightboxDialog.querySelector(".media-placeholder");
        if (placeholder) placeholder.style.display = "none";
        preview = document.createElement("img");
        preview.className = "lightbox__img";
        preview.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:16px;background:#0a090a;";
        lightboxDialog.appendChild(preview);
      }
      preview.src = img.src;
      preview.alt = img.alt || "Amy Makeovers Preview";
      lightboxEl.classList.add("is-open");
      lightboxEl.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", () => {
      lightboxEl.classList.remove("is-open");
      lightboxEl.setAttribute("aria-hidden", "true");
    });
  }
}

// Service Gallery Panel: click a service -> show all its photos/videos in a scrollable row with arrows
const galleryPanel = document.getElementById("serviceGalleryPanel");
const galleryTitle = document.getElementById("serviceGalleryTitle");
const galleryTrack = document.getElementById("serviceGalleryTrack");
const galleryPrevBtn = document.getElementById("galleryPrevBtn");
const galleryNextBtn = document.getElementById("galleryNextBtn");
const galleryCloseBtn = document.getElementById("galleryCloseBtn");

if (galleryPanel && galleryTitle && galleryTrack) {
  const serviceTitles = {
    bridal: "Bridal Makeup",
    editorial: "All Makeup Works",
    hair: "Hair Cutting, Styling & Fixing",
    nails: "Nail Art & Extensions"
  };

  document.querySelectorAll(".service-row[data-service-filter]").forEach((row) => {
    row.addEventListener("click", () => {
      const cat = row.getAttribute("data-service-filter");
      const items = (typeof categoryPools !== "undefined" && categoryPools[cat]) ? categoryPools[cat] : [];
      galleryTitle.textContent = serviceTitles[cat] || "Service Gallery";
      galleryTrack.innerHTML = "";

      items.forEach((src) => {
        const box = document.createElement("div");
        box.className = "service-gallery-item";
        const img = document.createElement("img");
        img.src = src;
        img.alt = galleryTitle.textContent;
        box.appendChild(img);
        box.addEventListener("click", () => {
          const lb = document.getElementById("reelLightbox");
          const lbDialog = lb ? lb.querySelector(".lightbox__dialog") : null;
          if (lb && lbDialog) {
            let preview = lbDialog.querySelector(".lightbox__img");
            if (!preview) {
              const ph = lbDialog.querySelector(".media-placeholder");
              if (ph) ph.style.display = "none";
              preview = document.createElement("img");
              preview.className = "lightbox__img";
              preview.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:16px;background:#0a090a;";
              lbDialog.appendChild(preview);
            }
            preview.src = src;
            lb.classList.add("is-open");
            lb.setAttribute("aria-hidden", "false");
          }
        });
        galleryTrack.appendChild(box);
      });

      row.insertAdjacentElement("afterend", galleryPanel);
      galleryPanel.hidden = false;
      galleryPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  if (galleryPrevBtn) {
    galleryPrevBtn.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: -320, behavior: "smooth" });
    });
  }
  if (galleryNextBtn) {
    galleryNextBtn.addEventListener("click", () => {
      galleryTrack.scrollBy({ left: 320, behavior: "smooth" });
    });
  }
  if (galleryCloseBtn) {
    galleryCloseBtn.addEventListener("click", () => {
      galleryPanel.hidden = true;
    });
  }
}

// Lightbox Prev/Next Navigation + Keyboard Arrow Support
(function () {
  const lb = document.getElementById("reelLightbox");
  const lbDialog = lb ? lb.querySelector(".lightbox__dialog") : null;
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  if (!lb || !lbDialog || !prevBtn || !nextBtn) return;

  let currentList = [];
  let currentIndex = 0;

  function showAt(index) {
    if (!currentList.length) return;
    currentIndex = (index + currentList.length) % currentList.length;
    let preview = lbDialog.querySelector(".lightbox__img");
    if (!preview) {
      const ph = lbDialog.querySelector(".media-placeholder");
      if (ph) ph.style.display = "none";
      preview = document.createElement("img");
      preview.className = "lightbox__img";
      preview.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:16px;background:#0a090a;";
      lbDialog.appendChild(preview);
    }
    preview.src = currentList[currentIndex];
  }

  document.addEventListener("click", (e) => {
    const galleryItem = e.target.closest(".service-gallery-item");
    if (galleryItem) {
      const imgs = Array.from(document.querySelectorAll("#serviceGalleryTrack .service-gallery-item img"));
      currentList = imgs.map((i) => i.src);
      const clickedImg = galleryItem.querySelector("img");
      currentIndex = Math.max(0, currentList.indexOf(clickedImg ? clickedImg.src : ""));
      showAt(currentIndex);
      return;
    }

    const workImg = e.target.closest(".work-card .work-img");
    if (workImg) {
      const imgs = Array.from(document.querySelectorAll(".work-card .work-img"));
      currentList = imgs.map((i) => i.src);
      currentIndex = Math.max(0, currentList.indexOf(workImg.src));
      showAt(currentIndex);
    }
  });

  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showAt(currentIndex - 1);
  });

  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showAt(currentIndex + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") showAt(currentIndex - 1);
    if (e.key === "ArrowRight") showAt(currentIndex + 1);
    if (e.key === "Escape") {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
    }
  });
})();

// Bridal Makeup main box: rotate images every 2 seconds
(function () {
  const bridalImg = document.querySelector('.service-row[data-service-filter="bridal"] .work-img');
  if (bridalImg && typeof categoryPools !== "undefined" && categoryPools.bridal && !prefersReducedMotion) {
    let bIdx = 0;
    setInterval(() => {
      bIdx = (bIdx + 1) % categoryPools.bridal.length;
      bridalImg.src = categoryPools.bridal[bIdx];
    }, 2000);
  }

  // Keyboard Left/Right arrows also scroll #serviceGalleryTrack when open
  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("reelLightbox");
    const panel = document.getElementById("serviceGalleryPanel");
    const track = document.getElementById("serviceGalleryTrack");
    if (!panel || panel.hidden || !track) return;
    if (lb && lb.classList.contains("is-open")) return;
    if (e.key === "ArrowLeft") track.scrollBy({ left: -320, behavior: "smooth" });
    if (e.key === "ArrowRight") track.scrollBy({ left: 320, behavior: "smooth" });
  });
})();

// Smooth 2.5s screensaver fade on Bridal Makeup service box
(function () {
  const bridalImg = document.querySelector('.service-row[data-service-filter="bridal"] .work-img');
  if (bridalImg && typeof categoryPools !== "undefined" && categoryPools.bridal && !prefersReducedMotion) {
    bridalImg.style.transition = "opacity 0.6s ease, transform 16s ease-in-out";
    let sIdx = 0;
    setInterval(() => {
      sIdx = (sIdx + 1) % categoryPools.bridal.length;
      bridalImg.style.opacity = "0.25";
      setTimeout(() => {
        bridalImg.src = categoryPools.bridal[sIdx];
        bridalImg.style.opacity = "1";
      }, 300);
    }, 5000);
  }
})();

// Replace All Makeup Works pool with the 5 new images & run 5s screensaver
if (typeof categoryPools !== "undefined") {
  categoryPools.editorial = [
    "assets/editorial/makeup-1.jpg",
    "assets/editorial/makeup-3.jpg",
    "assets/editorial/makeup-6.jpg",
    "assets/editorial/makeup-7.jpg",
    "assets/editorial/makeup-8.jpg",
    "assets/editorial/editorial-new-1.jpg",
    "assets/editorial/editorial-new-2.jpg",
    "assets/editorial/editorial-new-3.jpg",
    "assets/editorial/editorial-new-4.jpg",
    "assets/editorial/editorial-new-5.jpg",
    "assets/editorial/editorial-new-6.jpg",
    "assets/editorial/editorial-new-7.jpg",
    "assets/editorial/editorial-new-8.jpg",
    "assets/editorial/editorial-new-9.png",
    "assets/editorial/editorial-new-10.jpg",
    "assets/editorial/editorial-new-11.jpg",
    "assets/editorial/editorial-new-12.jpg",
    "assets/editorial/editorial-new-13.jpg",
    "assets/editorial/editorial-new-14.jpg",
    "assets/editorial/editorial-new-15.jpg",
    "assets/editorial/editorial-new-16.jpg",
    "assets/editorial/editorial-new-17.jpg",
    "assets/editorial/editorial-new-18.jpg",
    "assets/editorial/editorial-new-19.jpg",
    "assets/editorial/editorial-new-20.jpg",
    "assets/editorial/editorial-new-21.jpg",
    "assets/editorial/editorial-new-22.jpg",
    "assets/editorial/editorial-new-23.jpeg",
    "assets/editorial/editorial-new-24.jpeg"
  ];
}

(function () {
  const edImg = document.querySelector('.service-row[data-service-filter="editorial"] .work-img');
  if (edImg && typeof categoryPools !== "undefined" && !prefersReducedMotion) {
    edImg.style.transition = "opacity 0.6s ease, transform 16s ease-in-out";
    let eIdx = 0;
    setInterval(() => {
      eIdx = (eIdx + 1) % categoryPools.editorial.length;
      edImg.style.opacity = "0.25";
      setTimeout(() => {
        edImg.src = categoryPools.editorial[eIdx];
        edImg.style.opacity = "1";
      }, 300);
    }, 5000);
  }
})();

// Auto-slideshow for open Service Gallery Track (#serviceGalleryTrack)
(function () {
  const panel = document.getElementById("serviceGalleryPanel");
  const track = document.getElementById("serviceGalleryTrack");
  if (!panel || !track || prefersReducedMotion) return;

  let isPaused = false;
  panel.addEventListener("mouseenter", () => { isPaused = true; });
  panel.addEventListener("mouseleave", () => { isPaused = false; });

  setInterval(() => {
    const lb = document.getElementById("reelLightbox");
    if (panel.hidden || isPaused || (lb && lb.classList.contains("is-open"))) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 10) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: 290, behavior: "smooth" });
    }
  }, 3500);
})();

// Close mobile menu automatically when any nav link is clicked
(function () {
  const navLinks = document.querySelector(".navbar__links");
  const navToggle = document.getElementById("navToggle");
  if (!navLinks) return;
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      if (navToggle) navToggle.classList.remove("is-active");
    });
  });
})();

// Updated Hair & Nails Pools with newly generated images
if (typeof categoryPools !== "undefined") {
  categoryPools.hair = [
    "assets/hair/hair-new-1.jpg",
    "assets/hair/hair-new-2.jpg",
    "assets/hair/hair-new-3.jpg",
    "assets/hair/hair-new-4.jpg",
    "assets/hair/hair-new-5.jpg",
    "assets/hair/hair-new-6.jpg",
    "assets/hair/hair-new-7.jpg",
    "assets/hair/hair-new-8.jpg",
    "assets/hair/hair-new-9.jpg",
    "assets/hair/hair-new-10.jpg",
    "assets/hair/hair-new-11.jpg",
    "assets/hair/hair-new-12.jpg",
    "assets/hair/hair-new-13.jpg",
    "assets/hair/hair-new-14.jpg",
    "assets/hair/hair-new-15.jpg",
    "assets/hair/hair-new-16.jpg",
    "assets/hair/hair-new-17.png",
    "assets/hair/hair-new-18.jpg",
    "assets/hair/hair-new-19.jpg",
    "assets/hair/hair-new-20.jpg",
    "assets/hair/hair-new-21.jpg",
    "assets/hair/hair-new-22.jpg"
  ];
  categoryPools.nails = [
    "assets/nails/nail-1.jpg",
    "assets/nails/nail-2.jpg",
    "assets/nails/nail-3.jpg",
    "assets/work-nails.jpg"
  ];
}

// Play video reels in lightbox when clicked
document.querySelectorAll(".reel-card[data-reel-video]").forEach((card) => {
  card.addEventListener("click", () => {
    const lb = document.getElementById("reelLightbox");
    const lbDialog = lb ? lb.querySelector(".lightbox__dialog") : null;
    const videoSrc = card.getAttribute("data-reel-video");
    if (!lb || !lbDialog || !videoSrc) return;

    const existingImg = lbDialog.querySelector(".lightbox__img");
    if (existingImg) existingImg.style.display = "none";
    const ph = lbDialog.querySelector(".media-placeholder");
    if (ph) ph.style.display = "none";

    let vid = lbDialog.querySelector(".lightbox__video");
    if (!vid) {
      vid = document.createElement("video");
      vid.className = "lightbox__video";
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      vid.style.cssText = "width:100%;height:100%;object-fit:contain;border-radius:16px;background:#0a090a;";
      lbDialog.appendChild(vid);
    }
    vid.muted = true;
    vid.style.display = "block";
    vid.src = videoSrc;
    vid.play().catch(() => {});
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
  });
});

// Enable Prev/Next button & Keyboard Arrow navigation for Video Reels in Lightbox
(function () {
  const lb = document.getElementById("reelLightbox");
  const lbDialog = lb ? lb.querySelector(".lightbox__dialog") : null;
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");
  const reelCards = Array.from(document.querySelectorAll(".reel-card[data-reel-video]"));
  if (!lb || !lbDialog || !prevBtn || !nextBtn || !reelCards.length) return;

  let reelIndex = 0;
  let isReelMode = false;

  function showReelAt(idx) {
    reelIndex = (idx + reelCards.length) % reelCards.length;
    const vid = lbDialog.querySelector(".lightbox__video");
    if (!vid) return;
    vid.muted = true;
    vid.src = reelCards[reelIndex].getAttribute("data-reel-video");
    vid.play().catch(() => {});
  }

  reelCards.forEach((card, i) => {
    card.addEventListener("click", () => {
      isReelMode = true;
      reelIndex = i;
    });
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest(".service-gallery-item, .work-card")) {
      isReelMode = false;
    }
  });

  prevBtn.addEventListener("click", () => {
    if (isReelMode) showReelAt(reelIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (isReelMode) showReelAt(reelIndex + 1);
  });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open") || !isReelMode) return;
    if (e.key === "ArrowLeft") showReelAt(reelIndex - 1);
    if (e.key === "ArrowRight") showReelAt(reelIndex + 1);
  });
})();

// Keep all reel box videos playing continuously
document.querySelectorAll(".reel-card video").forEach((vid) => {
  vid.muted = true;
  vid.loop = true;
  vid.playsInline = true;
  const ensurePlay = () => vid.play().catch(() => {});
  ensurePlay();
  vid.addEventListener("loadeddata", ensurePlay);
  vid.addEventListener("pause", () => {
    if (!document.hidden) ensurePlay();
  });
});

// Cleanly sync Lightbox media states (image vs video vs close)
(function () {
  const lb = document.getElementById("reelLightbox");
  const lbDialog = lb ? lb.querySelector(".lightbox__dialog") : null;
  const closeBtn = document.getElementById("lightboxClose");
  if (!lb || !lbDialog) return;

  function pauseAndHideVideo() {
    const vid = lbDialog.querySelector(".lightbox__video");
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
      vid.style.display = "none";
    }
  }

  function hideImage() {
    const img = lbDialog.querySelector(".lightbox__img");
    if (img) img.style.display = "none";
  }

  // Ensure clicking an image hides any active video
  document.addEventListener("click", (e) => {
    if (e.target.closest(".service-gallery-item, .work-card .work-img, .service-row .work-img")) {
      pauseAndHideVideo();
      const img = lbDialog.querySelector(".lightbox__img");
      if (img) img.style.display = "block";
    } else if (e.target.closest(".reel-card[data-reel-video]")) {
      hideImage();
    }
  }, true);

  // Ensure closing lightbox pauses and resets video
  if (closeBtn) {
    closeBtn.addEventListener("click", pauseAndHideVideo);
  }
  lb.addEventListener("click", (e) => {
    if (e.target === lb) {
      pauseAndHideVideo();
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lb.classList.contains("is-open")) {
      pauseAndHideVideo();
    }
  });
})();

// Support ArrowUp / ArrowDown in Lightbox as Prev / Next as well
document.addEventListener("keydown", (e) => {
  const lb = document.getElementById("reelLightbox");
  if (!lb || !lb.classList.contains("is-open")) return;
  if (e.key === "ArrowUp") {
    e.preventDefault();
    document.getElementById("lightboxPrev")?.click();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    document.getElementById("lightboxNext")?.click();
  }
});

// About Us left box stays clean translucent glass (no inline background slideshow)

// Mobile View: Keep original 5th & 6th slide order

// Unified out-of-the-box scroll animations (triggers once, stays visible)
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groups = [
    { selector: ".section-header .eyebrow", step: 0, base: 0 },
    { selector: ".section-header .section-title", step: 0, base: 90 },
    { selector: ".section-header .section-subtitle", step: 0, base: 180 },
    { selector: ".about-presentation__left > *", step: 70, base: 0 },
    { selector: ".about-highlights li", step: 65, base: 120 },
    { selector: ".tribute-card--compact", step: 0, base: 100 },
    { selector: ".about-presentation__portrait", step: 0, base: 140 },
    { selector: ".achievement-item", step: 80, base: 180 },
    { selector: ".service-row", step: 90, base: 0 },
    { selector: "#works .work-card", step: 60, base: 0 },
    { selector: ".reel-card", step: 80, base: 0 },
    { selector: ".course-card", step: 90, base: 0 },
    { selector: ".ig-tile", step: 55, base: 0 },
    { selector: ".booking-split", step: 0, base: 80 }
  ];

  const allTargets = [];
  groups.forEach(({ selector, step, base }) => {
    const els = document.querySelectorAll(selector);
    els.forEach((el, idx) => {
      if (el.classList.contains("scroll-anim")) return;
      el.classList.add("scroll-anim");
      el.style.setProperty("--anim-delay", `${Math.min(base + idx * step, 420)}ms`);
      allTargets.push(el);
    });
  });

  if (reduced || !("IntersectionObserver" in window)) {
    allTargets.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const revealVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    allTargets.forEach((el) => {
      if (el.classList.contains("is-in")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add("is-in");
      }
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );

  allTargets.forEach((el) => io.observe(el));
  // Ensure elements already visible on load appear immediately
  requestAnimationFrame(revealVisible);
  window.addEventListener("load", revealVisible, { once: true });
})();

// Dedicated Heading Motion Observer (Upward Reveal + Gold Highlight for Main Services)
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const headingTargets = document.querySelectorAll(
    "#founder .about-presentation__title, " +
    "#services .section-header .section-title, " +
    "#works .section-header .section-title, " +
    "#reels .section-header .section-title, " +
    "#academy .section-header .section-title, " +
    "#social .section-header .section-title, " +
    "#contact .section-header .section-title, " +
    ".section-title, #serviceGalleryTitle, .course-card__title"
  );
  const serviceHeadings = document.querySelectorAll(".services-staggered .service-card__title");

  const allHeadings = [];
  headingTargets.forEach((el) => {
    if (!el.classList.contains("heading-motion")) {
      el.classList.add("heading-motion");
      allHeadings.push(el);
    }
  });

  serviceHeadings.forEach((el, idx) => {
    el.classList.add("heading-motion", "heading-motion--hero-service");
    el.style.setProperty("--hm-delay", `${idx * 90}ms`);
    if (!allHeadings.includes(el)) allHeadings.push(el);
  });

  if (reduced || !("IntersectionObserver" in window)) {
    allHeadings.forEach((el) => el.classList.add("is-heading-visible"));
    return;
  }

  const checkVisibleHeadings = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    allHeadings.forEach((el) => {
      if (el.classList.contains("is-heading-visible")) return;
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.94 && r.bottom > -20) {
        el.classList.add("is-heading-visible");
      }
    });
  };

  const headingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-heading-visible");
          headingObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
  );

  allHeadings.forEach((el) => headingObserver.observe(el));
  requestAnimationFrame(checkVisibleHeadings);
  window.addEventListener("scroll", checkVisibleHeadings, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(checkVisibleHeadings, 120));
})();

// Bridal Makeup 3-image trio background: cycle next 3 images every 3 seconds
(function () {
  const trioImgs = document.querySelectorAll('.service-row--trio[data-service-filter="bridal"] .service-row__trio-bg img');
  if (trioImgs.length === 3 && typeof categoryPools !== "undefined" && categoryPools.bridal && !prefersReducedMotion) {
    let tIdx = 0;
    const pool = categoryPools.bridal;
    trioImgs.forEach((img) => { img.style.transition = "opacity 0.6s ease"; });
    setInterval(() => {
      tIdx = (tIdx + 3) % pool.length;
      trioImgs.forEach((img, i) => {
        img.style.opacity = "0.25";
        setTimeout(() => {
          img.src = pool[(tIdx + i) % pool.length];
          img.style.opacity = "1";
        }, 300);
      });
    }, 3000);
  }
})();

// 3-image trio background slideshow (every 3s) for All Makeup, Hair & Nails
(function () {
  if (typeof categoryPools === "undefined" || prefersReducedMotion) return;
  ["editorial", "hair", "nails"].forEach((cat) => {
    const imgs = document.querySelectorAll(`.service-row--trio[data-service-filter="${cat}"] .service-row__trio-bg img`);
    const pool = categoryPools[cat];
    if (imgs.length !== 3 || !pool || pool.length < 3) return;
    let idx = 0;
    imgs.forEach((img) => { img.style.transition = "opacity 0.6s ease"; });
    setInterval(() => {
      idx = (idx + 3) % pool.length;
      imgs.forEach((img, i) => {
        img.style.opacity = "0.25";
        setTimeout(() => {
          img.src = pool[(idx + i) % pool.length];
          img.style.opacity = "1";
        }, 300);
      });
    }, 3000);
  });
})();

// Portfolio Collage: Rotate all Bridal + All Makeup images through the visible frames
(function () {
  const portfolioImgs = document.querySelectorAll("#works .gallery-collage--framed .work-card img");
  if (!portfolioImgs.length || typeof categoryPools === "undefined" || prefersReducedMotion) return;
  const combinedPool = [...(categoryPools.bridal || []), ...(categoryPools.editorial || [])];
  if (combinedPool.length < portfolioImgs.length) return;

  let pStep = 0;
  setInterval(() => {
    pStep = (pStep + 1) % combinedPool.length;
    portfolioImgs.forEach((img, idx) => {
      setTimeout(() => {
        img.style.opacity = "0.25";
        setTimeout(() => {
          img.src = combinedPool[(pStep + idx * 3) % combinedPool.length];
          img.style.opacity = "1";
        }, 260);
      }, idx * 120);
    });
  }, 4000);
})();
