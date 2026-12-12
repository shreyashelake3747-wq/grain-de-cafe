
const menuData = [
    {
        title: "🍕 Pizza (S / M)",
        category: "food",
        items: [
            ["Plain Cheese Pizza", "₹99 / ₹130"],
            ["Jain Paneer Pizza", "₹100 / ₹120"],
            ["Margherita Pizza", "₹110 / ₹160"],
            ["Exotica Veggies", "₹120 / ₹160"],
            ["Farmhouse Pizza", "₹120 / ₹180"],
            ["Veggies, Cheese & Herbs Pizza", "₹120 / ₹180"],
            ["Spicy Mexican Pizza", "₹120 / ₹180"],
            ["Golden Corn Pizza", "₹120 / ₹180"],
            ["Paneer Makhni Pizza", "₹140 / ₹190"],
            ["Tandoor Paneer Pizza", "₹140 / ₹190"],
            ["Cheese Burst Pizza", "₹160 / ₹190"],
            ["Italian Pane Pizza", "₹160 / ₹190"]
        ]
    },
    {
        title: "🍝 Pasta",
        category: "food",
        items: [
            ["White Sauce Cheese Pasta", "₹120"],
            ["Red Sauce Pasta", "₹130"],
            ["Alfredo Pasta", "₹140"],
            ["Extra Cheese", "+₹30"]
        ]
    },
    {
        title: "🍔 Burgers",
        category: "food",
        items: [
            ["R. Burger", "₹40"],
            ["Veg. Burger", "₹60"],
            ["Herb Chilly Burger", "₹80"],
            ["Schezwan Burger", "₹90"],
            ["Herb Chilly Burger + Cheese", "₹100"],
            ["Double Potato Patty Burger", "₹150"],
            ["Extra Cheese Slices", "+₹30"],
            ["King Burger", "₹170"]
        ]
    },
    {
        title: "🥪 Grill Sandwiches",
        category: "snacks",
        items: [
            ["Grill Classic Sandwich", "₹100 / ₹130"],
            ["Grill Classic Sandwich + Cheese", "₹130 / ₹150"],
            ["Aloo Ticky Sandwich", "₹100 / ₹140"],
            ["Grill Triple Layer Sandwich", "₹150 / ₹170"],
            ["Corn Cream Cheese Sandwich", "₹150 / ₹180"],
            ["Cheese & Chatpany Sandwich", "₹150 / ₹170"],
            ["French Delight Sandwich", "₹170"]
        ]
    },
    {
        title: "🥪 Club Sandwiches",
        category: "snacks",
        items: [
            ["Friendly Club", "₹70"],
            ["Friendly Club + Cheese", "₹90"],
            ["Bombay Club Cheese", "₹110"]
        ]
    },
    {
        title: "🍟 French Fries",
        category: "snacks",
        items: [
            ["French Fries (S / M)", "₹60 / ₹100"],
            ["Peri-Peri Fries (S / M)", "₹70 / ₹110"],
            ["Masala Fries (S / M)", "₹80 / ₹120"],
            ["Cheese Fries (S / M)", "₹90 / ₹120"]
        ]
    },
    {
        title: "🍗 Nuggets",
        category: "snacks",
        items: [
            ["Cheese Corn Nuggets", "₹90"],
            ["Chilly Garlic Nuggets", "₹90"]
        ]
    },
    {
        title: "🍜 Maggie",
        category: "snacks",
        items: [
            ["Fully Loaded Veggies Maggie", "₹80 / ₹80"],
            ["Sizzling Maggie", "₹80 / ₹80"],
            ["Economic Maggie", "₹80 / ₹80"],
            ["Extra Spicy with Cheese", "₹90"],
            ["Cheese Maggie", "₹90"],
            ["Peri-Peri Maggie", "₹90"]
        ]
    },
    {
        title: "🧄 Garlic Bread",
        category: "snacks",
        items: [
            ["Garlic Bread", "₹80"],
            ["Cheese Chilly Toast", "₹90"]
        ]
    },
    {
        title: "🥟 Momos",
        category: "snacks",
        items: [
            ["Veg. Momos", "₹120"],
            ["Schezwan Momos", "₹130"],
            ["Tandoor Momos", "₹130"]
        ]
    },
    {
        title: "☕ Hot Coffee / Tea",
        category: "drinks",
        items: [
            ["Regular Tea", "₹25"],
            ["Black Coffee", "₹30"],
            ["Masala Tea", "₹40"],
            ["Green Tea", "₹40"],
            ["Black Lemon Tea with Honey", "₹40"],
            ["Hot Chocolate", "₹50"],
            ["Hot Coffee", "₹50"]
        ]
    },
    {
        title: "🧊 Thick Cold Coffee",
        category: "drinks",
        items: [
            ["Thick Cold Coffee", "₹90"],
            ["Irish Cold Coffee", "₹100"],
            ["Cold Coffee with Chocolate Crush", "₹110"],
            ["Cold Coffee with Ice Cream", "₹110"],
            ["Cold Caramel Coffee", "₹120"],
            ["Cold Hazelnut Coffee", "₹140"],
            ["Extra Ice Cream", "+₹30"]
        ]
    },
    {
        title: "🍹 Fresh Tonics & Mocktails",
        category: "drinks",
        items: [
            ["Fresh Lime Water", "₹50"],
            ["Fresh Lime Soda", "₹60"],
            ["Lemon Ice Tea", "₹70"],
            ["Mineral Water Bottle", "₹10 / ₹25"],
            ["Coke", "₹30"],
            ["Blue Simona", "₹80"],
            ["Green Apple", "₹80"],
            ["Strawberry Margarita", "₹80"],
            ["Virgin Mojito", "₹80"]
        ]
    },
    {
        title: "🥤 Thick Shakes",
        category: "drinks",
        items: [
            ["CAD-B", "₹90"],
            ["Vanilla Shake", "₹100"],
            ["Mango Shake", "₹100"],
            ["Strawberry Shake", "₹100"],
            ["Chocolate Oreo Shake", "₹100"],
            ["Chocolate Kit-Kat Shake", "₹110"],
            ["Brownie Shake with Ice Cream", "₹120"]
        ]
    },
    {
        title: "🍨 Ice Cream",
        category: "desserts",
        items: [
            ["Classy Vanilla", "₹40"],
            ["Chocolate Overloaded", "₹50"],
            ["Mango Paradise", "₹50"],
            ["Strawberry Red", "₹50"],
            ["Rajbhog Ice Cream", "₹60"],
            ["Mix Overloaded", "₹110"]
        ]
    },
    {
        title: "🍫 Desserts",
        category: "desserts",
        items: [
            ["Brownie", "₹60"],
            ["Chocolava", "₹60"],
            ["Brownie with Ice Cream", "₹110"],
            ["Sizzling Brownie", "₹140"]
        ]
    }
];

// DISPLAY MENU

const menuGrid = document.getElementById("menuGrid");

function displayMenu(category = "all") {

    menuGrid.innerHTML = "";

    const filteredMenu = menuData.filter(menu => {
        return category === "all" || menu.category === category;
    });

    filteredMenu.forEach(menu => {

        const card = document.createElement("div");
        card.className = "menu-card";

        const heading = document.createElement("h3");
        heading.textContent = menu.title;
        card.appendChild(heading);

        menu.items.forEach(item => {

            const row = document.createElement("div");
            row.className = "menu-item";

            const name = document.createElement("span");
            name.textContent = item[0];

            const price = document.createElement("span");
            price.className = "price";
            price.textContent = item[1];

            row.appendChild(name);
            row.appendChild(price);

            card.appendChild(row);
        });

        menuGrid.appendChild(card);
    });
}

// FILTER BUTTONS

document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayMenu(button.dataset.filter);
    });

});

// MOBILE NAVIGATION

function toggleMenu() {

    document.getElementById("navLinks").classList.toggle("show");

}

// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll("#navLinks a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks").classList.remove("show");

    });

});

// LOAD ALL MENU ITEMS

displayMenu();
