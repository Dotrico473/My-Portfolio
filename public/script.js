// DOM Elements
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const contactForm = document.getElementById("contact-form");
const langBtn = document.getElementById("lang-btn");
const langMenu = document.getElementById("lang-menu");

// Mobile Navigation Toggle
if (navToggle) {
  navToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("active");
    navToggle.classList.toggle("active");
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
      });
    }

    // Close mobile menu if open
    navMenu.classList.remove("active");
    navToggle.classList.remove("active");
  });
});

// i18n translations
const translations = {
  vi: {
    navHome: "Trang chủ",
    navAbout: "Giới thiệu",
    navExperience: "Kinh nghiệm",
    navProjects: "Dự án",
    navContact: "Liên hệ",
    heroGreeting: "Xin chào,",
    heroIntro: "Tôi là",
    heroSubtitle: "Cử nhân Công nghệ thông tin",
    heroDescription:
      '"Continuous improvement is better than delayed perfection"',
    heroContactBtn: "Liên hệ",
    heroProjectsBtn: "Xem dự án",
    aboutTitle: "Giới thiệu",
    aboutSkills: "Kỹ năng",
    experienceTitle: "Kinh nghiệm & Học vấn",
    experienceWork: "Kinh nghiệm làm việc",
    experienceEducation: "Học vấn",
    projectsTitle: "Dự án",
    projectsLinks: "Các liên kết:",
    contactTitle: "Liên hệ",
    contactHeading: "Hãy kết nối với tôi",
    contactParagraph:
      "Bạn có muốn thảo luận về dự án hoặc cơ hội hợp tác? Hãy liên hệ với tôi!",
    formName: "Họ và tên",
    formEmail: "Email",
    formMessage: "Nhập tin nhắn của bạn ...",
    formSubmit: "Gửi tin nhắn",
    formValidation: "Vui lòng điền đầy đủ thông tin!",
    formSuccess: "Cảm ơn bạn {name}! Tôi sẽ liên hệ lại sớm nhất có thể.",
    footerText: "Được tạo bởi Node.js & Express.",
  },
  en: {
    navHome: "Home",
    navAbout: "About",
    navExperience: "Experience",
    navProjects: "Projects",
    navContact: "Contact",
    heroGreeting: "Hello,",
    heroIntro: "I am",
    heroSubtitle: "Bachelor of Science in Information Technology",
    heroDescription: "Continuous improvement is better than delayed perfection",
    heroContactBtn: "Contact",
    heroProjectsBtn: "View Projects",
    aboutTitle: "About",
    aboutSkills: "Skills",
    experienceTitle: "Experience & Education",
    experienceWork: "Work Experience",
    experienceEducation: "Education",
    projectsTitle: "Projects",
    projectsLinks: "Links:",
    contactTitle: "Contact",
    contactHeading: "Let's connect",
    contactParagraph:
      "Want to discuss a project or collaboration opportunity? Get in touch!",
    formName: "Full Name",
    formEmail: "Email",
    formMessage: "Enter your message...",
    formSubmit: "Send Message",
    formValidation: "Please fill in all required fields!",
    formSuccess: "Thank you {name}! I'll get back to you as soon as possible.",
    footerText: "Created with Node.js & Express.",
  },
  ja: {
    navHome: "ホーム",
    navAbout: "紹介",
    navExperience: "経験",
    navProjects: "プロジェクト",
    navContact: "連絡先",
    heroGreeting: "こんにちは、",
    heroIntro: "私は",
    heroSubtitle: "情報工学の学士",
    heroDescription: "継続的な改善は遅延した完璧よりも優れている",
    heroContactBtn: "連絡する",
    heroProjectsBtn: "プロジェクトを見る",
    aboutTitle: "紹介",
    aboutSkills: "スキル",
    experienceTitle: "経験と学歴",
    experienceWork: "職歴",
    experienceEducation: "学歴",
    projectsTitle: "プロジェクト",
    projectsLinks: "リンク:",
    contactTitle: "連絡先",
    contactHeading: "つながりましょう",
    contactParagraph:
      "プロジェクトや協力の機会について話しませんか？ お気軽にご連絡ください！",
    formName: "お名前",
    formEmail: "メールアドレス",
    formMessage: "メッセージを入力してください...",
    formSubmit: "メッセージを送信",
    formValidation: "必須項目をすべて入力してください！",
    formSuccess:
      "{name}さん、ありがとうございます！できるだけ早くお返事いたします。",
    footerText: "Node.js & Expressで作成。",
  },
};

// Simple translation system - no complex protection needed

