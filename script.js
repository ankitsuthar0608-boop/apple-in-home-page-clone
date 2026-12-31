const footerCategories = Array.from(document.querySelectorAll(".footer-category"));
const mobileFooter = window.matchMedia("(max-width: 700px)");
const navWrap = document.querySelector(".nav-wrap");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const storeItem = document.querySelector(".nav-store");
const storeTrigger = document.querySelector(".store-trigger");
const searchButton = document.querySelector(".search-button");
const searchPanel = document.querySelector(".search-panel");
const searchForm = document.querySelector(".search-form");
const searchInput = document.querySelector(".search-input");
const searchClearButton = document.querySelector(".search-clear");
const searchCloseButton = document.querySelector(".search-close");
const quickLinks = document.querySelector(".search-quick-links");
const suggestedLinks = document.querySelector(".search-suggested-links");
const suggestedLinkList = suggestedLinks?.querySelector("ul");
const suggestedSearches = document.querySelector(".search-suggested-searches");
const suggestedSearchList = suggestedSearches?.querySelector("ul");
const bagButton = document.querySelector(".bag-button");
const bagPage = document.querySelector(".bag-page");
const bagCloseButton = document.querySelector(".bag-close-button");

if (
  searchButton &&
  searchPanel &&
  searchForm &&
  searchInput &&
  searchClearButton &&
  searchCloseButton &&
  quickLinks &&
  suggestedLinks &&
  suggestedLinkList &&
  suggestedSearches &&
  suggestedSearchList
) {
  const tabletSearch = window.matchMedia("(max-width: 1024px)");
  const searchCatalog = {
    iphone: {
      links: ["Explore iPhone", "Shop iPhone", "iPhone Duo", "iPhone 18 Pro", "iPhone Air"],
      searches: [
        "iPhone Batteries",
        "iPhone Bumpers",
        "iPhone Cases",
        "iPhone MagSafe",
        "iPhone Portfolios",
      ],
      href: "#iphone",
    },
    ipad: {
      links: ["Explore iPad", "Shop iPad", "iPad Pro", "iPad Air", "iPad mini"],
      searches: ["iPad cases", "iPad keyboards", "iPad Air", "iPad Pro", "iPad accessories"],
      href: "#ipad",
    },
    mac: {
      links: ["Explore Mac", "Shop Mac", "MacBook Neo", "MacBook Air", "MacBook Pro"],
      searches: ["Mac accessories", "MacBook Air", "MacBook Pro", "Mac mini", "Compare Mac"],
      href: "#mac",
    },
    airpods: {
      links: ["Explore AirPods", "Shop AirPods", "AirPods Pro", "AirPods 4", "Compare AirPods"],
      searches: ["AirPods cases", "AirPods Pro", "AirPods Max", "AirPods accessories", "Compare AirPods"],
      href: "#airpods",
    },
  };

  const makeSearchEntries = (list, entries, href) => {
    list.replaceChildren();
    entries.forEach((entry) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = href;
      link.textContent = entry;
      item.append(link);
      list.append(item);
    });
  };

  const updateSearchSuggestions = () => {
    const query = searchInput.value.trim();
    const normalizedQuery = query.toLowerCase();
    const searchTerm = query.replace(/\s+/g, " ").replace(/\b\w/g, (letter) =>
      letter.toUpperCase(),
    );

    searchClearButton.hidden = !query;
    quickLinks.hidden = Boolean(query);
    suggestedLinks.hidden = !query;
    suggestedSearches.hidden = !query;

    if (!query) return;

    const catalogKey = Object.keys(searchCatalog).find((key) =>
      normalizedQuery.includes(key),
    );
    const catalog = catalogKey ? searchCatalog[catalogKey] : null;
    const links =
      catalog?.links ??
      [
        `Explore ${searchTerm}`,
        `Shop ${searchTerm}`,
        `${searchTerm} accessories`,
        `${searchTerm} support`,
        `Compare ${searchTerm}`,
      ];
    const searches =
      catalog?.searches ??
      [
        `${searchTerm} accessories`,
        `${searchTerm} support`,
        `${searchTerm} cases`,
        `Buy ${searchTerm}`,
        `Compare ${searchTerm}`,
      ];
    const href =
      catalog?.href ??
      (normalizedQuery.includes("trade") ? "#trade-in" : "#store");

    makeSearchEntries(suggestedLinkList, links, href);
    makeSearchEntries(suggestedSearchList, searches, href);
  };

  const setSearchOpen = (isOpen) => {
    searchPanel.hidden = !isOpen;
    document.body.classList.toggle("search-open", isOpen);
    searchButton.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) searchInput.focus();
  };

  const updateSearchPlaceholder = () => {
    const placeholder = tabletSearch.matches ? "Search" : "Search apple.com";
    searchInput.placeholder = placeholder;
    searchInput.setAttribute("aria-label", placeholder);
  };

  updateSearchPlaceholder();
  tabletSearch.addEventListener("change", updateSearchPlaceholder);
  searchButton.addEventListener("click", () => {
    setSearchOpen(searchPanel.hidden);
  });
  searchCloseButton.addEventListener("click", () => {
    setSearchOpen(false);
    searchButton.focus();
  });
  searchInput.addEventListener("input", updateSearchSuggestions);
  searchClearButton.addEventListener("click", () => {
    searchInput.value = "";
    updateSearchSuggestions();
    searchInput.focus();
  });
  searchForm.addEventListener("submit", (event) => event.preventDefault());
  searchPanel.addEventListener("click", (event) => {
    if (
      event.target === searchPanel ||
      (event.target instanceof Element && event.target.closest("a"))
    ) {
      setSearchOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !searchPanel.hidden) {
      setSearchOpen(false);
      searchButton.focus();
    }
  });
}

