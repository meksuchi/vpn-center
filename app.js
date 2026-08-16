let db = loadVpnDb();
let activeNetworkKey = null;
let modalInstance = null;
let lastFocusedElement = null;

const $ = (selector) => document.querySelector(selector);
const networkGrid = $("#networkGrid");
const summaryList = $("#summaryList");
const clientGroups = $("#clientGroups");
const modalEl = $("#networkModal");
const modalTitle = $("#modalTitle");
const modalSubtitle = $("#modalSubtitle");
const modalBadge = $("#modalBadge");
const modalNetworkIcon = $("#modalNetworkIcon");
const modalAccent = $("#modalAccent");
const packageContent = $("#packageContent");
const vpnConfig = $("#vpnConfig");
const copyButton = $("#copyButton");
const copyAllButton = $("#copyAllButton");
const copyAllButtonMobile = $("#copyAllButtonMobile");
const closeModalButton = $("#closeModalButton");
const themeToggles = [...document.querySelectorAll("[data-theme-toggle]")];
const themeColorMeta = document.querySelector("#themeColorMeta");

const expiryStatusText = $("#expiryStatusText");
const expiryDateText = $("#expiryDateText");
const countdownDays = $("#countdownDays");
const countdownHours = $("#countdownHours");
const countdownMinutes = $("#countdownMinutes");
const countdownSeconds = $("#countdownSeconds");
const modalExpiryText = $("#modalExpiryText");
const modalExpiryDate = $("#modalExpiryDate");


const THEME_KEY = "vpn_center_theme";

function getPreferredTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("theme-dark", isDark);
  document.body.classList.toggle("theme-light", !isDark);
  document.documentElement.setAttribute("data-theme", theme);
  if (themeColorMeta) themeColorMeta.setAttribute("content", isDark ? "#08111f" : "#f8fbff");

  themeToggles.forEach(btn => {
    const icon = btn.querySelector("i");
    const text = btn.querySelector("span");
    if (icon) icon.className = `bx ${isDark ? "bx-sun" : "bx-moon"}`;
    if (text) text.textContent = isDark ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("title", isDark ? "เปลี่ยนเป็นโหมดสว่าง" : "เปลี่ยนเป็นโหมดเข้ม");
  });
}

