document.addEventListener("DOMContentLoaded", () => {

  // Scroll Animation
  const elements = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));

});

const loader = document.getElementById("aiLoader");

async function runSummary() {
    const input = document.getElementById("summaryInput").value;
    loader.classList.add("active");

    try {
        const res = await fetch("http://127.0.0.1:5000/api/summary", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: input })
        });
        const data = await res.json();
        document.getElementById("summaryResult").innerText = data.result;
    } catch (err) {
        document.getElementById("summaryResult").innerText = "خطا در اتصال به سرور";
    }

    loader.classList.remove("active");
}

async function runQuiz() {
    const topic = document.getElementById("quizInput").value;
    loader.classList.add("active");

    try {
        const res = await fetch("http://127.0.0.1:5000/api/quiz", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ topic })
        });
        const data = await res.json();
        document.getElementById("quizResult").innerText = data.result;
    } catch (err) {
        document.getElementById("quizResult").innerText = "خطا در اتصال به سرور";
    }

    loader.classList.remove("active");
}

async function runPlanner() {
    const days = document.getElementById("daysInput").value;
    const hours = document.getElementById("hoursInput").value;
    loader.classList.add("active");

    try {
        const res = await fetch("http://127.0.0.1:5000/api/planner", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ days, hours })
        });
        const data = await res.json();
        document.getElementById("plannerResult").innerText = data.result;
    } catch (err) {
        document.getElementById("plannerResult").innerText = "خطا در اتصال به سرور";
    }

    loader.classList.remove("active");
}
// Animated Counter
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const speed = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + speed);
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});

// Header Scroll Effect
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
// Active Nav Link
const currentPage = location.pathname.split("/").pop();
document.querySelectorAll(".nav-link").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.color = "#00B4D8";
  }
});
// Mobile Menu Toggle
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (toggle) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}
const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const overlay = document.querySelector(".menu-overlay");

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    overlay.classList.toggle("active");
  });
}

if (overlay) {
  overlay.addEventListener("click", () => {
    navMenu.classList.remove("active");
    overlay.classList.remove("active");
  });
}
document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const overlay = document.querySelector(".menu-overlay");

  if (toggle) {

    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      navMenu.classList.toggle("active");
      overlay.classList.toggle("active");

      // Lock scroll
      document.body.style.overflow =
        navMenu.classList.contains("active") ? "hidden" : "auto";
    });

    // Click outside closes
    overlay.addEventListener("click", closeMenu);

    // ESC closes
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    function closeMenu() {
      toggle.classList.remove("active");
      navMenu.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "auto";
    }

  }

});
