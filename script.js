const state = {
  pizzas: 2,
  size: 25,
  unit: "cm",
  method: "cold",
};

const sizeWeight = {
  25: 190,
  30: 274,
  40: 486,
};

const methodDetails = {
  quick: {
    label: "1–2 Saatlik Dinlendirme",
    water: "Ilık su",
  },
  same: {
    label: "Aynı Gün Hamuru",
    water: "Ilık oda sıcaklığında su",
  },
  cold: {
    label: "Soğuk Fermentasyon",
    water: "Musluktaki en soğuk su",
  },
};

const ingredientConfig = [
  { key: "bread", name: "Beyaz Un", percent: 81.82, per: "Toplam unun %81,82'si", hint: "Beyaz un yerine tam buğday unu da kullanılabilir. Makrolar Söke Geleneksel Un’a göre hesaplanmıştır." },
  { key: "gluten", name: "Vital Buğday Gluteni", percent: 18.18, per: "Toplam unun %18,18'i", hint: "Tellioğlu Vital Gluten'e göre hesaplanmıştır." },
  { key: "water", name: "Su", percent: 72.73, per: "Toplam una göre %72,73", hint: "2 küçük pizza için 160 g su." },
  { key: "salt", name: "Tuz", percent: 3, per: "Toplam unun %3'i" },
  { key: "yeast", name: "Instant maya", percent: 0.25, per: "Toplam unun %0,25'i" },
];

const instructionsByMethod = {
  quick: [
    "Tüm kuru malzemeleri birlikte eleyip iyice çırp.",
    "Su atarken 10–15 saniye boyunca en fazla ıslaklık elde et.",
    "Stand mikser kancasını en düşük hızda yaklaşık 5 dakika; elle 5–7 dakika; mutfak robotunda 1–2 dakika yoğur.",
    "Hamur toparlanıp yüzeyi pürüzsüz olana kadar karıştır; fazla yoğurma.",
    "Hamuru oda sıcaklığında 1–2 saat mayalandır.",
    "Hamuru eşit şekilde böl, yuvarla ve dibe sıkıca kapat.",
    "En az 30 dakika oda sıcaklığında dinlendirdikten sonra açıp fırına ver.",
  ],
  same: [
    "Tüm kuru malzemeleri birlikte eleyip iyice çırp.",
    "Muslukta en soğuk suyu 10–15 saniye içinde azar azar ekle.",
    "Stand mikserde en düşük hızda 5 dakika; elle 5–7 dakika; robotta 1–2 dakika yoğur.",
    "Hamur toparlanıp pürüzsüz olana kadar karıştır; fazla yoğurma.",
    "Hamuru oda sıcaklığında 1–1,5 saat mayalandır.",
    "Seçtiğin sayıda eşit top haline getir; ağzı sıkıca kapat ve havalı kaba koy.",
    "Pizza şeklini seçtiğin boyuta göre aç; fırını olabilecek en yüksek derecede önceden ısıt.",
  ],
  cold: [
    "Tüm kuru malzemeleri eleyip karıştır.",
    "Musluktaki en soğuk suyu 10–15 saniye boyunca, karıştırırken azar azar ekle.",
    "Stand mikser kancasını en düşük hızda yaklaşık 5 dakika; elle 5–7 dakika; mutfak robotunda 1–2 dakika yoğur.",
    "Hamur toparlanana ve yüzeyi düzgünleşene kadar karıştır; fazla yoğurma.",
    "Hamuru oda sıcaklığında 1–1,5 saat mayalandır; mümkünse 21°C civarında tut.",
    "Seçim 1: Hamuru pizza sayısına göre böl, pürüzsüz top yap ve alt kıvrımını sıkıca kapat. Havalı kaplarda 1–5 gün buzdolabında beklet.",
    "Seçim 2: Havayı nazikçe çıkarıp hamuru havalı kaba koy ve 1–5 gün buzdolabında beklet. Kullanımdan en az 5 saat önce bölüp top haline getir.",
    "Topları buzdolabından çıkarıp en az 4 saat oda sıcaklığında beklet.",
    "Hamuru seçtiğin boyuta aç ve fırını olabilecek en yüksek dereceye kadar önceden ısıt. Ev fırınları genelde 260–290°C arasındadır.",
  ],
};