function initTheme() {
  applyTheme(getPreferredTheme());
  themeToggles.forEach(btn => {
    btn.addEventListener("click", () => {
      const next = document.body.classList.contains("theme-dark") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  });
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatExpiryDate(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return "-";

  return new Intl.DateTimeFormat("th-TH-u-ca-gregory-nu-latn", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Bangkok"
  }).format(date);
}

function getExpiryDate() {
  const value = db.meta?.expiryAt || "2027-01-06T22:56:32+07:00";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? new Date("2027-01-06T22:56:32+07:00")
    : date;
}

function updateExpiryCountdown() {
  const expiry = getExpiryDate();
  const diff = expiry.getTime() - Date.now();
  const expired = diff <= 0;
  const remaining = Math.max(0, diff);

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (countdownDays) countdownDays.textContent = String(days).padStart(3, "0");
  if (countdownHours) countdownHours.textContent = String(hours).padStart(2, "0");
  if (countdownMinutes) countdownMinutes.textContent = String(minutes).padStart(2, "0");
  if (countdownSeconds) countdownSeconds.textContent = String(seconds).padStart(2, "0");

  const formattedDate = formatExpiryDate(expiry);

  if (expiryDateText) {
    expiryDateText.textContent = `หมดอายุ ${formattedDate}`;
    expiryDateText.setAttribute("datetime", db.meta?.expiryAt || "2027-01-06T22:56:32+07:00");
  }

  if (expiryStatusText) {
    expiryStatusText.textContent = expired ? "หมดอายุแล้ว" : "ยังใช้งานได้";
  }

  if (modalExpiryText) {
    modalExpiryText.textContent = expired
      ? "โค้ดหมดอายุแล้ว"
      : `${days} วัน ${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  if (modalExpiryDate) {
    modalExpiryDate.textContent = `หมดอายุ ${formattedDate}`;
  }

  document.body.classList.toggle("code-expired", expired);
}

function renderSite() {
  $("#siteTitle").textContent = db.meta.siteTitle || "VPN CENTER";
  $("#siteSubtitle").textContent = db.meta.siteSubtitle || "Network Config";
  renderNetworks();
  renderClients();
  updateExpiryCountdown();
  initRevealAnimations();
  initTiltCards();
}

function renderNetworks() {
  const entries = Object.values(db.networks);

  summaryList.innerHTML = entries.map(n => `
    <div>
      <i style="background:${esc(n.color)}"></i>
      <b>${esc(n.name)}</b>
      <small>พร้อมใช้งาน</small>
    </div>
  `).join("");

  networkGrid.innerHTML = entries.map((n, index) => `
    <button class="network-card reveal tilt-card" type="button"
            data-network="${esc(n.key)}"
            style="--brand:${esc(n.color)};--soft:${esc(n.soft)}">
      <span class="network-top">
        <span class="network-logo"><i class="bx ${esc(n.icon)}"></i></span>
        <span class="status-pill">พร้อมใช้งาน</span>
      </span>
      <span class="network-main">
        <small>เครือข่าย ${String(index + 1)}</small>
        <strong>${esc(n.name)}</strong>
        <span>${esc(n.subtitle)}</span>
        <em class="network-expiry">หมดอายุ ${esc((db.meta?.expiryAt || "2027-01-06 22:56:32").replace("T"," ").replace("+07:00",""))}</em>
      </span>
      <span class="network-footer">
        <span>ดูรายละเอียด</span>
        <i class="bx bx-chevron-right"></i>
      </span>
    </button>
  `).join("");

  networkGrid.querySelectorAll("[data-network]").forEach(btn => {
    btn.addEventListener("click", () => openNetwork(btn.dataset.network));
  });
}

function renderClients() {
  const platforms = ["Windows", "iOS", "Android"];
  const labels = {
    Windows: "สำหรับคอมพิวเตอร์ Windows",
    iOS: "สำหรับ iPhone และ iPad (iOS)",
    Android: "สำหรับโทรศัพท์และแท็บเล็ต Android"
  };

  clientGroups.innerHTML = platforms.map(platform => {
    const list = db.clients.filter(c => c.platform === platform);
    if (!list.length) return "";

    return `
      <article class="client-group reveal">
        <div class="client-group-head">
          <span class="platform-icon"><i class="bx ${esc(list[0].platformIcon)}"></i></span>
          <div>
            <h3>${esc(platform)}</h3>
            <p>${esc(labels[platform])}</p>
          </div>
        </div>
        <div class="client-list">
          ${list.map(client => `
            <a class="client-card" href="${esc(client.url)}" target="_blank" rel="noopener noreferrer">
              <span class="client-card-icon"><i class="bx ${esc(client.appIcon)}"></i></span>
              <span>
                <strong>${esc(client.shortName || client.name)}</strong>
                <small>${esc(client.description)}</small>
              </span>
            </a>
          `).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function getModal() {
  if (modalInstance) return modalInstance;
  modalInstance = new Modal(modalEl, {
    placement: window.innerWidth <= 640 ? "bottom-center" : "center",
    backdrop: "dynamic",
    backdropClasses: "bg-slate-950/30 backdrop-blur-xl fixed inset-0 z-40",
    closable: true
  });
  return modalInstance;
}

function copyCodeButton(code) {
  if (!code) return "";
  return `
    <div class="plan-action">
      <code>${esc(code)}</code>
      <button type="button" class="mini-copy-btn" data-copy-code="${esc(code)}" aria-label="คัดลอกรหัส ${esc(code)}">
        <i class="bx bx-copy"></i> คัดลอก
      </button>
    </div>
  `;
}

function stepCard(number, title, bodyHtml, tone = "") {
  return `
    <section class="step-card ${tone ? `step-card--${tone}` : ""}">
      <div class="step-number">Step ${number}</div>
      <div class="step-content">
        <h3>${esc(title)}</h3>
        ${bodyHtml}
      </div>
    </section>
  `;
}

function renderAisSteps(n) {
  const plans = n.plans || [];
  const basePlan = plans[0];
  const aisPlayPlans = plans.slice(1);

  let html = "";

  html += stepCard(
    1,
    basePlan?.title || "สมัครโปรเสริม",
    `
      <p>${esc(basePlan?.price || "")}</p>
      ${copyCodeButton(basePlan?.code || "")}
      ${basePlan?.note ? `<div class="notice-box">${esc(basePlan.note)}</div>` : ""}
    `,
    "ais"
  );

  html += stepCard(
    2,
    "เลือกสมัคร AISPLAY 1 รายการ",
    `
      <p>เลือกตามระยะเวลาที่ต้องการใช้งาน</p>
      <div class="plan-list">
        ${aisPlayPlans.map(plan => `
          <div class="plan-item">
            <div>
              <strong>${esc(plan.title)}</strong>
              <small>${esc(plan.price)}</small>
              ${plan.note ? `<div class="notice-box">${esc(plan.note)}</div>` : ""}
            </div>
            ${copyCodeButton(plan.code)}
          </div>
        `).join("")}
      </div>
    `,
    "ais"
  );

  html += stepCard(
    3,
    "ตรวจสอบอินเทอร์เน็ตของซิม",
    `<p>${esc(n.guideSteps?.[2] || "ตรวจสอบว่าอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ")}</p>`,
    "neutral"
  );

  html += stepCard(
    4,
    "คัดลอกโค้ดเชื่อมต่อ VPN",
    `<p>${esc(n.guideSteps?.[3] || "คัดลอกโค้ดด้านล่าง แล้วนำเข้าแอปที่รองรับบนอุปกรณ์ของคุณ")}</p>`,
    "neutral"
  );

  return html;
}

function renderTrueSteps(n) {
  const plan = n.plans?.[0];
  let html = "";

  html += stepCard(
    1,
    "เลือกวิธีสมัคร",
    `<p>สมัครได้ด้วยรหัสโทรออก หรือใช้เว็บไซต์ TrueMoney Topping ตามขั้นตอนด้านล่าง</p>`,
    "true"
  );

  if (plan) {
    html += stepCard(
      2,
      plan.title || "สมัครด้วยรหัสโทรออก",
      `
        <p>${esc(plan.price || "")}</p>
        ${copyCodeButton(plan.code || "")}
        ${plan.note ? `<div class="notice-box">${esc(plan.note)}</div>` : ""}
      `,
      "true"
    );
  }

  if (n.steps?.length) {
    html += `
      <section class="step-card step-card--true">
        <div class="step-number">วิธีสมัครผ่านเว็บไซต์</div>
        <div class="step-content">
          <h3>TrueMoney Topping</h3>
          <div class="web-step-list">
            ${n.steps.map((step, index) => `
              <div class="web-step">
                <span class="web-step-number">Step ${index + 1}</span>
                <div>
                  <p>${esc(step)}</p>
                  ${index === 1 && n.toppingUrl ? `
                    <a class="external-link" href="${esc(n.toppingUrl)}" target="_blank" rel="noopener noreferrer">
                      เปิดเว็บไซต์ <i class="bx bx-link-external"></i>
                    </a>
                  ` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  html += stepCard(
    3,
    "ตรวจสอบแพ็กเกจและอินเทอร์เน็ต",
    `<p>${esc(n.guideSteps?.[2] || "ตรวจสอบว่าแพ็กเกจทำงานและอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ")}</p>`,
    "neutral"
  );

  html += stepCard(
    4,
    "คัดลอกโค้ดเชื่อมต่อ VPN",
    `<p>${esc(n.guideSteps?.[3] || "คัดลอกโค้ดด้านล่าง แล้วนำเข้าแอปที่รองรับบนอุปกรณ์ของคุณ")}</p>`,
    "neutral"
  );

  return html;
}

function renderDtacSteps(n) {
  const guides = n.guideSteps || [
    "ตรวจสอบว่าอินเทอร์เน็ตของซิมใช้งานได้ตามปกติ",
    "คัดลอกโค้ดเชื่อมต่อ VPN",
    "นำโค้ดเข้าแอปที่รองรับบนอุปกรณ์ของคุณ แล้วเชื่อมต่อ"
  ];

  return [
    stepCard(1, "ตรวจสอบอินเทอร์เน็ตของซิม", `<p>${esc(guides[0])}</p>`, "dtac"),
    stepCard(2, "คัดลอกโค้ดเชื่อมต่อ VPN", `<p>${esc(guides[1])}</p>`, "dtac"),
    stepCard(3, "นำเข้าแอปและเชื่อมต่อ", `<p>${esc(guides[2])}</p>`, "dtac")
  ].join("");
}

function detailHtml(n) {
  const intro = `
    <section class="package-section network-intro">
      <div class="package-heading-row">
        <div>
          <span class="package-kicker">วิธีใช้งาน ${esc(n.name)}</span>
          <h3>${esc(n.intro)}</h3>
        </div>
        <span class="package-badge" style="color:${esc(n.color)};background:${esc(n.soft)}">${esc(n.name)}</span>
      </div>
      <p>${esc(n.note)}</p>
    </section>
  `;

  if (n.key === "ais") return intro + renderAisSteps(n);
  if (n.key === "true") return intro + renderTrueSteps(n);
  return intro + renderDtacSteps(n);
}

function openNetwork(key) {
  const n = db.networks[key];
  if (!n) return;

  activeNetworkKey = key;
  modalTitle.textContent = n.name;
  modalSubtitle.textContent = n.subtitle;
  modalNetworkIcon.className = `bx ${n.icon}`;
  modalBadge.style.setProperty("--brand", n.color);
  modalBadge.style.setProperty("--soft", n.soft);
  modalAccent.style.background = `linear-gradient(90deg, ${n.color}, #60a5fa)`;
  copyButton.style.background = n.color;
  vpnConfig.value = n.config;
  packageContent.innerHTML = detailHtml(n);

  lastFocusedElement = document.activeElement;
  document.body.classList.add("modal-active");

  getModal().show();

  requestAnimationFrame(() => {
    modalEl.classList.add("is-open");
    closeModalButton.focus({ preventScroll: true });
  });
}

function closeNetwork() {
  modalEl.classList.remove("is-open");
  document.body.classList.remove("modal-active");

  setTimeout(() => {
    getModal().hide();

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus({ preventScroll: true });
    }
  }, 360);
}

async function copyText(text, title = "คัดลอกเรียบร้อย") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
  }

  Swal.fire({
    icon: "success",
    title,
    text: "บันทึกลงคลิปบอร์ดแล้ว",
    timer: 1350,
    timerProgressBar: true,
    showConfirmButton: false
  });
}

packageContent.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-copy-code]");
  if (!btn) return;
  copyText(btn.dataset.copyCode || "", "คัดลอกรหัสสมัครแล้ว");
});

copyButton.addEventListener("click", () => {
  const n = db.networks[activeNetworkKey];
  if (n) copyText(n.config, `คัดลอก ${n.name} เรียบร้อย`);
});

copyAllButton.addEventListener("click", () => {
  const text = Object.values(db.networks)
    .map(n => `${n.name}\n${n.config}`)
    .join("\n\n");
  copyText(text, "คัดลอกทั้ง 3 เครือข่ายแล้ว");
});

if (copyAllButtonMobile) {
  copyAllButtonMobile.addEventListener("click", () => {
    const text = Object.values(db.networks)
      .map(n => `${n.name}\n${n.config}`)
      .join("\n\n");
    copyText(text, "คัดลอกทั้ง 3 เครือข่ายแล้ว");
  });
}

closeModalButton.addEventListener("click", closeNetwork);

function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal:not(.is-visible)");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (!entry.isIntersecting) return;
      entry.target.style.transitionDelay = `${Math.min(i * 55, 220)}ms`;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .10, rootMargin: "0px 0px -4% 0px" });

  items.forEach(el => observer.observe(el));
}

