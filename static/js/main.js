const typed = document.getElementById("typedWord");
const phrases = ["backend systems", "Python services", "API integrations", "automated workflows"];
let phraseIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  if (!typed) return;
  const phrase = phrases[phraseIndex];
  typed.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) { charIndex++; setTimeout(typeLoop, 85); }
  else if (!deleting) { deleting = true; setTimeout(typeLoop, 1250); }
  else if (charIndex > 0) { charIndex--; setTimeout(typeLoop, 38); }
  else { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(typeLoop, 250); }
}
typeLoop();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle?.addEventListener("click", () => nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

const themeToggle = document.getElementById("themeToggle");
themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeToggle.textContent = document.body.classList.contains("light") ? "☾" : "☼";
});

document.getElementById("filters")?.addEventListener("click", e => {
  const button = e.target.closest("button[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === button));
  const filter = button.dataset.filter;
  document.querySelectorAll(".project-card").forEach(card => {
    card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
  });
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.getElementById("copyEmail")?.addEventListener("click", async e => {
  const email = e.currentTarget.dataset.email;
  try { await navigator.clipboard.writeText(email); showToast("Email copied to clipboard"); }
  catch { window.location.href = `mailto:${email}`; }
});

document.getElementById("year").textContent = new Date().getFullYear();
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 500));
backTop?.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
