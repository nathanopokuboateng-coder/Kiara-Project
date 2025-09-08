// Fetch products from products.json
async function fetchProducts() {
  try {
    const res = await fetch("../assets/js/products.json");
    if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
    return await res.json();
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw error;
  }
}

async function loadCategories() {
  const products = await fetchProducts();
  console.log(products);
  const container = document.getElementById("collections");
  const urlParams = new URLSearchParams(window.location.search);
  const categoryId = urlParams.get("id");
  const visibleCount = 3;

  let MainProduct = null;

  try {
    if (!Array.isArray(products) || products.length === 0) {
      console.error("No items available to display.");
      container.innerHTML = `<p>No products available.</p>`;
      return;
    }

    // Use categoryId from URL if available, otherwise default to 2
    const filteredProducts = products.filter((product) => product.categoryId == (categoryId || 2));

    MainProduct = {
      items: filteredProducts,
      startIndex: 0,
      renderProduct: function () {
         if (!products) {
                    console.error("Products container not found in the DOM.");
                    return;
                }

        
        let html = '';
         html = `
            <button id="prev-product-btn" class="button" ${this.startIndex === 0 ? 'disabled' : ''}><<</button>
          `;
        const endIndex = Math.min(this.startIndex + visibleCount, this.items.length);
        for (let i = this.startIndex; i < endIndex; i++) {
          const item = this.items[i];
          html += `        
            <div class="product-categories">
            
                <div class="product-category">
                    <figure>
                        <a href="coming.soon.html?id=${item.id}">
                            <img src="${item.photo}" class="img-fluid" width="380" height="500" alt="${item.name}">
                            <figcaption>
                            <h3>${item.name}</h3>
                              <p>${item.description}</p>
                            </figcaption>
                        </a>
                    </figure>
                </div>
            </div>
        `;
        }
        html = `
          ${html}
            <button id="next-product-btn" class="button" ${endIndex >= this.items.length ? 'disabled' : ''}>>></button>
          `;
        container.innerHTML = html;

        // Add event listeners for navigation if buttons exist
        const nextBtn = document.getElementById('next-product-btn');
        const prevBtn = document.getElementById('prev-product-btn');
        if (nextBtn) nextBtn.onclick = () => nextProductItem();
        if (prevBtn) prevBtn.onclick = () => prevProductItem();
      }
    };

    // Display the first three items after initialization
    MainProduct.renderProduct();
  } catch (error) {
    console.error("Failed to initialize product:", error);
  }

  // Navigation functions
  function nextProductItem() {
    if (MainProduct) {
      if (MainProduct.startIndex + visibleCount < MainProduct.items.length) {
        MainProduct.startIndex++;
        MainProduct.renderProduct();
      }
    } else {
      console.error("MainProduct is not initialized yet.");
    }
  }

  function prevProductItem() {
    if (MainProduct) {
      if (MainProduct.startIndex > 0) {
        MainProduct.startIndex--;
        MainProduct.renderProduct();
      }
    } else {
      console.error("MainProduct is not initialized yet.");
    }
  }
}


// Call loadProducts after its definition
// loadCategories(); // Removed to avoid duplicate/unconditional call

async function loadArrival() {
  const products = await fetchProducts();
  console.log(products);
  const container = document.getElementById("newitem");
  if (!container) return;

  // Get categoryId from URL if present
  const urlParams = new URLSearchParams(window.location.search);
  const categoryId = urlParams.get("id");

  const filteredProducts = products.filter((product) => product.categoryId == 3);

  container.innerHTML = ""; // Clear previous content
  if (filteredProducts.length === 0) {
    container.innerHTML = `<p>No products found for this category.</p>`;
  } else {
    filteredProducts.forEach((item) => {
      container.innerHTML += `        
          <div class="product-item">
              <figure>
                  <a href="coming.soon.html?id=${item.id}">
                      <img src="${item.photo}" class="img-fluid" width="300" height="400" alt="${item.name}">
                  </a>
                  <figcaption>
                          <h3>${item.name}</h3>
                          <p>$${item.price}</p>
                      </figcaption>
              </figure>
          </div>
      `;
    });
  }
}
// Call loadProducts after its definition
async function loadAllProducts() {
  const products = await fetchProducts();
  console.log(products);
  const container = document.getElementById("best-sellers");
  if (!container) return;

  // Get categoryId from URL if present
  const urlParams = new URLSearchParams(window.location.search);
  const categoryId = urlParams.get("id");

  const filteredProducts = products.filter((product) => product.categoryId == 4);
  container.innerHTML = ""; // Clear previous content
  if (filteredProducts.length === 0) {
    container.innerHTML = `<p>No products found for this category.</p>`;
  } else {
    filteredProducts.forEach((item) => {
      container.innerHTML += `        
          <div class="product-item">
              <figcaption>
                  <figure> <a href="coming.soon.html?id=${item.id}">
                  <img src="${item.photo}" width="400" height="300"  class="img-fluid" alt="${item.name}">
                  <h3>${item.name}</h3>
                  <p>${item.price}</p>
                  </a></figure>
              </figcaption>
          </div>
      `;
    });
  }
}

