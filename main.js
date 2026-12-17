const nav = document.querySelector("#mainNav");
const indicator = document.querySelector("#indicator");
const sectionTitle = document.querySelector("#section-title");
const navLinks = [...document.querySelectorAll(".nav-link")];
const pageElements = [...document.querySelectorAll("[data-page]")];
const pages = new Map(pageElements.map((page) => [page.dataset.page, page]));
const routes = ["home", "projects", "about-me", "contact"];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const metaDescription = document.querySelector('meta[name="description"]');

const labels = {
  home: "Inicio",
  projects: "Proyectos",
  "about-me": "Sobre mí",
  contact: "Contacto",
};

const titles = {
  home: "Julian Castellanos | Desarrollador Unity y XR",
  projects: "Proyectos | Julian Castellanos",
  "about-me": "Sobre mí | Julian Castellanos",
  contact: "Contacto | Julian Castellanos",
};

const descriptions = {
  home: "Portafolio de Julian Castellanos, desarrollador de videojuegos y realidad extendida (VR, AR, MR) con Unity y C# en Bogotá.",
  projects:
    "Videojuegos de Julian Castellanos en game jams y prototipos (Don´t look behind you, Swappy and Switch, Dungeon Onslaught y más), además de proyectos web.",
  "about-me":
    "Perfil, experiencia y habilidades de Julian Castellanos, desarrollador Unity con experiencia en videojuegos, realidad extendida y desarrollo web.",
  contact:
    "Contacta a Julian Castellanos por GitHub, LinkedIn o correo electrónico.",
};

const tabButtons = [...document.querySelectorAll('[role="tab"]')];

// Nothing in the terminal scrolls: content that doesn't fit goes into
// carousels (cards) or paginators (lists and code listings).

function setupControls(root, onStep) {
  const controls = root.querySelector("[data-controls]");
  const ui = {
    controls,
    prev: controls.querySelector("[data-prev]"),
    next: controls.querySelector("[data-next]"),
    status: controls.querySelector("[data-status]"),
  };

  ui.prev.addEventListener("click", () => onStep(-1));
  ui.next.addEventListener("click", () => onStep(1));

  return ui;
}

function updateControls(ui, index, total) {
  ui.controls.hidden = total <= 1;
  ui.status.textContent = `${index + 1} / ${total}`;
  ui.prev.disabled = index === 0;
  ui.next.disabled = index >= total - 1;
}

// Horizontal card carousel: shows --per-view cards and moves one card at a time.
class Carousel {
  constructor(root) {
    this.root = root;
    this.viewport = root.querySelector("[data-viewport]");
    this.track = root.querySelector("[data-track]");
    this.slides = [...this.track.children];
    this.index = 0;
    this.count = 1;
    this.ui = setupControls(root, (step) => this.go(this.index + step));
    this.bindSwipe();

    // Focus can scroll an overflow:hidden box; keep the track in place.
    this.viewport.addEventListener("scroll", () => {
      this.viewport.scrollLeft = 0;
    });
  }

  perView() {
    const value = Number.parseInt(
      getComputedStyle(this.root).getPropertyValue("--per-view"),
      10,
    );

    return Math.max(1, Math.min(value || 1, this.slides.length));
  }

  layout() {
    if (!this.root.offsetParent) {
      return;
    }

    this.count = this.perView();
    this.root.style.setProperty("--visible", String(this.count));
    this.go(this.index);
  }

  go(index) {
    const positions = this.slides.length - this.count + 1;

    this.index = Math.max(0, Math.min(index, positions - 1));
    this.track.style.transform = `translateX(${-this.slides[this.index].offsetLeft}px)`;
    this.slides.forEach((slide, i) => {
      slide.inert = i < this.index || i >= this.index + this.count;
    });
    updateControls(this.ui, this.index, positions);
  }

