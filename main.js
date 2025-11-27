// Loading Screen
// window.onload = function () {
//   setTimeout(function () {
//     const preloader = document.querySelector(".preloader");
//     preloader.classList.add("fade-out");
//     setTimeout(function () {
//       preloader.style.display = "none";
//       document.querySelector(".content").style.display = "block";
//     }, 1000);
//   }, 2000);
// };


// window.onload = () => {
//   const preloader = document.querySelector(".preloader");
//   // const content = document.querySelector(".content");

//   setTimeout(() => {
//     preloader.classList.add("fade-out");
//   }, 2000);

//   preloader.addEventListener("transitionend", () => {
//     preloader.style.display = "none";
//     // content.style.display = "block";
//   });
// };


window.onload = () => {
  const p = document.querySelector(".preloader");
  setTimeout(() => p.classList.add("fade-out"), 2000);
  p.addEventListener("transitionend", () => (p.style.display = "none"));
};

// view scroll
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const revealPoint = 150;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add('active');
    } else {
      element.classList.remove('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

//header
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.menu').classList.remove('nav-list-show');
  });
});

// nav link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach(link => {
  link.addEventListener("click", function () {
    navLinks.forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// menu-icon
const menuIcon = document.getElementById("menu-icon");
const header = document.getElementById("header");
menuIcon.addEventListener("click", () => {
  header.classList.toggle("expand-header");
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove("expand-header");
});
});

// light-mode
document.addEventListener("DOMContentLoaded", function () {
  const toggle = document.getElementById('theme-toggle');
  const sliderIcon = document.getElementById('slider-icon');
  const body = document.body;
  let isLightMode = localStorage.getItem("lightMode") === "true";
  if (isLightMode) {
    body.classList.add("light-mode");
    toggle.checked = true;
    sliderIcon.setAttribute("data-icon", "☀");
  } else {
    sliderIcon.setAttribute("data-icon", "🌙");
  }
  toggle.addEventListener("change", () => {
    const isNowLight = toggle.checked;
    body.classList.toggle("light-mode", isNowLight);
    sliderIcon.setAttribute("data-icon", isNowLight ? "☀" : "🌙");
    localStorage.setItem("lightMode", isNowLight);
  });
});

// canvas
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let stars = [];
for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.5,
    speed: Math.random() * 0.5 + 0.2
  });
}
function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#eee"; 
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  });
}
function animateStars() {
  stars.forEach(star => {
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  });
  drawStars();
  requestAnimationFrame(animateStars);
}
drawStars();
animateStars();
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
})

//Canvas2
function runOrbEffectIndependent(canvas, orbs) {
  if (!canvas) return;
  const orbCtx = canvas.getContext('2d');
  let orbWidth = 0, orbHeight = 0;
  function resizeOrbCanvas() {
    orbWidth = canvas.width = window.innerWidth;
    orbHeight = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeOrbCanvas);
  resizeOrbCanvas();
  function drawSingleOrb(orb, time) {
    const cx = orb.x * orbWidth + Math.sin(time * orb.speed + orb.dx) * 40;
    const cy = orb.y * orbHeight + Math.cos(time * orb.speed + orb.dy) * 40;
    const gradient = orbCtx.createRadialGradient(cx, cy, orb.r * 0.2, cx, cy, orb.r);
    gradient.addColorStop(0, orb.color[0] + 'cc');
    gradient.addColorStop(1, orb.color[1] + '00');
    orbCtx.save();
    orbCtx.globalAlpha = 0.3;
    orbCtx.globalCompositeOperation = 'lighter';
    orbCtx.beginPath();
    orbCtx.arc(cx, cy, orb.r, 0, Math.PI * 2);
    orbCtx.closePath();
    orbCtx.fillStyle = gradient;
    orbCtx.shadowColor = orb.color[0];
    orbCtx.shadowBlur = 60;
    orbCtx.fill();
    orbCtx.restore();
  }
  function animateOrbs() {
    orbCtx.clearRect(0, 0, orbWidth, orbHeight);
    const currentTime = performance.now() * 0.001;
    orbs.forEach(orb => drawSingleOrb(orb, currentTime));
    requestAnimationFrame(animateOrbs);
  }
  animateOrbs();
}
runOrbEffectIndependent(document.getElementById('orb-canvas2'), [
  { x: 0.3, y: 0.4, r: 100, color: ['#18aaff', '#000000'], dx: 0.12, dy: 0.09, speed: 1.4 },
  { x: 0.7, y: 0.5, r: 90, color: ['#18aaff', '#18aaff'], dx: -0.09, dy: 0.11, speed: 1.1 },
  { x: 0.5, y: 0.7, r: 70, color: ['#18aaff', '#18aaff'], dx: 0.07, dy: -0.13, speed: 1.2 },
  { x: 0.6, y: 0.3, r: 60, color: ['#18aaff', '#18aaff'], dx: -0.11, dy: 0.08, speed: 1.6 }
]);

