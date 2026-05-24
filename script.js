const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  menu.classList.toggle('active');
});

const dropdownBtn = document.getElementById("dropdownBtn");
const subjectsDropdown = document.getElementById("subjectsDropdown");

dropdownBtn.addEventListener("click", () => {
  subjectsDropdown.classList.toggle("active");
});

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function search() {
  const value = searchInput.value.toLowerCase();

  if (value.includes("ჩვენ") || value.includes("about")) {
    window.location.href = "./about.html";
  }

  else if (value.includes("კონტაქტი") || value.includes("contact")) {
    window.location.href = "./contact.html";
  }

  else if (value.includes("რესურს")) {
    window.location.href = "./resources.html";
  }

  else if (value.includes("ქართული")) {
    window.location.href = "./georgian.html";
  }

  else if (value.includes("ინგლისური")) {
    window.location.href = "./english.html";
  }

  else if (value.includes("მათემატიკა")) {
    window.location.href = "./math.html";
  }

  else if (value.includes("რეგისტრაცია")) {
    window.location.href = "./registration.html";
  }

  else {
    alert("ვერ მოიძებნა გვერდი");
  }
}

searchBtn.addEventListener("click", search);

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    search();
  }
});