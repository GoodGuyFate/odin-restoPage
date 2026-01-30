export function loadFooter() {
  const footerContainer = document.createElement("div");
  footerContainer.classList.add("footer-container");

  const footerSection1 = document.createElement("div");
  footerSection1.classList.add("footer-section");

  const footerLabel = document.createElement("p");
  footerLabel.classList.add("footer-label");
  footerLabel.textContent = "Location";

  const address = document.createElement("p");
  address.textContent = "123 Culinary Ave, New York, NY";

  footerSection1.appendChild(footerLabel);
  footerSection1.appendChild(address);

  const footerSection2 = document.createElement("div");
  footerSection2.classList.add("footer-section");

  const footerLabel2 = document.createElement("p");
  footerLabel2.classList.add("footer-label");
  footerLabel2.textContent = "Hours";

  const dates = document.createElement("p");
  dates.textContent = "Mon — Sun: 5pm — 11pm";

  footerSection2.appendChild(footerLabel2);
  footerSection2.appendChild(dates);

  const footerSection3 = document.createElement("div");
  footerSection3.classList.add("footer-section");

  const footerLabel3 = document.createElement("p");
  footerLabel3.classList.add("footer-label");
  footerLabel3.textContent = "Follow";

  const socialsDiv = document.createElement("div");
  socialsDiv.classList.add("footer-socials");

  const socialBtn = document.createElement("a");
  socialBtn.textContent = "GoodGuyFate";
  socialBtn.href = "https://github.com/GoodGuyFate";
  socialBtn.target = "_blank";
  socialBtn.rel = "noopener noreferrer";

  socialsDiv.appendChild(socialBtn);
  footerSection3.appendChild(footerLabel3);
  footerSection3.appendChild(socialsDiv);

  const footerBottom = document.createElement("div");
  footerBottom.classList.add("footer-bottom");

  const copyright = document.createElement("p");

  copyright.textContent = `© ${new Date().getFullYear()} GoodGuyFate. ALL RIGHTS RESERVED.`;

  footerBottom.appendChild(copyright);

  footerContainer.appendChild(footerSection1);
  footerContainer.appendChild(footerSection2);
  footerContainer.appendChild(footerSection3);
  footerContainer.appendChild(footerBottom);
  document.body.appendChild(footerContainer);
}