  bindSwipe() {
    let startX = null;

    this.viewport.addEventListener("pointerdown", (event) => {
      startX = event.pointerType === "mouse" ? null : event.clientX;
    });
    this.viewport.addEventListener("pointerup", (event) => {
      if (startX === null) {
        return;
      }

      const distance = event.clientX - startX;

      startX = null;

      if (Math.abs(distance) > 40) {
        this.go(this.index + (distance < 0 ? 1 : -1));
      }
    });
    this.viewport.addEventListener("pointercancel", () => {
      startX = null;
    });
  }
}

// Splits a list into pages that fit the height left in the terminal.
class Paginator {
  constructor(root) {
    this.root = root;
    this.viewport = root.querySelector("[data-viewport]");
    this.selector = root.dataset.paginate;
    this.index = 0;
    this.items = [];
    this.pages = [];
    this.ui = setupControls(root, (step) => this.show(this.index + step));
  }

  visibleItems() {
    return [...this.viewport.querySelectorAll(this.selector)].filter(
      (item) => getComputedStyle(item.parentElement).display !== "none",
    );
  }

  bottomLimit() {
    const rect = this.viewport.getBoundingClientRect();
    const style = getComputedStyle(this.viewport);

    return (
      rect.bottom -
      Number.parseFloat(style.borderBottomWidth) -
      Number.parseFloat(style.paddingBottom)
    );
  }

  // Index after the last item that fits when the page starts at `start`.
  endOfPage(start) {
    this.items.forEach((item, i) => {
      item.hidden = i < start;
    });

    const limit = this.bottomLimit();
    let end = start;

    while (
      end < this.items.length &&
      this.items[end].getBoundingClientRect().bottom <= limit + 1
    ) {
      end += 1;
    }

    return Math.max(end, start + 1);
  }

  layout() {
    if (!this.root.offsetParent) {
      return;
    }

    this.items = this.visibleItems();
    this.pages = [];
    this.ui.controls.hidden = true;

    if (this.items.length === 0) {
      return;
    }

    if (this.endOfPage(0) >= this.items.length) {
      this.pages.push([0, this.items.length]);
    } else {
      this.ui.controls.hidden = false;

      for (let start = 0; start < this.items.length; ) {
        const end = this.endOfPage(start);

        this.pages.push([start, end]);
        start = end;
      }
    }

    this.show(this.index);
  }

  show(index) {
    this.index = Math.max(0, Math.min(index, this.pages.length - 1));

    const [start, end] = this.pages[this.index];

    this.items.forEach((item, i) => {
      item.hidden = i < start || i >= end;
    });
    // Keeps line numbers of code listings continuous across pages.
    this.items[0].parentElement.style.counterReset = `line ${start}`;
    updateControls(this.ui, this.index, this.pages.length);
  }
}

const carousels = [...document.querySelectorAll("[data-carousel]")].map(
  (root) => new Carousel(root),
);
const paginators = [...document.querySelectorAll("[data-paginate]")].map(
  (root) => new Paginator(root),
);
let layoutFrame = 0;

function runLayouts() {
  carousels.forEach((carousel) => carousel.layout());
  paginators.forEach((paginator) => paginator.layout());
}

// Lays out right away, then once more on the next frame in case styles or
// fonts were still settling.
function refreshLayouts() {
  runLayouts();
  window.cancelAnimationFrame(layoutFrame);
  layoutFrame = window.requestAnimationFrame(runLayouts);
}

let currentPage = null;

function routeFromHash() {
  const route = window.location.hash.slice(1);
  return pages.has(route) ? route : "home";
}

function resetPageScroll() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function updateIndicator() {
  const activeLink = navLinks.find(
    (link) => link.getAttribute("aria-current") === "page",
  );

  if (!activeLink) {
    return;
  }

  const navRect = nav.getBoundingClientRect();
  const linkRect = activeLink.getBoundingClientRect();

  indicator.style.left = `${linkRect.left - navRect.left - nav.clientLeft}px`;
  indicator.style.top = `${linkRect.top - navRect.top - nav.clientTop}px`;
  indicator.style.width = `${linkRect.width}px`;
  indicator.style.height = `${linkRect.height}px`;
  indicator.classList.add("is-ready");
}

