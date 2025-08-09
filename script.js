document.addEventListener('DOMContentLoaded', () => {
    const routeForm = document.getElementById('route-form');
    const inputSection = document.getElementById('input-section');
    const resultsSection = document.getElementById('results-section');
    let map; // Variable to hold the map instance

    routeForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // Hide inputs and show the results view
        inputSection.classList.add('hidden');
        resultsSection.classList.remove('hidden');

        // --- Initialize the Map ---
        // We initialize the map only when it's shown for the first time.
        if (!map) {
            // Set map to view coordinates between Haripad and Kochi
            map = L.map('map').setView([9.5, 76.5], 9); 

            // Add the OpenStreetMap tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '© <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);
        }

        // --- Demo of Drawing on the Map ---
        // In a real app, these coordinates would come from a routing engine.
        // For this demo, we'll use hardcoded coordinates.

        // 1. Define locations (Lat, Lng)
        const startPoint = [9.30, 76.47]; // Haripad
        const endPoint = [9.93, 76.27];   // Kochi
        const avoidPoint = [9.50, 76.33]; // Alappuzha

        // 2. Draw the "No-Go Zone" circle
        L.circle(avoidPoint, {
            color: 'red',
            fillColor: '#f03',
            fillOpacity: 0.3,
            radius: 8000 // in meters
        }).addTo(map).bindPopup("The No-Go Zone");

        // 3. Draw the markers for Start and End
        L.marker(startPoint).addTo(map).bindPopup("A: Starting Point");
        L.marker(endPoint).addTo(map).bindPopup("B: Final Destination");

        // 4. Draw the Detour Polyline (a simplified route around Alappuzha)
        const detourRoute = [
            startPoint,      // From Haripad
            [9.40, 76.55],   // Go east towards Thiruvalla area
            [9.75, 76.50],   // Head north, east of the backwaters
            endPoint         // Arrive at Kochi
        ];
        
        L.polyline(detourRoute, {
            color: '#ff007f', // Our accent pink
            weight: 5
        }).addTo(map);

        // Fit the map to show the entire route
        map.fitBounds(L.latLngBounds(detourRoute));
    });
});