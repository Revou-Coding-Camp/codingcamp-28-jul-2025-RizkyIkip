// Fungsi untuk update waktu
function updateTime() {
  const now = new Date();
  const timeString = now.toLocaleString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  const timeElement = document.getElementById("current-time");
  if (timeElement) {
    timeElement.textContent = timeString;
  }
}

// Mulai update waktu
updateTime();
setInterval(updateTime, 1000);

// Event listener untuk DOM loaded
document.addEventListener("DOMContentLoaded", function () {
  const navButtons = document.querySelectorAll(".nav-btn");

  navButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Hapus kelas aktif dari semua tombol
      navButtons.forEach((btn) => btn.classList.remove("active"));
      // Tambahkan kelas aktif ke tombol yang diklik
      this.classList.add("active");

      // Ambil target section dari data-target attribute
      const targetSection = this.getAttribute("data-target");

      // Scroll ke section yang dituju
      if (targetSection) {
        scrollToSection(targetSection);
      }
    });
  });

  // Set navbar active berdasarkan scroll
  window.addEventListener("scroll", updateActiveNavButton);

  addSkillsInteractivity();
});

// Fungsi helper untuk scroll ke section
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    const headerHeight = document.querySelector(".header").offsetHeight;
    const targetPosition = section.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }
}

// Fungsi untuk update active button berdasarkan scroll position
function updateActiveNavButton() {
  const sections = ["home", "profile", "myskils", "message"];
  const navButtons = document.querySelectorAll(".nav-btn");
  const headerHeight = document.querySelector(".header").offsetHeight;
  const scrollPosition = window.scrollY + headerHeight + 100;

  let currentSection = "";

  sections.forEach((sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        currentSection = sectionId;
      }
    }
  });

  // Update active button
  navButtons.forEach((button) => {
    button.classList.remove("active");
    const buttonTarget = button.getAttribute("data-target");
    if (buttonTarget === currentSection) {
      button.classList.add("active");
    }
  });
}

// Fungsi untuk submit form
function submitForm() {
  const name = document.getElementById("name")?.value || "";
  const birthdate = document.getElementById("birthdate")?.value || "";
  const genderElement = document.querySelector('input[name="gender"]:checked');
  const message = document.getElementById("reason")?.value || "";

  // Validasi input
  if (!name.trim()) {
    alert("Nama harus diisi!");
    return;
  }

  if (!birthdate) {
    alert("Tanggal lahir harus diisi!");
    return;
  }

  if (!genderElement) {
    alert("Jenis kelamin harus dipilih!");
    return;
  }

  if (!message.trim()) {
    alert("Pesan harus diisi!");
    return;
  }

  const gender = genderElement.value;

  // Update display elements
  updateDisplayElement("display-name", name);
  updateDisplayElement("display-gender", gender);
  updateDisplayElement("display-message", message);

  // Format dan tampilkan tanggal lahir
  if (birthdate) {
    const date = new Date(birthdate);
    const formattedDate = date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    updateDisplayElement("display-birthdate", formattedDate);
  }

  alert("Form berhasil disubmit!");
}

// Fungsi helper untuk update display element
function updateDisplayElement(elementId, value) {
  const element = document.getElementById(elementId);
  if (element) {
    element.textContent = value;
  }
}

// Fungsi untuk smooth scroll (alternatif)
function smoothScroll(target) {
  const element = document.querySelector(target);
  if (element) {
    const headerHeight = document.querySelector(".header").offsetHeight;
    const targetPosition = element.offsetTop - headerHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }
}

// Fungsi untuk menambahkan efek interaktif pada skills section
function addSkillsInteractivity() {
  const skillsCircles = document.querySelectorAll(".myskills-circle");

  skillsCircles.forEach((circle) => {
    circle.addEventListener("mouseenter", function () {
      this.style.backgroundColor = "#f0f0f0";
      this.style.transform = "scale(1.1)";
      this.style.transition = "all 0.3s ease";
    });

    circle.addEventListener("mouseleave", function () {
      this.style.backgroundColor = "white";
      this.style.transform = "scale(1)";
    });
  });
}

// Intersection Observer untuk animasi saat scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe semua section untuk animasi
window.addEventListener("load", () => {
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(section);
  });
});