function applyTranslations(lang) {
  const t = translations[lang] || translations.vi;

  // Navigation
  document.getElementById("nav-home").textContent = t.navHome;
  document.getElementById("nav-about").textContent = t.navAbout;
  document.getElementById("nav-experience").textContent = t.navExperience;
  document.getElementById("nav-projects").textContent = t.navProjects;
  document.getElementById("nav-contact").textContent = t.navContact;

  // Hero section
  document.getElementById("hero-greeting").textContent = t.heroGreeting;
  document.getElementById("hero-intro").textContent = t.heroIntro;
  document.getElementById("hero-subtitle").textContent = t.heroSubtitle;
  document.getElementById("hero-description").textContent = t.heroDescription;
  document.getElementById("hero-contact-btn").textContent = t.heroContactBtn;
  document.getElementById("hero-projects-btn").textContent = t.heroProjectsBtn;

  // About section
  document.getElementById("about-title").textContent = t.aboutTitle;
  const skillsHeading = document.getElementById("skills-heading");
  if (skillsHeading) skillsHeading.textContent = t.aboutSkills;

  // Experience section
  document.getElementById("experience-title").textContent = t.experienceTitle;
  const workSection = document.getElementById("work-experience-heading");
  if (workSection) workSection.textContent = t.experienceWork;
  const educationSection = document.getElementById("education-heading");
  if (educationSection) educationSection.textContent = t.experienceEducation;

  // Projects section
  document.getElementById("projects-title").textContent = t.projectsTitle;

  // Contact section
  document.getElementById("contact-title").textContent = t.contactTitle;
  document.getElementById("contact-heading").textContent = t.contactHeading;
  document.getElementById("contact-paragraph").textContent = t.contactParagraph;

  // Contact form
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email-form");
  const messageInput = document.getElementById("message");
  const submitBtn = document.querySelector(
    "#contact-form button[type='submit']"
  );

  if (nameInput) nameInput.placeholder = t.formName;
  if (emailInput) emailInput.placeholder = t.formEmail;
  if (messageInput) messageInput.placeholder = t.formMessage;
  if (submitBtn) submitBtn.textContent = t.formSubmit;

  // Footer
  const footerText = document.querySelector(".footer p");
  if (footerText) {
    footerText.innerHTML = `&copy; 2024 MyProfile. ${t.footerText}`;
  }

  // Update project links text
  const projectTechHeadings = document.querySelectorAll(".project-tech h4");
  projectTechHeadings.forEach((heading) => {
    heading.textContent = t.projectsLinks;
  });
}

function initLanguage() {
  const saved = localStorage.getItem("lang") || "vi";
  applyTranslations(saved);
}

const order = ["vi", "en", "ja"];
function nextLang(current) {
  const idx = order.indexOf(current);
  return order[(idx + 1) % order.length];
}

if (langBtn && langMenu) {
  // Toggle dropdown
  langBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const expanded = langBtn.getAttribute("aria-expanded") === "true";
    langBtn.setAttribute("aria-expanded", String(!expanded));
    langMenu.classList.toggle("show");
  });

  // Select language
  langMenu.addEventListener("click", (e) => {
    const btn = e.target.closest(".lang-option");
    if (!btn) return;
    const lang = btn.getAttribute("data-lang");
    localStorage.setItem("lang", lang);
    applyTranslations(lang);
    langBtn.setAttribute("aria-expanded", "false");
    langMenu.classList.remove("show");
  });

  // Close on outside click
  document.addEventListener("click", () => {
    langBtn.setAttribute("aria-expanded", "false");
    langMenu.classList.remove("show");
  });
}

// Load Profile Data - Simplified, no API calls for static content
async function loadProfile() {
  try {
    console.log("Loading profile data...");
    const response = await fetch("/api/profile");
    const profile = await response.json();
    console.log("Profile data loaded:", profile);

    // Only update dynamic content that actually needs to come from API
    document.getElementById("about-text").textContent = profile.about;
    document.getElementById("email").textContent = profile.email;
    document.getElementById("phone").textContent = profile.phone;
    document.getElementById("location").textContent = profile.location;

    // Update skills
    const skillsContainer = document.getElementById("skills-container");
    skillsContainer.innerHTML = profile.skills
      .map((skill) => `<div class="skill-tag">${skill}</div>`)
      .join("");

    // Update social links
    const socialLinksContainer = document.getElementById("social-links");
    socialLinksContainer.innerHTML = `
            <a href="${profile.social.github}" class="social-link" target="_blank" title="GitHub">
                <i class="fab fa-github"></i>
            </a>
            <a href="${profile.social.linkedin}" class="social-link" target="_blank" title="LinkedIn">
                <i class="fab fa-linkedin"></i>
            </a>
            <a href="${profile.social.facebook}" class="social-link" target="_blank" title="Facebook">
                <i class="fab fa-facebook"></i>
            </a>
        `;

    console.log("Profile data updated successfully");
  } catch (error) {
    console.error("Error loading profile:", error);
  }
}

