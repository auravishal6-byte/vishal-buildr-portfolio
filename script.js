document.getElementById("year").textContent = new Date().getFullYear();
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));


/* ===== VISHAL_ORDER_FORM_SCRIPT ===== */
(() => {
  const modal = document.getElementById("vishalOrderModal");
  const openButton = document.getElementById("openVishalOrder");
  const form = document.getElementById("vishalOrderForm");

  if (!modal || !openButton || !form) return;

  const closeButtons = modal.querySelectorAll("[data-close-order]");
  const nameInput = document.getElementById("vishalCustomerName");

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("vishal-modal-open");
    window.setTimeout(() => nameInput.focus(), 80);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("vishal-modal-open");
    openButton.focus();
  }

  openButton.addEventListener("click", openModal);
  closeButtons.forEach(button => button.addEventListener("click", closeModal));

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const name = document.getElementById("vishalCustomerName").value.trim();
    const phone = document.getElementById("vishalCustomerPhone").value.trim();
    const plan = document.getElementById("vishalSelectedPlan").value;
    const details = document.getElementById("vishalProjectDetails").value.trim();

    const message = [
      "Hello Vishal! I want to submit an app order request.",
      "",
      "Name: " + name,
      "Phone / WhatsApp: " + phone,
      "Preferred Plan: " + plan,
      "Payment: One-Time Payment",
      "Access: Lifetime App Access",
      "",
      "Project Details:",
      details
    ].join("\n");

    const whatsappUrl = "https://wa.me/917470485117?text=" + encodeURIComponent(message);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
})();
