window.onload = inicio();


function inicio() {
    let botonSubir = document.getElementById("botonSubir");

    // Mostrar el botón solo cuando se haya hecho scroll
    window.addEventListener("scroll", function () {
        //Cada vez que se hace scroll se ejecuta esta función
        if (window.scrollY > 200) {
            botonSubir.style.display = "block";
        } else {
            botonSubir.style.display = "none";
        }
    });

    // Acción al hacer clic en el botón
    botonSubir.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
};