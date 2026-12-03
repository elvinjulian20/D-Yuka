
/* =====================================
   D'YUKA PREMIUM NASTAR
===================================== */

// NOMOR WHATSAPP TOKO
// 0851-8685-3308 -> 6285186853308

const WHATSAPP_NUMBER = "6285186853308";

// =====================================
// DATA PRODUK
// =====================================

const products = [
  {
    id: 1,
    name: "Nastar",
    price: 65000,
    description: "Nastar dengan selai nanas .",
    image: "k.jpeg"
  },
  {
    id: 2,
    name: "Premium Nastar",
    price: 85000,
    description: "Nastar premium dengan bahan pilihan.",
    image: "n.jpeg"
  },
  {
    id: 3,
    name: "Cheese Nastar",
    price: 75000,
    description: "Perpaduan nastar dan keju yang gurih.",
    image: "a.jpeg"
  },
  {
    id: 4,
    name: "Nastar Melted",
    price: 80000,
    description: "Nastar lembut dengan sensasi lumer.",
    image: "b.jpeg"
  },
  {
    id: 5,
    name: "Nastar Cookies",
    price: 70000,
    description: "Cookies nanas dengan rasa buttery.",
    image: "c.jpeg"
  },
  {
    id: 6,
    name: "Coklat Charakter",
    price: 55000,
    description: "",
    image: "d.jpeg"
  },
  {
    id: 7,
    name: "Putri Salju",
    price: 95000,
    description: ".",
    image: "e.jpeg"
  },
  {
    id: 8,
    name: "Nastar Choco",
    price: 75000,
    description: "Cookies dengan sentuhan rasa cokelat.",
    image: "f.jpeg"
  },
  {
    id: 9,
    name: "Special Box",
    price: 120000,
    description: "Paket spesial untuk keluarga dan hampers.",
    image: "g.jpeg"
  },
  {
    id: 10,
    name: "Nastar Signature",
    price: 100000,
    description: "Signature recipe eksklusif D'YUKA.",
    image: "h.jpeg"
  },
]

// =====================================
// KERANJANG BELANJA
// =====================================

let cart = [];

// Format harga rupiah
function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
}

// =====================================
// MENAMPILKAN PRODUK
// =====================================

function displayProducts(list = products) {
  const grid = document.getElementById("productGrid");

  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `
      <p style="color:#aaa; grid-column:1/-1; text-align:center;">
        Produk tidak ditemukan.
      </p>
    `;
    return;
  }

  list.forEach(product => {
    const card = document.createElement("div");

    card.className = "product-card";

    card.innerHTML = `
      <img
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">
        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <div class="price">
          ${formatRupiah(product.price)}
        </div>

        <button class="btn add-cart-btn">
          Tambah ke Keranjang
        </button>
      </div>
    `;

    card.querySelector(".add-cart-btn").addEventListener("click", () => {
      addToCart(product.id);
    });

    grid.appendChild(card);
  });
}

// =====================================
// TAMBAH PRODUK
// =====================================

function addToCart(id) {
  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  displayCart();

  // Scroll ke keranjang tidak otomatis,
  // agar pengunjung tetap nyaman melihat produk.
}

// =====================================
// UBAH JUMLAH
// =====================================

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  displayCart();
}

// =====================================
// HAPUS PRODUK
// =====================================

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);

  displayCart();
}

// =====================================
// MENAMPILKAN KERANJANG
// =====================================

function displayCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");

  cartItems.innerHTML = "";

  let total = 0;
  let totalQuantity = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        Keranjang belanja kamu masih kosong.
      </div>
    `;
  }

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;

    total += subtotal;
    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");

    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Harga: ${formatRupiah(item.price)}</p>
        <p>Subtotal: ${formatRupiah(subtotal)}</p>
      </div>

      <div class="quantity-controls">
        <button class="minus-btn" aria-label="Kurangi">−</button>
        <span>${item.quantity}</span>
        <button class="plus-btn" aria-label="Tambah">+</button>
        <button class="remove-btn">Hapus</button>
      </div>
    `;

    cartItem.querySelector(".minus-btn").addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    cartItem.querySelector(".plus-btn").addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    cartItem.querySelector(".remove-btn").addEventListener("click", () => {
      removeItem(item.id);
    });

    cartItems.appendChild(cartItem);
  });

  cartTotal.textContent = formatRupiah(total);
  cartCount.textContent = totalQuantity;
}

// =====================================
// CHECKOUT WHATSAPP
// =====================================

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("Keranjang belanja kamu masih kosong.");
    return;
  }

  let message = "Halo D'YUKA! Saya ingin memesan:\n\n";
  let total = 0;

  cart.forEach(item => {
    const subtotal = item.price * item.quantity;

    total += subtotal;

    message +=
      `${item.name}\n` +
      `Jumlah: ${item.quantity}\n` +
      `Harga: ${formatRupiah(item.price)}\n` +
      `Subtotal: ${formatRupiah(subtotal)}\n\n`;
  });

  message += "--------------------------\n";
  message += `TOTAL PESANAN: ${formatRupiah(total)}\n\n`;
  message += "Mohon konfirmasi pesanan saya. Terima kasih!";

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");
}

// =====================================
// SEARCH PRODUK
// =====================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
  const keyword = this.value.toLowerCase().trim();

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(keyword) ||
    product.description.toLowerCase().includes(keyword)
  );

  displayProducts(filteredProducts);
});

// =====================================
// MENU MOBILE
// =====================================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function() {
  navMenu.classList.toggle("active");

  const isOpen = navMenu.classList.contains("active");

  menuBtn.textContent = isOpen ? "✕" : "☰";
});

// Tutup menu setelah link diklik
document.querySelectorAll(".nav-menu a").forEach(link => {
  link.addEventListener("click", function() {
    navMenu.classList.remove("active");
    menuBtn.textContent = "☰";
  });
});

// =====================================
// TOMBOL CHECKOUT
// =====================================

document
  .getElementById("checkoutBtn")
  .addEventListener("click", checkoutWhatsApp);

// =====================================
// KOSONGKAN KERANJANG
// =====================================

document.getElementById("clearCart").addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Keranjang sudah kosong.");
    return;
  }

  const confirmClear = confirm(
    "Apakah kamu yakin ingin mengosongkan keranjang?"
  );

  if (confirmClear) {
    cart = [];
    displayCart();
  }
});

// =====================================
// HUBUNGI KAMI
// =====================================

document.getElementById("contactBtn")?.addEventListener("click", function() {
  const message = "Halo D'YUKA, saya ingin bertanya mengenai produk nastar.";

  const url =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});

// =====================================
// INIT WEBSITE
// =====================================

displayProducts();
displayCart();