const els = {
  pizzaCount: document.querySelector("#pizzaCount"),
  decrease: document.querySelector("#decreasePizzas"),
  increase: document.querySelector("#increasePizzas"),
  sizeOptions: document.querySelector("#sizeOptions"),
  unitToggle: document.querySelector("#unitToggle"),
  methodOptions: document.querySelector("#methodOptions"),
  selectedSizeLabel: document.querySelector("#selectedSizeLabel"),
  selectedUnitLabel: document.querySelector("#selectedUnitLabel"),
  summaryMethod: document.querySelector("#summaryMethod"),
  summaryWater: document.querySelector("#summaryWater"),
  doughWeight: document.querySelector("#doughWeight"),
  ringValue: document.querySelector("#ringValue"),
  weightRing: document.querySelector("#weightRing"),
  calories: document.querySelector("#calories"),
  protein: document.querySelector("#protein"),
  carbs: document.querySelector("#carbs"),
  fat: document.querySelector("#fat"),
  proteinPercent: document.querySelector("#proteinPercent"),
  ingredientList: document.querySelector("#ingredientList"),
  instructionList: document.querySelector("#instructionList"),
  themeToggle: document.querySelector("#themeToggle"),
  macroPizzaSize: document.querySelector("#macroPizzaSize"),
  macroPizzaLabel: document.querySelector("#macroPizzaLabel"),
  macroDoughWeight: document.querySelector("#macroDoughWeight"),
  mozzarellaRange: document.querySelector("#mozzarellaRange"),
  mozzarellaInput: document.querySelector("#mozzarellaInput"),
  oilRange: document.querySelector("#oilRange"),
  oilInput: document.querySelector("#oilInput"),
  totalCalories: document.querySelector("#totalCalories"),
  totalProtein: document.querySelector("#totalProtein"),
  totalCarbs: document.querySelector("#totalCarbs"),
  totalFat: document.querySelector("#totalFat"),
  sliceCountLabel: document.querySelector("#sliceCountLabel"),
  sliceCalories: document.querySelector("#sliceCalories"),
  sliceProtein: document.querySelector("#sliceProtein"),
  sliceCarbs: document.querySelector("#sliceCarbs"),
  sliceFat: document.querySelector("#sliceFat"),
  slicePizza: document.querySelector("#slicePizza"),
  calloutMacros: document.querySelector("#calloutMacros"),
};

function formatWeight(value) {
  if (value >= 10) return Math.round(value).toString();
  return value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "").replace(".", ",");
}

const mozzarellaSuggestions = {
  25: 60,
  30: 90,
  40: 160,
};

function setRangeFill(range) {
  const min = Number(range.min);
  const max = Number(range.max);
  const value = Number(range.value);
  const percent = ((value - min) / (max - min)) * 100;
  range.style.setProperty("--range-progress", `${percent}%`);
}

