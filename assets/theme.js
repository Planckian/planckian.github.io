/* Light or dark, as the visitor chooses. The choice is a cookie ("theme") on planckian-qc.global, so the chip tracker
   on tracker.planckian-qc.global uses the same one. Loaded in <head>, so the page never flashes in the other colours. */
(function () {
  var root = document.documentElement, domain = "planckian-qc.global", host = location.hostname;
  function saved() { return /(?:^|;\s*)theme=light(?:;|$)/.test(document.cookie) ? "light" : "dark"; }
  root.dataset.theme = saved();
  document.addEventListener("DOMContentLoaded", function () {
    var bar = document.querySelector(".top");
    if (!bar) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "themebtn";
    function show() {
      var other = root.dataset.theme === "light" ? "dark" : "light";
      b.textContent = other === "light" ? "Light" : "Dark";
      b.setAttribute("aria-label", "Switch to " + other + " colours");
    }
    b.onclick = function () {
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      var ours = host === domain || host.endsWith("." + domain);
      document.cookie = "theme=" + root.dataset.theme + "; Path=/; Max-Age=31536000; SameSite=Lax" +
        (ours ? "; Domain=" + domain : "") + (location.protocol === "https:" ? "; Secure" : "");
      show();
    };
    show(); bar.appendChild(b);
    window.addEventListener("pageshow", function () { root.dataset.theme = saved(); show(); });
  });
})();
