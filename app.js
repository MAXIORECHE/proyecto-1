const boton = document.getElementById("cargarBtn");

boton.addEventListener("click", () => {

    fetch("incidentes.json")
    .then(respuesta => respuesta.json())
    .then(datos => {

        const contenedor = document.getElementById("contenedor-incidentes");

        contenedor.innerHTML = "";

        datos.forEach(incidente => {

            const article = document.createElement("article");

            article.innerHTML = `
                <h3>${incidente.servicio}</h3>
                <p>Puerto: ${incidente.puerto}</p>
                <p>Mitigado: ${incidente.mitigado}</p>
                <p>Analista: ${incidente.analista}</p>
            `;

            contenedor.appendChild(article);

        });

    })

    .catch(error => {
        console.log(error);
    });

});