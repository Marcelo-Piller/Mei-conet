function toggleNotifications() {
  const dropdown = document.getElementById("notificationDropdown");
  dropdown.classList.toggle("show");
}

function markAsRead(el) {
  el.classList.remove("unread");
  updateNotificationCount();
}

function markAllAsRead() {
  document.querySelectorAll(".notification-item.unread").forEach(item => {
    item.classList.remove("unread");
  });
  updateNotificationCount();
}

function updateNotificationCount() {
  const unread = document.querySelectorAll(".notification-item.unread").length;
  const badge = document.getElementById("notificationCount");
  badge.textContent = unread > 0 ? unread : '';
}

function showUserMenu() {
  alert("Em breve: menu do usuário");
}

function navigateTo(destino) {
  alert("Navegar para: " + destino);
}

document.addEventListener("click", function (e) {
  const bell = document.querySelector(".notification-bell");
  const dropdown = document.getElementById("notificationDropdown");
  if (!bell.contains(e.target) && !dropdown.contains(e.target)) {
    dropdown.classList.remove("show");
  }
});