function updatePizzaMacros() {
  const sizeScale = (state.size / 25) ** 2;
  const doughCalories = (767 / 2) * sizeScale;
  const doughProtein = (53.04 / 2) * sizeScale;
  const doughCarbs = (137.24 / 2) * sizeScale;
  const doughFat = (4.92 / 2) * sizeScale;

  const mozzarella = Number(els.mozzarellaInput.value) || 0;
  const oliveOil = Number(els.oilInput.value) || 0;

  const mozzarellaCalories = mozzarella * 231 / 100;
  const mozzarellaProtein = mozzarella * 26 / 100;
  const mozzarellaCarbs = mozzarella * 4.7 / 100;
  const mozzarellaFat = mozzarella * 12 / 100;
  const oilCalories = oliveOil * 9;
  const oilFat = oliveOil;

  els.macroPizzaSize.textContent = state.unit === "cm"
    ? `${state.size} cm`
    : `${els.sizeOptions.querySelector(".active").dataset.inch} inch`;

  const activeSizeButton = els.sizeOptions.querySelector(".active");
  els.macroPizzaLabel.textContent = activeSizeButton.dataset.label;
  els.macroDoughWeight.textContent = `${sizeWeight[state.size]} g hamur`;

  els.totalCalories.textContent = Math.round(doughCalories + mozzarellaCalories + oilCalories);
  els.totalProtein.textContent = `${(doughProtein + mozzarellaProtein).toFixed(1)}g`;
  els.totalCarbs.textContent = `${(doughCarbs + mozzarellaCarbs).toFixed(1)}g`;
  els.totalFat.textContent = `${(doughFat + mozzarellaFat + oilFat).toFixed(2)}g`;

  const totalCalories = doughCalories + mozzarellaCalories + oilCalories;
  const totalProtein = doughProtein + mozzarellaProtein;
  const totalCarbs = doughCarbs + mozzarellaCarbs;
  const totalFat = doughFat + mozzarellaFat + oilFat;
  const sliceCounts = { 25: 4, 30: 6, 40: 8 };
  const sliceCount = sliceCounts[state.size];

  els.sliceCountLabel.textContent = `${sliceCount} dilim`;
  els.sliceCalories.textContent = Math.round(totalCalories / sliceCount);
  els.sliceProtein.textContent = `${(totalProtein / sliceCount).toFixed(1)}g`;
  els.sliceCarbs.textContent = `${(totalCarbs / sliceCount).toFixed(1)}g`;
  els.sliceFat.textContent = `${(totalFat / sliceCount).toFixed(2)}g`;
  els.calloutMacros.textContent = `${Math.round(totalCalories / sliceCount)} kcal · ${(totalProtein / sliceCount).toFixed(1)}g P`;
  const sliceAngle = 360 / sliceCount;
  const wedgeHalfDegrees = sliceAngle / 2;
  const slicesGroup = document.querySelector("#pizzaSlices");
  const missingWedge = document.querySelector("#missingWedge");
  const floatingWedge = document.querySelector("#floatingWedge");
  const floatingTomato = document.querySelector("#floatingTomato");
  const floatingBasil = document.querySelector("#floatingBasil");
  if (slicesGroup && missingWedge && floatingWedge) {
    slicesGroup.innerHTML = "";
    const missingLeftAngle = -90 - wedgeHalfDegrees;
    const remainingStart = missingLeftAngle + sliceAngle;
    const remainingEnd = missingLeftAngle + 360;
    const remainingStep = (remainingEnd - remainingStart) / (sliceCount - 1);

    for (let i = 1; i < sliceCount - 1; i++) {
      const angle = ((remainingStart + i * remainingStep) * Math.PI) / 180;
      const x = 150 + Math.cos(angle) * 121;
      const y = 150 + Math.sin(angle) * 123;
      slicesGroup.insertAdjacentHTML("beforeend", `<line x1="150" y1="150" x2="${x}" y2="${y}" />`);
    }

    const leftAngle = missingLeftAngle * Math.PI / 180;
    const rightAngle = (-90 + wedgeHalfDegrees) * Math.PI / 180;
    const leftX = 150 + Math.cos(leftAngle) * 136;
    const leftY = 150 + Math.sin(leftAngle) * 136;
    const rightX = 150 + Math.cos(rightAngle) * 136;
    const rightY = 150 + Math.sin(rightAngle) * 136;
    missingWedge.setAttribute(
      "d",
      `M150 150 L${leftX} ${leftY} A136 136 0 0 1 ${rightX} ${rightY} Z`
    );
    const floatingPath = `M150 150 L${leftX} ${leftY} A136 136 0 0 1 ${rightX} ${rightY} Z`;
    floatingWedge.setAttribute("d", floatingPath);

    const midTopAngle = -90 * Math.PI / 180;
    const toppingX = 150 + Math.cos(midTopAngle) * 82;
    const toppingY = 150 + Math.sin(midTopAngle) * 82;
    if (floatingTomato) {
      floatingTomato.setAttribute("cx", toppingX);
      floatingTomato.setAttribute("cy", toppingY);
    }
    if (floatingBasil) {
      floatingBasil.setAttribute(
        "transform",
        `translate(${toppingX - 17} ${toppingY - 28}) rotate(20)`
      );
    }
  }
  const floatingWidths = { 25: "112px", 30: "94px", 40: "78px" };
  els.slicePizza.style.setProperty("--floating-width", floatingWidths[state.size]);

  setRangeFill(els.mozzarellaRange);
  setRangeFill(els.oilRange);
}

function update() {
  state.pizzas = Math.max(1, Math.min(20, Number(state.pizzas) || 1));
  els.pizzaCount.value = state.pizzas;

  const ballWeight = sizeWeight[state.size];
  const totalDoughWeight = ballWeight * state.pizzas;
  const smallAreaScale = (state.size / 25) ** 2;
  const flourTotal = 180 * smallAreaScale * state.pizzas / 2;
  const glutenTotal = 40 * smallAreaScale * state.pizzas / 2;
  const waterTotal = 160 * smallAreaScale * state.pizzas / 2;
  const totalFlour = flourTotal + glutenTotal;

  const activeSizeButton = els.sizeOptions.querySelector(".active");
  const activeInch = activeSizeButton ? activeSizeButton.dataset.inch : "10";
  els.selectedSizeLabel.textContent = state.unit === "cm" ? state.size : activeInch;
  els.selectedUnitLabel.textContent = state.unit;
  els.doughWeight.textContent = ballWeight;
  els.ringValue.textContent = `${ballWeight}g`;

  const ringPercent = Math.max(20, Math.min(100, (ballWeight / 435) * 100));
  els.weightRing.style.background = `conic-gradient(var(--red) ${ringPercent}%, var(--line) 0)`;

  els.summaryMethod.textContent = methodDetails[state.method].label;
  els.summaryWater.textContent = methodDetails[state.method].water;

  const sizeScale = (state.size / 25) ** 2;
  els.calories.textContent = Math.round((767 / 2) * sizeScale);
  els.protein.textContent = `${(53.04 / 2 * sizeScale).toFixed(1)}g`;
  els.carbs.textContent = `${(137.24 / 2 * sizeScale).toFixed(1)}g`;
  els.fat.textContent = `${(4.92 / 2 * sizeScale).toFixed(2)}g`;
  els.proteinPercent.textContent = `%${Math.round((53.04 * 4 / 767) * 100)}`;

  renderIngredients({ flourTotal, glutenTotal, waterTotal, totalFlour });
  renderInstructions();
  updatePizzaMacros();
}

