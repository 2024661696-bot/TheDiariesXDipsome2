
document.addEventListener("DOMContentLoaded", function () {
    const STORAGE_KEY = "restaurantCart";

    const cartItemsContainer = document.getElementById("cart-items");
    const cartTotalElement = document.getElementById("cart-total");
    const cartCountElements = document.querySelectorAll(".cart-count");
    const clearCartButton = document.querySelector(".clear-cart");
    const checkoutButton = document.querySelector(".checkout-cart");

    // Load the saved cart.
    let cart = [];

    try {
        const savedCart = localStorage.getItem(STORAGE_KEY);
        const parsedCart = savedCart ? JSON.parse(savedCart) : [];

        if (Array.isArray(parsedCart)) {
            cart = parsedCart.filter(function (item) {
                return (
                    item &&
                    typeof item.name === "string" &&
                    Number.isFinite(Number(item.price)) &&
                    Number.isFinite(Number(item.quantity)) &&
                    Number(item.quantity) > 0
                );
            }).map(function (item) {
                return {
                    name: item.name,
                    price: Number(item.price),
                    quantity: Number(item.quantity)
                };
            });
        }
    } catch (error) {
        console.error("Unable to load the shopping cart:", error);
        cart = [];
    }

    function saveCart() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        } catch (error) {
            console.error("Unable to save the shopping cart:", error);
            alert("Your cart could not be saved. Please check your browser storage settings.");
        }
    }

    function updateCartCount() {
        const totalQuantity = cart.reduce(function (total, item) {
            return total + item.quantity;
        }, 0);

        cartCountElements.forEach(function (element) {
            element.textContent = totalQuantity;
        });
    }

    function formatPrice(price) {
        return Number(price).toFixed(2);
    }

    function renderCart() {
        if (!cartItemsContainer || !cartTotalElement) {
            updateCartCount();
            return;
        }

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.className = "text-center";
            emptyMessage.textContent = "Your cart is empty.";
            cartItemsContainer.appendChild(emptyMessage);
        } else {
            cart.forEach(function (item, index) {
                const row = document.createElement("div");
                row.className = "cart-item";

                const name = document.createElement("span");
                name.className = "cart-item-name";
                name.textContent = item.name;

                const price = document.createElement("span");
                price.className = "cart-item-price";
                price.textContent = "RM " + formatPrice(item.price);

                const quantity = document.createElement("span");
                quantity.className = "cart-item-quantity";
                quantity.textContent = "Qty: " + item.quantity;

                const subtotal = document.createElement("span");
                subtotal.className = "cart-item-subtotal";
                subtotal.textContent =
                    "RM " + formatPrice(item.price * item.quantity);

                const controls = document.createElement("div");
                controls.className = "cart-item-controls";

                const minusButton = document.createElement("button");
                minusButton.type = "button";
                minusButton.textContent = "−";
                minusButton.setAttribute("aria-label", "Decrease quantity");
                minusButton.dataset.cartAction = "decrease";
                minusButton.dataset.index = index;

                const plusButton = document.createElement("button");
                plusButton.type = "button";
                plusButton.textContent = "+";
                plusButton.setAttribute("aria-label", "Increase quantity");
                plusButton.dataset.cartAction = "increase";
                plusButton.dataset.index = index;

                const removeButton = document.createElement("button");
                removeButton.type = "button";
                removeButton.textContent = "Remove";
                removeButton.className = "remove-cart-item";
                removeButton.dataset.cartAction = "remove";
                removeButton.dataset.index = index;

                controls.appendChild(minusButton);
                controls.appendChild(plusButton);
                controls.appendChild(removeButton);

                row.appendChild(name);
                row.appendChild(price);
                row.appendChild(quantity);
                row.appendChild(subtotal);
                row.appendChild(controls);

                cartItemsContainer.appendChild(row);
            });
        }

        const total = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        cartTotalElement.textContent = formatPrice(total);
        updateCartCount();
    }

    function addToCart(name, price) {
        const existingItem = cart.find(function (item) {
            return item.name === name;
        });

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        renderCart();
    }

    // Read the food name and RM price from the clicked food card.
    document.addEventListener("click", function (event) {
        const addButton = event.target.closest(".add-to-cart");

        if (!addButton) return;

        const foodCard = addButton.closest(".box");

        if (!foodCard) {
            alert("Unable to find this food item.");
            return;
        }

        const nameElement = foodCard.querySelector(".detail-box h5");
        const descriptionElement = foodCard.querySelector(".detail-box p");

        if (!nameElement || !descriptionElement) {
            alert("Unable to read this food item's details.");
            return;
        }

        const foodName = nameElement.textContent.trim();
        const priceText = descriptionElement.textContent;
        const priceMatch = priceText.match(/RM\s*(\d+(?:\.\d{1,2})?)/i);

        if (!foodName || !priceMatch) {
            alert("Unable to read the food name or price.");
            return;
        }

        addToCart(foodName, Number(priceMatch[1]));
        alert(foodName + " has been added to your cart!");
    });

    // Handle quantity and remove buttons.
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener("click", function (event) {
            const button = event.target.closest("[data-cart-action]");

            if (!button) return;

            const index = Number(button.dataset.index);
            const action = button.dataset.cartAction;

            if (!Number.isInteger(index) || !cart[index]) return;

            if (action === "increase") {
                cart[index].quantity += 1;
            } else if (action === "decrease") {
                cart[index].quantity -= 1;

                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
            } else if (action === "remove") {
                cart.splice(index, 1);
            }

            saveCart();
            renderCart();
        });
    }

    // Clear the entire cart.
    if (clearCartButton) {
        clearCartButton.addEventListener("click", function () {
            if (cart.length === 0) {
                alert("Your cart is already empty.");
                return;
            }

            if (confirm("Are you sure you want to clear your cart?")) {
                cart = [];
                saveCart();
                renderCart();
            }
        });
    }

    // Checkout: display an order summary in an alert.
    if (checkoutButton) {
        checkoutButton.addEventListener("click", function () {
            if (cart.length === 0) {
                alert("Your cart is empty. Please add some food first!");
                return;
            }

            let orderSummary = "THE DIARIES X DIPSOME\n";
            orderSummary += "YOUR ORDER SUMMARY\n";
            orderSummary += "--------------------------\n";

            cart.forEach(function (item) {
                orderSummary +=
                    item.name +
                    " x " + item.quantity +
                    " = RM " +
                    formatPrice(item.price * item.quantity) +
                    "\n";
            });

            const total = cart.reduce(function (sum, item) {
                return sum + item.price * item.quantity;
            }, 0);

            orderSummary += "--------------------------\n";
            orderSummary += "TOTAL: RM " + formatPrice(total);

            alert(orderSummary);
        });
    }

    // Update this page when the cart changes in another browser tab.
    window.addEventListener("storage", function (event) {
        if (event.key !== STORAGE_KEY) return;

        try {
            const updatedCart = event.newValue ? JSON.parse(event.newValue) : [];
            cart = Array.isArray(updatedCart) ? updatedCart : [];
        } catch (error) {
            cart = [];
        }

        renderCart();
    });

    // Show saved cart when either page opens.
    renderCart();
});
// FOOTER LIVE DATE AND TIME

function updateFooterClock() {

    const now = new Date();

    const date = now.toLocaleDateString("en-MY", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kuching"
    });

    const time = now.toLocaleTimeString("en-MY", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kuching"
    });

    document.getElementById("footer-date").textContent = date;
    document.getElementById("footer-time").textContent = time;

}

updateFooterClock();

setInterval(updateFooterClock, 1000);