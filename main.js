// main.js

document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // Theme toggle (dark mode)
  // =========================
  var toggleBtn = document.getElementById("mmThemeToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      var icon = toggleBtn.querySelector("i");
      if (icon) {
        if (document.body.classList.contains("dark-mode")) {
          icon.classList.remove("bi-brightness-high");
          icon.classList.add("bi-moon-stars");
        } else {
          icon.classList.remove("bi-moon-stars");
          icon.classList.add("bi-brightness-high");
        }
      }
    });
  }

  // =========================
  // Smooth scroll for anchors
  // =========================
  var anchors = document.querySelectorAll('a[href^="#"]');
  anchors.forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href && href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // ==========================================
  // Contact form redirect to WhatsApp
  // ==========================================
  var form = document.getElementById("mmContactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("mmName").value.trim();
      var subject = document.getElementById("mmSubject").value.trim();
      var type = document.getElementById("mmType").value;

      if (!name || !subject || !type) {
        alert("يرجى تعبئة جميع الحقول");
        return;
      }

      var message = "مرحباً، اسمي " + name + "\nالموضوع: " + subject + "\nنوع الطلب: " + type;
      var phone = "963948387337"; // رقم واتساب
      var url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
      window.open(url, "_blank");
    });
  }

  // ==========================================
  // Animated counters
  // ==========================================
  var counters = document.querySelectorAll(".mm-counter");
  counters.forEach(function (counter) {
    var target = parseInt(counter.getAttribute("data-target"), 10) || 0;
    var suffix = counter.getAttribute("data-suffix") || "";
    var count = 0;
    var step = Math.ceil(target / 200);

    function updateCounter() {
      count += step;
      if (count > target) count = target;
      counter.textContent = count + suffix;
      if (count < target) {
        setTimeout(updateCounter, 20);
      }
    }

    // تشغيل العدادات عند ظهورها
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          updateCounter();
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(counter);
  });

  // ==========================================
  // Tilt effect (3D hover)
  // ==========================================
  var tiltEls = document.querySelectorAll(".mm-tilt");
  tiltEls.forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var rect = el.getBoundingClientRect();
      var cx = e.clientX - rect.left;
      var cy = e.clientY - rect.top;
      var px = (cx / rect.width) - 0.5;
      var py = (cy / rect.height) - 0.5;
      var rotateX = (-py * 8);
      var rotateY = (px * 8);
      el.style.transform = "perspective(800px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg)";
    });
    el.addEventListener("mouseleave", function () {
      el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
    });
  });

  // ==========================================
  // Scroll reveal (fade-in)
  // ==========================================
  var revealEls = document.querySelectorAll(".mm-section .row > [class*='col']");
  revealEls.forEach(function (el) {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  revealEls.forEach(function (el) { revealObserver.observe(el); });

});
