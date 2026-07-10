const button = document.getElementById("enter");

button.addEventListener("click", () => {
    document.querySelector("main").style.opacity = "0";

    setTimeout(() => {
        alert("✨ Bienvenida a nuestro universo ✨");
    }, 800);
});
