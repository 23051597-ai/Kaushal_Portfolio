const links = document.querySelectorAll(".sidebar a");

links.forEach(link => {
  if (link.getAttribute("href") === window.location.pathname.split("/").pop()) {
    link.classList.add("active");
  }
});