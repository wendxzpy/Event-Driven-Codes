
document.addEventListener("DOMContentLoaded", function () {

    /* ========================================
       1. INITIALIZE THE MAP
    ======================================== */

    const map = L.map("mymap", {
        zoomControl: true
    });

    // OpenStreetMap tile layer
   L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
    }).addTo(map);

    /* ========================================
       2. PINNED LOCATIONS
    ======================================== */

    const locations = [
        {
            id: "1",
            name: "Manolo Fortich Plaza",
            description: "Public plaza in Manolo Fortich.",
            lat: 8.36626,
            lng: 124.86625,
            zoom: 18,
            type: "park"
        },
        {
            id: "2",
            name: "7-Eleven Tankulan",
            description: "Convenience store along Sayre Highway in Tankulan.",
            lat: 8.367523,
            lng: 124.865108,
            zoom: 18,
            type: "store"
        },
        {
            id: "3",
            name: "Northern Bukidnon State College",
            description: "Educational institution in Manolo Fortich, Bukidnon.",
            lat: 8.3601644,
            lng: 124.8683384,
            zoom: 18,
            type: "school"
        },
        {
            id: "4",
            name: "Manolo Fortich National High School",
            description: "Public secondary school in Tankulan.",
            lat: 8.36911,
            lng: 124.86279,
            zoom: 18,
            type: "school"
        },
        {
            id: "5",
            name: "Manolo Fortich Central Elementary School",
            description: "Public elementary school in Tankulan.",
            lat: 8.3693917,
            lng: 124.8643326,
            zoom: 18,
            type: "school"
        },
        {
            id: "6",
            name: "Vertex",
            description: "Local business in Manolo Fortich.",
            lat: 8.3678,
            lng: 124.8663,
            zoom: 18,
            type: "business"
        },
        {
            id: "7",
            name: "Immaculate Conception Parish Church",
            description: "Catholic parish church in Manolo Fortich.",
            lat: 8.3685939,
            lng: 124.865791,
            zoom: 18,
            type: "church"
        },
        {
            id: "8",
            name: "Manolo Fortich Municipal Hall",
            description: "Local government center in Tankulan.",
            lat: 8.37173,
            lng: 124.85643,
            zoom: 18,
            type: "government"
        },
        {
            id: "9",
            name: "Colex Gas Station",
            description: "Colex fuel station along Sayre Highway in Tankulan.",
            lat: 8.3701593,
            lng: 124.8581071,
            zoom: 18,
            type: "gas-station"
        },
        {
            id: "10",
            name: "Jollibee Manolo Fortich",
            description: "Jollibee branch in Manolo Fortich.",
            lat: 8.3674375,
            lng: 124.8654375,
            zoom: 18,
            type: "restaurant"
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
            selectedIcon ? { icon: selectedIcon } : {}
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
