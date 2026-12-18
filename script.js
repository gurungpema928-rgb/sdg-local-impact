
// Green Lamjung - JavaScript

// 1. Select HTML elements
const searchInput = document.getElementById("searchInput");
const wasteFilter = document.getElementById("wasteFilter");
const sortFee = document.getElementById("sortFee");
const showFavourites = document.getElementById("showFavourites");
const clearFilters = document.getElementById("clearFilters");
const wasteList = document.getElementById("waste-list");
const totalToles = document.getElementById("totalToles");
const averageFee = document.getElementById("averageFee");
const reportForm = document.getElementById("reportForm");
const formMessage = document.getElementById("formMessage");

// 2. Read and save lists in localStorage
const getSavedData = (key) => {
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
};

const saveData = (key, list) => {
    localStorage.setItem(key, JSON.stringify(list));
};

// 3. Data used by the page
let fileToles = [];
let favourites = getSavedData("favourites");
let customToles = getSavedData("customToles");

// 4. Make typed text safe to place inside HTML
const escapeHtml = (text) => {
    const box = document.createElement("div");
    box.textContent = text;
    return box.innerHTML;
};

// 5. Search and filters: a tole must pass all three checks
const matchesFilters = ({ id, toleName, wasteType }) => {
    const searchText = searchInput.value.trim().toLowerCase();

    const matchesName = toleName.toLowerCase().includes(searchText);

    const matchesWaste = wasteFilter.value === "all" ||
        wasteType === wasteFilter.value;

    const matchesFavourite = !showFavourites.checked ||
        favourites.includes(id);

    return matchesName && matchesWaste && matchesFavourite;
};

// 6. Sort by monthly fee
const compareFees = (a, b) => {
    return sortFee.value === "low"
        ? a.monthlyFee - b.monthlyFee
        : b.monthlyFee - a.monthlyFee;
};

// 7. Create the HTML for one card
const createCard = (tole) => {
    const {
        id,
        toleName,
        wardNo,
        collectionDay,
        frequency,
        wasteType,
        monthlyFee
    } = tole;

    const isFavourite = favourites.includes(id);

    return `
        <article>
            <h3 id="tole-${id}">${escapeHtml(toleName)}</h3>

            <button type="button" class="favourite-btn" data-id="${id}" aria-describedby="tole-${id}">
                ${isFavourite ? "❤️ Remove Favourite" : "🤍 Add Favourite"}
            </button>

            <p>Ward Number: ${wardNo}</p>
            <p>Collection Day: ${escapeHtml(collectionDay)}</p>
            <p>Frequency: ${escapeHtml(frequency)}</p>
            <p>Waste Type: ${escapeHtml(wasteType)}</p>
            <p>Monthly Fee: Rs. ${monthlyFee}</p>
        </article>
    `;
};

// 8. Calculate the summary using reduce()
const displaySummary = (toles) => {
    const totalFee = toles.reduce((sum, { monthlyFee }) => sum + monthlyFee, 0);

    totalToles.textContent = toles.length;
    averageFee.textContent = toles.length
        ? (totalFee / toles.length).toFixed(2)
        : 0;
};

// 9. Show the matching cards, or a friendly message
const displayToles = () => {
    const toles = [...fileToles, ...customToles]
        .filter(matchesFilters)
        .sort(compareFees);

    wasteList.innerHTML = toles.length
        ? toles.map(createCard).join("")
        : "<p>No toles found. Try changing your search or filters.</p>";

    displaySummary(toles);
};

// 10. Favourite buttons using event delegation
const toggleFavourite = (toleId) => {
    favourites = favourites.includes(toleId)
        ? favourites.filter((id) => id !== toleId)
        : [...favourites, toleId];

    saveData("favourites", favourites);
};

const handleCardClick = (event) => {
    const button = event.target.closest(".favourite-btn");

    if (!button) {
        return;
    }

    const { id } = button.dataset;

    toggleFavourite(Number(id));
    displayToles();

    // The cards were rebuilt, so return keyboard focus to the same button
    const newButton = wasteList.querySelector(`[data-id="${id}"]`);
    (newButton || showFavourites).focus();
};

// 11. Form validation: returns one message for each wrong field
const getFormErrors = (values) => {
    const errors = {};
    const ward = Number(values.wardNo);
    const fee = Number(values.monthlyFee);

    if (values.toleName.trim() === "") {
        errors.toleName = "Please enter the tole name.";
    }

    if (!Number.isInteger(ward) || ward < 1 || ward > 11) {
        errors.wardNo = "Enter a ward number between 1 and 11.";
    }

    if (values.collectionDay.trim() === "") {
        errors.collectionDay = "Please enter the collection day.";
    }

    if (values.frequency === "") {
        errors.frequency = "Please select the collection frequency.";
    }

    if (values.wasteType === "") {
        errors.wasteType = "Please select the waste type.";
    }

    if (values.monthlyFee === "" || fee < 0) {
        errors.monthlyFee = "Enter a monthly fee of 0 or more.";
    }

    return errors;
};

// 12. Show each message next to its field
const showFormErrors = (errors, fieldNames) => {
    fieldNames.forEach((name) => {
        const field = document.getElementById(name);

        document.getElementById(`${name}Error`).textContent = errors[name] || "";
        field.setAttribute("aria-invalid", name in errors);
    });
};

// 13. Create and save a new tole record
const addTole = (values) => {
    const newTole = {
        ...values,
        id: Date.now(),
        toleName: values.toleName.trim(),
        collectionDay: values.collectionDay.trim(),
        wardNo: Number(values.wardNo),
        monthlyFee: Number(values.monthlyFee)
    };

    customToles = [...customToles, newTole];
    saveData("customToles", customToles);
};

const handleFormSubmit = (event) => {
    event.preventDefault();

    const values = Object.fromEntries(new FormData(reportForm));
    const errors = getFormErrors(values);
    const wrongFields = Object.keys(errors);

    showFormErrors(errors, Object.keys(values));

    if (wrongFields.length > 0) {
        formMessage.textContent = "Please correct the errors above.";
        document.getElementById(wrongFields[0]).focus();
        return;
    }

    addTole(values);
    reportForm.reset();
    formMessage.textContent = "Information submitted successfully!";
    displayToles();
};

// 14. Start the page after data.json has loaded
const startPage = (data) => {
    fileToles = data;

    searchInput.addEventListener("input", displayToles);
    wasteFilter.addEventListener("change", displayToles);
    sortFee.addEventListener("change", displayToles);
    showFavourites.addEventListener("change", displayToles);

    // Clear all filters
    clearFilters.addEventListener("click", () => {
        searchInput.value = "";
        wasteFilter.value = "all";
        sortFee.value = "low";
        showFavourites.checked = false;

        displayToles();
    });

    wasteList.addEventListener("click", handleCardClick);
    reportForm.addEventListener("submit", handleFormSubmit);

    displayToles();
};
// 15. Friendly message when data.json fails to load
const showLoadError = (error) => {
    wasteList.textContent =
        "Unable to load waste collection data. Please check your connection and try again.";

    document.querySelectorAll("input, select, button").forEach((control) => {
        control.disabled = true;
    });

    console.error("Error loading data:", error);
};

// 16. Load data from data.json
fetch("data.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        return response.json();
    })
    .then(startPage)
    .catch(showLoadError);
// 17. Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});