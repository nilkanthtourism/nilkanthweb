// ===== SOCIAL LINKS: sirf yahan badlo =====
const FACEBOOK_LINK = "https://www.facebook.com/1amittank";
const INSTAGRAM_LINK = "https://www.instagram.com/amittanknilkanthenterprise/";
const WHATSAPP_NUMBER = "919033221100"; // 91 ke saath, bina + ya space
// ==========================================

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

function submitInquiry(formId, sourceLabel) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    const data = new FormData(form);
    const message = [
      `Hello Nilkanth Tourism,`,
      `I would like to enquire about a tour.`,
      ``,
      `Source: ${sourceLabel}`,
      `Name: ${data.get("name") || "-"}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Email: ${data.get("email") || "-"}`,
      `Destination: ${data.get("destination") || "-"}`,
      `Travel Type: ${data.get("travelType") || "-"}`,
      `Travel Date: ${data.get("travelDate") || "-"}`,
      `Travellers: ${data.get("travellers") || "-"}`,
      `Message: ${data.get("message") || "-"}`
    ].join("\n");

    openWhatsApp(message);
    form.reset();
    form.classList.remove("was-validated");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  // Upar wale links poori site par lagana
  const socialLinks = {
    Facebook: FACEBOOK_LINK,
    Instagram: INSTAGRAM_LINK,
    WhatsApp: `https://wa.me/${WHATSAPP_NUMBER}`
  };
  Object.entries(socialLinks).forEach(([label, url]) => {
    document.querySelectorAll(`a[aria-label="${label}"]:not([data-whatsapp-message])`)
      .forEach((link) => { link.href = url; });
  });

  submitInquiry("heroInquiryForm", "Website Home Inquiry");
  submitInquiry("quickInquiryForm", "Quick Inquiry Popup");
  submitInquiry("contactForm", "Contact Page");

  document.querySelectorAll("[data-whatsapp-message]").forEach((button) => {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      openWhatsApp(button.getAttribute("data-whatsapp-message"));
    });
  });

  // Automatically highlight the current navbar page.
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentFile) link.classList.add("active");
  });

  document.getElementById("currentYear")?.append(new Date().getFullYear());
});
