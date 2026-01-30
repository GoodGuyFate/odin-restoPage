import "./styles.css";
import { loadHome } from "./home.js";
import { loadAbout } from "./about.js";
import { loadMenu } from "./menu.js";
import { loadContact } from "./contact.js";
import { loadReservations } from "./reservations.js";
import { loadFooter } from "./footer.js";

loadHome()
loadFooter();
document.querySelector("#home-btn").classList.add("active");

function switchTab(button, loadFunction) {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  document.querySelectorAll(".nav-container button").forEach((btn) => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  loadFunction();
}
const homeButton = document.querySelector("#home-btn");
const aboutButton = document.querySelector("#about-btn");
const menuButton = document.querySelector("#menu-btn");
const contactButton = document.querySelector("#contact-btn");
const resBtn = document.querySelector(".btn-outline");

homeButton.addEventListener("click", (e) => switchTab(e.target, loadHome));
aboutButton.addEventListener("click", (e) => switchTab(e.target, loadAbout));
menuButton.addEventListener("click", (e) => switchTab(e.target, loadMenu));
contactButton.addEventListener("click", (e) => switchTab(e.target, loadContact));
resBtn.addEventListener("click", (e) => switchTab(e.target, loadReservations));