// Load History Data
async function loadHistory() {
  try {
    console.log("Loading history data...");
    const response = await fetch("/api/history");
    const history = await response.json();
    console.log("History data loaded:", history);

    // Get current language for translations
    let historyLang = localStorage.getItem("lang") || "vi";
    let t = translations[historyLang] || translations.vi;

    // Update work experience
    const workExperienceContainer = document.getElementById("work-experience");
    workExperienceContainer.innerHTML = history.experience
      .map(
        (exp) => `
            <div class="timeline-item">
                <div class="timeline-content">
                    <div class="timeline-year">${exp.year}</div>
                    <div class="timeline-title">${exp.position}</div>
                    <div class="timeline-subtitle">${exp.company}</div>
                    <div class="timeline-description">${exp.description}</div>
                    ${
                      exp.images
                        ? `
                    <div class="timeline-images">
                        <img src="${exp.images[0]}" alt="Project image 1" class="timeline-img" />
                        <img src="${exp.images[1]}" alt="Project image 2" class="timeline-img" />
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
        `
      )
      .join("");

    // Update education
    const educationContainer = document.getElementById("education");
    educationContainer.innerHTML = history.education
      .map(
        (edu) => `
            <div class="timeline-item">
                <div class="timeline-content">
                    <div class="timeline-year">${edu.year}</div>
                    <div class="timeline-title">${edu.degree}</div>
                    <div class="timeline-subtitle">${edu.school}</div>
                    <div class="timeline-description">${edu.description}</div>
                    ${
                      edu.images
                        ? `
                    <div class="timeline-images">
                        <img src="${edu.images[0]}" alt="Education image 1" class="timeline-img" />
                        <img src="${edu.images[1]}" alt="Education image 2" class="timeline-img" />
                    </div>
                    `
                        : ""
                    }
                </div>
            </div>
        `
      )
      .join("");

    // Update projects
    const projectsContainer = document.getElementById("projects-container");
    projectsContainer.innerHTML = history.projects
      .map(
        (project) => `
            <div class="project-card">
                <div class="project-header">
                    <div class="project-year">${project.year}</div>
                    <div class="project-name">${project.name}</div>
                    <div class="project-description">${
                      project.description
                    }</div>
                    ${
                      project.images
                        ? `
                    <div class="project-images">
                        <img src="${project.images[0]}" alt="Project image 1" class="project-img" />
                        <img src="${project.images[1]}" alt="Project image 2" class="project-img" />
                    </div>
                    `
                        : ""
                    }
                </div>
                <div class="project-tech">
                    <h4>${t.projectsLinks}</h4>
                    <div class="tech-tags">
                        ${
                          project.links
                            ? project.links
                                .map(
                                  (link) =>
                                    `<a href="${link.url}" target="_blank" class="tech-tag tech-link">${link.name}</a>`
                                )
                                .join("")
                            : ""
                        }
                    </div>
                </div>
            </div>
        `
      )
      .join("");

    // Apply translations after loading history data
    let historyLang2 = localStorage.getItem("lang") || "vi";
    applyTranslations(historyLang2);
  } catch (error) {
    console.error("Error loading history:", error);
  }
}

// Handle Contact Form Submission
contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  // Get current language
  const currentLang = localStorage.getItem("lang") || "vi";
  const t = translations[currentLang] || translations.vi;

  // Simple validation
  if (!name || !email || !message) {
    alert(t.formValidation);
    return;
  }

  // Show loading state
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Đang gửi...";
  submitBtn.disabled = true;

  try {
    // Send data to server
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, message }),
    });

    const result = await response.json();

    if (result.success) {
      // Show success message
      alert(result.message);
      // Reset form
      contactForm.reset();
    } else {
      // Show error message
      alert(result.message || "Có lỗi xảy ra, vui lòng thử lại!");
    }
  } catch (error) {
    console.error("Error sending contact form:", error);
    alert("Có lỗi xảy ra, vui lòng thử lại sau!");
  } finally {
    // Reset button state
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});

// Add active class to navigation based on scroll position
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Add active styles for navigation
const style = document.createElement("style");
style.textContent = `
    .nav-link.active {
        color: #3b82f6 !important;
        font-weight: 600;
    }
    
    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        padding: 1rem 0;
    }
    
    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);

// Initialize the page
document.addEventListener("DOMContentLoaded", async () => {
  console.log("Page loaded, initializing...");

  // Initialize language first
  initLanguage();
  console.log("Language initialized");

  // Load data and wait for completion
  try {
    await loadProfile();
    await loadHistory();
    console.log("All data loaded successfully");
  } catch (error) {
    console.error("Error loading data:", error);
  }
});

// Add some interactive effects
document.addEventListener("DOMContentLoaded", () => {
  // Add hover effects to skill tags
  document.addEventListener("mouseover", (e) => {
    if (e.target.classList.contains("skill-tag")) {
      e.target.style.transform = "scale(1.05)";
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (e.target.classList.contains("skill-tag")) {
      e.target.style.transform = "scale(1)";
    }
  });

  // Add click effect to buttons
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn")) {
      e.target.style.transform = "scale(0.95)";
      setTimeout(() => {
        e.target.style.transform = "scale(1)";
      }, 150);
    }
  });
});