function renderIngredients(amounts) {
  els.ingredientList.innerHTML = ingredientConfig.map((item) => {
    let amount;
    if (item.key === "bread") amount = amounts.flourTotal;
    else if (item.key === "gluten") amount = amounts.glutenTotal;
    else if (item.key === "water") amount = amounts.waterTotal;
    else if (item.key === "salt") amount = amounts.totalFlour * 0.03;
    else if (item.key === "yeast") amount = amounts.totalFlour * 0.0025;

    const perPizza = amount / state.pizzas;

    return `
      <article class="ingredient">
        <div class="ingredient-name">
          <h3>${item.name}</h3>
          <p>${item.per}</p>
          ${item.hint ? `<p class="hint">${item.hint}</p>` : ""}
        </div>
        <div class="ingredient-amount">
          <strong>${formatWeight(amount)}g</strong>
          <span>${formatWeight(perPizza)}g / pizza</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderInstructions() {
  els.instructionList.innerHTML = instructionsByMethod[state.method].map((text, index) =>
    `<li><span>${index + 1}</span><div>${text}</div></li>`
  ).join("");
}

els.decrease.addEventListener("click", () => {
  state.pizzas = Math.max(1, state.pizzas - 1);
  update();
});

els.increase.addEventListener("click", () => {
  state.pizzas = Math.min(20, state.pizzas + 1);
  update();
});

els.pizzaCount.addEventListener("change", (event) => {
  state.pizzas = Number(event.target.value);
  update();
});

els.sizeOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-size]");
  if (!button) return;
  state.size = Number(button.dataset.size);
  els.sizeOptions.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-checked", active);
  });
  const suggestedMozzarella = mozzarellaSuggestions[state.size];
  els.mozzarellaRange.value = suggestedMozzarella;
  els.mozzarellaInput.value = suggestedMozzarella;
  update();
});

els.unitToggle.addEventListener("click", (event) => {
  const button = event.target.closest("[data-unit]");
  if (!button) return;
  state.unit = button.dataset.unit;
  els.unitToggle.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", active);
  });
  els.sizeOptions.querySelectorAll("button").forEach((item) => {
    const value = state.unit === "cm" ? item.dataset.size : item.dataset.inch;
    item.querySelector("span").textContent = value;
    item.querySelector("small").innerHTML = `<b>${item.dataset.label}</b> · ${state.unit}`;
  });
  update();
});

function bindToppingInput(range, input) {
  range.addEventListener("input", () => {
    input.value = range.value;
    updatePizzaMacros();
  });

  input.addEventListener("input", () => {
    const min = Number(input.min);
    const max = Number(input.max);
    let value = Number(input.value);
    if (!Number.isFinite(value)) return;
    value = Math.max(min, Math.min(max, value));
    range.value = value;
    updatePizzaMacros();
  });

  input.addEventListener("change", () => {
    const min = Number(input.min);
    const max = Number(input.max);
    const value = Math.max(min, Math.min(max, Number(input.value) || 0));
    input.value = value;
    range.value = value;
    updatePizzaMacros();
  });
}

bindToppingInput(els.mozzarellaRange, els.mozzarellaInput);
bindToppingInput(els.oilRange, els.oilInput);

els.methodOptions.addEventListener("click", (event) => {
  const button = event.target.closest("[data-method]");
  if (!button) return;
  state.method = button.dataset.method;
  els.methodOptions.querySelectorAll("button").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-checked", active);
  });
  update();
});

const savedTheme = localStorage.getItem("karaca-pizza-lab-theme");
if (savedTheme === "light") {
  delete document.documentElement.dataset.theme;
  els.themeToggle.setAttribute("aria-label", "Gündüz moduna geç");
} else {
  document.documentElement.dataset.theme = "dark";
  els.themeToggle.setAttribute("aria-label", "Gündüz moduna geç");
}

els.themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("karaca-pizza-lab-theme", "light");
    els.themeToggle.setAttribute("aria-label", "Karanlık moduna geç");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("karaca-pizza-lab-theme", "dark");
    els.themeToggle.setAttribute("aria-label", "Gündüz moduna geç");
  }
});

update();
