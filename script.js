const rovers = [
    { id: "R-01", zone: "Library", status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "Admin Block", status: "Online", battery: 67, temperature: 32, sonar: 110, speed: 1.4, distance: 4.4 },
    { id: "R-03", zone: "R&D Block", status: "Offline", battery: 57, temperature: 32, sonar: 98, speed: 1.6, distance: 5.4 },
    { id: "R-04", zone: "Hostel Gate", status: "Online", battery: 89, temperature: 32, sonar: 78, speed: 1.8, distance: 5.4 },
    { id: "R-05", zone: "Food Court", status: "Online", battery: 56, temperature: 32, sonar: 56, speed: 1.2, distance: 5.4 },
    { id: "R-06", zone: "Sports Arena", status: "Offline", battery: 78, temperature: 32, sonar: 89, speed: 1.2, distance: 7.4 }
];

let selectedRover = rovers[0];
let historyData = [];

function renderFleet() {
    const body = document.getElementById("fleet-body");
    const searchInput = document.getElementById("rover-search");

    if (!body || !searchInput) return;

    const search = searchInput.value.toLowerCase();
    body.innerHTML = "";

    rovers
        .filter(rover =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search)
        )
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
                <td>${rover.speed.toFixed(1)} m/s</td>
            `;

            row.addEventListener("click", function () {
                selectedRover = rover;
                updateSelectedRover();
                renderFleet();
                saveHistory();
                renderHistory();
            });

            body.appendChild(row);
        });
}

function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "Online").length;
    const offline = rovers.length - online;

    const averageBattery =
        rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;

    const totalDistance =
        rovers.reduce((sum, rover) => sum + rover.distance, 0);

    document.getElementById("online-count").textContent =
        `${online}/${rovers.length}`;

    document.getElementById("average-battery").textContent =
        averageBattery.toFixed(0) + "%";

    document.getElementById("alert-count").textContent = offline;

    document.getElementById("distance").textContent =
        totalDistance.toFixed(1) + " km";
}

function updateSelectedRover() {
    document.getElementById("selected-rover-lable").textContent =
        selectedRover.id;

    document.getElementById("battery-value").textContent =
        selectedRover.battery.toFixed(0) + "%";

    document.getElementById("temperature-value").textContent =
        selectedRover.temperature.toFixed(1) + "°C";

    document.getElementById("sonar-value").textContent =
        selectedRover.sonar.toFixed(0) + " cm";

    document.getElementById("speed-value").textContent =
        selectedRover.speed.toFixed(1) + " m/s";
}

function saveHistory() {
    historyData.push({
        time: new Date().toLocaleTimeString(),
        battery: selectedRover.battery,
        temperature: selectedRover.temperature,
        sonar: selectedRover.sonar,
        speed: selectedRover.speed
    });

    if (historyData.length > 10) {
        historyData.shift();
    }
}

function renderHistory() {
    const canvas = document.getElementById("telemetry-chart");

    if (!canvas) return;

    const context = canvas.getContext("2d");
    const metricSelect = document.getElementById("metric-select");
    const metric = metricSelect.value;

    canvas.width = canvas.clientWidth;
    canvas.height = 260;

    context.clearRect(0, 0, canvas.width, canvas.height);

    if (historyData.length === 0) return;

    const values = historyData.map(reading => reading[metric]);
    const maximum = Math.max(...values);
    const minimum = Math.min(...values);
    const range = maximum - minimum || 1;

    context.beginPath();
    context.strokeStyle = "#54a5ff";
    context.lineWidth = 3;

    values.forEach((value, index) => {
        const x = 20 + index * (canvas.width - 40) / Math.max(values.length - 1, 1);
        const y = canvas.height - 20 -
            ((value - minimum) / range) * (canvas.height - 50);

        if (index === 0) {
            context.moveTo(x, y);
        } else {
            context.lineTo(x, y);
        }
    });

    context.stroke();

    values.forEach((value, index) => {
        const x = 20 + index * (canvas.width - 40) / Math.max(values.length - 1, 1);
        const y = canvas.height - 20 -
            ((value - minimum) / range) * (canvas.height - 50);

        context.beginPath();
        context.arc(x, y, 4, 0, Math.PI * 2);
        context.fillStyle = "#39d6a0";
        context.fill();
    });
}

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

document.getElementById("rover-search").addEventListener("input", renderFleet);
document.getElementById("metric-select").addEventListener("change", renderHistory);

renderFleet();
updateDashboard();
updateSelectedRover();
saveHistory();
renderHistory();
updateClock();

setInterval(function () {
    updateClock();
    saveHistory();
    renderHistory();
}, 5000);