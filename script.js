
// Green Lamjung - JavaScript

// 1. Load data from data.json
fetch("data.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error("Unable to load data");
        }

        return response.json();
    })
    .then((data) => {

        // 2. Select HTML elements
        const searchInput = document.getElementById("searchInput");
        const wasteFilter = document.getElementById("wasteFilter");
        const sortFee = document.getElementById("sortFee");
        const showFavourites = document.getElementById("showFavourites");
        const wasteList = document.getElementById("waste-list");

        const totalToles = document.getElementById("totalToles");
        const averageFee = document.getElementById("averageFee");

        const reportForm = document.getElementById("reportForm");
        const formMessage = document.getElementById("formMessage");

        // 3. Load saved favourites and new toles
        const getSavedData = (key) => {
            try {
                return JSON.parse(localStorage.getItem(key)) || [];
            } catch (error) {
                return [];
            }
        };

        let favourites = getSavedData("favourites");
        let customToles = getSavedData("customToles");

        // 4. Save favourites
        const saveFavourites = () => {
            localStorage.setItem(
                "favourites",
                JSON.stringify(favourites)
            );
        };

        // 5. Save newly reported toles
        const saveCustomToles = () => {
            localStorage.setItem(
                "customToles",
                JSON.stringify(customToles)
            );
        };

        // 6. Display waste collection cards
        const displayToles = () => {

            const allToles = [...data, ...customToles];

            const searchText = searchInput.value.toLowerCase();
            const selectedWaste = wasteFilter.value;
            const selectedSort = sortFee.value;

            // Filter records
            let filteredToles = allToles.filter((tole) => {

                const matchesName = tole.toleName
                    .toLowerCase()
                    .includes(searchText);

                const matchesWaste = selectedWaste === "all" ||
                    tole.wasteType === selectedWaste;

                const matchesFavourite = !showFavourites.checked ||
                    favourites.includes(tole.id);

                return matchesName && matchesWaste && matchesFavourite;
            });

            // Sort by monthly fee
            filteredToles.sort((a, b) => {
                if (selectedSort === "low") {
                    return a.monthlyFee - b.monthlyFee;
                }

                return b.monthlyFee - a.monthlyFee;
            });

            // Create HTML cards using map()
            const cards = filteredToles.map((tole) => {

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
                        <h3>${toleName}</h3>

                        <button class="favourite-btn" data-id="${id}">
                            ${isFavourite ? "❤️ Remove Favourite" : "🤍 Add Favourite"}
                        </button>

                        <p>Ward Number: ${wardNo}</p>
                        <p>Collection Day: ${collectionDay}</p>
                        <p>Frequency: ${frequency}</p>
                        <p>Waste Type: ${wasteType}</p>
                        <p>Monthly Fee: Rs. ${monthlyFee}</p>
                    </article>
                `;
            });

            // Show cards or a friendly message
            wasteList.innerHTML = cards.length
                ? cards.join("")
                : "<p>No toles found. Try changing your search or filters.</p>";

            // Calculate summary using reduce()
            const total = filteredToles.length;

            const totalFee = filteredToles.reduce((sum, tole) => {
                return sum + Number(tole.monthlyFee);
            }, 0);

            const average = total > 0
                ? (totalFee / total).toFixed(2)
                : 0;

            totalToles.textContent = total;
            averageFee.textContent = average;
        };

        // 7. Search, filter and sort events
        searchInput.addEventListener("input", displayToles);
        wasteFilter.addEventListener("change", displayToles);
        sortFee.addEventListener("change", displayToles);
        showFavourites.addEventListener("change", displayToles);

        // 8. Favourite buttons using event delegation
        wasteList.addEventListener("click", (event) => {

            const button = event.target.closest(".favourite-btn");

            if (!button) {
                return;
            }

            const toleId = Number(button.dataset.id);

            if (favourites.includes(toleId)) {
                favourites = favourites.filter((id) => id !== toleId);
            } else {
                favourites.push(toleId);
            }

            saveFavourites();
            displayToles();
        });

        // 9. Form validation
        reportForm.addEventListener("submit", (event) => {

            event.preventDefault();

            const toleName = document.getElementById("toleName").value.trim();
            const wardNo = Number(document.getElementById("wardNo").value);
            const collectionDay = document.getElementById("collectionDay").value.trim();
            const frequency = document.getElementById("frequency").value;
            const wasteType = document.getElementById("wasteType").value;
            const monthlyFeeValue = document.getElementById("monthlyFee").value.trim();
            const monthlyFee = Number(monthlyFeeValue);

            // Clear old error messages
            document.querySelectorAll(".error").forEach((error) => {
                error.textContent = "";
            });

            formMessage.textContent = "";

            let isValid = true;

            if (toleName === "") {
                document.getElementById("toleNameError").textContent =
                    "Please enter the tole name.";
                isValid = false;
            }

            if (!Number.isInteger(wardNo) || wardNo < 1 || wardNo > 11) {
                document.getElementById("wardNoError").textContent =
                    "Enter a ward number between 1 and 11.";
                isValid = false;
            }

            if (collectionDay === "") {
                document.getElementById("collectionDayError").textContent =
                    "Please enter the collection day.";
                isValid = false;
            }

            if (frequency === "") {
                document.getElementById("frequencyError").textContent =
                    "Please select the collection frequency.";
                isValid = false;
            }

            if (wasteType === "") {
                document.getElementById("wasteTypeError").textContent =
                    "Please select the waste type.";
                isValid = false;
            }

            if (monthlyFeeValue === "" || !Number.isFinite(monthlyFee) || monthlyFee < 0) {
                document.getElementById("monthlyFeeError").textContent =
                    "Enter a valid monthly fee.";
                isValid = false;
            }

            // Stop if the form is invalid
            if (!isValid) {
                formMessage.textContent = "Please correct the errors above.";
                return;
            }

            // 10. Create a new tole record
            const allToles = [...data, ...customToles];

            const newId = allToles.length > 0
                ? Math.max(...allToles.map((tole) => tole.id)) + 1
                : 1;

            const newTole = {
                id: newId,
                toleName,
                wardNo,
                collectionDay,
                frequency,
                wasteType,
                monthlyFee
            };

            // Save the new record
            customToles.push(newTole);
            saveCustomToles();

            // Reset form and refresh cards
            reportForm.reset();

            formMessage.textContent =
                "Information submitted successfully!";

            displayToles();
        });

        // 11. Display the records when the page loads
        displayToles();

    })
    .catch((error) => {

        document.getElementById("waste-list").textContent =
            "Unable to load waste collection data. Please check your connection and try again.";

        console.error("Error loading data:", error);
    });
