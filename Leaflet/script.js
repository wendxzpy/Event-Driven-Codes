
document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. INITIALIZE THE MAP
    ======================================== */

    const map = L.map("mymap", {
        zoomControl: true
    });

    // OpenStreetMap tile layer
    L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }
    ).addTo(map);


    /* ========================================
       2. PINNED LOCATIONS
    ======================================== */

    const locations = [

        {
            id: "1",
            name: "Northern Bukidnon State College",
            description: "Educational institution in Manolo Fortich, Bukidnon.",
            lat: 8.3601644,
            lng: 124.8683384,
            zoom: 18,
            type: "school"
        },

        {
            id: "2",
            name: "Jollibee Manolo Fortich",
            description: "Jollibee branch in Manolo Fortich, Bukidnon.",
            lat: 8.3674375,
            lng: 124.8654375,
            zoom: 18,
            type: "restaurant"
        },

        {
            id: "3",
            name: "Our Lady of Immaculate Conception Parish Church",
            description: "Roman Catholic church in Manolo Fortich, Bukidnon.",
            lat: 8.368593888447721,
            lng: 124.86579096119075,
            zoom: 18,
            type: "church"
        }

    ];


    /* ========================================
       3. CUSTOM MARKER ICONS
    ======================================== */

    const nbscIcon = L.divIcon({

        className: "",
        html: '<div class="nbsc-marker"></div>',
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]

    });


    const jollibeeIcon = L.divIcon({

        className: "",
        html: '<div class="jollibee-marker"></div>',
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]

    });


    const churchIcon = L.divIcon({

        className: "",
        html: '<div class="church-marker"></div>',
        iconSize: [25, 25],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]

    });


    /* ========================================
       4. GET HTML ELEMENTS
    ======================================== */

    const locationDropdown =
        document.getElementById("locationDropdown");

    const searchInput =
        document.getElementById("locationSearch");

    const searchResults =
        document.getElementById("searchResults");

    const clearSearch =
        document.getElementById("clearSearch");

    const zoomOutBtn =
        document.getElementById("zoomOutBtn");

    const showAllBtn =
        document.getElementById("showAllBtn");


    // Check if required elements exist
    if (
        !locationDropdown ||
        !searchInput ||
        !searchResults ||
        !clearSearch ||
        !zoomOutBtn ||
        !showAllBtn
    ) {
        console.error("One or more required HTML elements are missing.");
        return;
    }


    /* ========================================
       5. CREATE MAP MARKERS
    ======================================== */

    const markers = [];

    locations.forEach(function (location) {

        let selectedIcon;

        if (location.type === "school") {
            selectedIcon = nbscIcon;
        }
        else if (location.type === "restaurant") {
            selectedIcon = jollibeeIcon;
        }
        else if (location.type === "church") {
            selectedIcon = churchIcon;
        }

        // Create marker
        const marker = L.marker(
            [location.lat, location.lng],
            {
                icon: selectedIcon
            }
        ).addTo(map);


        // Popup information
        const popupContent = `
            <div>
                <div class="popup-title">
                    ${location.name}
                </div>

                <p>${location.description}</p>

                <small>
                    Latitude: ${location.lat}<br>
                    Longitude: ${location.lng}
                </small>
            </div>
        `;

        marker.bindPopup(popupContent);


        // Store marker information
        markers.push({
            marker: marker,
            location: location
        });


        // Add location to dropdown
        const option = document.createElement("option");

        option.value = location.id;
        option.textContent = location.name;

        locationDropdown.appendChild(option);

    });


    /* ========================================
       6. DISPLAY ALL LOCATIONS
    ======================================== */

    const locationBounds = L.latLngBounds(
        locations.map(function (location) {
            return [location.lat, location.lng];
        })
    );

    map.fitBounds(locationBounds, {
        padding: [60, 60],
        maxZoom: 15
    });


    /* ========================================
       7. FIND A LOCATION
    ======================================== */

    function findLocation(locationId) {

        const selected = markers.find(function (item) {
            return item.location.id === locationId;
        });

        if (!selected) {
            return;
        }

        const lat = selected.location.lat;
        const lng = selected.location.lng;
        const zoom = selected.location.zoom;

        map.flyTo(
            [lat, lng],
            zoom,
            {
                animate: true,
                duration: 1.5
            }
        );

        selected.marker.openPopup();

    }


    /* ========================================
       8. LOCATION DROPDOWN
    ======================================== */

    locationDropdown.addEventListener("change", function () {

        const locationId = this.value;

        if (locationId !== "") {
            findLocation(locationId);
        }

    });


    /* ========================================
       9. SEARCH PINNED LOCATIONS
    ======================================== */

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase().trim();

        searchResults.innerHTML = "";

        if (searchText === "") {
            searchResults.style.display = "none";
            return;
        }


        // Find matching locations
        const filteredLocations = markers.filter(function (item) {

            const name =
                item.location.name.toLowerCase();

            const description =
                item.location.description.toLowerCase();

            return (
                name.includes(searchText) ||
                description.includes(searchText)
            );

        });


        // No search results
        if (filteredLocations.length === 0) {

            const noResult = document.createElement("div");

            noResult.className = "no-results";
            noResult.textContent = "No pinned location found.";

            searchResults.appendChild(noResult);

            searchResults.style.display = "block";

            return;
        }


        // Display matching locations
        filteredLocations.forEach(function (item) {

            const result = document.createElement("div");

            result.className = "search-result-item";
            result.textContent = item.location.name;

            result.addEventListener("click", function () {

                findLocation(item.location.id);

                locationDropdown.value = item.location.id;

                searchInput.value = item.location.name;

                searchResults.style.display = "none";

            });

            searchResults.appendChild(result);

        });

        searchResults.style.display = "block";

    });


    /* ========================================
       10. CLEAR SEARCH
    ======================================== */

    clearSearch.addEventListener("click", function () {

        searchInput.value = "";

        searchResults.style.display = "none";

        searchResults.innerHTML = "";

        searchInput.focus();

    });


    /* ========================================
       11. HIDE SEARCH RESULTS
    ======================================== */

    document.addEventListener("click", function (event) {

        if (!event.target.closest(".search-container")) {

            searchResults.style.display = "none";

        }

    });


    /* ========================================
       12. ZOOM OUT BUTTON
    ======================================== */

    zoomOutBtn.addEventListener("click", function () {

        map.zoomOut();

    });


    /* ========================================
       13. SHOW ALL LOCATIONS BUTTON
    ======================================== */

    showAllBtn.addEventListener("click", function () {

        map.fitBounds(locationBounds, {
            padding: [60, 60],
            maxZoom: 15
        });

        locationDropdown.value = "";

        searchInput.value = "";

        searchResults.innerHTML = "";

        searchResults.style.display = "none";

    });


    /* ========================================
       14. RESPONSIVE MAP
    ======================================== */

    window.addEventListener("resize", function () {

        map.invalidateSize();

    });

    // Ensure the map displays correctly after initialization
    map.invalidateSize();

    console.log("Leaflet map initialized successfully!");

});
