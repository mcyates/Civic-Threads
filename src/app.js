"use strict"

let prodList = document.querySelectorAll(".product[data-id");

function resetProdLinks(delay) {
    setTimeout(() => {
        // wait a second for shopify to initialize since it doesn't seem possible to use async await with it like this
        prodList = document.querySelectorAll(".product[data-id]");
        setupProductLinks(prodList)

    }, delay);
}

function setupProductLinks(prodList) {
    //building the dynamic link to each individual product page
    prodList.forEach(product => {
        let href = product.querySelector("a").href;
        product.querySelector("a").href = `${href}${product.dataset.id}`;
    });
}
resetProdLinks(1000);
// handle sorting
let sort = document.querySelector("select");
if (sort != null) {
    let sortVal = sort.value;
    let listContext = document.querySelector("shopify-list-context");
    let isDesc = false;

    sort.addEventListener('change', (event) => {
        listContext.setAttribute("sort-key", event.target.value);
        resetProdLinks(200);
    });
}




// ~Lilly
let themesButton = document.querySelector("#themesButton");
let buttonOptions = document.querySelector("fieldset > div"); 
const chosenThemes = document.querySelectorAll('[name="theme"]');


themesButton.addEventListener("click", function() {

    buttonOptions.classList.toggle("disappear");
});


const rememberTheme = function(theme){
        localStorage.setItem("theme",theme);
}

const getTheme = function() {
    const activeTheme = localStorage.getItem("theme");
    chosenThemes.forEach((themeOption) => {
        if (themeOption.id === activeTheme){
            themeOption.checked = true;
        }
    });
};


chosenThemes.forEach(option => {
    option.addEventListener("click",() =>{
        rememberTheme(option.id);
    });
});


document.onload = getTheme();