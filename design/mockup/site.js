// Pre-fill WhatsApp with a short first message.
var msg = encodeURIComponent("Hi Amine, I saw your website. I have a project I'd like to talk about.");
document.querySelectorAll(".js-wa").forEach(function (a) { a.href = "https://wa.me/213561563164?text=" + msg; });

// Nav border after scrolling, floating WhatsApp button on phones.
var nav = document.getElementById("nav"), fab = document.getElementById("wa-float");
function onScroll() {
  var y = window.scrollY;
  nav.classList.toggle("scrolled", y > 8);
  if (fab) { fab.classList.toggle("show", y > 600); fab.tabIndex = y > 600 ? 0 : -1; }
}
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Play the chat demo once, when it comes into view.
var chats = document.querySelectorAll(".play");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); } });
  }, { threshold: 0.4 });
  chats.forEach(function (c) { io.observe(c); });
} else {
  chats.forEach(function (c) { c.classList.add("on"); });
}
