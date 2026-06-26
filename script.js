const root = document.documentElement;
const loader = document.querySelector(".loader");
const nav = document.querySelector(".portfolio-nav");
const progress = document.querySelector(".scroll-progress");
const themeToggle = document.getElementById("themeToggle");
const skillBars = document.getElementById("skillBars");
const projectGrid = document.getElementById("projectGrid");
const projectSearch = document.getElementById("projectSearch");

document.body.classList.add("loading");

const skillData = {
  frontend: [
    ["HTML", 95],
    ["CSS", 92],
    ["JavaScript", 88],
    ["Bootstrap", 90],
    ["React", 78]
  ],
  backend: [
    ["PHP", 78],
    ["Node.js", 76],
    ["Express.js", 72]
  ],
  database: [
    ["MySQL", 82],
    ["MongoDB", 74]
  ],
  programming: [
    ["Python", 86],
    ["Java", 76],
    ["C++", 72]
  ],
  tools: [
    ["Git", 84],
    ["GitHub", 86],
    ["VS Code", 94],
    ["AI Tools", 88]
  ],
  soft: [
    ["Communication", 88],
    ["Teamwork", 90],
    ["Leadership", 78],
    ["Problem Solving", 92]
  ]
};

const projects = [
  {
    title: "E-Commerce Website",
    category: "fullstack",
    icon: "fa-cart-shopping",
    image: "linear-gradient(135deg, rgba(139,92,246,.75), rgba(34,211,238,.45)), url('https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80')",
    description: "Responsive shopping experience with product listings, cart flow, checkout-ready layout, and admin-friendly structure.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    features: "Product catalog, cart, authentication, order dashboard"
  },
  {
    title: "AI Chatbot",
    category: "ai",
    icon: "fa-robot",
    image: "linear-gradient(135deg, rgba(37,99,235,.76), rgba(139,92,246,.5)), url('https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80')",
    description: "Conversational assistant concept designed for FAQs, student support, and service automation.",
    stack: ["JavaScript", "Node.js", "AI API"],
    features: "Prompt handling, chat UI, intent-style responses"
  },
  {
    title: "Student Management System",
    category: "fullstack",
    icon: "fa-user-graduate",
    image: "linear-gradient(135deg, rgba(14,165,233,.7), rgba(29,78,216,.5)), url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80')",
    description: "Academic management dashboard for student records, attendance, marks, and administration workflows.",
    stack: ["PHP", "MySQL", "Bootstrap"],
    features: "CRUD records, reports, role-friendly pages"
  },
  {
    title: "Online Quiz System",
    category: "frontend",
    icon: "fa-circle-question",
    image: "linear-gradient(135deg, rgba(236,72,153,.68), rgba(139,92,246,.52)), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80')",
    description: "Interactive quiz application with score tracking, question navigation, and instant feedback.",
    stack: ["HTML", "CSS", "JavaScript"],
    features: "Timer, scoring, result summary"
  },
  {
    title: "Portfolio Website",
    category: "frontend",
    icon: "fa-id-card",
    image: "linear-gradient(135deg, rgba(34,211,238,.65), rgba(99,102,241,.52)), url('https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80')",
    description: "Personal brand website with responsive sections, project showcase, animations, and contact flows.",
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    features: "SEO tags, dark mode, animations"
  },
  {
    title: "Hospital Management System",
    category: "fullstack",
    icon: "fa-hospital",
    image: "linear-gradient(135deg, rgba(14,165,233,.68), rgba(16,185,129,.45)), url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=900&q=80')",
    description: "Healthcare workflow platform concept for appointments, patient records, departments, and billing modules.",
    stack: ["Node.js", "Express.js", "MongoDB"],
    features: "Appointments, patient records, admin panel"
  },
  {
    title: "Inventory Management System",
    category: "fullstack",
    icon: "fa-boxes-stacked",
    image: "linear-gradient(135deg, rgba(245,158,11,.62), rgba(37,99,235,.5)), url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80')",
    description: "Stock management tool for product entries, categories, quantities, alerts, and transaction history.",
    stack: ["JavaScript", "PHP", "MySQL"],
    features: "Stock alerts, search, category management"
  }
];

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("hidden");
    document.body.classList.remove("loading");
  }, 450);
});

if (window.AOS) {
  AOS.init({
    duration: 850,
    easing: "ease-out-cubic",
    once: true,
    offset: 80
  });
}

if (window.Typed) {
  new Typed(".typed-text", {
    strings: ["AI Web Developer", "Full Stack Developer", "Computer Engineering Student", "Problem Solver"],
    typeSpeed: 54,
    backSpeed: 30,
    backDelay: 1300,
    loop: true
  });
}

