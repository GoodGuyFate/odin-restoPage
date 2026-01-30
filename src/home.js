import HeroImage from "./assets/images/restaurant.jpg";

export function loadHome() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("content",);
  contentDiv.classList.add("fade-in");

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info");

  const infoHeader = document.createElement("h2");
  infoHeader.classList.add("info-header");
  infoHeader.textContent = "Connect with the faces behind your food";

  const infoText = document.createElement("p");
  infoText.classList.add("info-text");
  infoText.textContent =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed et felis vulputate eros sollicitudin ultricies. Aenean scelerisque pellentesque risus, id scelerisque nisi suscipit in. Nam sit amet risus nunc. In interdum rhoncus nunc sit amet sodales. Fusce consectetur nisl vitae posuere facilisis. In vel turpis diam.";

  infoDiv.appendChild(infoHeader);
  infoDiv.appendChild(infoText);

  const imageDiv = document.createElement("div");
  imageDiv.classList.add("image");

  const imgElement = new Image();
  imgElement.src = HeroImage;
  imgElement.alt =
    "A guest enjoying a coffee and dessert at a restaurant table.";

  imageDiv.appendChild(imgElement);

  contentDiv.appendChild(infoDiv);
  contentDiv.appendChild(imageDiv);

  container.appendChild(contentDiv);
}
