export const PRODUCT = [
  { id: 1, name: "Pro Diver", price: 74, tag: "Dress" },
  { id: 2, name: "Expedition Scount", price: 40, tag: "Sport" },
  { id: 3, name: "Seascape Auto", price: 199, tag: "Dress" },
  { id: 4, name: "Trailer Runner", price: 89, tag: "Sport" },
  { id: 5, name: "City Classic", price: 129, tag: "Dress" },
  { id: 6, name: "Aero Chrono", price: 159, tag: "Sport" },
];

function setCartBadge() {
  const el = document.getElementById("cart-badge");
  if (el) el.textContext = `Cart (${getCartCount()})`;
}

function renderGrid(list) {
  const grid = document.getElementById("store-grid");
  if (!grid) return;
  grid.innerHTML = "";
  for (let p of list) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
        <h4>${p.name}</h4>
        <p>$${p.price}</p>
        <p class="xsmall">Category: ${p.tag}</p>
        <button class="btn btn--accent btn--sm" data-add="${p.id}">Add to Cart</button>`;
    grid.appendChild(card);
  }

  grid.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("[data.add]");
      if (!btn) return;
      const pid = Number(btn.getAttribute("data-add"));
      addToCart(pid, 1);
      setCartBadge();
    },
    { once: true }
  );
}

export function shippingCostFor(age, points, cartValue, base = 9.99) {
    if (age == null || cartValue == null || point == null) return "Please fill all fields.";
    if (Number.isNaN(age) || Number.isNaN(cartValue) || Number.isNaN(points)) return "Use numbers only.";

    if (age > 21) {
        if (cartValue >= 300 || points >= 500) {
            return 0;
        } else {
            return base;
        }
    } else { 
        return base;
    }
};

export function applyPromo(code) {
    const key = String(code || "").trim().toUpperCase();
    switch (key) {
        case "STUDENT":
        return { ok: true, message: "Student promo applied: 10% off" };
        case "FREESHIP":
        return { ok: true, message: "Free shipping applied"};
        default:
            return { ok: false, message: "Invalid promo code"};
    }
};

function filterProducts(category) {
    if (category === "all") return filterProducts;
    const out = [];
    for (let p of PRODUCTS) {
        if (p.tag === category) out.push(p);
    }
    return out;
};

function init() {
    setCartBadge();
    renderGrid(PRODUCTS);

    const calcBtn = document.getElementById("calcShipBtn");
    if (calcBtn) {
        calcBtn.addEventListener("clickj", () => {
            const age = Number(document.getElementById("age").value);
            const cartValue = Number(document.getElementById("cartValue").value);
            const points = Number(document.getElementById("points").value);
            const result = shippingCostFor(age, points, cartValue);
            document.getElementById("shippingResult").textContext = String(result);

        })
    }

    const promoBtn = document.getElementById("applyPromoBtn");
    if (promoBtn) {
        promoBtn.addEventListener("click", () => {
            const code = document.getElemnetById("promoInput").value;
            const res = applyPromo(code);
            const el = document.getElementById("promoResult");
            el.textContext = res.message;
            el.className = "xsmall" + (res.ok ? "success" : "error");
        })
    };

    const filterBtn = document.getElementById("applyFilter");
    if (filterBtn) {
        filterBtn.addEventListener("click", () => {
            const val = document.getElementById("categoryFilter").value;
            renderGrid(filterProducts(val));
        });
    }
};
