import MapImage from "./assets/images/placeholder.svg"; 

export function loadContact() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("content", "fade-in", "contact-content");

 
  const infoDiv = document.createElement("div");
  infoDiv.classList.add("info");

  const header = document.createElement("h2");
  header.classList.add("info-header");
  header.textContent = "Get in Touch";


  const details = [
    { label: "Address", text: "123 Culinary Ave, New York, NY" },
    { label: "Phone", text: "+1 (555) 123-4567" },
    { label: "Email", text: "hello@restaurant.com" }
  ];

  details.forEach(item => {
    const detailDiv = document.createElement("div");
    detailDiv.style.marginTop = "25px";

    const label = document.createElement("p");
    label.classList.add("footer-label"); 
    label.textContent = item.label;

    const text = document.createElement("p");
    text.classList.add("info-text");
    text.textContent = item.text;

    detailDiv.appendChild(label);
    detailDiv.appendChild(text);
    infoDiv.appendChild(detailDiv);
  });

 
  const imageDiv = document.createElement("div");
  imageDiv.classList.add("image");
  const imgElement = new Image();
  imgElement.src = MapImage;
  imgElement.alt = "Map of our location";
  
  imageDiv.appendChild(imgElement);

  contentDiv.appendChild(infoDiv);
  contentDiv.appendChild(imageDiv);

  container.appendChild(contentDiv);
}