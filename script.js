// Shop WhatsApp number. Confirm with the client that 03265704789 is the correct WhatsApp number.
const SHOP_WHATSAPP = "923265704789";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.querySelectorAll(".service-link").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.getElementById("customerService");
    if (serviceSelect) serviceSelect.value = link.dataset.service || "";
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const service = document.getElementById("customerService").value || "Not specified";
  const message = document.getElementById("customerMessage").value.trim();

  const text = [
    "Assalam-o-Alaikum! I want to enquire about a service.",
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    `Message: ${message || "Please share more details."}`
  ].join("\n");

  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();
