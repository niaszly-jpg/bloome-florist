
// SHOPPING CART PAGE

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartSubtotal = document.getElementById("cart-subtotal");
const deliveryFeeDisplay = document.getElementById("delivery-fee");

const clearCartButton = document.getElementById("clear-cart");
const emptyCart = document.getElementById("empty-cart");
const emptyCartLink = document.getElementById("empty-cart-link");
const cartSummary = document.getElementById("cart-summary");
const cartButtons = document.getElementById("cart-buttons");
const checkoutButton = document.getElementById("checkout-button");
const checkoutMessage = document.getElementById("checkout-message");

// CHECKOUT ELEMENTS

const checkoutSection = document.getElementById("checkout-section");
const placeOrderButton = document.getElementById("place-order-button");

const deliveryAddressGroup = document.getElementById("delivery-address-group");
const pickupInfo = document.getElementById("pickup-info");

if (cartItems) {

    // DISPLAY SHOPPING CART

    function displayCart() {

        const cart = JSON.parse(localStorage.getItem("bloomeCart")) || [];

        cartItems.innerHTML = "";

        let total = 0;

        if (cart.length === 0) {

            cartSummary.style.display = "none";
            cartButtons.style.display = "none";

            checkoutSection.hidden = true;

            emptyCart.textContent =
                "Your cart is waiting for something beautiful!";

            emptyCartLink.hidden = false;

        } else {

            cartSummary.style.display = "";
            cartButtons.style.display = "";

            emptyCart.textContent = "";
            emptyCartLink.hidden = true;

            cart.forEach(function(product, index) {

                const subtotal =
                    Number(product.price) * Number(product.quantity);

                total += subtotal;

                const item = document.createElement("div");

                item.className = "cart-item";

                item.innerHTML = `
                    <div>
                        <h3>${product.name}</h3>
                        <p>${product.size}</p>
                        <p>Quantity: ${product.quantity}</p>
                        <p>Subtotal: RM ${subtotal.toFixed(2)}</p>
                    </div>

                    <button type="button" data-index="${index}">
                        Remove
                    </button>
                `;

                cartItems.appendChild(item);

            });

        }

        // UPDATE ORDER SUMMARY

        const selectedMethod = document.querySelector(
            'input[name="receiving-method"]:checked'
        );

        const deliveryFee =
            cart.length > 0 &&
            (!selectedMethod || selectedMethod.value === "delivery")
                ? 10
                : 0;

        cartSubtotal.textContent = "RM " + total.toFixed(2);

        deliveryFeeDisplay.textContent =
            "RM " + deliveryFee.toFixed(2);

        cartTotal.textContent =
            "RM " + (total + deliveryFee).toFixed(2);


    }


    // REMOVE CART ITEM

    cartItems.addEventListener("click", function(event) {

        if (event.target.tagName === "BUTTON") {

            const index = Number(event.target.dataset.index);

            const cart =
                JSON.parse(localStorage.getItem("bloomeCart")) || [];

            cart.splice(index, 1);

            localStorage.setItem("bloomeCart", JSON.stringify(cart));

            displayCart();

        }

    });


    // CLEAR CART

    clearCartButton.addEventListener("click", function() {

        localStorage.removeItem("bloomeCart");

        displayCart();

        updateReceivingMethod();

    });


    // OPEN CHECKOUT SECTION

    checkoutButton.addEventListener("click", function() {

        const cart =
            JSON.parse(localStorage.getItem("bloomeCart")) || [];

        if (cart.length === 0) {

            checkoutMessage.textContent =
                "Your shopping cart is empty. Please select some flowers first.";

            return;

        }

        checkoutSection.hidden = false;

        checkoutSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // UPDATE DELIVERY OR PICK-UP DETAILS

    function updateReceivingMethod() {

        const selectedMethod = document.querySelector(
            'input[name="receiving-method"]:checked'
        ).value;

        const cart =
            JSON.parse(localStorage.getItem("bloomeCart")) || [];

        const subtotal = cart.reduce(function(total, product) {

            return total +
                (Number(product.price) * Number(product.quantity));

        }, 0);

        const deliveryFee =
            cart.length > 0 && selectedMethod === "delivery" ? 10 : 0;

        if (selectedMethod === "pickup") {

            deliveryAddressGroup.hidden = true;
            pickupInfo.hidden = false;

        } else {

            deliveryAddressGroup.hidden = false;
            pickupInfo.hidden = true;

        }

        // UPDATE BOTH TOTAL DISPLAYS

        cartSubtotal.textContent =
            "RM " + subtotal.toFixed(2);

        deliveryFeeDisplay.textContent =
            "RM " + deliveryFee.toFixed(2);

        cartTotal.textContent =
            "RM " + (subtotal + deliveryFee).toFixed(2);

      

    }


    // LISTEN TO RECEIVING METHOD

    document.querySelectorAll(
        'input[name="receiving-method"]'
    ).forEach(function(option) {

        option.addEventListener("change", updateReceivingMethod);

    });


    // PLACE ORDER

    placeOrderButton.addEventListener("click", function() {

        const cart =
            JSON.parse(localStorage.getItem("bloomeCart")) || [];

        const customerName =
            document.getElementById("checkout-name").value.trim();

        const customerPhone =
            document.getElementById("checkout-phone").value.trim();

        const customerAddress =
            document.getElementById("checkout-address").value.trim();

        const receivingMethod = document.querySelector(
            'input[name="receiving-method"]:checked'
        ).value;

        const paymentMethod = document.querySelector(
            'input[name="payment-method"]:checked'
        ).value;

        if (cart.length === 0) {

            checkoutMessage.textContent = "Your cart is empty.";

            return;

        }

        if (!customerName || !customerPhone) {

            checkoutMessage.textContent =
                "Please enter your name and phone number.";

            return;

        }

        if (receivingMethod === "delivery" && !customerAddress) {

            checkoutMessage.textContent =
                "Please enter your delivery address.";

            return;

        }

        // CALCULATE FINAL ORDER TOTAL

        const orderSubtotal = cart.reduce(function(total, product) {

            return total +
                (Number(product.price) * Number(product.quantity));

        }, 0);

        const orderDeliveryFee =
            receivingMethod === "delivery" ? 10 : 0;

        const orderTotal = orderSubtotal + orderDeliveryFee;

        const orderNumber =
            "BF" + Date.now().toString().slice(-6);

        const receivingText =
            receivingMethod === "delivery"
                ? "Home Delivery"
                : "Self Pick-Up";

        const paymentText = {
            online: "Online Banking (Demo)",
            ewallet: "E-Wallet (Demo)",
            cod: "Cash on Delivery / Pick-Up"
        };

        checkoutMessage.textContent =
            "Thank you, " + customerName +
            "! Your order " + orderNumber +
            " has been recorded. Receiving Method: " +
            receivingText +
            ". Payment Method: " +
            paymentText[paymentMethod] +
            ". Total: RM " + orderTotal.toFixed(2) +
            ". This is a demonstration order. No payment has been made.";

        placeOrderButton.disabled = true;

    });


    // INITIALIZE SHOPPING CART

    displayCart();

    updateReceivingMethod();

}

// CONTACT US PAGE

const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customer-name").value;

        formMessage.textContent =
            "Thank you, " + customerName +
            "! Your enquiry has been recorded for this demonstration.";

        contactForm.reset();

    });

}
// COMPACT NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
        siteNav.classList.toggle("active");

        const isOpen = siteNav.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}



