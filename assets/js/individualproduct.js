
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

const container = document.getElementById('product-container');
const urlParams = new URLSearchParams(window.location.search);
const categoryId = urlParams.get("id");
const visibleCount = 3;

let MainProduct = null;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const products = await fetchProducts();
    if (!Array.isArray(products) || products.length === 0) {
      console.error("No items available to display.");
      container.innerHTML = `<p>No products available.</p>`;
      return;
    }

    // Use categoryId from URL if available, otherwise default to 2
    const filteredProducts = products.filter((product) => product.categoryId == (categoryId || 2));

    MainProduct   = {
      items: filteredProducts,
      startIndex: 0,
      renderProduct: function () {
        let html = '';
        const endIndex = Math.min(this.startIndex + visibleCount, this.items.length);
        for (let i = this.startIndex; i < endIndex; i++) {
          const item = this.items[i];
          html += `
            <div class="product-categories">
              <div class="product-category">
                <figure>
                  <a href="coming.soon.html?id=${item.id}">
                    <img src="${item.photo}" class="img-fluid" width="400" height="300" alt="${item.name}">
                    <figcaption>
                      <h6>${item.name}</h6>
                      <p>${item.description}</p>
                    </figcaption>
                  </a>
                </figure>
              </div>
            </div>
          `;
        }
        html = `
          <button id="prev-product-btn" ${this.startIndex === 0 ? 'disabled' : ''}>Previous</button>
          ${html}
          <button id="next-product-btn" ${endIndex >= this.items.length ? 'disabled' : ''}>Next</button>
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
});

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
