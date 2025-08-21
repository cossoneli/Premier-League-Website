
const date = document.querySelectorAll('.date');


date.forEach(element => {
    element.textContent = formatDate(element.textContent);

    if (element.textContent === "Invalid Date") {
        element.textContent = "";
    }
});

function formatDate(text) {
    const date = new Date(text);
    return date.toLocaleDateString("en-US");
}