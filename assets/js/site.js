const root = document.documentElement;

// Reveal on scroll. The .js class is set only here, so without this file everything stays visible.
if ("IntersectionObserver" in window) {
  root.classList.add("js");
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("on");
        seen.unobserve(e.target);
      }),
    { rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll("[data-in]").forEach((el) => {
    el.style.setProperty("--i", [...el.parentElement.children].indexOf(el) % 5);
    seen.observe(el);
  });
}

const menu = document.querySelector(".menu");
menu.addEventListener("click", (e) => e.target.closest("a") && (menu.open = false));
document.addEventListener("click", (e) => !menu.contains(e.target) && (menu.open = false));
document.addEventListener("keydown", (e) => e.key === "Escape" && (menu.open = false));

// Send in place. Without JS the form posts normally to the same address.
const form = document.querySelector("#consultation-form");
const params = new URLSearchParams(location.search);
if (form && params.get("sent") === "true")
  form.querySelector(".say-back").textContent = "Sent. We’ll contact you to set up a call.";
// Service pages link here with ?about=…, so the form opens on the right topic.
const topic = form?.querySelector(`option[data-topic="${CSS.escape(params.get("about") ?? "")}"]`);
if (topic) topic.selected = true;
form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const button = form.querySelector("button");
  const note = form.querySelector(".say-back");
  const label = button.textContent;
  button.disabled = true;
  button.textContent = "Sending…";
  note.textContent = "";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    note.textContent = "Sent. We’ll contact you to set up a call.";
  } catch {
    note.textContent =
      "That didn’t send. Your message is still here: try again, or call (847) 704-0221.";
  } finally {
    button.disabled = false;
    button.textContent = label;
  }
});
