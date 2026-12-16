// 1. Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

// 2. Footer mein saal
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Contact form check
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (name.length < 3) {
      alert("Name kam az kam 3 letters ka ho");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      alert("Sahi email likho");
      return;
    }
    if (message.length < 10) {
      alert("Message kam az kam 10 letters ka ho");
      return;
    }

    alert("Shukriya " + name + "! Aapka message bhej diya gaya.");
    form.reset();
  });
}
