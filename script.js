/*
 * Configuração rápida: substitua pelo número da IMPÉRIUM com DDI e DDD,
 * somente dígitos. Ex.: 5516999999999
 */
const WHATSAPP_NUMBER = "5516992038802";
const WHATSAPP_MESSAGE = "Olá! Quero conhecer o IMPÉRIUM CLUB VIP";

const whatsappCta = document.getElementById("whatsappCta");

if (whatsappCta) {
  whatsappCta.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