// FLOWER OPTIONS AND SHOPPING

// SHOW OR HIDE FLOWER DESIGNS

// UPDATE PRICE WHEN SIZE OR QUANTITY CHANGES
document.addEventListener("input", updateFlowerPrice);
document.addEventListener("change", updateFlowerPrice);

function updateFlowerPrice(event) {

    if (!event.target.matches(".flower-size, .flower-quantity")) {
        return;
    }

    const card = event.target.closest(".option-card");

    if (!card) return;

    const sizeSelect = card.querySelector(".flower-size");
    const quantityInput = card.querySelector(".flower-quantity");
    const priceDisplay = card.querySelector(".selected-price");

    const quantity = Math.max(1, Math.floor(Number(quantityInput.value) || 1));

    quantityInput.value = quantity;

    const total = Number(sizeSelect.value) * quantity;

    priceDisplay.textContent = "Total Price: RM " + total.toFixed(2);
}


// ADD TO CART BUTTON

document.addEventListener("click", function(event) {

    const addButton = event.target.closest(".add-to-cart");

    if (!addButton) return;

    const card = addButton.closest(".shop-card");

    if (!card) return;

    const quantityInput = card.querySelector(".flower-quantity");
    const priceDisplay = card.querySelector(".selected-price");
    const message = card.querySelector(".cart-message");

    const price = Number(
        priceDisplay.textContent.replace(/[^0-9.]/g, "")
    );

    const quantity = Math.max(
        1,
        Math.floor(Number(quantityInput.value) || 1)
    );

    quantityInput.value = quantity;

    const flowerImage = card.querySelector(".option-image img");

    const product = {
        name: card.querySelector("h3").textContent.trim(),
        size: "",
        price: price,
        quantity: quantity,
        image: flowerImage ? flowerImage.getAttribute("src") : ""
    };

    let cart = JSON.parse(localStorage.getItem("bloomeCart")) || [];

    cart.push(product);

    localStorage.setItem("bloomeCart", JSON.stringify(cart));

    if (message) {
        message.textContent = "Successfully added to cart!";
    }

});