// Mouse movement
const cursor = document.getElementById('cursor-glow');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});
document.addEventListener('click', () => {
  cursor.classList.add('burst');
  setTimeout(() => cursor.classList.remove('burst'), 300);
});
function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.3;
  cursorY += (mouseY - cursorY) * 0.3;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();
document.querySelectorAll('a, button, .bg-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// form
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const form = this;
  const formData = new FormData(form);
  const messageBox = document.getElementById("messageBox");
  fetch("", {
    method: "POST",
    body: formData
  })
  .then(response => {
    messageBox.textContent = "Sent Successfully";
    messageBox.style.color = "#fff";
    messageBox.style.backgroundColor = "#28a745";
    messageBox.style.display = "block";
    form.reset();

    setTimeout(() => {
      messageBox.style.display = "none";
    }, 3000);
  })
  .catch(error => {
    messageBox.textContent = "Error";
    messageBox.style.color = "#fff";
    messageBox.style.backgroundColor = "#dc3545";
    messageBox.style.display = "block";

    setTimeout(() => {
      messageBox.style.display = "none";
    }, 2000);
    console.error(error);
  });
});

//Social
document.querySelectorAll(".open-modal").forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();
    const targetId = this.getAttribute("data-target");
    document.getElementById(targetId).style.display = "block";
  });
});
document.querySelectorAll(".modal .close").forEach(closeBtn => {
  closeBtn.addEventListener("click", function() {
    this.closest(".modal").style.display = "none";
  });
});
window.addEventListener("click", function(event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
});

//Swiper
function getEffectByScreenSize() {
  return window.innerWidth <= 800 ? 'cube' : 'coverflow';
}
var swiper = new Swiper(".mySwiper", {
  effect: getEffectByScreenSize(), 
  grabCursor: true,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  coverflowEffect: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    slideShadows: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    801: {
      slidesPerView: 3,
    },
    0: {
      slidesPerView: 1,
    }
  }
});

window.addEventListener('resize', function () {
  swiper.destroy(true, true); 
  swiper = new Swiper(".mySwiper", {
    effect: getEffectByScreenSize(),
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      801: {
        slidesPerView: 3,
      },
      0: {
        slidesPerView: 1,
      }
    }
  });
});
function showImage(src) {
  const popup = document.getElementById('popup');
  const popupImg = document.getElementById('popup-img');
  popupImg.src = src;
  popup.style.display = 'flex';
}

// logo in project
const links = document.querySelectorAll(".project-link");
const overlay = document.getElementById("transition-overlay");
const logo = document.querySelector(".transition-logo");
links.forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetURL = this.href;
    overlay.style.display = "flex";
    logo.style.animation = "logo-in 0.8s ease-in-out forwards";
    setTimeout(() => {
      logo.style.animation = "logo-out 0.8s ease-in-out forwards";
    }, 1000);
    setTimeout(() => {
      window.location.href = targetURL;
    }, 1800);
  });
});

// buttom in project
const viewMoreBtn = document.getElementById("viewMoreBtn");
const allProjects = document.querySelectorAll(".project-card");
let isExpanded = false;
function updateVisibleProjects() {
  const screenWidth = window.innerWidth;
  let visibleCount = 6;
  if (screenWidth <= 820) {
    visibleCount = 2;
  } else if (screenWidth <= 1100) {
    visibleCount = 2;
  }
  allProjects.forEach((project, index) => {
    if (index < visibleCount) {
      project.style.display = "block";
    } else {
      project.classList.add("hidden-project");
      project.style.display = "none";
    }
  });
  isExpanded = false;
  viewMoreBtn.textContent = "View More";
}
viewMoreBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;
  const screenWidth = window.innerWidth;
  let visibleCount = 6;
  if (screenWidth <= 820) {
    visibleCount = 2;
  } else if (screenWidth <= 1100) {
    visibleCount = 2;
  }
  allProjects.forEach((project, index) => {
    if (index >= visibleCount) {
      project.style.display = isExpanded ? "block" : "none";
    }
  });
  viewMoreBtn.textContent = isExpanded ? "View Less" : "View More";
});
window.addEventListener("load", updateVisibleProjects);
window.addEventListener("resize", updateVisibleProjects);

// Ascension button
window.onscroll = function() {
  let btn = document.getElementById("scrollTopBtn");
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
}
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
