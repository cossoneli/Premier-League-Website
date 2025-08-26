// -------------------------------------API TO BACKEND-------------------------------------\

let data = [];

async function loadTransactions() {
    try {
        const res = await fetch("/api/transactions");
        data = await res.json();
        populateTable();
    } catch (err) {
        console.error(err);
    }
}

// -------------------------------------SELECTORS-------------------------------------\

const date = document.querySelectorAll('.date');

const allTableHeadings = document.querySelectorAll('.table-heading');

const rowTemplate = document.querySelector('.row-template');
const tableBody = document.querySelector('.table-body');

const deleteLink = document.querySelectorAll('.delete-anchor');


date.forEach(element => {
    element.textContent = formatDate(element.textContent);

    if (element.textContent === "Invalid Date") {
        element.textContent = "";
    }
});

// Make api call to /api/transactions to get data into frontend

loadTransactions();

// Populate Table 

function populateTable () {
    tableBody.innerHTML = "";

    // Remove template row
    data.forEach(element => {
        const newRow = rowTemplate.cloneNode(true);
        newRow.classList.remove('row-template'); // will set display to flex
        newRow.querySelector('.date').textContent = formatDate(element.date);
        newRow.querySelector('.category').textContent = element.category;
        newRow.querySelector('.description').textContent = element.description;
        newRow.querySelector('.price').textContent = element.price;
        newRow.querySelector('.edit-anchor').href += element._id;
        newRow.querySelector('.delete-anchor').href += element._id + "?_method=DELETE";
        tableBody.append(newRow);
    })
}

// When table heading is clicked, sort by that table heading

allTableHeadings.forEach(element => {
    element.addEventListener('click', () => { 
        sortBy(element.innerText.toLowerCase(), 1);
    });
});



// -------------------------------------FUNCTIONS-------------------------------------\

function formatDate(text) {
    const date = new Date(text);
    return date.toLocaleDateString("en-US");
}

function sortBy(category, asc) {

    data.sort((a, b) => {
        let valA = a[category];
        let valB = b[category];

        // Handle dates (if they look like dates)
        if (category.toLowerCase().includes("date")) {
            valA = new Date(valA);
            valB = new Date(valB);
        }

        // Handle numbers (if both values are numbers)
        else if (!isNaN(valA) && !isNaN(valB)) {
            valA = Number(valA);
            valB = Number(valB);
        }

        // Handle strings (case-insensitive)
        else {
            valA = String(valA).toLowerCase();
            valB = String(valB).toLowerCase();
        }

        if (valA < valB) return -1 * asc;
        if (valA > valB) return 1 * asc;
        return 0;
    });

    // Reload data
    populateTable();

    console.log(data); // See sorted results
}
