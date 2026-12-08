const hamburger = document.getElementById("hamburger");
const navigation = document.getElementById("navigation");

hamburger.addEventListener("click", function () {
    navigation.classList.toggle("active");

    const isExpanded = navigation.classList.contains("active");
    hamburger.setAttribute("aria-expanded", isExpanded);
});

const menuItems = [
    {
        name: "Espresso",
        category: "hot",
        description: "Rich and bold espresso.",
        price: 2.50,
        image: "images/espresso.jpg"
    },
    {
        name: "Cappuccino",
        category: "hot",
        description: "Espresso with steamed milk and foam.",
        price: 4.00,
        image: "images/cappuccino.jpg"
    },
    {
        name: "Caramel Latte",
        category: "hot",
        description: "Espresso with milk and caramel.",
        price: 4.50,
        image: "images/caramel-latte.jpg"
    },
    {
        name: "Hot Chocolate",
        category: "hot",
        description: "Creamy chocolate served warm.",
        price: 3.50,
        image: "images/hot-chocolate.jpg"
    },
    {
        name: "Iced Coffee",
        category: "cold",
        description: "Fresh coffee served over ice.",
        price: 3.50,
        image: "images/iced-coffee.jpg"
    },
    {
        name: "Iced Latte",
        category: "cold",
        description: "Chilled espresso with milk.",
        price: 4.50,
        image: "images/iced-latte.jpg"
    },
    {
        name: "Cold Brew",
        category: "cold",
        description: "Smooth, slow-brewed cold coffee.",
        price: 4.00,
        image: "images/cold-brew.jpg"
    },
    {
        name: "Strawberry Lemonade",
        category: "cold",
        description: "Refreshing strawberry lemonade.",
        price: 3.75,
        image: "images/strawberry-lemonade.jpg"
    },
    {
        name: "Croissant",
        category: "pastries",
        description: "Flaky and buttery pastry.",
        price: 3.00,
        image: "images/croissant.jpg"
    },
    {
        name: "Blueberry Muffin",
        category: "pastries",
        description: "Soft muffin filled with blueberries.",
        price: 3.25,
        image: "images/blueberry-muffin.jpg"
    },
    {
        name: "Cinnamon Roll",
        category: "pastries",
        description: "Sweet cinnamon pastry with icing.",
        price: 3.75,
        image: "images/cinnamon-roll.jpg"
    },
    {
        name: "Chocolate Cookie",
        category: "pastries",
        description: "Freshly baked chocolate chip cookie.",
        price: 2.50,
        image: "images/chocolate-cookie.jpg"
    },
    {
        name: "Turkey Sandwich",
        category: "sandwiches",
        description: "Turkey, lettuce, and cheese.",
        price: 7.50,
        image: "images/turkey-sandwich.jpg"
    },
    {
        name: "Grilled Cheese",
        category: "sandwiches",
        description: "Melted cheese on toasted bread.",
        price: 6.00,
        image: "images/grilled-cheese.jpg"
    },
    {
        name: "Chicken Sandwich",
        category: "sandwiches",
        description: "Chicken with lettuce and tomato.",
        price: 8.00,
        image: "images/chicken-sandwich.jpg"
    },
    {
        name: "Veggie Sandwich",
        category: "sandwiches",
        description: "Fresh vegetables on toasted bread.",
        price: 7.00,
        image: "images/veggie-sandwich.jpg"
    }
];

const menuContainer = document.getElementById("menu-items");

function displayMenu(category = "all") {
    menuContainer.innerHTML = "";

    menuItems.forEach(function (item, index) {
        if (category === "all" || item.category === category) {
            const card = document.createElement("article");

            card.classList.add("menu-card");

            card.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p class="price">$${item.price.toFixed(2)}</p>
                <button class="order-button" data-index="${index}">
                    Order
                </button>
            `;

            menuContainer.appendChild(card);
        }
    });
}

if (menuContainer) {
    displayMenu();
}

const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const category = button.dataset.category;

        displayMenu(category);

        filterButtons.forEach(function (btn) {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");
    });
});

const orderDialog = document.getElementById("order-dialog");

let selectedItem = null;

if (menuContainer) {
    menuContainer.addEventListener("click", function (event) {
        if (event.target.classList.contains("order-button")) {
            const index = event.target.dataset.index;

            selectedItem = menuItems[index];

            document.getElementById("order-name").textContent =
                selectedItem.name;

            document.getElementById("order-image").src =
                selectedItem.image;

            document.getElementById("order-image").alt =
                selectedItem.name;

            document.getElementById("order-description").textContent =
                selectedItem.description;

            document.getElementById("order-price").textContent =
                "$" + selectedItem.price.toFixed(2);

            orderDialog.showModal();
        }
    });

    document.getElementById("confirm-order").addEventListener("click", function () {
        console.log("Order confirmed:", selectedItem);
        orderDialog.close();
    });

    document.getElementById("cancel-order").addEventListener("click", function () {
        orderDialog.close();
    });
}

// Contact form validation

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const emailInput = document.getElementById("email");
        const email = emailInput.value.trim();
        const message = document.getElementById("message").value.trim();

        const errorList = document.getElementById("form-errors");
        const errors = [];

        errorList.innerHTML = "";

        if (name === "") {
            errors.push("Name is required.");
        }

        if (email === "") {
            errors.push("Email is required.");
        } else if (!emailInput.validity.valid) {
            errors.push("Please enter a valid email address.");
        }

        if (message === "") {
            errors.push("Message is required.");
        }

        if (errors.length > 0) {
            errors.forEach(function (error) {
                const li = document.createElement("li");
                li.textContent = error;
                errorList.appendChild(li);
            });
        } else {
            const banner = document.createElement("div");
            banner.classList.add("success-banner");
            banner.textContent = "Message Sent";

            contactForm.replaceWith(banner);
        }
    });
}
