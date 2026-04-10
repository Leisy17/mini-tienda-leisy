const categories = {
  category1: "Tecnología",
  category2: "Ropa",
  category3: "Electrodoméstico",
  category4: "Automóviles",
};

const products = {
  p1: {
    name: "Smartphone",
    category: "Tecnología",
    price: 800000,
    discount: 0.15,
    image:
      "https://luma.com.co/cdn/shop/files/Mesa_de_trabajo_1_671af51e-623e-4e79-abec-09de3af0e9af.png?v=1761169070",
  },
  p2: {
    name: "Blusa de Mujer Rosada",
    category: "Ropa",
    price: 120000,
    discount: 0,
    image:
      "https://arturocalle.vteximg.com.br/arquivos/ids/776196/MUJER-BLUSA-10147876-ROSADO-599_1.jpg?v=638920088968500000?1775088000013",
  },
  p3: {
    name: "Lavadora 20 Kg Gris",
    category: "Electrodoméstico",
    price: 1500000,
    discount: 0.2,
    image: "https://media.falabella.com/sodimacCO/558894/public",
  },
  p4: {
    name: "Set Protector Silla PVC",
    category: "Automóviles",
    price: 236900,
    discount: 0.37,
    image: "https://media.falabella.com/sodimacCO/617890/public",
  },
  p5: {
    name: "Smartphone",
    category: "Tecnología",
    price: 800000,
    discount: 0.15,
    image:
      "https://luma.com.co/cdn/shop/files/Mesa_de_trabajo_1_671af51e-623e-4e79-abec-09de3af0e9af.png?v=1761169070",
  },
  p6: {
    name: "Blusa de Mujer Rosada",
    category: "Ropa",
    price: 120000,
    discount: 0,
    image:
      "https://arturocalle.vteximg.com.br/arquivos/ids/776196/MUJER-BLUSA-10147876-ROSADO-599_1.jpg?v=638920088968500000?1775088000013",
  },
  p7: {
    name: "Lavadora 20 Kg Gris",
    category: "Electrodoméstico",
    price: 1500000,
    discount: 0.2,
    image: "https://media.falabella.com/sodimacCO/558894/public",
  },
  p8: {
    name: "Set Protector Silla PVC",
    category: "Automóviles",
    price: 236900,
    discount: 0.37,
    image: "https://media.falabella.com/sodimacCO/617890/public",
  },
  p9: {
    name: "Smartphone",
    category: "Tecnología",
    price: 800000,
    discount: 0.15,
    image:
      "https://luma.com.co/cdn/shop/files/Mesa_de_trabajo_1_671af51e-623e-4e79-abec-09de3af0e9af.png?v=1761169070",
  },
  p10: {
    name: "Blusa de Mujer Rosada",
    category: "Ropa",
    price: 120000,
    discount: 0,
    image:
      "https://arturocalle.vteximg.com.br/arquivos/ids/776196/MUJER-BLUSA-10147876-ROSADO-599_1.jpg?v=638920088968500000?1775088000013",
  },
  p11: {
    name: "Lavadora 20 Kg Gris",
    category: "Electrodoméstico",
    price: 1500000,
    discount: 0.2,
    image: "https://media.falabella.com/sodimacCO/558894/public",
  },
  p12: {
    name: "Set Protector Silla PVC",
    category: "Automóviles",
    price: 236900,
    discount: 0.37,
    image: "https://media.falabella.com/sodimacCO/617890/public",
  },
};

function categoriesRadio(id, name) {
  return `
    <div class="custom-control custom-radio">
        <input type="radio" id="${id}" name="customRadio" class="custom-control-input" value="${name}">
        <label class="custom-control-label" for="${id}">${name}</label>
    </div>
    `;
}

function createCardTemplate(product) {
  const hasDiscount = product.discount > 0;
  const finalPrice = (product.price * (1 - product.discount)).toFixed(0);

  const oldPriceHTML = hasDiscount
    ? `<small class="text-muted" style="text-decoration: line-through;">$${product.price}</small>`
    : "";

  const discountBadge = hasDiscount
    ? `<span class="badge badge-danger">-${product.discount * 100}%</span>`
    : "";

  return `
    <div class="card" style="width: 18rem; margin: 10px;">
        <img class="card-img-top product-img" src="${product.image}" alt="${product.name}">
        <div class="card-body text-center" style="display:flex; justify-content: center; align-items: center; flex-direction: column; min-height: 150px;">
            <h5 class="card-title" style="margin: 0;">${product.name}</h5>
            <p class="card-text text-muted small">${product.category}</p>
            
            <div class="price-section" style="margin-top: auto;">
                ${oldPriceHTML} 
                <div class="d-flex justify-content-center align-items-center" style="gap: 5px;">
                  <span class="h4 mb-0">$${finalPrice}</span>
                  ${discountBadge}
                </div>
            </div>
        </div>
        <div class="card-footer">
            <button class="btn btn-primary btn-block" onclick="addItemToCart(${finalPrice}, '${product.name}')">
                <i class="fa-solid fa-cart-plus"></i> Añadir al carrito
            </button>
        </div>
    </div>
    `;
}

