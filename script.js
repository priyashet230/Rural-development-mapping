// Initialize Map (Adyar Coordinates)
var map = L.map('map').setView([12.865, 74.903], 14);

// Load Map Tiles (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19
}).addTo(map);

/* ================================
   📍 SCHOOL MARKERS WITH DETAILS
   ================================ */
var schools = [
    {
        name: "Adyar High School",
        condition: "Good",
        lat: 12.8642,
        lng: 74.9001
    },
    {
        name: "Govt Primary School Adyar",
        condition: "Average",
        lat: 12.8660,
        lng: 74.9025
    }
];

schools.forEach(s => {
    L.marker([s.lat, s.lng]).addTo(map)
        .bindPopup(
            "<b>School Name:</b> " + s.name +
            "<br><b>Condition:</b> " + s.condition
        );
});

/* ================================
   🏥 HOSPITAL MARKERS WITH DETAILS
   ================================ */
var hospitals = [
    {
        name: "Adyar Govt Hospital",
        condition: "Good",
        lat: 12.8665,
        lng: 74.9042
    }
];

hospitals.forEach(h => {
    L.marker([h.lat, h.lng]).addTo(map)
        .bindPopup(
            "<b>Hospital Name:</b> " + h.name +
            "<br><b>Condition:</b> " + h.condition
        );
});

/* ================================
   🛣 ROAD DATA WITH CONDITIONS
   ================================ */
var roads = [
    {
        name: "Adyar Main Road",
        condition: "Good (Concrete Road)",
        path: [
            [12.865, 74.902],
            [12.8655, 74.905],
            [12.866, 74.907]
        ]
    },
    {
        name: "Adyar Inner Mud Road",
        condition: "Poor (Muddy Road)",
        path: [
            [12.863, 74.899],
            [12.864, 74.901],
            [12.865, 74.903]
        ]
    }
];

roads.forEach(r => {
    L.polyline(r.path, { color: 'blue', weight: 4 }).addTo(map)
        .bindPopup(
            "<b>Road Name:</b> " + r.name +
            "<br><b>Condition:</b> " + r.condition
        );
});

/* ================================
   📝 PUBLIC ISSUE REPORTING
   ================================ */
function submitReport() {
    let name = document.getElementById("name").value;
    let issue = document.getElementById("issue").value;

    if (name === "" || issue === "") {
        document.getElementById("msg").innerHTML = "⚠ Please fill all fields.";
        return;
    }

    document.getElementById("msg").innerHTML =
        "✅ Thank you " + name + ". Your report is submitted!";
}