// Define loadProduct function to show product details
async function loadProduct() {
  // Get productId from URL if present
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const productDetailsContainer = document.getElementById("product-details");
  if (!productDetailsContainer) return;
  try {
    const products = await fetchProducts();
    const product = products.find((p) => p.id == productId);

    if (!product) {
      productDetailsContainer.innerHTML = "<p>Product not found.</p>";
      return;
    }

    productDetailsContainer.innerHTML = `
       <div class="row">
                     <div class="col-md-8 col-sm-12 left-column">
                         <img data-image="black" src="${product.photo}" width="300px" height="200px">
                     </div>
                     <div class="col-md-4 col-sm-12">
                        <div class="product-description">
                            <h3>${product.name}</h3>
                            <p>${product.description}</p>
                          </div>
                  
                          <!-- Product Configuration -->
                          <div class="product-configuration">
                  
                            <!-- Product Color -->
                            <div class="product-color">
                              <span>Color</span>
                  
                              <div class="color-choose">
                                <div>
                                  <input data-image="red" type="radio" id="red" name="color" value="red" checked>
                                  <label for="red"><span></span></label>
                                </div>
                                <div>
                                  <input data-image="blue" type="radio" id="blue" name="color" value="blue">
                                  <label for="blue"><span></span></label>
                                </div>
                                <div>
                                  <input data-image="black" type="radio" id="black" name="color" value="black">
                                  <label for="black"><span></span></label>
                                </div>
                              </div>
                  
                            </div>
                  
                            <!-- Product Configuration -->
                            <div class="product-config">
                              <span>Size</span>
                  
                              <div class="cable-choose">
                                <button>Large</button>
                                <button>Medium</button>
                                <button>Small</button>
                              </div>
                            </div>
                          </div>
                  
                          <!-- Product Pricing -->
                          <div class="product-price">
                            <span>$ ${product.price}</span>
                            <a href="cart.html">Buy now</a>
                          </div>
                     </div>
                 </div>
    `;
  } catch (err) {
    productDetailsContainer.innerHTML = "error loading product details.";
  }
}

async function loadCategoryProducts() {
  const products = await fetchProducts();
  const container = document.getElementById("catalogue");
  if (!container) return;

  // Get categoryId from URL if present
  const urlParams = new URLSearchParams(window.location.search);
  const categoryId = urlParams.get("id");

  const filteredProducts = products.filter((product) => product.categoryId == 1);

  container.innerHTML = ""; // Clear previous content
  if (filteredProducts.length === 0) {
    container.innerHTML = "<p class='col-12 text-center'>No products found for this category.</p>";
    return;
  }
  filteredProducts.forEach((item) => {
    container.innerHTML += `
<div class="col-md-3 col-sm-12 text-center">
<a href="single-product.html?id=${item.id}">
<div class="card">
<img src="${item.photo}" width="400" height="500" class="inner-img" />
</div>
<h6>${item.name}</h6>
</a>
</div>
`;
  });
}

function toggleDropdown() {
  document.getElementById("homeDropdown").classList.toggle("show");
}
function toggleDropdown1() {
  document.getElementById("shopDropdown").classList.toggle("show");

}
function toggleDropdown2() {
  document.getElementById("blogDropdown").classList.toggle("show");
}
function toggleDropdown3() {
  document.getElementById("pagesDropdown").classList.toggle("show");
}
function toggleDropdown4() {
  document.getElementById("comingSoonDropdown").classList.toggle("show");
}
window.onclick = function (event) {
  // Only close dropdowns if the click is outside any dropdown button or dropdown content
  if (
    !event.target.closest('.dropdown') &&
    !event.target.closest('.dropdown-content') &&
    !event.target.closest('.dropdown-content1') &&
    !event.target.closest('.dropdown-content2') &&
    !event.target.closest('.dropdown-content3') &&
    !event.target.closest('.dropdown-content4')
  ) {
    const dropdownClasses = [
      "dropdown-content",
      "dropdown-content1",
      "dropdown-content2",
      "dropdown-content3",
      "dropdown-content4"
    ];
    dropdownClasses.forEach(className => {
      var dropdowns = document.getElementsByClassName(className);
      for (var i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
          openDropdown.classList.remove('show');
        }
      }
    });
  }
};

// Ensure DOM is loaded before querying elements and calling functions
document.addEventListener('DOMContentLoaded', function () {
  // Handle shop-item click for subcategories
  const shopsitem = document.querySelectorAll(".shop-item");
  if (shopsitem.length > 0) {
    shopsitem.forEach((item) => {
      item.addEventListener("click", () => {
        const categoryId = item.dataset.categoryId;
        if (categoryId !== undefined && categoryId !== null && categoryId !== 1) {
          if (typeof displaySubCategories === "function") {
            displaySubCategories(categoryId);
          } else {
            console.error("displaySubCategories function is not defined.");
          }
        } else {
          console.error("shop-item missing data-category-id attribute:", item);
        }
      });
    });
  }

  // Only call loadProduct if the product-details container exists
  if (document.getElementById("product-details"))
    loadProduct();

  // Only call loadAllProducts if the best-sellers container exists
  if (document.getElementById("best-sellers"))
    loadAllProducts();

  // Only call loadArrival if the newitem container exists
  if (document.getElementById("newitem"))
    loadArrival();

  // Only call loadCategories if the collections container exists
  if (document.getElementById("collections"))
    loadCategories();

  // Only call loadCategoryProducts if the catalogue container exists
  if (document.getElementById("catalogue"))
    loadCategoryProducts();
});
