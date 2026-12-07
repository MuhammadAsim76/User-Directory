
const API_URL = "https://jsonplaceholder.typicode.com/users";

const userList = document.getElementById("user-list");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");
const searchInput = document.getElementById("search");

let allUsers = []; // store fetched users


// Create one user card and add it to the page
function createUserCard(user) {
    const userDiv = document.createElement("div");
    userDiv.className = "user";

    const h2 = document.createElement("h2");
    h2.textContent = user.name;

    const emailP = document.createElement("p");
    emailP.textContent = "Email: " + user.email;

    const phoneP = document.createElement("p");
    phoneP.textContent = "Phone: " + user.phone;

    const cityP = document.createElement("p");
    cityP.textContent = "City: " + user.address.city;

    const companyP = document.createElement("p");
    companyP.textContent = "Company: " + user.company.name;

    userDiv.append(h2, emailP, phoneP, cityP, companyP);
    userList.appendChild(userDiv);
}


// Clear the list and show the given users
function displayUsers(users) {
    userList.innerHTML = "";
    errorBox.textContent = "";

    if (users.length === 0) {
        errorBox.textContent = "No users found.";
        return;
    }

    users.forEach(createUserCard);
}

 
// Fetch users using async/await
async function getUsers() {
    loading.textContent = "Loading users...";
    loading.style.display = "flex";
    errorBox.textContent = "";

    try {
        const response = await fetch(API_URL);
 
        // fetch does not throw on 404/500, so check manually
        if (!response.ok) {
            throw new Error("Server error: " + response.status);
        }

        allUsers = await response.json();
        displayUsers(allUsers);
    } catch (error) {
        errorBox.textContent = "Failed to load users. " + error.message;
    } finally {
        // runs on both success and failure
        loading.style.display = "none";
    }
}


// Same request using .then() and .catch() (for practice)
// To try it: comment out getUsers() below and call getUsersWithThen()
function getUsersWithThen() {
    loading.textContent = "Loading users...";
    loading.style.display = "flex";
    errorBox.textContent = "";

    fetch(API_URL)
        .then((response) => {
            if (!response.ok) {
                throw new Error("Server error: " + response.status);
            }
            return response.json();
        })
        .then((users) => {
            allUsers = users;
            displayUsers(allUsers);
        })
        .catch((error) => {
            errorBox.textContent = "Failed to load users. " + error.message;
        })
        .finally(() => {
            loading.style.display = "none";
        });
}


// Search users by name while typing
searchInput.addEventListener("input", () => {
    const text = searchInput.value.trim().toLowerCase();

    const filteredUsers = allUsers.filter((user) =>
        user.name.toLowerCase().includes(text)
    );

    displayUsers(filteredUsers);
});

getUsers();