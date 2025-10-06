const sidebar = document.querySelector(".sidebar");
const toggleBtn = document.getElementById("toggle-btn");
const navLinks = document.querySelectorAll(".nav-links li");
const contentArea = document.getElementById("content-area");

// Sidebar toggle
toggleBtn.addEventListener("click", () => {
  if (window.innerWidth <= 768) {
    sidebar.classList.toggle("open");
  } else {
    sidebar.classList.toggle("close");
  }
});

// Responsive fix on resize
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) sidebar.classList.remove("open");
});

// Page sections content
const sections = {
  home: {
    title: "Welcome Home",
    text: "Welcome home — explore this interactive and responsive sidebar interface designed with HTML, CSS, and JavaScript."
  },
  profile: {
    title: "Profile",
    text: "Passionate and detail-oriented Data Analyst with a strong foundation in Python, AI, and data visualization."
  },
  messages: {
    title: "Messages Center",
    text: "View and reply to your recent messages here. Stay connected with your contacts."
  },
  settings: {
    title: "Settings",
    text: `
      Customize your preferences below. <br><br>
      <button id="mode-toggle" class="mode-btn"><i class="fas fa-moon"></i> <span>Dark Mode</span></button>
    `
  },
  logout: {
    title: "Logged Out",
    text: "You have been successfully logged out. See you soon!"
  }
};

// Content switcher
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const section = link.getAttribute("data-section");
    const { title, text } = sections[section];

    contentArea.innerHTML = `
      <h1>${title}</h1>
      <p>${text}</p>
    `;

    // Reattach mode toggle listener if settings section is open
    if (section === "settings") {
      const modeToggle = document.getElementById("mode-toggle");
      modeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        const icon = modeToggle.querySelector("i");
        const textSpan = modeToggle.querySelector("span");

        if (document.body.classList.contains("dark")) {
          icon.classList.replace("fa-moon", "fa-sun");
          textSpan.textContent = "Light Mode";
        } else {
          icon.classList.replace("fa-sun", "fa-moon");
          textSpan.textContent = "Dark Mode";
        }
      });
    }

    // Logout action
    if (section === "logout") {
      setTimeout(() => {
        alert("You have been logged out!");
        location.reload();
      }, 1000);
    }
  });
});