// VIEW OPTIONS BUTTON

function toggleOptions(button) {
    const flowerCard = button.closest(".shop-card");
    const options = flowerCard.querySelector(".option-container");

    if (!options) {
        console.log("Flower options container not found.");
        return;
    }

    options.hidden = !options.hidden;

    button.textContent = options.hidden
        ? "View Options"
        : "Hide Options";
}
// CLICK FLOWER IMAGE TO ZOOM

document.querySelectorAll(".option-image img").forEach(function(image) {

    image.addEventListener("click", function() {

        const overlay = document.createElement("div");
        overlay.className = "image-zoom-overlay";

        const zoomImage = document.createElement("img");
        zoomImage.src = image.src;
        zoomImage.alt = image.alt;

        overlay.appendChild(zoomImage);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", function() {
            overlay.remove();
        });

        document.addEventListener("keydown", function closeZoom(event) {
            if (event.key === "Escape") {
                overlay.remove();
                document.removeEventListener("keydown", closeZoom);
            }
        });

    });

});

// RECEIPT PAGE

const receiptItems = document.getElementById("receipt-items");

if (receiptItems) {

    const receipt = JSON.parse(localStorage.getItem("bloomeReceipt"));

    if (receipt) {

        document.getElementById("receipt-number").textContent =
            receipt.orderNumber;

        document.getElementById("receipt-date").textContent =
            receipt.orderDate;

        let subtotal = 0;

        receipt.items.forEach(function(product) {

            const itemTotal = product.price * product.quantity;
            subtotal += itemTotal;

            const item = document.createElement("div");

            item.className = "receipt-item";

            item.innerHTML = `
                <p><strong>${product.name}</strong></p>
                <p>${product.size}</p>
                <p>Quantity: ${product.quantity}</p>
                <p>RM ${itemTotal.toFixed(2)}</p>
            `;

            receiptItems.appendChild(item);

        });

        document.getElementById("receipt-subtotal").textContent =
            "RM " + subtotal.toFixed(2);

        document.getElementById("receipt-delivery").textContent =
            "RM " + receipt.deliveryFee.toFixed(2);

        document.getElementById("receipt-total").textContent =
            "RM " + (subtotal + receipt.deliveryFee).toFixed(2);

    } else {

        receiptItems.textContent = "No receipt found. Please place an order first.";

    }

}

// CUSTOMER FEEDBACK FORM

const feedbackForm = document.getElementById("customer-feedback-form");

if (feedbackForm) {

    feedbackForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customer-name").value.trim();
        const rating = document.getElementById("customer-rating").value;
        const comment = document.getElementById("customer-comment").value.trim();

        if (!name || !rating || !comment) {
            return;
        }

        const feedbackContainer = document.querySelector(".feedback-container");

        const newFeedback = document.createElement("div");
        newFeedback.className = "feedback-card";

        const stars = "★".repeat(Number(rating));

        const nameHeading = document.createElement("h3");
        nameHeading.textContent = "Customer Review";

        const ratingDisplay = document.createElement("div");
        ratingDisplay.className = "feedback-stars";
        ratingDisplay.textContent = stars;

        const commentDisplay = document.createElement("p");
        commentDisplay.textContent = '"' + comment + '"';

        const customerName = document.createElement("h4");
        customerName.textContent = "— " + name;

        newFeedback.append(
            ratingDisplay,
            nameHeading,
            commentDisplay,
            customerName
        );

        feedbackContainer.appendChild(newFeedback);

        document.getElementById("feedback-message").textContent =
            "Thank you for sharing your experience!";

        feedbackForm.reset();

    });

}
// GALLERY IMAGE ZOOM

