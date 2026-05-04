const header = document.querySelector("[data-elevate]");
const glow = document.querySelector(".cursor-glow");
const revealItems = document.querySelectorAll(".reveal");
const magneticItems = document.querySelectorAll(".magnetic");
const form = document.querySelector(".booking-form");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const updateScrollState = () => {
  const scrollY = window.scrollY;
  document.documentElement.style.setProperty("--scroll", scrollY.toFixed(0));
  header.classList.toggle("scrolled", scrollY > 64);
};

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

window.addEventListener("pointermove", (event) => {
  glow.style.opacity = "1";
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

window.addEventListener("pointerleave", () => {
  glow.style.opacity = "0";
});

magneticItems.forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    item.style.transform = `translate(${x * 0.09}px, ${y * 0.16}px)`;
  });

  item.addEventListener("pointerleave", () => {
    item.style.transform = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const note = form.querySelector(".form-note");
  note.textContent = "Assessment request received. A mentor will contact you with a study map.";
  form.reset();
});
