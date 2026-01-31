let openModal = document.querySelector(".addbtn");
let userModal = document.querySelector("#userModal");
let saveBtn = document.querySelector("#saveBtn");
let cancelBtn = document.querySelector("#cancelBtn");

let userName = document.querySelector("#name");
let age = document.querySelector("#age");
let city = document.querySelector("#city");

let table = document.querySelector(".table");
let userTableBody = document.querySelector("#userTableBody");

let editRow = null;

const closeModal = () => {
    userName.value = "";
    age.value = "";
    city.value = "";
    editRow = null;
    saveBtn.textContent = "Save";
    userModal.classList.add("hidden");
};

openModal.addEventListener("click", () => {
    userModal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", closeModal);

saveBtn.addEventListener("click", () => {
    if (!userName.value || !age.value || !city.value) {
        alert("Please fill all fields");
        return;
    }

    if (editRow) {
        // Update existing row
        let tds = editRow.querySelectorAll('td');
        tds[0].textContent = userName.value;
        tds[1].textContent = age.value;
        tds[2].textContent = city.value;
    } else {
        // Create new row with identical styling
        let newRow = document.createElement("tr");
        newRow.className = "odd:bg-white even:bg-gray-50 hover:bg-blue-50"; // Adds the striped styling
        
        newRow.innerHTML = `
            <td class="border-b px-4 py-3">${userName.value}</td>
            <td class="border-b px-4 py-3 text-center">${age.value}</td>
            <td class="border-b px-4 py-3 text-center">${city.value}</td>
            <td class="border-b px-4 py-3 text-center flex justify-center gap-2">
                <button class="editBtn bg-green-500 text-white px-3 py-1 rounded text-sm">Edit</button>
                <button class="deleteBtn bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
            </td>
        `;
        
        userTableBody.appendChild(newRow);
    }

    closeModal(); 
});

// Event Delegation for Edit and Delete
table.addEventListener("click", (e) => {
    const target = e.target;
    const row = target.closest("tr");

    if (target.classList.contains("deleteBtn")) {
        if(confirm("Are you sure you want to delete this user?")) {
            row.remove();
        }
    }

    if (target.classList.contains("editBtn")) {
        editRow = row;
        let tds = editRow.querySelectorAll('td');

        userName.value = tds[0].textContent;
        age.value = tds[1].textContent;
        city.value = tds[2].textContent;

        userModal.classList.remove('hidden');
        saveBtn.textContent = "Update";
    }
});