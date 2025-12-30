// Select the "Sign In" button from the DOM
const sign_in_btn = document.querySelector("#sign-in-btn");

// Select the "Sign Up" button from the DOM
const sign_up_btn = document.querySelector("#sign-up-btn");

// Select the main container which holds forms and panels
const container = document.querySelector(".container");

/* ================= EVENT LISTENERS ================= */

// When the "Sign Up" button is clicked
// Add the 'sign-up-mode' class to the container
// This triggers CSS animations and displays the Sign Up form
sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
});

// When the "Sign In" button is clicked
// Remove the 'sign-up-mode' class from the container
// This switches back to the Sign In form with animations
sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
});
