export function loadMenu() {
  const container = document.getElementById("content-container");
  container.innerHTML = "";

  const contentDiv = document.createElement("div");

  contentDiv.classList.add("content", "fade-in", "menu-content");

  const menuWrapper = document.createElement("div");
  menuWrapper.classList.add("menu-wrapper");

  const menuTitle = document.createElement("h2");
  menuTitle.classList.add("info-header", "menu-title");
  menuTitle.textContent = "Seasonal Menu";
  menuWrapper.appendChild(menuTitle);

  const categories = [
    {
      name: "Starters",
      dishes: [
        {
          name: "Sourdough & Cultured Butter",
          price: "8",
          desc: "House-made loaf with sea salt and smoked honey butter",
        },
        {
          name: "Oysters on the Half Shell",
          price: "24",
          desc: "Six East Coast oysters with hibiscus mignonette",
        },
        {
          name: "Hamachi Crudo",
          price: "21",
          desc: "Pickled fresno chili, yuzu vinaigrette, and radish",
        },
      ],
    },
    {
      name: "Small Plates",
      dishes: [
        {
          name: "Roasted Marrow",
          price: "22",
          desc: "Herb crust, toasted sourdough, and parsley salad",
        },
        {
          name: "Burrata & Peach",
          price: "18",
          desc: "Aged balsamic, fresh mint, and toasted pine nuts",
        },
        {
          name: "Crispy Octopus",
          price: "26",
          desc: "Saffron aioli, fingerling potatoes, and smoked paprika",
        },
        {
          name: "Steak Tartare",
          price: "23",
          desc: "Hand-cut prime beef, capers, egg yolk, and rye crisps",
        },
      ],
    },
    {
      name: "From the Garden",
      dishes: [
        {
          name: "Charred Broccolini",
          price: "14",
          desc: "Garlic chips, chili oil, and preserved lemon",
        },
        {
          name: "Heirloom Beets",
          price: "16",
          desc: "Whipped goat cheese, pistachio crumble, and honey",
        },
        {
          name: "Maitake Mushrooms",
          price: "17",
          desc: "Miso butter, scallions, and sesame seeds",
        },
      ],
    },
    {
      name: "Mains",
      dishes: [
        {
          name: "Wild Bass",
          price: "38",
          desc: "Fennel puree, braised leeks, and lemon brown butter",
        },
        {
          name: "Dry Aged Striploin",
          price: "52",
          desc: "Red wine jus, roasted garlic, and watercress",
        },
        {
          name: "Duck Confit",
          price: "42",
          desc: "Spiced plum reduction, parsnip mash, and wilted greens",
        },
        {
          name: "Truffle Tagliatelle",
          price: "36",
          desc: "Fresh pasta, black truffle, and 24-month aged parmesan",
        },
      ],
    },
    {
      name: "Desserts",
      dishes: [
        {
          name: "Dark Chocolate Ganache",
          price: "14",
          desc: "Salted caramel, espresso soil, and vanilla bean gelato",
        },
        {
          name: "Lemon Thyme Tart",
          price: "12",
          desc: "Shortbread crust with whipped mascarpone",
        },
        {
          name: "Poached Pears",
          price: "13",
          desc: "Red wine reduction, cinnamon, and honeycomb",
        },
      ],
    },
  ];

  categories.forEach((category) => {
    const catTitle = document.createElement("h3");
    catTitle.classList.add("menu-category");
    catTitle.textContent = category.name;
    menuWrapper.appendChild(catTitle);

    category.dishes.forEach((dish) => {
      const dishDiv = document.createElement("div");
      dishDiv.classList.add("menu-item");

      dishDiv.innerHTML = `
        <div class="dish-info">
          <span class="dish-name">${dish.name}</span>
          <span class="dish-price">${dish.price}</span>
        </div>
        <p class="dish-desc">${dish.desc}</p>
      `;
      menuWrapper.appendChild(dishDiv);
    });
  });

  contentDiv.appendChild(menuWrapper);
  container.appendChild(contentDiv);
}
