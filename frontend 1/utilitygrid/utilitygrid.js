const API = "http://localhost:8080/grid";

window.onload = function () {
    loadGrids();
};

// Save
function saveGrid() {

    const grid = {

        gridId: parseInt(document.getElementById("gridId").value),
        gridName: document.getElementById("gridName").value,
        gridType: document.getElementById("gridType").value,
        district: document.getElementById("district").value,
        capacityUnits: parseInt(document.getElementById("capacityUnits").value),
        currentLoad: parseInt(document.getElementById("currentLoad").value),
        status: document.getElementById("status").value

    };

    fetch(API + "/post", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(grid)

    })

    .then(res => res.json())

    .then(() => {

        alert("Utility Grid Saved");

        document.getElementById("gridForm").reset();

        loadGrids();

    });

}

// Load
function loadGrids() {

    fetch(API + "/get")

    .then(res => res.json())

    .then(data => {

        let rows = "";

        data.forEach(g => {

            rows += `
            <tr>

            <td>${g.gridId}</td>
            <td>${g.gridName}</td>
            <td>${g.gridType}</td>
            <td>${g.district}</td>
            <td>${g.capacityUnits}</td>
            <td>${g.currentLoad}</td>
            <td>${g.status}</td>

            <td>

            <button onclick="editGrid(${g.gridId})">Edit</button>

            <button onclick="deleteGrid(${g.gridId})">Delete</button>

            </td>

            </tr>
            `;

        });

        document.querySelector("#gridTable tbody").innerHTML = rows;

    });

}

// Search
function searchGrid() {

    let id = document.getElementById("searchId").value;

    fetch(API + "/get/" + id)

    .then(res => res.json())

    .then(g => {

        document.getElementById("gridId").value = g.gridId;
        document.getElementById("gridName").value = g.gridName;
        document.getElementById("gridType").value = g.gridType;
        document.getElementById("district").value = g.district;
        document.getElementById("capacityUnits").value = g.capacityUnits;
        document.getElementById("currentLoad").value = g.currentLoad;
        document.getElementById("status").value = g.status;

    });

}

// Edit
function editGrid(id) {

    searchGridById(id);

}

function searchGridById(id) {

    fetch(API + "/get/" + id)

    .then(res => res.json())

    .then(g => {

        document.getElementById("gridId").value = g.gridId;
        document.getElementById("gridName").value = g.gridName;
        document.getElementById("gridType").value = g.gridType;
        document.getElementById("district").value = g.district;
        document.getElementById("capacityUnits").value = g.capacityUnits;
        document.getElementById("currentLoad").value = g.currentLoad;
        document.getElementById("status").value = g.status;

    });

}

// Update
function updateGrid() {

    let id = document.getElementById("gridId").value;

    const grid = {

        gridId: parseInt(id),
        gridName: document.getElementById("gridName").value,
        gridType: document.getElementById("gridType").value,
        district: document.getElementById("district").value,
        capacityUnits: parseInt(document.getElementById("capacityUnits").value),
        currentLoad: parseInt(document.getElementById("currentLoad").value),
        status: document.getElementById("status").value

    };

    fetch(API + "/put/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(grid)

    })

    .then(res => res.json())

    .then(() => {

        alert("Utility Grid Updated");

        loadGrids();

        document.getElementById("gridForm").reset();

    });

}

// Delete
function deleteGrid(id) {

    if (!confirm("Delete this Utility Grid?"))
        return;

    fetch(API + "/delete/" + id, {

        method: "DELETE"

    })

    .then(() => {

        alert("Utility Grid Deleted");

        loadGrids();

    });

}