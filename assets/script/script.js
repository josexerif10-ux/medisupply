//CONTADOR DEL CARRITO

let carrito = 0;

const carritoDisplay = document.querySelector("[data-cart-count]");
const botonesCarrito = document.querySelectorAll(".btn-add-cart");

botonesCarrito.forEach(boton => {
    boton.addEventListener("click", () => {
        carrito++;
        carritoDisplay.textContent = carrito;
    });
});


//ANIMACIÓN CON JQUERY PARA LOS BOTONES "AÑADIR AL CARRITO"

$(".btn-add-cart").hover(
    function () {
        $(this).text("COMPRAR YA!");
    },
    function () {
        $(this).text("Añadir al carrito");
    }
);

//FUNCIÓN PARA CAMBIAR DE COLOR LOS BOTONES DEL PRINCIPIO 
$(".btn.btn-secundario").hover(
    function() {
      // Cuando el ratón entra
      $(this).css("background", "#450000ff");
    },
    function() {
      // Cuando el ratón sale
      $(this).css("background-color", "#3498db");
    }
  );

  $(".btn.btn-primario").hover(
    function() {
      // Cuando el ratón entra
      $(this).css("background", "#450000ff");
    },
    function() {
      // Cuando el ratón sale
      $(this).css("background-color", "#3498db");
    }
  );

//FUNCIÓN PARA ABRIR LA PÁGINA DEL PRODUCTO

function verProducto(tipo) {
    localStorage.setItem("productoSeleccionado", tipo);
    window.location.href = "producto.html";
}


//FUNCIÓN PARA CARGAR LOS DATOS DEL PRODUCTO EN producto.html


function cargarProducto() {

    const producto = localStorage.getItem("productoSeleccionado");
    const cont = document.getElementById("producto-detalle");

    if (!cont) return; // Para que no dé error en páginas que no lo usan.


    // ------------------ ATLAS DE ANATOMÍA ------------------
    if (producto === "atlas") {
        cont.innerHTML = `
            <h2>Atlas de Anatomía</h2>
            <img src="assets/img/libroanatomia.jfif" class="producto-imagen">
            <p>Libro de referencia para estudiantes de ciencias de la salud.</p>
            <h3 class="price">120,00 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>

        `;
    }

    // ------------------ FÍSICA MÉDICA ------------------
    if (producto === "fisica") {
        cont.innerHTML = `
            <h2>Física Médica</h2>
            <img src="assets/img/fisica.jfif" class="producto-imagen">
            <p>Libro fundamental para la formación técnica sanitaria.</p>
            <h3 class="price">120,00 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }

    // ------------------ CROCS MORADAS ------------------
    if (producto === "croc-morado") {
        cont.innerHTML = `
            <h2>Crocs en morado</h2>
            <img src="assets/img/croc morado.png" class="producto-imagen">
            <p>Comodidad y estilo para profesionales sanitarios.</p>
            <h3 class="price">29,90 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }

    // ------------------ GORRO QUIRÚRGICO ------------------
    if (producto === "gorro") {
        cont.innerHTML = `
            <h2>Gorro quirúrgico</h2>
            <img src="assets/img/operando.jfif" class="producto-imagen">
            <p>Ideal para quirófano o prácticas hospitalarias.</p>
            <h3 class="price">12,00 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }

    // ------------------ FISIOLOGÍA MÉDICA ------------------
    if (producto === "fisiologia") {
        cont.innerHTML = `
            <h2>Fisiología médica</h2>
            <img src="assets/img/fisiology.jfif" class="producto-imagen">
            <p>Libro imprescindible para dominar los conceptos básicos.</p>
            <h3 class="price">120,00 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }

    // ------------------ CROCS BLANCAS ------------------
    if (producto === "crocs-blancas") {
        cont.innerHTML = `
            <h2>Crocs blancas con pins</h2>
            <img src="assets/img/rojo.png" class="producto-imagen">
            <p>Incluye pins sanitarios intercambiables.</p>
            <h3 class="price">29,90 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }

    // ------------------ FUNKO ENFERMERA ------------------
    if (producto === "funko-enfermera") {
        cont.innerHTML = `
            <h2>Funko enfermera</h2>
            <img src="assets/img/FUNKO.jfif" class="producto-imagen">
            <p>Figura coleccionable para estudiantes y profesionales.</p>
            <h3 class="price">10,00 €</h3>
            <button class="btn btn-secondary btn-add-cart">Añadir al carrito</button>
        `;
    }
}

// VALIDACIÓN BÁSICA DEL REGISTRO
$(document).ready(function () {

    $("#form-registro").submit(function (e) {
        e.preventDefault(); // Evita que recargue la página

        let mensaje = ""; // Aquí guardamos el primer error que encuentre

        const nombre = $("#reg-nombre").val().trim();
        const email = $("#reg-email").val().trim();
        const pass = $("#reg-pass").val().trim();
        const pass2 = $("#reg-pass2").val().trim();

        /** VALIDACIONES BÁSICAS **/

        if (nombre.length < 3) {
            mensaje = "❌ El nombre debe tener al menos 3 letras.";
        }
        else if (!email.includes("@") || !email.includes(".")) {
            mensaje = "❌ El correo debe contener @ y un punto.";
        }
        else if (pass === "") {
            mensaje = "❌ La contraseña no puede estar vacía.";
        }
        else if (pass !== pass2) {
            mensaje = "❌ Las contraseñas no coinciden.";
        }

        // Si hay error → mostrarlo
        if (mensaje !== "") {
            $("#error-registro").text(mensaje).show();
            return;
        }

        // Si todo está correcto
        $("#error-registro").hide();
        alert("Registro completado correctamente ✔️");

        this.reset(); // Limpia el formulario
    });

});
