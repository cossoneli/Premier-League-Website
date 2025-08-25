
// -------------------------------------SELECTORS-------------------------------------\

const date = document.querySelectorAll('.date');

const allTableHeadings = document.querySelectorAll('.table-heading');


date.forEach(element => {
    element.textContent = formatDate(element.textContent);

    if (element.textContent === "Invalid Date") {
        element.textContent = "";
    }
});

// When table heading is clicked, sort by that table heading  ----> need access to Transactions db...

allTableHeadings.forEach(element => {
    element.addEventListener('click', () => { 
        console.log(transactionsData);
    });
});


// -------------------------------------FUNCTIONS-------------------------------------\

function formatDate(text) {
    const date = new Date(text);
    return date.toLocaleDateString("en-US");
}