function updateNavigation(route) {
  navLinks.forEach((link) => {
    if (link.dataset.target === route) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  window.requestAnimationFrame(updateIndicator);
}

function showPage(route, { animate = true, focus = true } = {}) {
  const nextPage = pages.get(route);

  if (!nextPage) {
    return;
  }

  const pageChanged = currentPage !== nextPage;

  pageElements.forEach((page) => {
    page.hidden = page !== nextPage;
    page.classList.remove("is-entering");
  });

  currentPage = nextPage;
  sectionTitle.textContent = labels[route];
  document.title = titles[route];

  if (metaDescription) {
    metaDescription.setAttribute("content", descriptions[route]);
  }

  updateNavigation(route);
  refreshLayouts();

  if (pageChanged) {
    resetPageScroll();
    window.requestAnimationFrame(resetPageScroll);
  }

  if (animate && pageChanged && !reducedMotion.matches) {
    nextPage.classList.add("is-entering");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        nextPage.classList.remove("is-entering");
      });
    });
  }

  if (focus && pageChanged) {
    window.requestAnimationFrame(() => {
      const heading = nextPage.querySelector("h1, h2");

      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  }
}

function cyclePage(step) {
  const currentRoute = routeFromHash();
  const currentIndex = routes.indexOf(currentRoute);
  const nextIndex = (currentIndex + step + routes.length) % routes.length;

  window.location.hash = routes[nextIndex];
}

function tabsOf(tab) {
  const list = tab.closest('[role="tablist"]');
  return tabButtons.filter((button) => button.closest('[role="tablist"]') === list);
}

function activateTab(tab, { focus = false } = {}) {
  tabsOf(tab).forEach((button) => {
    const isSelected = button === tab;
    const panel = document.getElementById(button.getAttribute("aria-controls"));

    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;

    if (panel) {
      panel.hidden = !isSelected;
    }
  });

  if (focus) {
    tab.focus();
  }

  refreshLayouts();
}

document.querySelector("#navPrev").addEventListener("click", () => {
  cyclePage(-1);
});

document.querySelector("#navNext").addEventListener("click", () => {
  cyclePage(1);
});

window.addEventListener("hashchange", () => {
  const route = routeFromHash();

  if (route !== window.location.hash.slice(1)) {
    window.history.replaceState(null, "", `#${route}`);
  }

  showPage(route);
});

window.addEventListener("resize", updateIndicator);
window.addEventListener("pageshow", resetPageScroll);

tabButtons.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateTab(tab);
  });

  tab.addEventListener("keydown", (event) => {
    const group = tabsOf(tab);
    const currentIndex = group.indexOf(tab);
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        nextIndex = (currentIndex + 1) % group.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        nextIndex = (currentIndex - 1 + group.length) % group.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = group.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    activateTab(group[nextIndex], { focus: true });
  });
});

document.querySelectorAll('[role="tablist"]').forEach((list) => {
  const group = tabButtons.filter((tab) => list.contains(tab));

  if (group.length > 0) {
    activateTab(
      group.find((tab) => tab.getAttribute("aria-selected") === "true") ??
        group[0],
    );
  }
});

const initialRoute = routeFromHash();

if (!window.location.hash || !pages.has(window.location.hash.slice(1))) {
  window.history.replaceState(null, "", `#${initialRoute}`);
}

showPage(initialRoute, { animate: false, focus: false });

if ("ResizeObserver" in window) {
  const navObserver = new ResizeObserver(() => {
    updateIndicator();
  });

  navObserver.observe(nav);
  navLinks.forEach((link) => navObserver.observe(link));
}

if (document.fonts) {
  document.fonts.ready.then(() => {
    window.requestAnimationFrame(updateIndicator);
    refreshLayouts();
  });
}

if ("ResizeObserver" in window) {
  const layoutObserver = new ResizeObserver(() => refreshLayouts());
  pageElements.forEach((page) => layoutObserver.observe(page));
} else {
  window.addEventListener("resize", refreshLayouts);
}