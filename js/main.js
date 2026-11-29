let isNavOpen = false;

function validateLogin() {
  const username = document.getElementById("uname").value.trim();
  const password = document.getElementById("pwd").value;
  const modal = document.querySelector(".modal");

  if (username === "admin" && password === "password123") {
    window.location.href = "index.html";
  } else {
    console.log("Invalid credentials");
    if (modal) {
      modal.style.display = "block";
    }
  }
}

function dismissModal() {
  const modal = document.querySelector(".modal");
  if (modal) {
    modal.style.display = "none";
  }
}

function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  if (!sidebar) return;

  isNavOpen = !isNavOpen;

  if (isNavOpen) {
    sidebar.style.width = "240px";
    sidebar.classList.add("open");
  } else {
    sidebar.style.width = "50px";
    sidebar.classList.remove("open");
  }
}
