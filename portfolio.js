/* Progressive enhancement: all content and links work without JavaScript. */
(() => {
  "use strict";
  const button = document.getElementById("print-resume");
  if (button) {
    button.hidden = false;
    button.addEventListener("click", () => window.print());
  }
  if (!("IntersectionObserver" in window)) return;
  const links = [...document.querySelectorAll(".site-header nav a")];
  const targets = links.map(link => document.querySelector(link.hash)).filter(Boolean);
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio - a.intersectionRatio);
    if (!visible.length) return;
    const id = "#" + visible[0].target.id;
    links.forEach(link => {
      if (link.hash === id) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }, {rootMargin:"-12% 0px -65% 0px",threshold:0});
  targets.forEach(section => observer.observe(section));
})();
