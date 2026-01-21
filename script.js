/* THEME */
const toggle = document.getElementById("themeToggle");
if (toggle) {
  toggle.onclick = () => {
    document.body.classList.toggle("light");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("light") ? "light" : "dark"
    );
  };
}
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

/* CART */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.innerText = cart.length;
}
updateCartCount();

/* PRODUCT DATA */
const products = {
  iphone15: {
    name: "iPhone 15 Pro",
    desc: "Titanium body with A17 Pro chip.",
    images: [
      "images/iphone/1.png",
      "images/iphone/2.jpg",
      "images/iphone/3.jpg"
    ],
    variants: {
      "128GB": 134900,
      "256GB": 144900,
      "512GB": 164900
    },
    specs: [
      "Processor: A17 Pro",
      "Display: 6.1-inch Super Retina XDR",
      "Camera: 48MP + 12MP",
      "Battery: Up to 23 hours"
    ]
  },

  macbook: {
    name: "MacBook Pro M3",
    desc: "Apple M3 chip for professionals.",
    images: [
      "images/macbook/1.png",
      "images/macbook/2.png"
    ],
    variants: {
      "8GB / 512GB": 199900,
      "16GB / 1TB": 239900
    },
    specs: [
      "Processor: Apple M3",
      "Display: 14-inch Liquid Retina XDR",
      "Battery: Up to 22 hours"
    ]
  },

  s24: {
    name: "Samsung Galaxy S24 Ultra",
    desc: "Galaxy AI with 200MP camera.",
    images: [
      "images/s24/1.jpg",
      "images/s24/2.jpeg",
      "images/s24/3.jpg"
    ],
    variants: {
      "12GB / 256GB": 129999,
      "12GB / 512GB": 139999
    },
    specs: [
      "Processor: Snapdragon 8 Gen 3",
      "Display: 6.8-inch AMOLED 120Hz",
      "Battery: 5000mAh"
    ]
  }
};

/* PRODUCT PAGE LOGIC */
const id = new URLSearchParams(window.location.search).get("id");
let selectedVariant = "";

if (id && products[id]) {
  const p = products[id];

  document.getElementById("productName").innerText = p.name;
  document.getElementById("productDesc").innerText = p.desc;

  const mainImage = document.getElementById("mainImage");
  const thumbs = document.getElementById("thumbnails");
  mainImage.src = p.images[0];

  p.images.forEach((img, i) => {
    const t = document.createElement("img");
    t.src = img;
    if (i === 0) t.classList.add("active");

    t.onclick = () => {
      mainImage.src = img;
      document.querySelectorAll(".thumbnails img")
        .forEach(x => x.classList.remove("active"));
      t.classList.add("active");
    };
    thumbs.appendChild(t);
  });

  const variantsDiv = document.getElementById("variants");
  const priceEl = document.getElementById("price");
  const keys = Object.keys(p.variants);

  selectedVariant = keys[0];
  priceEl.innerText = "₹" + p.variants[selectedVariant].toLocaleString();

  keys.forEach((key, i) => {
    const btn = document.createElement("button");
    btn.className = "variant-btn";
    btn.innerText = key;
    if (i === 0) btn.classList.add("active");

    btn.onclick = () => {
      selectedVariant = key;
      priceEl.innerText = "₹" + p.variants[key].toLocaleString();
      document.querySelectorAll(".variant-btn")
        .forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    };
    variantsDiv.appendChild(btn);
  });

 document.getElementById("addToCartBtn").onclick = () => {
  const existing = cart.find(
    item => item.id === id && item.variant === selectedVariant
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: id,
      name: p.name,
      variant: selectedVariant,
      price: p.variants[selectedVariant],
      qty: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Added to Cart");
};

  const specs = document.getElementById("specs");
  p.specs.forEach(s => {
    const li = document.createElement("li");
    li.innerText = s;
    specs.appendChild(li);
  });
}

/* CART PAGE */
const cartDiv = document.getElementById("cartItems");
if (cartDiv) {
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    const d = document.createElement("div");
    d.className = "cart-item";
    d.innerHTML = `
      <h3>${item.name}</h3>
      <p>${item.variant}</p>
      <p>₹${item.price}</p>
    `;
    cartDiv.appendChild(d);
  });
  document.getElementById("totalPrice").innerText =
    "Total: ₹" + total.toLocaleString();
}
/* HOME SLIDER AUTO */
const slides = document.querySelectorAll(".slide");
let current = 0;

if (slides.length) {
  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 5000); // 5 sec
}
