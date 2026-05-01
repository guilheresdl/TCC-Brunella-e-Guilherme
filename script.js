let currentProfile = "Pai/Responsável";

function showScreen(screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(function(screen) {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

function goToLogin(profile) {
  currentProfile = profile;
  document.getElementById("profileText").textContent = "Entrando como " + profile;
  showScreen("login");
}

function openDashboard() {
  document.getElementById("currentProfile").textContent = currentProfile;
  document.getElementById("configProfile").textContent = currentProfile;
  showScreen("dashboard");
}

function logout() {
  showScreen("home");
}
