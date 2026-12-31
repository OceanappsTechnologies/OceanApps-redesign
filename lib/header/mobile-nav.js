(function () {
  "use strict";

  var iconPaths = {
    home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    products: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 10h18M8 5V3m8 2V3"/>',
    services: '<circle cx="12" cy="12" r="3"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    edu: '<path d="m2 10 10-5 10 5-10 5zM6 12v5c3 2 9 2 12 0v-5m4-2v6"/>',
    skill: '<path d="M4 19V5m0 14h16M8 15l3-4 3 2 5-6"/>',
    lms: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 1 4 17.5zM4 5h16M8 9h8m-8 4h8"/>',
    enterprise: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-5h4v5"/>',
    vision: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/>',
    tracking: '<path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M8 12h8"/>',
    hardware: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4m-6 12v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    careers: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 6h18m-11-1v2h4v-2"/>',
    login: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0m-1-9 3 3-3 3m3-3h-8"/>',
    demo: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 9h18m-13 4h3m-3 4h7"/>'
  };

  function icon(name) {
    var element = document.createElement("span");
    element.className = "oa-mobile-link-icon";
    element.setAttribute("aria-hidden", "true");
    element.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + iconPaths[name] + "</svg>";
    return element;
  }

  function addLink(container, label, href, iconName, extraClass) {
    var link = document.createElement("a");
    link.href = href;
    link.className = "oa-mobile-nav-link" + (extraClass ? " " + extraClass : "");
    link.appendChild(icon(iconName));
    var text = document.createElement("span");
    text.textContent = label;
    link.appendChild(text);
    container.appendChild(link);
    return link;
  }

  function addGroup(container, label, iconName, items) {
    var group = document.createElement("details");
    group.className = "oa-mobile-nav-group";
    var summary = document.createElement("summary");
    summary.appendChild(icon(iconName));
    var text = document.createElement("span");
    text.textContent = label;
    summary.appendChild(text);
    group.appendChild(summary);

    var subLinks = document.createElement("div");
    subLinks.className = "oa-mobile-sub-links";
    items.forEach(function (item) {
      addLink(subLinks, item.label, item.href, item.icon);
    });
    group.appendChild(subLinks);
    container.appendChild(group);
  }

  function initMobileHeader(header, allowWithoutPrimary) {
    if (!header || header.querySelector(".oa-mobile-menu-button")) return;
    header.classList.add("oa-mobile-header");
    var primaryNav = header.querySelector('nav[aria-label="Primary"]');
    if (!primaryNav && !allowWithoutPrimary) return;

    var menuButton = document.createElement("button");
    menuButton.className = "oa-mobile-menu-button";
    menuButton.type = "button";
    menuButton.setAttribute("aria-label", "Open navigation menu");
    menuButton.setAttribute("aria-controls", "oa-mobile-drawer");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';

    var drawer = document.createElement("aside");
    drawer.className = "oa-mobile-drawer";
    drawer.id = "oa-mobile-drawer";
    drawer.setAttribute("aria-label", "Mobile navigation");
    drawer.setAttribute("aria-hidden", "true");

    var drawerHeader = document.createElement("div");
    drawerHeader.className = "oa-mobile-drawer-header";
    drawerHeader.innerHTML = '<p class="oa-mobile-drawer-title">Explore</p><button class="oa-mobile-close-button" type="button" aria-label="Close navigation menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg></button>';

    var links = document.createElement("nav");
    links.className = "oa-mobile-drawer-links";
    links.setAttribute("aria-label", "Mobile primary");
    addLink(links, "Home", "http://localhost:8000/index.html", "home");
    addGroup(links, "Products", "products", [
      { label: "Edu ERP", href: "http://localhost:8000/products/Edu-ERP.html", icon: "edu" },
      { label: "SkillUp", href: "http://localhost:8000/products/SkillUp.html", icon: "skill" },
      { label: "LMS", href: "http://localhost:8000/products/LMS.html", icon: "lms" }
    ]);
    addGroup(links, "Services", "services", [
      { label: "Enterprise Software", href: "http://localhost:8000/Services/industry-erp.html", icon: "enterprise" },
      { label: "Machine Vision", href: "http://localhost:8000/Services/Machine-Vision.html", icon: "vision" },
      { label: "Industrial Tracking", href: "http://localhost:8000/Services/Industrial-Tracking.html", icon: "tracking" },
      { label: "Custom Hardware & IoT", href: "http://localhost:8000/Services/Custom-Hardware.html", icon: "hardware" }
    ]);
    addLink(links, "Careers", "http://localhost:8000/careers/careers.html", "careers");
    addLink(links, "Login", "http://localhost:8000/login.html", "login");
    addLink(links, "Request Demo", "http://localhost:8000/Pages/Contact.html", "demo", "oa-mobile-demo-link");
    drawer.appendChild(drawerHeader);
    drawer.appendChild(links);

    var backdrop = document.createElement("div");
    backdrop.className = "oa-mobile-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
    document.body.appendChild(drawer);

    var headerInner = header.querySelector(":scope > div");
    var actions = headerInner && headerInner.lastElementChild;
    if (actions && actions !== primaryNav) {
      actions.classList.add("oa-mobile-header-actions");
      actions.querySelectorAll("a, button").forEach(function (action) {
        var label = action.textContent.trim().replace(/\s+/g, " ").toLowerCase();
        if (label === "login" || label === "request demo" || label === "request a demo") {
          action.classList.add("oa-mobile-hide-in-header");
        }
      });
    }
    if (actions && actions !== primaryNav && actions.contains(primaryNav) === false) {
      actions.insertBefore(menuButton, actions.firstChild);
    } else if (primaryNav) {
      headerInner.insertBefore(menuButton, primaryNav);
    } else if (headerInner) {
      headerInner.appendChild(menuButton);
    } else {
      header.appendChild(menuButton);
    }

    var closeButton = drawer.querySelector(".oa-mobile-close-button");
    function setOpen(open) {
      document.documentElement.classList.toggle("oa-mobile-menu-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      drawer.setAttribute("aria-hidden", String(!open));
      if (open) closeButton.focus();
      else menuButton.focus();
    }

    menuButton.addEventListener("click", function () {
      setOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });
    closeButton.addEventListener("click", function () { setOpen(false); });
    backdrop.addEventListener("click", function () { setOpen(false); });
    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.documentElement.classList.contains("oa-mobile-menu-open")) setOpen(false);
    });
  }

  function init() {
    var loginPage = /(?:^|\/)login\.html$/i.test(window.location.pathname);
    var firstHeader = document.querySelector("header");
    document.querySelectorAll("header").forEach(function (header) {
      var isLoginHeader = loginPage && header === firstHeader;
      initMobileHeader(header, isLoginHeader);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