if (bagButton && bagPage) {
  const bagPromo = bagPage.querySelector(".bag-promo");
  const setBagOpen = (isOpen) => {
    bagPage.hidden = !isOpen;
    document.body.classList.toggle("bag-page-open", isOpen);
    bagButton.setAttribute("aria-expanded", String(isOpen));
  };

  bagButton.addEventListener("click", () => setBagOpen(bagPage.hidden));
  bagCloseButton?.addEventListener("click", () => {
    setBagOpen(false);
    bagButton.focus();
  });
  bagPromo?.addEventListener("click", () => setBagOpen(false));
  document.addEventListener("click", (event) => {
    if (
      !bagPage.hidden &&
      event.target instanceof Node &&
      !bagPage.contains(event.target) &&
      !bagButton.contains(event.target)
    ) {
      setBagOpen(false);
    }
  });
  document.querySelector(".apple-mark")?.addEventListener("click", () => {
    setBagOpen(false);
  });
  navLinks?.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setBagOpen(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !bagPage.hidden) {
      setBagOpen(false);
      bagButton.focus();
    }
  });
}

// Keep only one top-level item for each navigation label.
const navLabels = [
  "Store",
  "Mac",
  "iPad",
  "iPhone",
  "Watch",
  "AirPods",
  "Home",
  "Entertainment",
  "Accessories",
  "Support",
];

navLabels.forEach((label) => {
  const matchingItems = Array.from(navLinks?.querySelectorAll(":scope > *") ?? [])
    .filter((item) => {
      if (item.matches(".nav-store")) {
        return item.querySelector(".store-trigger")?.textContent.trim() === label;
      }
      return item.matches("a") && item.textContent.trim() === label;
    });

  const firstLink = matchingItems.find((item) =>
    item.matches("a") && item.textContent.trim() === label,
  );
  const firstStore = matchingItems.find((item) =>
    item.matches(".nav-store") &&
    item.querySelector(".store-trigger")?.textContent.trim() === label,
  );
  const itemToKeep = firstStore ?? firstLink;

  matchingItems.forEach((item) => {
    if (item !== itemToKeep) {
      item.remove();
    }
  });
});

const navStoreItems = Array.from(document.querySelectorAll(".nav-store"));

navStoreItems.forEach((item) => {
  const trigger = item.querySelector(".store-trigger");
  if (!trigger) return;

  item.addEventListener("pointerenter", () => {
    if (window.matchMedia("(min-width: 1025px)").matches) {
      navWrap.classList.add("store-menu-open");
      document.body.classList.add("store-menu-open");
      document.querySelectorAll(".store-trigger").forEach((link) => {
        link.setAttribute("aria-expanded", "false");
      });
      trigger.setAttribute("aria-expanded", "true");
      document.querySelectorAll(".store-menu").forEach((menu) => {
        menu.classList.remove("is-open");
      });
      item.querySelector(".store-menu")?.classList.add("is-open");
    }
  });
});

