const fushaPassword = document.getElementById("password");
const butoniShfaq = document.getElementById("shfaq-password");

butoniShfaq.addEventListener("click", function () {
    if (fushaPassword.type === "password") {
        fushaPassword.type = "text";
        butoniShfaq.textContent = "Fshih";
    } else {
        fushaPassword.type = "password";
        butoniShfaq.textContent = "Shfaq";
    }
});