const API = "http://localhost:8080/cityuser";

window.onload = function () {
    loadUsers();
};

// Save User
function saveUser() {

    const user = {
        userId: parseInt(document.getElementById("userId").value),
        username: document.getElementById("username").value,
        passwordHash: document.getElementById("passwordHash").value,
        role: document.getElementById("role").value,
        fullName: document.getElementById("fullName").value,
        district: document.getElementById("district").value,
        badgeNumber: document.getElementById("badgeNumber").value
    };

    fetch(API + "/post", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    })
    .then(response => {
        if (!response.ok) throw new Error("Save Failed");
        return response.json();
    })
    .then(() => {
        alert("User Saved Successfully");
        document.getElementById("cityUserForm").reset();
        loadUsers();
    })
    .catch(error => alert(error.message));
}

// Load All Users
function loadUsers() {

    fetch(API + "/get")
    .then(response => response.json())
    .then(users => {

        let rows = "";

        users.forEach(user => {

            rows += `
            <tr>
                <td>${user.userId}</td>
                <td>${user.username}</td>
                <td>${user.role}</td>
                <td>${user.fullName}</td>
                <td>${user.district}</td>
                <td>${user.badgeNumber}</td>

                <td>
                    <button onclick="editUser(${user.userId})">Edit</button>
                    <button onclick="deleteUser(${user.userId})">Delete</button>
                </td>
            </tr>
            `;
        });

        document.querySelector("#userTable tbody").innerHTML = rows;

    })
    .catch(error => console.log(error));
}

// Search User
function searchUser() {

    let id = document.getElementById("searchId").value;

    if (id === "") {
        alert("Enter User ID");
        return;
    }

    fetch(API + "/get/" + id)
    .then(response => {
        if (!response.ok) throw new Error("User Not Found");
        return response.json();
    })
    .then(user => {

        document.getElementById("userId").value = user.userId;
        document.getElementById("username").value = user.username;
        document.getElementById("passwordHash").value = user.passwordHash;
        document.getElementById("role").value = user.role;
        document.getElementById("fullName").value = user.fullName;
        document.getElementById("district").value = user.district;
        document.getElementById("badgeNumber").value = user.badgeNumber;

    })
    .catch(error => alert(error.message));
}

// Edit User
function editUser(id) {

    fetch(API + "/get/" + id)
    .then(response => response.json())
    .then(user => {

        document.getElementById("userId").value = user.userId;
        document.getElementById("username").value = user.username;
        document.getElementById("passwordHash").value = user.passwordHash;
        document.getElementById("role").value = user.role;
        document.getElementById("fullName").value = user.fullName;
        document.getElementById("district").value = user.district;
        document.getElementById("badgeNumber").value = user.badgeNumber;

    });

}

// Update User
function updateUser() {

    let id = document.getElementById("userId").value;

    const user = {

        userId: parseInt(id),
        username: document.getElementById("username").value,
        passwordHash: document.getElementById("passwordHash").value,
        role: document.getElementById("role").value,
        fullName: document.getElementById("fullName").value,
        district: document.getElementById("district").value,
        badgeNumber: document.getElementById("badgeNumber").value

    };

    fetch(API + "/put/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

    })

    .then(response => {
        if (!response.ok) throw new Error("Update Failed");
        return response.json();
    })

    .then(() => {

        alert("User Updated Successfully");

        document.getElementById("cityUserForm").reset();

        loadUsers();

    })

    .catch(error => alert(error.message));

}

// Delete User
function deleteUser(id) {

    if (!confirm("Are you sure you want to delete this user?")) {
        return;
    }

    fetch(API + "/delete/" + id, {

        method: "DELETE"

    })

    .then(response => {
        if (!response.ok) throw new Error("Delete Failed");
        return response.json();
    })

    .then(() => {

        alert("User Deleted Successfully");

        loadUsers();

    })

    .catch(error => alert(error.message));

}