function initTiltCards() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

  document.querySelectorAll(".tilt-card").forEach(card => {
    if (card.dataset.tiltReady) return;
    card.dataset.tiltReady = "1";

    card.addEventListener("pointermove", event => {
      const r = card.getBoundingClientRect();
      const px = (event.clientX - r.left) / r.width;
      const py = (event.clientY - r.top) / r.height;
      const ry = (px - .5) * 6;
      const rx = (.5 - py) * 5;

      card.style.setProperty("--mx", `${px * 100}%`);
      card.style.setProperty("--my", `${py * 100}%`);
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateY(0)";
    });
  });
}

function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const blobs = document.querySelectorAll("[data-parallax]");
  let tx = 0, ty = 0, cx = 0, cy = 0;

  addEventListener("pointermove", e => {
    tx = e.clientX / innerWidth - .5;
    ty = e.clientY / innerHeight - .5;
  }, { passive: true });

  function frame() {
    cx += (tx - cx) * .03;
    cy += (ty - cy) * .03;
    blobs.forEach(blob => {
      const p = Number(blob.dataset.parallax || .04);
      blob.style.translate = `${cx * 240 * p}px ${cy * 190 * p}px`;
    });
    requestAnimationFrame(frame);
  }
  frame();
}

addEventListener("storage", event => {
  if (event.key === VPN_DB_KEY) {
    db = loadVpnDb();
    renderSite();
  }
});