const galleryImages = document.querySelectorAll(".gallery-placeholder img");
const imageViewer = document.getElementById("imageViewer");
const viewerImage = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");
const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");

let zoomLevel = 1;

galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        imageViewer.classList.add("active");
        viewerImage.src = image.src;
        viewerImage.alt = image.alt;

        zoomLevel = 1;
        viewerImage.style.transform = "scale(1)";

    });

});

if (closeViewer) {
    closeViewer.addEventListener("click", function() {
        imageViewer.classList.remove("active");
    });
}
if (imageViewer) {
    imageViewer.addEventListener("click", function(event) {

        if (event.target === imageViewer) {
            imageViewer.classList.remove("active");
        }

    });
}

if (zoomIn) {
    zoomIn.addEventListener("click", function() {

        zoomLevel = Math.min(zoomLevel + 0.2, 3);
        viewerImage.style.transform = "scale(" + zoomLevel + ")";

    });
}

if (zoomOut) {
    zoomOut.addEventListener("click", function() {

        zoomLevel = Math.max(zoomLevel - 0.2, 1);
        viewerImage.style.transform = "scale(" + zoomLevel + ")";

    });
}
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && imageViewer) {
        imageViewer.classList.remove("active");
    }

});

/// BLOOME FLORIST BACKGROUND MUSIC

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");

if (backgroundMusic && musicToggle) {

    // Remember the previous music position
    const savedTime = localStorage.getItem("bloomeMusicTime");
    const musicPreference = localStorage.getItem("bloomeMusicOn");

    if (savedTime) {
        backgroundMusic.currentTime = Number(savedTime);
    }

    // Remember whether music was ON or OFF
    if (musicPreference === "true") {
        musicToggle.textContent = "♫ Turn On Music";
    } else {
        musicToggle.textContent = "♫ Turn On Music";
    }

    musicToggle.addEventListener("click", async function () {

        if (backgroundMusic.paused) {

            try {
                await backgroundMusic.play();

                localStorage.setItem("bloomeMusicOn", "true");
                musicToggle.textContent = "♫ Turn Off Music";

            } catch (error) {
                musicToggle.textContent = "♫ Music Unavailable";
            }

        } else {

            backgroundMusic.pause();

            localStorage.setItem("bloomeMusicOn", "false");
            musicToggle.textContent = "♫ Turn On Music";

        }

    });

    // Save the music position before leaving the page
    window.addEventListener("beforeunload", function () {
        localStorage.setItem("bloomeMusicTime", backgroundMusic.currentTime);
    });

}

// BLOOME FLORIST LIVE DATE AND TIME

function updateDateTime() {

    const dateElement = document.getElementById("currentDate");
    const timeElement = document.getElementById("currentTime");

    if (!dateElement || !timeElement) return;

    const now = new Date();

    const dateOptions = {
        timeZone: "Asia/Kuching",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    };

    const timeOptions = {
        timeZone: "Asia/Kuching",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    };

    dateElement.textContent = new Intl.DateTimeFormat(
        "en-MY", dateOptions
    ).format(now);

    timeElement.textContent = new Intl.DateTimeFormat(
        "en-MY", timeOptions
    ).format(now);

}

updateDateTime();

setInterval(updateDateTime, 1000);

// BLOOME FLORIST ACTIVE NAVIGATION

const currentPage = window.location.pathname.split("/").pop() || "index.html";

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function(link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

        link.classList.add("active");

        link.setAttribute("aria-current", "page");

    }

});

// BLOOME FLORIST BOUQUET SIZE SLIDER

const sizeGalleryModal = document.createElement("div");

sizeGalleryModal.className = "size-gallery-modal";

sizeGalleryModal.innerHTML = `
    <div class="size-gallery-content">

        <button type="button" class="size-gallery-close">
            &times;
        </button>

        <h3 class="size-gallery-title"></h3>

        <img class="size-gallery-display" src="" alt="Bouquet Size">

        <div class="size-gallery-controls">

            <button type="button" class="size-gallery-prev">
                &#10094; Previous
            </button>

            <button type="button" class="size-gallery-next">
                Next &#10095;
            </button>

        </div>

        <p class="size-gallery-counter"></p>

    </div>
`;

