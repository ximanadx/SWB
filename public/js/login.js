const contenedor = document.querySelector(".contenedor");
const btnSignin = document.getElementById("btn-signin");
const btnSignup = document.getElementById("btn-signup");

btnSignin.addEventListener("click", () => {
    contenedor.classList.remove("toggle");
});

btnSignup.addEventListener("click", () => {
    contenedor.classList.add("toggle");
}); 