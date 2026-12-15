(function () {
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") { menu.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    });
  }
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Package links preselect the matching option in the contact form.
  document.querySelectorAll("[data-package]").forEach(function (el) {
    el.addEventListener("click", function () {
      var sel = document.getElementById("package");
      if (!sel) return;
      var want = el.getAttribute("data-package");
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === want) sel.selectedIndex = i;
    });
  });

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
    if (form.website.value) return; // honeypot
    if (!name || !email || !msg) { status.textContent = "Please add your name, email and a short project description."; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Please enter a valid email address."; return; }
    var pkg = form.package.value;
    var subject = "Project inquiry: " + pkg + " (" + name + ")";
    var body = "Name: " + name + "\nEmail: " + email + "\nInterested in: " + pkg + "\n\n" + msg + "\n";
    status.textContent = "Opening your email app… If nothing opens, email Admin@cscbuilders.com directly.";
    window.location.href = "mailto:Admin@cscbuilders.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