document.body.appendChild(sizeGalleryModal);

const galleryDisplay = sizeGalleryModal.querySelector(
    ".size-gallery-display"
);

const galleryTitle = sizeGalleryModal.querySelector(
    ".size-gallery-title"
);

const galleryCounter = sizeGalleryModal.querySelector(
    ".size-gallery-counter"
);

const gallerySizes = ["Small", "Medium", "Large"];

let currentGalleryIndex = 0;
let currentGalleryImages = [];
let currentOriginalImage = "";

// OPEN BOUQUET SLIDER

function openSizeGallery(images, title, originalImage) {

    currentGalleryImages = images;
    currentGalleryIndex = 0;
    currentOriginalImage = originalImage;

    galleryTitle.textContent = title;

    showGalleryImage();

    sizeGalleryModal.classList.add("active");

}

// DISPLAY CURRENT SIZE

function showGalleryImage() {

    const imagePath = currentGalleryImages[currentGalleryIndex];

    galleryDisplay.onerror = function () {

        galleryDisplay.onerror = null;
        galleryDisplay.src = currentOriginalImage;

    };

    galleryDisplay.src = imagePath;

    galleryDisplay.alt =
        gallerySizes[currentGalleryIndex] + " bouquet";

    galleryCounter.textContent =
        gallerySizes[currentGalleryIndex] +
        " (" + (currentGalleryIndex + 1) + " of 3)";

}

// NEXT IMAGE

sizeGalleryModal.querySelector(
    ".size-gallery-next"
).addEventListener("click", function () {

    currentGalleryIndex =
        (currentGalleryIndex + 1) % currentGalleryImages.length;

    showGalleryImage();

});

// PREVIOUS IMAGE

sizeGalleryModal.querySelector(
    ".size-gallery-prev"
).addEventListener("click", function () {

    currentGalleryIndex =
        (currentGalleryIndex - 1 + currentGalleryImages.length) %
        currentGalleryImages.length;

    showGalleryImage();

});

// CLOSE SLIDER

function closeSizeGallery() {
    sizeGalleryModal.classList.remove("active");
}

sizeGalleryModal.querySelector(
    ".size-gallery-close"
).addEventListener("click", closeSizeGallery);

sizeGalleryModal.addEventListener("click", function (event) {

    if (event.target === sizeGalleryModal) {
        closeSizeGallery();
    }

});

// MAKE ALL 18 BOUQUET PICTURES CLICKABLE

document.querySelectorAll(
    ".option-card .option-image img"
).forEach(function (img) {

    const originalImage = img.getAttribute("src");

    const fileName = originalImage
        .split("/")
        .pop()
        .replace(/\.[^/.]+$/, "");

    let sizeImages;

    // CLASSIC ROSE BOUQUET

   if (fileName === "classicrose1") {

    sizeImages = [
        "images/size-guides/rose1small.png",
        "images/size-guides/rose1medium.png",
        "images/size-guides/rose1big.png"
    ];


    } else {

        // OTHER BOUQUET DESIGNS

        sizeImages = [
            "images/size-guides/" + fileName + "-small.jpg",
            "images/size-guides/" + fileName + "-medium.jpg",
            "images/size-guides/" + fileName + "-large.jpg"
        ];

    }

    const button = document.createElement("button");

    button.type = "button";
    button.className = "size-gallery-trigger";

    button.setAttribute(
        "aria-label",
        "View " + fileName + " bouquet sizes"
    );

    img.parentNode.insertBefore(button, img);

    button.appendChild(img);

    button.addEventListener("click", function () {

        openSizeGallery(
            sizeImages,
            img.alt,
            originalImage
        );

    });

});

// KEYBOARD CONTROLS

document.addEventListener("keydown", function (event) {

    if (!sizeGalleryModal.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeSizeGallery();
    }

    if (event.key === "ArrowRight") {
        sizeGalleryModal.querySelector(
            ".size-gallery-next"
        ).click();
    }

    if (event.key === "ArrowLeft") {
        sizeGalleryModal.querySelector(
            ".size-gallery-prev"
        ).click();
    }

});