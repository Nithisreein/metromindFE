const API = "http://localhost:8080/trf";

window.onload = function () {
    loadZones();
};

// Save
function saveZone() {

    const zone = {

        zoneId: parseInt(document.getElementById("zoneId").value),
        zoneName: document.getElementById("zoneName").value,
        zoneCode: document.getElementById("zoneCode").value,
        district: document.getElementById("district").value,
        currentCongestionLevel: document.getElementById("currentCongestionLevel").value,
        signalCycleSeconds: parseInt(document.getElementById("signalCycleSeconds").value)

    };

    fetch(API + "/post", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(zone)

    })

    .then(res => res.json())

    .then(() => {

        alert("Traffic Zone Saved");

        document.getElementById("zoneForm").reset();

        loadZones();

    });

}

// Load
function loadZones() {

    fetch(API + "/get")

    .then(res => res.json())

    .then(data => {

        let rows = "";

        data.forEach(z => {

            rows += `
            <tr>

            <td>${z.zoneId}</td>
            <td>${z.zoneName}</td>
            <td>${z.zoneCode}</td>
            <td>${z.district}</td>
            <td>${z.currentCongestionLevel}</td>
            <td>${z.signalCycleSeconds}</td>

            <td>

            <button onclick="editZone(${z.zoneId})">Edit</button>

            <button onclick="deleteZone(${z.zoneId})">Delete</button>

            </td>

            </tr>
            `;

        });

        document.querySelector("#zoneTable tbody").innerHTML = rows;

    });

}

// Search
function searchZone() {

    let id = document.getElementById("searchId").value;

    fetch(API + "/get/" + id)

    .then(res => res.json())

    .then(z => {

        document.getElementById("zoneId").value = z.zoneId;
        document.getElementById("zoneName").value = z.zoneName;
        document.getElementById("zoneCode").value = z.zoneCode;
        document.getElementById("district").value = z.district;
        document.getElementById("currentCongestionLevel").value = z.currentCongestionLevel;
        document.getElementById("signalCycleSeconds").value = z.signalCycleSeconds;

    });

}

// Edit
function editZone(id) {

    fetch(API + "/get/" + id)

    .then(res => res.json())

    .then(z => {

        document.getElementById("zoneId").value = z.zoneId;
        document.getElementById("zoneName").value = z.zoneName;
        document.getElementById("zoneCode").value = z.zoneCode;
        document.getElementById("district").value = z.district;
        document.getElementById("currentCongestionLevel").value = z.currentCongestionLevel;
        document.getElementById("signalCycleSeconds").value = z.signalCycleSeconds;

    });

}

// Update
function updateZone() {

    let id = document.getElementById("zoneId").value;

    const zone = {

        zoneId: parseInt(id),
        zoneName: document.getElementById("zoneName").value,
        zoneCode: document.getElementById("zoneCode").value,
        district: document.getElementById("district").value,
        currentCongestionLevel: document.getElementById("currentCongestionLevel").value,
        signalCycleSeconds: parseInt(document.getElementById("signalCycleSeconds").value)

    };

    fetch(API + "/put/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(zone)

    })

    .then(res => res.json())

    .then(() => {

        alert("Traffic Zone Updated");

        loadZones();

        document.getElementById("zoneForm").reset();

    });

}

// Delete
function deleteZone(id) {

    if (!confirm("Delete this Zone?")) return;

    fetch(API + "/delete/" + id, {

        method: "DELETE"

    })

    .then(() => {

        alert("Traffic Zone Deleted");

        loadZones();

    });

}