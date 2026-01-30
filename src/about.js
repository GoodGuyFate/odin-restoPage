import AboutImage from "./assets/images/interior.jpg";

export function loadAbout() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("content", "fade-in", "about-content");

  const imageDiv = document.createElement("div");
  imageDiv.classList.add("image");
  const imgElement = new Image();
  imgElement.src = AboutImage;
  imgElement.alt = "Our restaurant interior";
  imageDiv.appendChild(imgElement);

  const photoCredit = document.createElement("p");
  photoCredit.classList.add("photo-credit");
  photoCredit.textContent = "Photo: Francisco Nogueira";
  imageDiv.appendChild(photoCredit);

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info");

  const header = document.createElement("h2");
  header.classList.add("info-header");
  header.textContent = "Our Story";

  const p1 = document.createElement("p");
  p1.classList.add("info-text");
  p1.textContent =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

  const p2 = document.createElement("p");
  p2.classList.add("info-text");
  p2.style.marginTop = "20px";
  p2.textContent =
    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

  infoDiv.appendChild(header);
  infoDiv.appendChild(p1);
  infoDiv.appendChild(p2);

  contentDiv.appendChild(imageDiv);
  contentDiv.appendChild(infoDiv);

  container.appendChild(contentDiv);
}