if (window.particlesJS) {
  particlesJS("particles-js", {
    particles: {
      number: { value: 70, density: { enable: true, value_area: 900 } },
      color: { value: ["#8b5cf6", "#22d3ee", "#ffffff"] },
      shape: { type: "circle" },
      opacity: { value: 0.32, random: true },
      size: { value: 3, random: true },
      line_linked: { enable: true, distance: 150, color: "#8b5cf6", opacity: 0.22, width: 1 },
      move: { enable: true, speed: 1.8, direction: "none", random: false, straight: false, out_mode: "out" }
    },
    interactivity: {
      detect_on: "canvas",
      events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" }, resize: true },
      modes: { grab: { distance: 150, line_linked: { opacity: 0.35 } }, push: { particles_nb: 3 } }
    },
    retina_detect: true
  });
}

function renderSkills(group = "frontend") {
  skillBars.innerHTML = skillData[group].map(([name, value]) => `
    <div class="skill-item">
      <div class="skill-meta"><span>${name}</span><span>${value}%</span></div>
      <div class="progress" role="progressbar" aria-label="${name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}">
        <div class="progress-bar" data-width="${value}"></div>
      </div>
    </div>
  `).join("");

  requestAnimationFrame(() => {
    document.querySelectorAll(".progress-bar").forEach(bar => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}

document.querySelectorAll("[data-skill-group]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-skill-group]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderSkills(button.dataset.skillGroup);
  });
});

function projectTemplate(project) {
  return `
    <article class="project-card" data-category="${project.category}" data-title="${project.title.toLowerCase()}">
      <div class="project-image" style="background-image: ${project.image};">
        <i class="fa-solid ${project.icon}" aria-hidden="true"></i>
      </div>
      <div class="project-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tech">${project.stack.map(item => `<span>${item}</span>`).join("")}</div>
        <p><strong>Key features:</strong> ${project.features}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#" aria-label="${project.title} GitHub"><i class="fa-brands fa-github"></i> GitHub</a>
          <a class="btn btn-outline-light" href="#" aria-label="${project.title} live demo"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filter = "all", query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  const filtered = projects.filter(project => {
    const matchesFilter = filter === "all" || project.category === filter;
    const matchesSearch = !normalizedQuery || `${project.title} ${project.description} ${project.stack.join(" ")}`.toLowerCase().includes(normalizedQuery);
    return matchesFilter && matchesSearch;
  });
  projectGrid.innerHTML = filtered.length
    ? filtered.map(projectTemplate).join("")
    : `<p class="glass-panel about-panel">No projects match that search yet.</p>`;
}

let activeFilter = "all";
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderProjects(activeFilter, projectSearch.value);
  });
});

projectSearch.addEventListener("input", event => {
  renderProjects(activeFilter, event.target.value);
});

function updateScrollUi() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
  nav.classList.toggle("scrolled", scrollTop > 20);
}

window.addEventListener("scroll", updateScrollUi, { passive: true });
updateScrollUi();

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.count);
    const duration = 1500;
    const started = performance.now();

    function tick(now) {
      const progressValue = Math.min((now - started) / duration, 1);
      counter.textContent = Math.floor(progressValue * target).toLocaleString();
      if (progressValue < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.4 });

counters.forEach(counter => counterObserver.observe(counter));

themeToggle.addEventListener("click", () => {
  const isLight = root.dataset.theme === "light";
  root.dataset.theme = isLight ? "dark" : "light";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
  themeToggle.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
});

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme) {
  root.dataset.theme = storedTheme;
  themeToggle.innerHTML = storedTheme === "light" ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
}

const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");
window.addEventListener("mousemove", event => {
  cursorDot.style.left = `${event.clientX}px`;
  cursorDot.style.top = `${event.clientY}px`;
  cursorRing.style.left = `${event.clientX}px`;
  cursorRing.style.top = `${event.clientY}px`;
});

document.querySelectorAll("a, button, input, textarea").forEach(element => {
  element.addEventListener("mouseenter", () => cursorRing.style.borderColor = "rgba(34, 211, 238, .85)");
  element.addEventListener("mouseleave", () => cursorRing.style.borderColor = "rgba(255, 255, 255, .46)");
});

document.querySelectorAll(".nav-link, .navbar-brand, .back-top, .scroll-cue").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("mainNav");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formStatus").textContent = "Thanks. This demo form is ready for EmailJS integration.";
  event.currentTarget.reset();
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  event.currentTarget.reset();
});

renderSkills();
renderProjects();