function buildCards(productsList) {
  const container = document.getElementById("product-container");
  container.innerHTML = "";

  let htmlContent = "";
  for (const key in productsList) {
    htmlContent += createCardTemplate(productsList[key]);
  }
  container.innerHTML = htmlContent;
}

function buildFilters() {
  const filtersContainer = document.querySelector(".filters");
  let filtersHTML = categoriesRadio("all", "Todos");

  for (const key in categories) {
    filtersHTML += categoriesRadio(key, categories[key]);
  }
  filtersContainer.innerHTML = filtersHTML;
}

function createTag(finalPrice, productName) {
  return `
    <div class="d-flex align-items-center justify-content-between bg-white border rounded p-2 mb-2 w-100 shadow-sm" style="min-height: 60px; gap: 10px;">
        <div style="display:flex; flex-direction:column; min-width: 0; flex: 1;">
            <p class="m-0 font-weight-bold" style="font-size: 0.85rem; color: #333; line-height: 1.2; word-break: break-word;">
                ${productName}
            </p>
            <small style="color: purple; font-weight: bold;">$${finalPrice}</small>
        </div>
        
        <button type="button" 
                class="btn btn-sm text-danger d-flex align-items-center justify-content-center" 
                onclick="removeItemFromCart(this, ${finalPrice})"
                style="text-decoration: none; flex-shrink: 0; width: 30px; height: 30px; background: #fff5f5; border-radius: 50%;">
            <svg style="width: 16px; height: 16px;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
        </button>
    </div>
    `;
}

function removeItemFromCart(buttonElement, price) {
  cartTotal -= Number(price);
  
  cartCount--;

  const badge = document.getElementById("badge");
  const sideTotal = document.getElementById("total-pay");
  
  if (badge) badge.innerText = cartCount;
  if (sideTotal) sideTotal.innerText = cartTotal;

  buttonElement.parentElement.remove();

  if (cartCount === 0) {
    const sidebar = document.querySelector(".sidebar-container");
    sidebar.classList.replace("show", "hide");
    cartTotal = 0;
    sidebarSwitch = false;
  }
}

let cartCount = 0;
let cartTotal = 0;
function addItemToCart(finalPrice, productName) {
  cartCount++;
  cartTotal += finalPrice;
  const badge = document.getElementById("badge");
  if (badge) badge.innerText = cartCount;
  const sidebarList = document.getElementById("sidebar-list");
  const sidebarItem = document.createElement("div");
  sidebarItem.classList.add('sidebar-item');
  const sideTotal = document.getElementById("total-pay");
  sidebarItem.innerHTML += createTag(finalPrice, productName);
  sidebarList.appendChild(sidebarItem); 
  if (sideTotal) sideTotal.innerText = cartTotal;
}

function filterByCategory(category) {
  if (category === "Todos") {
    buildCards(products);
    return;
  }

  const filteredProducts = {};
  for (const key in products) {
    if (products[key].category === category) {
      filteredProducts[key] = products[key];
    }
  }
  buildCards(filteredProducts);
}

document.addEventListener("DOMContentLoaded", () => {
  buildFilters();
  buildCards(products);

  const filtersContainer = document.querySelector(".filters");
  filtersContainer.addEventListener("change", (event) => {
    if (event.target.classList.contains("custom-control-input")) {
      filterByCategory(event.target.value);
    }
  });
});
let sidebarSwitch = false;
const showSidebar = document.querySelector(".show-sidebar");
showSidebar.addEventListener("click", () => {
    if (cartCount) {
        const sidebar = document.querySelector(".sidebar-container");
        sidebarSwitch = !sidebarSwitch
        sidebar.classList.remove(sidebarSwitch ? "hide" : "show");
        sidebar.classList.add(sidebarSwitch ? "show" : "hide");
    }
});

let showFilters = false;
const showFilter = document.querySelector(".show-filter");
showFilter.addEventListener("click", () => {
    const filter = document.querySelector(".filters");
    showFilters = !showFilters
    filter.classList.remove(showFilters ? "hide" : "show");
    filter.classList.add(showFilters ? "show" : "hide");
});

const mediaQuery = window.matchMedia('(min-width: 992px)');

function handleTabletChange(e) {
    const filters = document.querySelector(".filters");
    
    if (e.matches) {
        filters.classList.remove("show", "hide");
    } else {
        filters.classList.add("hide");
    }
}
mediaQuery.addListener(handleTabletChange);

handleTabletChange(mediaQuery);
