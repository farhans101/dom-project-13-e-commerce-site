let cart = JSON.parse(localStorage.getItem("cart")) || [];
let totalPrice = parseFloat(localStorage.getItem("totalPrice")) || 0;

const addToCartButtons = document.querySelectorAll(".addToCart");
const cartItems = document.getElementById("cartItems");
const totalPriceElement = document.getElementById("totalPrice");
const buyNowBtn = document.getElementById("buyBtn");
window.addEventListener("load", () => {
    updateCartDisplay();
});


addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productName = button.getAttribute("data-name");
        const productPrice = parseFloat(button.getAttribute("data-price"));


        const existingProduct = cart.find(item => item.name === productName);

        if (existingProduct) {
            existingProduct.quantity += 1;
        }
        else {
            cart.push({
                name: productName,
                price: productPrice,
                quantity: 1
            })
        }

        totalPrice += productPrice;

        localStorage.setItem("cart", JSON.stringify(cart));
        localStorage.setItem("totalPrice", totalPrice.toFixed(2));

        updateCartDisplay();
    });
});

const updateCartDisplay = () => {
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
        
        ${item.name} - $${item.price} x ${item.quantity}
        <button class="removeBtn" data-index="${index}"> Remove </button>
        `;
        cartItems.appendChild(li);
    });

    totalPriceElement.innerText = totalPrice.toFixed(2);
    const removeButtons = document.querySelectorAll(".removeBtn");

    removeButtons.forEach(button => {
        button.addEventListener("click", () => {
            const index = button.getAttribute("data-index");
            removeCartItem(index);
        })
    })
}

const removeCartItem = (index) => {
    const item = cart[index];
    totalPrice -= item.price * item.quantity;

    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("totalPrice", totalPrice.toFixed(2));

    updateCartDisplay();
}

buyNowBtn.addEventListener("click", () => {
    if (cart.length > 0) {
        alert("Thank you for your purchase!");
        cart = [];
        totalPrice = 0;

        localStorage.removeItem("cart");
        localStorage.removeItem("totalPrice");

        updateCartDisplay();

    }

    else {
        alert("Your cart is empty!");
    }
});