if (navWrap && menuToggle && navLinks) {
  const menuBack = navLinks.querySelector(".menu-back");
  const tabletNavigation = window.matchMedia("(max-width: 1024px)");
  let selectedMobileNav = null;

  const setMobileSubmenu = (item) => {
    selectedMobileNav?.classList.remove("mobile-menu-selected");
    selectedMobileNav?.querySelector(".store-trigger")?.setAttribute(
      "aria-expanded",
      "false",
    );
    selectedMobileNav?.querySelector(".store-menu")?.classList.remove("is-open");

    selectedMobileNav = item;
    selectedMobileNav?.classList.add("mobile-menu-selected");
    selectedMobileNav?.querySelector(".store-trigger")?.setAttribute(
      "aria-expanded",
      "true",
    );
    selectedMobileNav?.querySelector(".store-menu")?.classList.add("is-open");
    navWrap.classList.toggle("mobile-submenu-open", Boolean(item));
    if (menuBack) menuBack.hidden = !item;
  };

  const setMenuOpen = (isOpen) => {
    if (!isOpen) setMobileSubmenu(null);
    navWrap.classList.toggle("menu-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  menuBack?.addEventListener("click", () => {
    const trigger = selectedMobileNav?.querySelector(".store-trigger");
    setMobileSubmenu(null);
    trigger?.focus();
  });

  navLinks.addEventListener("click", (event) => {
    if (tabletNavigation.matches && event.target instanceof Element) {
      const trigger = event.target.closest(".store-trigger");
      const item = trigger?.closest(".nav-store");
      if (item) {
        event.preventDefault();
        setMobileSubmenu(item);
        return;
      }
    }

    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      if (selectedMobileNav) {
        const trigger = selectedMobileNav.querySelector(".store-trigger");
        setMobileSubmenu(null);
        trigger?.focus();
      } else {
        setMenuOpen(false);
        menuToggle.focus();
      }
    }
  });

  tabletNavigation.addEventListener("change", (event) => {
    if (!event.matches) setMobileSubmenu(null);
  });
}

if (navWrap && storeItem && storeTrigger) {
  const setStoreMenuOpen = (isOpen) => {
    navWrap.classList.toggle("store-menu-open", isOpen);
    document.body.classList.toggle("store-menu-open", isOpen);
    storeTrigger.setAttribute("aria-expanded", String(isOpen));
  };

  storeItem.addEventListener("pointerenter", () => {
    if (window.matchMedia("(min-width: 1025px)").matches) {
      setStoreMenuOpen(true);
    }
  });

  navWrap.addEventListener("pointerleave", () => setStoreMenuOpen(false));

  navWrap.addEventListener("focusin", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest(".nav-store") &&
      window.matchMedia("(min-width: 1025px)").matches
    ) {
      setStoreMenuOpen(true);
    }
  });

  navWrap.addEventListener("focusout", (event) => {
    if (!(event.relatedTarget instanceof Node) || !navWrap.contains(event.relatedTarget)) {
      setStoreMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navWrap.classList.contains("store-menu-open")) {
      setStoreMenuOpen(false);
      storeTrigger.focus();
    }
  });
}

const setFooterDisclosure = (isMobile) => {
  footerCategories.forEach((category) => {
    category.open = !isMobile;
  });
};

setFooterDisclosure(mobileFooter.matches);
mobileFooter.addEventListener("change", (event) => {
  setFooterDisclosure(event.matches);
});

const giftVideo = document.querySelector(".gift-video");
const giftVideoSource = giftVideo?.querySelector("source");
const giftVideoToggle = document.querySelector(".gift-video-toggle");
const giftVideoToggleIcon = giftVideoToggle?.querySelector(
  ".gift-video-toggle-icon",
);

if (giftVideo && giftVideoSource && giftVideoToggle && giftVideoToggleIcon) {
  const desktopGiftVideoSources = [
    "large_2x (1).mp4",
    "large_2x (2).mp4",
    "large_2x.mp4",
    "largetall_2x.mp4",
  ];
  const tabletGiftVideoSources = [
    "medium_2x (1).mp4",
    "medium_2x (2).mp4",
    "medium_2x (3).mp4",
    "medium_2x.mp4",
  ];
  const tabletScreen = window.matchMedia(
    "(min-width: 701px) and (max-width: 900px)",
  );
  const lastGiftVideoKey = "lastGiftVideo";
  let shouldPlayGiftVideo = true;

  const updateGiftVideoToggle = () => {
    const isPaused = giftVideo.paused;
    giftVideoToggle.setAttribute(
      "aria-label",
      isPaused ? "Play gift video" : "Pause gift video",
    );
    giftVideoToggle.setAttribute("aria-pressed", String(isPaused));
    giftVideoToggleIcon.classList.toggle("is-paused", isPaused);
  };

  let previousSource = null;
  try {
    previousSource = window.localStorage.getItem(lastGiftVideoKey);
  } catch (error) {
    console.error("Unable to read the previously played gift video.", error);
  }

  const setGiftVideoSource = (isTablet) => {
    const sources = isTablet ? tabletGiftVideoSources : desktopGiftVideoSources;
    const availableSources = sources.filter((source) => source !== previousSource);
    const source =
      availableSources[Math.floor(Math.random() * availableSources.length)];

    previousSource = source;
    giftVideoSource.setAttribute("src", source);
    try {
      window.localStorage.setItem(lastGiftVideoKey, source);
    } catch (error) {
      console.error("Unable to save the selected gift video.", error);
    }

    giftVideo.load();
    if (shouldPlayGiftVideo) {
      giftVideo.play().then(updateGiftVideoToggle).catch((error) => {
        updateGiftVideoToggle();
        console.error("Unable to play gift video.", error);
      });
    } else {
      updateGiftVideoToggle();
    }
  };

  setGiftVideoSource(tabletScreen.matches);
  tabletScreen.addEventListener("change", (event) => {
    setGiftVideoSource(event.matches);
  });

  giftVideoToggle.addEventListener("click", () => {
    if (giftVideo.paused) {
      shouldPlayGiftVideo = true;
      giftVideo.play().then(updateGiftVideoToggle).catch((error) => {
        updateGiftVideoToggle();
        console.error("Unable to play gift video.", error);
      });
    } else {
      shouldPlayGiftVideo = false;
      giftVideo.pause();
      updateGiftVideoToggle();
    }
  });

  giftVideo.addEventListener("play", updateGiftVideoToggle);
  giftVideo.addEventListener("pause", updateGiftVideoToggle);
  updateGiftVideoToggle();
}

