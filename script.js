function elegirPuerta(numero) {

    // Ocultamos las puertas
    document.getElementById("inicio").classList.add("oculto");

    // Mostramos el resultado
    const resultado = document.getElementById("resultado");
    resultado.classList.remove("oculto");


    const titulo = document.getElementById("tituloResultado");
    const texto = document.getElementById("textoResultado");


    // Cada puerta tiene un comienzo diferente
    if (numero === 1) {

        titulo.textContent = "🎉 ¡Felicidades!";
        texto.textContent =
            "Has elegido la primera puerta... parece que has encontrado algo especial.";

    }

    else if (numero === 2) {

        titulo.textContent = "😱 ¡LA PUERTA MISTERIOSA!";
        texto.textContent =
            "Esta puerta contiene algo que muy poca gente consigue encontrar...";

    }

    else {

        titulo.textContent = "👑 ¡EXCELENTE ELECCIÓN!";
        texto.textContent =
            "Has elegido la puerta que escondía el premio más importante...";
    }


    // Esperamos un poco
    setTimeout(() => {

        document
            .getElementById("suspense")
            .classList
            .remove("oculto");

    }, 1500);


    // Mostramos el "premio"
    setTimeout(() => {

        document
            .getElementById("premio")
            .classList
            .remove("oculto");

    }, 3500);


    // Mostramos los botones
    setTimeout(() => {

        document
            .getElementById("botonesFinales")
            .classList
            .remove("oculto");

    }, 5000);

}


// BOTÓN ACEPTAR
function aceptar() {

    document.body.innerHTML = `

        <div style="
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            font-family: Arial;
            background: #111;
            color: white;
            padding: 20px;
        ">

            <h1>🎉 ¡TRATO HECHO! 🎉</h1>

            <h2>
                Queda oficialmente confirmado que me invitas a comer 🍕😂
            </h2>

            <p>
                No se admiten devoluciones.
            </p>

            <p>
                La decisión fue tomada al elegir una puerta.
            </p>

        </div>

    `;
}


// BOTÓN RECHAZAR QUE ESCAPA 😈
const rechazar = document.getElementById("rechazar");


rechazar.addEventListener("mouseover", () => {

    const anchoMaximo = window.innerWidth - rechazar.offsetWidth;
    const altoMaximo = window.innerHeight - rechazar.offsetHeight;

    const x = Math.random() * anchoMaximo;
    const y = Math.random() * altoMaximo;

    rechazar.style.position = "fixed";
    rechazar.style.left = x + "px";
    rechazar.style.top = y + "px";

});