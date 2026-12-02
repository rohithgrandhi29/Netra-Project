const rovers = [
    { id: "R-01", zone: "Library",      status: "offline", battery: 100, temperature: 32, sonar: 120, speed: 1.2, distance: 2.0 },
    { id: "R-02", zone: "Admin Block",  status: "offline", battery: 50,  temperature: 22, sonar: 100, speed: 2.2, distance: 5.0 },
    { id: "R-03", zone: "R&D Block",    status: "offline", battery: 30,  temperature: 42, sonar: 110, speed: 3.2, distance: 0.4 },
    { id: "R-04", zone: "Hostel Gate",  status: "online",  battery: 40,  temperature: 32, sonar: 135, speed: 1.8, distance: 0.9 },
    { id: "R-05", zone: "Food Court",   status: "online",  battery: 20,  temperature: 36, sonar: 128, speed: 1.6, distance: 8.8 },
    { id: "R-06", zone: "sports arena", status: "online",  battery: 88,  temperature: 40, sonar: 150, speed: 1.4, distance: 1.4 },
];

let selectedRover = rovers[0];

function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
}

function renderFleet() {
    const body = document.getElementById("fleet-body");
    const searchEl = document.getElementById("rover-search");
    if (!body) return;

    const search = searchEl ? searchEl.value.trim().toLowerCase() : "";

    body.innerHTML = "";
    rovers
        .filter(rover =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search))
        .forEach(rover => {
            const row = document.createElement("tr");
            if (rover.id === selectedRover.id) {
                row.classList.add("selected-row");
            }
            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td>${rover.status}</td>
                <td>${rover.battery.toFixed(0)}%</td>
                <td>${rover.temperature.toFixed(1)}°C</td>
                <td>${rover.sonar.toFixed(0)} cm</td>
                <td>${rover.distance.toFixed(1)} km</td>
                <td>${rover.speed.toFixed(1)} m/s</td>
            `;
            row.addEventListener("click", () => {
                selectedRover = rover;
                renderFleet();
                renderTelemetry();
            });
            body.appendChild(row);
        });
}

function renderTelemetry() {
    setText("selected-rover-label", selectedRover.id);
    setText("battery-value", `${selectedRover.battery}%`);
    setText("temperature-value", `${selectedRover.temperature.toFixed(1)}°C`);
    setText("sonar-value", `${selectedRover.sonar} cm`);
    setText("speed-value", `${selectedRover.speed.toFixed(1)} m/s`);
}

function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "online").length;
    const avgBattery = rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const totalDistance = rovers.reduce((sum, rover) => sum + rover.distance, 0);
    const openAlerts = rovers.filter(rover =>
        rover.status === "offline" || rover.battery < 30).length;

    setText("online-count", `${online}/${rovers.length}`);
    setText("average-battery", avgBattery.toFixed(0) + "%");
    setText("open-alerts", String(openAlerts));
    setText("distance-total", totalDistance.toFixed(1) + " km");
}

function updateClock() {
    setText("clock", new Date().toLocaleTimeString());
}

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("rover-search");
    if (searchInput) searchInput.addEventListener("input", renderFleet);

    const dispatchBtn = document.getElementById("dispatch-open");
    if (dispatchBtn) dispatchBtn.addEventListener("click", () => {
        alert(`Dispatching mission to ${selectedRover.id}`);
    });

    updateDashboard();
    renderFleet();
    renderTelemetry();
    updateClock();
    setInterval(updateClock, 1000);
});