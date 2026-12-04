//When the hamburger button is clicked, toggle the 'active' class on the <nav>

//const toggleButton = document.querySelector("#toggle");
//When the hamburger button is clicked, toggle the 'active' class on the <nav>

const toggleButton = document.querySelector("#toggle");
const mainMenu = document.querySelector("#menu");
//const mainMenu = dcoument.querySelector("nav");

toggleButton.addEventListener("click", function() {
    mainMenu.classList.toggle("active");
    toggleButton.classList.toggle("menuactive");
})

//Modal window - show and hide the box, based on which button is pressed.

const modal = document.querySelector("#modal");
const showModal = document.querySelector("#show-modal");
const closeModal = document.querySelector("#close-modal");

showModal.addEventListener("click", function() {
    console.log("modal open");
    modal.showModal();
})

closeModal.addEventListener("click", function() {
    modal.close();
})




/*const toggleButton = document.querySelector("#toggle");
const Menu = document.querySelector("#menu");

if (toggleButton && mainMenu) {
    toggleButton.addEventListener("click", function () {
        const isOpen = mainMenu.classList.toggle("active");
        toggleButton.classList.toggle("menuactive", isOpen);
        toggleButton.setAttribute("aria-expanded", String(isOpen));
    });
}

const modal = document.querySelector("#modal");
const showModal = document.querySelector("#show-modal");
const closeModal = document.querySelector("#close-modal");

if (modal && showModal && closeModal) {
    showModal.addEventListener("click", function () {
        modal.showModal();
    });

    closeModal.addEventListener("click", function () {
        modal.close();
    });
}

*/