addEventListener("scroll", () => {
  $(".topbar").style.boxShadow = scrollY > 12 ? "0 10px 28px rgba(36,57,89,.07)" : "none";
}, { passive: true });

initTheme();
renderSite();
initParallax();


/* Premium modal interactions */
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modalEl.classList.contains("is-open")) {
    closeNetwork();
  }
});

function initPremiumButtonMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const coarse = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  document.addEventListener("pointerdown", (event) => {
    const button = event.target.closest(".copy-button, .copy-all-button, .mini-copy-btn");
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "button-ripple";
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.appendChild(ripple);
    setTimeout(() => ripple.remove(), 720);
  });

  if (coarse) return;

  document.querySelectorAll(".copy-button, .copy-all-button").forEach((button) => {
    if (button.dataset.magneticReady) return;
    button.dataset.magneticReady = "1";

    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.translate = `${x * 0.025}px ${y * 0.045}px`;
    });

    button.addEventListener("pointerleave", () => {
      button.style.translate = "";
    });
  });
}

function initModalSpotlight() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

  const panel = document.querySelector(".modal-panel");
  if (!panel || panel.dataset.spotlightReady) return;
  panel.dataset.spotlightReady = "1";

  panel.addEventListener("pointermove", (event) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    panel.style.setProperty("--modal-x", `${x}%`);
    panel.style.setProperty("--modal-y", `${y}%`);
  });
}

initPremiumButtonMotion();
initModalSpotlight();

setInterval(updateExpiryCountdown, 1000);

