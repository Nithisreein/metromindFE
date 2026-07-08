const API = "http://localhost:8080/incident";

// Load all incidents when page loads
window.onload = function () {
    loadIncidents();
};

// Save Incident
function saveIncident() {

    const incident = {
        incidentId: parseInt(document.getElementById("incidentId").value),
        title: document.getElementById("title").value,
        incidentType: document.getElementById("incidentType").value,
        severity: document.getElementById("severity").value,
        status: document.getElementById("status").value,
        zoneId: parseInt(document.getElementById("zoneId").value),
        reportedAt: document.getElementById("reportedAt").value,
        reportedBy: document.getElementById("reportedBy").value
    };

    fetch(API + "/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(incident)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to save incident");
        }
        return response.json();
    })
    .then(() => {
        alert("Incident Saved Successfully");
        document.getElementById("incidentForm").reset();
        loadIncidents();
    })
    .catch(error => {
        alert(error.message);
    });

}

// Load All Incidents
function loadIncidents() {

    fetch(API + "/get")
    .then(response => response.json())
    .then(data => {

        let table = "";

        data.forEach(i => {

            table += `
            <tr>
                <td>${i.incidentId}</td>
                <td>${i.title}</td>
                <td>${i.incidentType}</td>
                <td>${i.severity}</td>
                <td>${i.status}</td>
                <td>${i.zoneId}</td>
                <td>${i.reportedAt}</td>
                <td>${i.reportedBy}</td>

                <td>
                    <button onclick="editIncident(${i.incidentId})">Edit</button>
                    <button onclick="deleteIncident(${i.incidentId})">Delete</button>
                </td>
            </tr>
            `;

        });

        document.querySelector("#incidentTable tbody").innerHTML = table;

    })
    .catch(error => {
        console.error(error);
    });

}

// Search Incident
function searchIncident() {

    let id = document.getElementById("searchId").value;

    if (id === "") {
        alert("Enter Incident ID");
        return;
    }

    fetch(API + "/get/" + id)
    .then(response => {
        if (!response.ok) {
            throw new Error("Incident Not Found");
        }
        return response.json();
    })
    .then(i => {

        document.getElementById("incidentId").value = i.incidentId;
        document.getElementById("title").value = i.title;
        document.getElementById("incidentType").value = i.incidentType;
        document.getElementById("severity").value = i.severity;
        document.getElementById("status").value = i.status;
        document.getElementById("zoneId").value = i.zoneId;
        document.getElementById("reportedAt").value = i.reportedAt;
        document.getElementById("reportedBy").value = i.reportedBy;

    })
    .catch(error => {
        alert(error.message);
    });

}

// Edit Incident
function editIncident(id) {

    fetch(API + "/get/" + id)
    .then(response => response.json())
    .then(i => {

        document.getElementById("incidentId").value = i.incidentId;
        document.getElementById("title").value = i.title;
        document.getElementById("incidentType").value = i.incidentType;
        document.getElementById("severity").value = i.severity;
        document.getElementById("status").value = i.status;
        document.getElementById("zoneId").value = i.zoneId;
        document.getElementById("reportedAt").value = i.reportedAt;
        document.getElementById("reportedBy").value = i.reportedBy;

    });

}

// Update Incident
function updateIncident() {

    let id = document.getElementById("incidentId").value;

    if (id === "") {
        alert("Select an Incident First");
        return;
    }

    const incident = {
        incidentId: parseInt(id),
        title: document.getElementById("title").value,
        incidentType: document.getElementById("incidentType").value,
        severity: document.getElementById("severity").value,
        status: document.getElementById("status").value,
        zoneId: parseInt(document.getElementById("zoneId").value),
        reportedAt: document.getElementById("reportedAt").value,
        reportedBy: document.getElementById("reportedBy").value
    };

    fetch(API + "/put/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(incident)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Update Failed");
        }
        return response.json();
    })
    .then(() => {
        alert("Incident Updated Successfully");
        document.getElementById("incidentForm").reset();
        loadIncidents();
    })
    .catch(error => {
        alert(error.message);
    });

}

// Delete Incident
function deleteIncident(id) {

    if (!confirm("Are you sure you want to delete this incident?")) {
        return;
    }

    fetch(API + "/delete/" + id, {
        method: "DELETE"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Delete Failed");
        }
        return response.text();
    })
    .then(() => {
        alert("Incident Deleted Successfully");
        loadIncidents();
    })
    .catch(error => {
        alert(error.message);
    });

}