
const userTable = document.getElementById("userTable");

const totalUsers = document.getElementById("totalUsers");

const loading = document.getElementById("loading");

const error = document.getElementById("error");

const searchInput = document.getElementById("searchInput");

const refreshBtn = document.getElementById("refreshBtn");

const emptyMessage = document.getElementById("emptyMessage");

let allUsers = [];

// 1. Fetch users from API
async function getUsers() {

    try {

        loading.textContent = "Loading users...";
        error.textContent = "";
        emptyMessage.textContent = "";

        userTable.replaceChildren();

        refreshBtn.disabled = true;

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("Unable to fetch users!");
        }

        const users = await response.json();

        allUsers = users;

        // Display total users
        totalUsers.textContent = allUsers.length;

        // Display users
        displayUsers(allUsers);

    } catch (err) {

        error.textContent = err.message;

    } finally {

        loading.textContent = "";

        refreshBtn.disabled = false;

    }

}

// 2. Display users in table
function displayUsers(users) {

    userTable.replaceChildren();

    if (users.length === 0) {
        emptyMessage.textContent = "No users found!";
        return;
    }

    emptyMessage.textContent = "";

    users.forEach((user) => {

        const row = document.createElement("tr");

        const values = [
            user.id,
            user.name,
            user.email,
            user.phone,
            user.address.city
        ];

        values.forEach((value) => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        userTable.appendChild(row);

    });

}

// 3. Search users
searchInput.addEventListener("input", () => {

    const searchValue = searchInput.value.toLowerCase();

    const filteredUsers = allUsers.filter((user) => {

        return (
            user.name.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue)
        );

    });

    displayUsers(filteredUsers);

});

// 4. Refresh users
refreshBtn.addEventListener("click", () => {

    getUsers();

});

// 5. Load users when page opens
getUsers();
