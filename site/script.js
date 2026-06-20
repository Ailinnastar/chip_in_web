const products = [
  {
    name: "照明・音響・映像機器",
    type: "Lighting, Sound, Video and Stage Equipment",
    summary: "照明・音響・映像機器の輸出入および販売に対応します。舞台、ライブ、施設、映像現場に合わせて構成を相談できます。",
    tags: ["Lighting", "Sound", "Video"],
    specs: [
      ["取扱範囲", "照明機器、音響機器、映像機器"],
      ["対応業務", "輸出入、販売、構成相談"],
      ["関連対応", "施工、保守、コンサルティング"],
      ["相談内容", "用途、設置環境、運用条件"],
    ],
  },
  {
    name: "舞台設備",
    type: "Stage Equipment",
    summary: "舞台設備の開発、加工、組立て、施工、保守業務と、これらに関する相談に対応します。",
    tags: ["Stage", "Installation", "Maintenance"],
    specs: [
      ["取扱範囲", "舞台設備、設備関連機器"],
      ["対応業務", "開発、加工、組立て、施工"],
      ["保守対応", "点検、保守、改善相談"],
      ["相談内容", "設置環境、運用、安全条件"],
    ],
  },
  {
    name: "関連製品・部品・工具",
    type: "Parts / Tools",
    summary: "照明・音響・映像機器、舞台設備に関わる関連製品、部品、工具の販売代理に対応します。",
    tags: ["Parts", "Tools", "Agency"],
    specs: [
      ["取扱範囲", "関連製品、部品、工具"],
      ["対応業務", "販売代理、調達、取引支援"],
      ["関連対応", "メーカー確認、仕様確認"],
      ["相談内容", "型番、用途、互換性"],
    ],
  },
  {
    name: "ゴルフ用品・スポーツ用品",
    type: "Sports Goods",
    summary: "ゴルフ用品および関連スポーツ用品の輸出入、販売、仲介に対応します。",
    tags: ["Golf", "Sports", "Trading"],
    specs: [
      ["取扱範囲", "ゴルフ用品、関連スポーツ用品"],
      ["対応業務", "輸出入、販売、仲介"],
      ["関連対応", "調達、取引支援"],
      ["相談内容", "商品カテゴリ、数量、取引条件"],
    ],
  },
  {
    name: "生活雑貨・日用品・家庭用品",
    type: "Lifestyle Goods",
    summary: "生活雑貨、日用品、家庭用品の輸出入、販売、仲介に対応します。",
    tags: ["Lifestyle", "Daily Goods", "Trading"],
    specs: [
      ["取扱範囲", "生活雑貨、日用品、家庭用品"],
      ["対応業務", "輸出入、販売、仲介"],
      ["関連対応", "調達、流通、取引支援"],
      ["相談内容", "商品分野、数量、納期"],
    ],
  },
  {
    name: "翻訳・通訳・取引支援",
    type: "Business Support",
    summary: "翻訳、通訳、海外展示会・見本市・メーカー工場視察の企画、引率、取引支援に対応します。",
    tags: ["Translation", "Exhibition", "Factory Visit"],
    specs: [
      ["取扱範囲", "翻訳、通訳、視察企画"],
      ["対応業務", "展示会、見本市、工場視察"],
      ["関連対応", "引率、取引支援、相談業務"],
      ["相談内容", "訪問先、目的、商談条件"],
    ],
  },
  {
    name: "留学生支援",
    type: "Student Support",
    summary: "留学生に対する学習支援、生活支援、進学・就職に関するコンサルティングに対応します。",
    tags: ["Education", "Life Support", "Consulting"],
    specs: [
      ["取扱範囲", "学習支援、生活支援"],
      ["対応業務", "進学相談、就職相談"],
      ["関連対応", "留学生向けコンサルティング"],
      ["相談内容", "学習、生活、進路、就職"],
    ],
  },
  {
    name: "不動産賃貸・管理",
    type: "Property Management",
    summary: "自社所有不動産の賃貸および管理に対応します。",
    tags: ["Property", "Leasing", "Management"],
    specs: [
      ["取扱範囲", "自社所有不動産"],
      ["対応業務", "賃貸、管理"],
      ["関連対応", "運用、管理相談"],
      ["相談内容", "物件利用、管理条件"],
    ],
  },
];

const state = {
  selected: 0,
  view: "grid",
};

const grid = document.querySelector("#productGrid");
const rail = document.querySelector("#productRail");
const detail = document.querySelector("#productDetail");
const productCount = document.querySelector("#productCount");
const viewButtons = document.querySelectorAll("[data-view]");
const viewPanels = document.querySelectorAll("[data-panel]");
const form = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const contactChecks = document.querySelectorAll('input[name="service"]');

function tagMarkup(tags) {
  return tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
}

function renderGrid() {
  if (!grid) return;

  grid.innerHTML = products
    .map(
      (product, index) => `
        <button class="product-card" type="button" data-product="${index}">
          <span class="product-visual" aria-hidden="true"></span>
          <span class="product-meta">${tagMarkup(product.tags)}</span>
          <span>
            <h3>${product.name}</h3>
            <p>${product.summary}</p>
          </span>
        </button>
      `,
    )
    .join("");

  grid.querySelectorAll("[data-product]").forEach((button) => {
    button.addEventListener("click", () => {
      selectProduct(Number(button.dataset.product));
      setView("split");
      document.querySelector(".products").scrollIntoView({ block: "start" });
    });
  });
}

function renderRail() {
  if (!rail || !productCount) return;

  productCount.textContent = products.length.toString();
  rail.innerHTML = products
    .map(
      (product, index) => `
        <button class="rail-item ${index === state.selected ? "is-active" : ""}" type="button" data-product="${index}">
          <span class="rail-chip" aria-hidden="true"></span>
          <span>
            <strong>${product.name}</strong>
            <span>${product.type}</span>
          </span>
        </button>
      `,
    )
    .join("");

  rail.querySelectorAll("[data-product]").forEach((button) => {
    button.addEventListener("click", () => selectProduct(Number(button.dataset.product)));
  });
}

function renderDetail() {
  if (!detail) return;

  const product = products[state.selected];
  detail.innerHTML = `
    <div class="detail-hero">
      <span class="detail-visual" aria-hidden="true"></span>
      <div class="detail-copy">
        <span class="product-meta">${tagMarkup(product.tags)}</span>
        <h3>${product.name}</h3>
        <p>${product.summary}</p>
        <dl class="spec-table">
          ${product.specs
            .map(
              ([label, value]) => `
                <div>
                  <dt>${label}</dt>
                  <dd>${value}</dd>
                </div>
              `,
            )
            .join("")}
        </dl>
      </div>
    </div>
    <div class="detail-footer">
      <p>ご希望の仕様に合った特注品のご相談を承ります</p>
      <a class="button secondary" href="./contact.html">お問い合わせへ</a>
    </div>
  `;
}

function selectProduct(index) {
  state.selected = index;
  renderRail();
  renderDetail();
}

function setView(view) {
  state.view = view;
  viewButtons.forEach((button) => {
    const isActive = button.dataset.view === view;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  viewPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === view);
  });
}

viewButtons.forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

if (form && formStatus) {
  const selectedService = new URLSearchParams(window.location.search).get("service");
  if (selectedService) {
    contactChecks.forEach((checkbox) => {
      checkbox.checked = checkbox.value === selectedService;
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "お問い合わせ内容を確認しました。";
  });
}

if (grid && rail && detail) {
  renderGrid();
  renderRail();
  renderDetail();
  setView(document.querySelector(".products")?.dataset.defaultView || "grid");
}
