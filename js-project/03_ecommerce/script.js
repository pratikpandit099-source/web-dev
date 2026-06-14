document.addEventListener("DOMContentLoaded", () => {
  let products = [
    { id: 1, name: "product 1", price: 29.99 },
    { id: 2, name: "product 2", price: 25.99 },
    { id: 3, name: "product 3", price: 26.99 },
  ];

  const cart = [];
  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML =
      // by adding innerHTML we cn add html tags and classes from js file
      // price = .999 then it make it to .99
      `<span>${product.name} : $${product.price.toFixed(2)}</span>
      <button data-id = "${product.id}" >Add to cart </button>
  
        `;
    productList.appendChild(productDiv);
      
  })
  async function fetchproduct() {
    try {
      console.log("fetching products.");
      const response = await fetch("https://fakestoreapi.com/products");
      const data = await response.json();
      console.log("data")
      products = data;
      renderProducts();
      

    } catch (error) {
      console.log("Error fetching Error")
      
    }
  }
  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") { // eventlistener react only when we clicked on button tag
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find(p => p.id === productId);
      addToCart(product);
    }
  });
  function renderProducts() {
    productList.innerHTML = "";
    products.forEach(product => {
      const productDiv = document.createElement("div");
      productDiv.classList.add("product")
      productDiv.innerHTML = `
      <img
        src="${product.image}"
        width="100"
      >

      <h3>${product.title}</h3>

      <p>
        $${product.price.toFixed(2)}
      </p>

      <button data-id="${product.id}">
        Add to Cart
      </button>
      `;
      productList.appendChild(productDiv);
        })
  }
  function addToCart(product) {
    
    cart.push(product);
    console.log(product);
    console.log(cart);
    renderCart();
  }
  function renderCart() {
    cartItems.innerText = "";
    let totalPrice = 0;
    if (cart.length) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((item, index)=> {
        totalPrice += item.price
        const cartItem = document.createElement("div");
       cartItem.innerHTML = `
  ${item.title}
  $${item.price.toFixed(2)}
  <button class="remove-btn"data-index="${index}" 
  style="background-color: #6200ea;
  border: none;
  padding: 10px;
  color: white;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;"
  >Remove</button>

  
`;
        cartItems.appendChild(cartItem);
        totalPriceDisplay.textContent = `
         ${totalPrice.toFixed(2)}
        `;
      })
    } else {
      emptyCartMessage.classList.remove("hidden");
      totalPriceDisplay.textContent = `
         0.00
`
      cartTotalMessage.classList.add("hidden");

    }
  }
  function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
    console.log("Removing item...");
    console.log(cart);
  }
  
  checkOutBtn.addEventListener("click", ()=> {
    cart.length = 0;
    alert("Checkout Successfully")
    renderCart();
  })
  cartItems.addEventListener("click", (e) => { // e.target means it goes to button 
    if (e.target.classList.contains("remove-btn")){
      const index = parseInt(e.target.getAttribute("data-index"));
      removeFromCart(index)
    }
    
  })
  fetchproduct();
 
});