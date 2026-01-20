// ---------- Shoe Image Switcher ----------
const shoes = [
    { id: 1, image: "1.png" },
    { id: 2, image: "2.png" },
    { id: 3, image: "3.png" },
    { id: 4, image: "4.png" },
    { id: 5, image: "5.png" },
    { id: 6, image: "6.png" }
];

const mainImage = document.querySelector(".shoe-image");
const icons = document.querySelectorAll(".icon");

function updateImage(id) {
    const shoe = shoes.find(s => s.id === id);
    if (!shoe || !mainImage) return;

    mainImage.classList.add("fade");
    setTimeout(() => {
        mainImage.src = shoe.image;
        mainImage.classList.remove("fade");
    }, 200);

    icons.forEach(i => i.classList.remove("active"));
    document.querySelector(`.icon[data-shoe="${id}"]`)?.classList.add("active");
}

// ---------- Auto Rotate ----------
let current = 1;
let timer;

function startRotate() {
    timer = setInterval(() => {
        current = current % shoes.length + 1;
        updateImage(current);
    }, 3000);
}

function stopRotate() {
    clearInterval(timer);
}

// ---------- DOM Ready ----------
document.addEventListener("DOMContentLoaded", () => {

    updateImage(1);
    startRotate();

    icons.forEach(icon => {
        icon.addEventListener("click", () => {
            stopRotate();
            updateImage(+icon.dataset.shoe);
        });
    });

    if (mainImage) {
        mainImage.addEventListener("mouseenter", stopRotate);
        mainImage.addEventListener("mouseleave", startRotate);
    }

    // ---------- Tracking + WhatsApp ----------
    const form = document.getElementById("tracking-form");
    if (!form) return;

    window.dataLayer = window.dataLayer || [];

    form.addEventListener("submit", e => {
        e.preventDefault();

        const number = document.getElementById("tracking-number").value;
        const message = `Hello, I want to track my order. Tracking Number: ${number}`;

        dataLayer.push({ event: "track_order_submit", tracking_number: number });

        document.getElementById("result").innerHTML =
            `📦 Order <strong>${number}</strong> is <span style="color:green">In Transit</span>`;

        window.open(
            `https://wa.me/254742094372?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    });
});

// ---------- Mobile Menu ----------
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("nav-Menu");

if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
}

const filterButtons = document.querySelectorAll('.filter-btn');
const products = document.querySelectorAll('.product-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Active button style
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    products.forEach(product => {
      const brand = product.dataset.brand;

      if (filter === 'all' || brand === filter) {
        product.style.display = 'block';
      } else {
        product.style.display = 'none';
      }
    });
  });
});