const carousel = document.querySelector(".tv-carousel");

if (carousel) {
  const windowElement = carousel.querySelector(".tv-carousel-window");
  const track = carousel.querySelector(".tv-carousel-track");
  const originalSlides = Array.from(carousel.querySelectorAll(".tv-slide"));
  const dots = Array.from(carousel.querySelectorAll(".tv-dot"));
  const autoplayToggle = carousel.querySelector(".tv-autoplay-toggle");
  const pauseIcon = carousel.querySelector(".tv-pause-icon");

  if (windowElement && track && originalSlides.length && dots.length && autoplayToggle && pauseIcon) {
    const firstClone = originalSlides[0].cloneNode(true);
    const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);
    firstClone.classList.add("tv-slide-clone");
    lastClone.classList.add("tv-slide-clone");
    firstClone.setAttribute("aria-hidden", "true");
    lastClone.setAttribute("aria-hidden", "true");

    track.insertBefore(lastClone, track.firstChild);
    track.appendChild(firstClone);

    const slides = [lastClone, ...originalSlides, firstClone];
    const slideCount = originalSlides.length;
    let activeIndex = 0;
    let autoplayTimer;
    let isWrappingRight = false;
    let isWrappingLeft = false;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isPlaying = !reducedMotion;

    const positionTrack = (trackIndex) => {
      const slide = slides[trackIndex];
      const trackLeft = track.getBoundingClientRect().left;
      const slideRect = slide.getBoundingClientRect();
      const slideCenter = slideRect.left - trackLeft + slideRect.width / 2;
      const offset = windowElement.clientWidth / 2 - slideCenter;

      track.style.transform = `translate3d(${offset}px, 0, 0)`;
    };

    const showSlide = (index) => {
      let trackIndex;

      if (index >= slideCount) {
        activeIndex = 0;
        trackIndex = slideCount + 1;
        isWrappingRight = true;
      } else if (index < 0) {
        activeIndex = slideCount - 1;
        trackIndex = 0;
        isWrappingRight = false;
        isWrappingLeft = true;
      } else {
        activeIndex = index;
        trackIndex = index + 1;
        isWrappingRight = false;
        isWrappingLeft = false;
      }

      positionTrack(trackIndex);

      dots.forEach((dot, dotIndex) => {
        if (dotIndex === activeIndex) {
          dot.classList.add("active");
          dot.setAttribute("aria-current", "true");
        } else {
          dot.classList.remove("active");
          dot.removeAttribute("aria-current");
        }
      });
    };

    track.addEventListener("transitionend", (event) => {
      if (event.propertyName !== "transform") return;

      if (isWrappingRight) {
        track.style.transition = "none";
        positionTrack(1);
        void track.offsetWidth;
        track.style.transition = "";
        isWrappingRight = false;
      } else if (isWrappingLeft) {
        track.style.transition = "none";
        positionTrack(slideCount);
        void track.offsetWidth;
        track.style.transition = "";
        isWrappingLeft = false;
      }
    });

    const updateAutoplay = () => {
      window.clearInterval(autoplayTimer);
      autoplayToggle.setAttribute("aria-pressed", String(!isPlaying));
      autoplayToggle.setAttribute(
        "aria-label",
        isPlaying ? "Pause carousel" : "Play carousel",
      );
      pauseIcon.classList.toggle("is-paused", !isPlaying);

      if (isPlaying) {
        autoplayTimer = window.setInterval(() => {
          showSlide(activeIndex + 1);
        }, 5000);
      }
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        if (isPlaying) updateAutoplay();
      });
    });

    autoplayToggle.addEventListener("click", () => {
      isPlaying = !isPlaying;
      updateAutoplay();
    });

    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => showSlide(activeIndex), 50);
    });

    window.requestAnimationFrame(() => showSlide(activeIndex));
    window.addEventListener("load", () => showSlide(activeIndex), { once: true });
    updateAutoplay();
  }
}