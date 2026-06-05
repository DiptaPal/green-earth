// load categories
const loadCategories = async () => {
    const url = "https://openapi.programming-hero.com/api/categories";
    const response = await fetch(url);
    const data = await response.json();

    displayCategories(data.categories);
};

// Display categories
const displayCategories = (categories) => {
    const categoriesDiv = document.getElementById("categories-btn");
    for (const category of categories) {
        const categoryDiv = document.createElement("div");

        categoryDiv.innerHTML = `
            <button onClick="loadCategoriesPlant(${category.id})" id="category-btn-${category.id}" class="py-2 px-[10px] hover:bg-[#DCFCE7] hover:text-[#15803D] rounded cursor-pointer w-full text-center md:text-left active-category">
                ${category.category_name === "Bamboo" ? category.category_name : category.category_name + "s"}
            </button>
        `;

        categoriesDiv.append(categoryDiv);
    }
};

loadCategories();

// Spinner
const manageSpinner = (status) => {
    const plantCards = document.getElementById("cards");
    const spinner = document.getElementById("spinner");
    if (status === true) {
        plantCards.classList.add("hidden");
        spinner.classList.remove("hidden");
    } else {
        plantCards.classList.remove("hidden");
        spinner.classList.add("hidden");
    }
};

// remove active btn
const removeActive = () => {
    const lessonBtn = document.querySelectorAll(".active-category");
    lessonBtn.forEach((btn) => btn.classList.remove("active"));
};

// All plants
const loadAllPlants = async () => {
    manageSpinner(true);
    const url = "https://openapi.programming-hero.com/api/plants";
    const response = await fetch(url);
    const data = await response.json();

    // remove active btn from category
    removeActive();

    // active btn for category
    const allCategoriesBtn = document.getElementById("all-categories-btn");
    allCategoriesBtn.classList.add("active");

    displayAllPlants(data.plants);
};

// load plants based on categories
const loadCategoriesPlant = async (id) => {
    manageSpinner(true);
    const url = `https://openapi.programming-hero.com/api/category/${id}`;
    const response = await fetch(url);
    const data = await response.json();

    // remove active btn from category
    removeActive();

    // active btn for category
    const categoryBtn = document.getElementById(`category-btn-${id}`);
    categoryBtn.classList.add("active");

    displayAllPlants(data.plants);
};

// load plant details
const loadPlantDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    const response = await fetch(url);
    const data = await response.json();
    detailsModal(data.plants);
};

// load modal details plant
const detailsModal = (plant) => {
    const modalDev = document.getElementById("modal-details");
    modalDev.innerHTML = `
        <div class="rounded-lg bg-white p-3 space-y-2 flex flex-col h-full">
            <img class="h-[200px] rounded-xl object-cover w-full" src=${plant.image} alt="">
            <div class="flex flex-col flex-1">
                <h4 class="font-semibold cursor-pointer">${plant.name}</h4>
                <p class="text-xs text-primary flex-1">
                    ${plant.description}
                </p>
                <div class="flex justify-between items-center pt-2 pb-3 text-sm">
                    <button class="py-1 px-2 rounded-full bg-[#DCFCE7] text-[#15803D]">
                        ${plant.category}
                    </button>
                    <p class="font-semibold">৳${plant.price}</p>
                </div>
                <button onClick="addToCart(${plant.id})" class="bg-[#15803D] text-white font-medium rounded-full py-2 px-4 w-full cursor-pointer">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    document.getElementById("plant-modal").showModal();
};

// Display all plants
const displayAllPlants = async (plants) => {
    const plantCards = document.getElementById("cards");
    plantCards.innerHTML = "";
    for (const plant of plants) {
        const planCard = document.createElement("div");
        planCard.innerHTML = `
            <div class="rounded-lg bg-white p-3 space-y-2 flex flex-col h-full">
                <img class="h-[150px] rounded-xl w-full object-cover" src=${plant.image} alt="">
                <div class="flex flex-col flex-1">
                    <h4 class="font-semibold cursor-pointer" onclick="loadPlantDetails(${plant.id})">${plant.name}</h4>
                    <p class="text-xs text-primary flex-1">
                        ${plant.description}
                    </p>
                    <div class="flex justify-between items-center pt-2 pb-3 text-sm">
                        <button class="py-1 px-2 rounded-full bg-[#DCFCE7] text-[#15803D]">
                            ${plant.category}
                        </button>
                        <p class="font-semibold">৳${plant.price}</p>
                    </div>
                    <button onClick="addToCart(${plant.id})" class="bg-[#15803D] text-white font-medium rounded-full py-2 px-4 w-full cursor-pointer">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        plantCards.append(planCard);
        manageSpinner(false);
    }
};

// add to cart
let newPlants = [];

// add to cart
const addToCart = async (id) => {
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    const response = await fetch(url);
    const data = await response.json();
    const plantData = data.plants;

    const existingPlant = newPlants.find((item) => item.id === id);

    if (existingPlant) {
        newPlants = newPlants.map((item) =>
            item.id === id ? { ...item, count: item.count + 1 } : item,
        );
    } else {
        newPlants = [...newPlants, { ...plantData, count: 1 }];
    }

    displayAddToCart(newPlants);
    console.log(newPlants);
};

// remove item
const removeItem = (id) => {
    newPlants = newPlants.filter((item) => item.id !== id);
    displayAddToCart(newPlants);
    const totalValueDiv = document.getElementById("totalValue");
    if (newPlants.length === 0) {
        totalValueDiv.innerText = "0";
    }
};
// total value
const totalValue = (plants) => {
    const total = plants.reduce((sum, plant) => {
        return sum + plant.price * plant.count;
    }, 0);

    return total;
};

// display add to cart
const displayAddToCart = (plants) => {
    const addtocart = document.getElementById("addtocart");
    addtocart.innerHTML = "";
    plants.forEach((plant) => {
        const addtocartDiv = document.createElement("div");

        addtocartDiv.innerHTML = `
            <div class="flex justify-between items-center p-2 bg-[#F0FDF4] rounded-md mb-2">
                <div>
                    <h5
                        class="text-[#1F2937] font-semibold"
                    >
                        ${plant.name}
                    </h5>
                    <p class="text-[#1F2937] opacity-50">
                        ৳${plant.price} x ${plant.count}
                    </p>
                </div>
                <button onClick="removeItem(${plant.id})"
                    class="text-sm text-[#1F2937] opacity-50 cursor-pointer"
                >
                    <p>X</p>
                </button>
            </div>
        `;
        addtocart.append(addtocartDiv);

        const totalPrice = totalValue(plants);
        const totalValueDiv = document.getElementById("totalValue");
        totalValueDiv.innerText = totalPrice;
    });
};

// display total alue
const displayTotalValue = () => {};

loadAllPlants();
